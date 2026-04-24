import { z } from 'zod'
import type { ToolDef } from './base.ts'

type WeatherState = 'sun' | 'fog' | 'clouds' | 'rain'

export const weather: ToolDef = {
    name: 'weather',
    register(server) {
        server.registerTool(
            'weather',
            {
                description: 'Get current weather in a city',
                inputSchema: { city: z.string().describe('Well formatted name of the city') }
            },
            async ({ city }) => {
                const states: WeatherState[] = ['sun', 'fog', 'clouds', 'rain']
                const state = states[Math.floor(Math.random() * states.length)]
                const temperature = Math.round(5 + Math.random() * 25)
                return { content: [{ type: 'text', text: JSON.stringify({ city, temperature, state }) }] }
            }
        )
    }
}
