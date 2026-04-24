import { Hono } from 'hono'
import simple from './simple.ts'
import proxy from './proxy.ts'
import dynamic from './dynamic.ts'

const app = new Hono()
app.route('/', simple)
app.route('/', proxy)
app.route('/', dynamic)

const port = Number(process.env.PORT ?? 3000)
Bun.serve({ fetch: app.fetch, port })

console.log(`MCP server running on http://localhost:${port}`)
console.log(`  /mcp          — simple server`)
console.log(`  /mcp/:id      — dynamic server (ids: math, text, random, <any>)`)
console.log(`  /proxy        — proxy server to /mcp with some additional tools`)
