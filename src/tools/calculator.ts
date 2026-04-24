import { z } from 'zod'
import type { ToolDef } from './base.ts'

export const calculatorSum: ToolDef = {
    name: 'calculator_sum',
    register(server) {
        server.registerTool(
            'calculator_sum',
            { description: 'Sum two numbers', inputSchema: { a: z.number(), b: z.number() } },
            async ({ a, b }) => ({ content: [{ type: 'text', text: String(a + b) }] })
        )
    }
}

export const calculatorDivide: ToolDef = {
    name: 'calculator_divide',
    register(server) {
        server.registerTool(
            'calculator_divide',
            { description: 'Divide a by b', inputSchema: { a: z.number(), b: z.number() } },
            async ({ a, b }) => {
                if (b === 0) throw new Error('Division by zero')
                return { content: [{ type: 'text', text: String(a / b) }] }
            }
        )
    }
}

export const calculatorMultiply: ToolDef = {
    name: 'calculator_multiply',
    register(server) {
        server.registerTool(
            'calculator_multiply',
            { description: 'Multiply two numbers', inputSchema: { a: z.number(), b: z.number() } },
            async ({ a, b }) => ({ content: [{ type: 'text', text: String(a * b) }] })
        )
    }
}

export const calculatorPower: ToolDef = {
    name: 'calculator_power',
    register(server) {
        server.registerTool(
            'calculator_power',
            { description: 'Raise base to exponent', inputSchema: { base: z.number(), exp: z.number() } },
            async ({ base, exp }) => ({ content: [{ type: 'text', text: String(Math.pow(base, exp)) }] })
        )
    }
}
