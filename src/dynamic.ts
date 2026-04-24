import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { Hono } from 'hono'
import {
    calculatorDivide,
    calculatorSum,
    randomCoinFlip,
    randomDiceRoll,
    randomPickFromList,
    registerTools,
    textReverse,
    textUppercase,
    textWordCount,
    type ToolDef,
    utilEcho,
    utilServerId
} from './tools'

// --- MCP

const groups: Record<string, ToolDef[]> = {
    math: [calculatorSum, calculatorDivide],
    text: [textWordCount, textReverse, textUppercase],
    random: [randomCoinFlip, randomDiceRoll, randomPickFromList],
    _default: [utilEcho, utilServerId]
}

async function createMcpTransport(id: string) {
    const server = new McpServer({ name: 'dynamic', version: '1.0.0' })
    registerTools(server, groups[id] ?? [])
    registerTools(server, groups['_default']!)
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined })
    await server.connect(transport)
    return transport
}

// --- Hono

const app = new Hono()

app.all('/mcp/:id', async (c) => {
    const transport = await createMcpTransport(c.req.param('id'))
    return transport.handleRequest(c.req.raw)
})

export default app
