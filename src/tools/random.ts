import { z } from 'zod'
import type { ToolDef } from './base.ts'

export const randomCoinFlip: ToolDef = {
    name: 'random_coin_flip',
    register(server) {
        server.registerTool('random_coin_flip', { description: 'Flip a coin' }, async () => ({
            content: [{ type: 'text', text: Math.random() < 0.5 ? 'heads' : 'tails' }],
        }))
    },
}

export const randomDiceRoll: ToolDef = {
    name: 'random_dice_roll',
    register(server) {
        server.registerTool(
            'random_dice_roll',
            { description: 'Roll an N-sided die', inputSchema: { sides: z.number().int().min(2).default(6) } },
            async ({ sides }) => ({ content: [{ type: 'text', text: String(Math.ceil(Math.random() * sides)) }] }),
        )
    },
}

export const randomPickFromList: ToolDef = {
    name: 'random_pick_from_list',
    register(server) {
        server.registerTool(
            'random_pick_from_list',
            { description: 'Pick a random item from a list', inputSchema: { items: z.array(z.string()).min(1) } },
            async ({ items }) => ({ content: [{ type: 'text', text: items[Math.floor(Math.random() * items.length)]! }] }),
        )
    },
}
