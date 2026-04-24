import app from "./simple.ts";

const port = Number(process.env.PORT ?? 3000);

Bun.serve({ fetch: app.fetch, port });

console.log(`MCP server running on http://localhost:${port}/mcp`);
