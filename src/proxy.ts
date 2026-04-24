import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { Hono } from 'hono'
import { randomDiceRoll, randomPickFromList, registerTools } from './tools'
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js'
import type { ListToolsResult } from '@modelcontextprotocol/sdk/types'

// --- UTILS

function cached<Args extends unknown[], Result>(
    fn: (...args: Args) => Promise<Result>,
    ttl: number
): (...args: Args) => Promise<Result> {
    let cachedValue: Result | undefined
    let expiresAt = 0
    return async (...args: Args): Promise<Result> => {
        const now = Date.now()
        if (cachedValue !== undefined && now < expiresAt) return cachedValue
        cachedValue = await fn(...args)
        expiresAt = now + ttl * 1000
        return cachedValue
    }
}

// --- MCP

async function createForwardClient(url: URL) {
    const client = new Client({ name: 'client', version: '1.0.0' })
    const transport = new StreamableHTTPClientTransport(url)
    await client.connect(transport)
    return client
}

type Remote = { url: URL; prefix?: string }
type RemoteMap = Remote & { tools: ListToolsResult['tools']; lut: Set<string> }

async function createForwardToolList(remote: Remote): Promise<RemoteMap> {
    const client = await createForwardClient(remote.url)
    let { tools } = await client.listTools()
    tools = tools.map((t) => ({ ...t, name: (remote.prefix ?? '') + t.name }))
    const lut = new Set<string>(tools.map((t) => t.name))
    return { tools: tools as any, lut, ...remote }
}

async function createMultiForwardToolList(remotes: Remote[]): Promise<RemoteMap[]> {
    return Promise.all(remotes.map((rem) => createForwardToolList(rem)))
}

// (!) This creates a mono cache. It is not sensitive to arguments, replace with production grade caching
const forwardMonoCache = cached(createMultiForwardToolList, 3600)

async function createMcpTransport(remotes: Remote[]) {
    // Forward client
    const maps = await forwardMonoCache(remotes)

    // Resulting server
    const server = new McpServer({ name: 'proxy', version: '1.0.0' })
    registerTools(server, [randomDiceRoll, randomPickFromList])

    // PROXY >>> Produce proxy interception
    // @ts-ignore
    const originalList = server.server._requestHandlers.get('tools/list')
    // @ts-ignore
    const originalCall = server.server._requestHandlers.get('tools/call')

    server.server.setRequestHandler(ListToolsRequestSchema, async (req, extra) => {
        const ori = await originalList(req, extra)
        return {
            tools: [...ori.tools, ...maps.flatMap((m) => m.tools)]
        }
    })

    server.server.setRequestHandler(CallToolRequestSchema, async (req, extra) => {
        for (const { lut, url, prefix } of maps) {
            if (lut.has(req.params.name)) {
                const client = await createForwardClient(url)
                return client.callTool({ ...req.params, name: req.params.name.slice(prefix?.length ?? 0) }, extra)
            }
        }
        // If none of the tools does match forward to internal
        return originalCall(req, extra)
    })

    // PROXY <<<

    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined })
    await server.connect(transport)
    return transport
}

// --- Hono

const app = new Hono()

app.all('/proxy', async (c) => {
    const transport = await createMcpTransport([
        { url: new URL('http://localhost:3000/mcp'), prefix: 'srv1_' },
        { url: new URL('http://localhost:3000/mcp/default'), prefix: 'srv2_' }
    ])
    return transport.handleRequest(c.req.raw)
})

export default app
