import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { Hono } from 'hono'
import { z } from 'zod'

// --- MCP

async function createMcpTransport() {
    const server = new McpServer({
        name: 'simple',
        version: '1.0.0'
    })

    server.registerTool(
        'calculator_sum',
        { description: 'Sum two numbers', inputSchema: { a: z.number(), b: z.number() } },
        async ({ a, b }) => ({ content: [{ type: 'text', text: String(a + b) }] })
    )

    type MeteoState = 'sun' | 'fog' | 'clouds' | 'rain'

    server.registerTool('meteo_paris', { description: 'Get current weather in Paris' }, async () => {
        const states: MeteoState[] = ['sun', 'fog', 'clouds', 'rain']
        const state = states[Math.floor(Math.random() * states.length)]
        const temperature = Math.round(5 + Math.random() * 25)
        return { content: [{ type: 'text', text: JSON.stringify({ temperature, state }) }] }
    })

    const transport = new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined
    })
    await server.connect(transport)
    return transport
}

// --- Hono

const app = new Hono()

app.all('/mcp', async (c) => {
    const transport = await createMcpTransport()
    return transport.handleRequest(c.req.raw)
})

export default app
