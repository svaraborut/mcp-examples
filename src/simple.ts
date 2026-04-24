import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { Hono } from 'hono'
import { calculatorMultiply, calculatorSum, registerTools, weather } from './tools'

// --- MCP

async function createMcpTransport() {
    const server = new McpServer({ name: 'simple', version: '1.0.0' })
    registerTools(server, [calculatorSum, calculatorMultiply, weather])
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined })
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
