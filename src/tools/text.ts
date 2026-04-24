import { z } from 'zod'
import type { ToolDef } from './base.ts'

export const textReverse: ToolDef = {
    name: 'text_reverse',
    register(server) {
        server.registerTool(
            'text_reverse',
            { description: 'Reverse a string', inputSchema: { text: z.string() } },
            async ({ text }) => ({ content: [{ type: 'text', text: text.split('').reverse().join('') }] })
        )
    }
}

export const textUppercase: ToolDef = {
    name: 'text_uppercase',
    register(server) {
        server.registerTool(
            'text_uppercase',
            { description: 'Convert string to uppercase', inputSchema: { text: z.string() } },
            async ({ text }) => ({ content: [{ type: 'text', text: text.toUpperCase() }] })
        )
    }
}

export const textWordCount: ToolDef = {
    name: 'text_word_count',
    register(server) {
        server.registerTool(
            'text_word_count',
            { description: 'Count words in a string', inputSchema: { text: z.string() } },
            async ({ text }) => ({
                content: [{ type: 'text', text: String(text.trim().split(/\s+/).filter(Boolean).length) }]
            })
        )
    }
}
