import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'

export type ToolDef = {
    name: string
    register: (server: McpServer) => void
}

export function registerTools(server: McpServer, tools: ToolDef[]): void {
    for (const tool of tools) tool.register(server)
}
