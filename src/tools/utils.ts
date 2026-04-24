import { z } from 'zod'
import type { ToolDef } from './base.ts'

export const utilEcho: ToolDef = {
    name: 'util_echo',
    register(server) {
        server.registerTool(
            'util_echo',
            { description: 'Echo the input back', inputSchema: { message: z.string() } },
            async ({ message }) => ({ content: [{ type: 'text', text: message }] }),
        )
    },
}

export const utilServerId: ToolDef = {
    name: 'util_server_id',
    register(server) {
        server.registerTool(
            'util_server_id',
            { description: 'Return the server ID', inputSchema: {} },
            async (_args, extra) => ({ content: [{ type: 'text', text: extra.authInfo?.token ?? 'unknown' }] }),
        )
    },
}
