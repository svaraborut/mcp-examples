import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { Hono } from "hono";
import { z } from "zod";

const app = new Hono();

const server = new McpServer({
    name: "simple",
    version: "1.0.0",
});

server.tool(
    "calculator_sum",
    "Sum two numbers",
    { a: z.number(), b: z.number() },
    async ({ a, b }) => ({
        content: [{ type: "text", text: String(a + b) }],
    }),
);

type MeteoState = "sun" | "fog" | "clouds" | "rain";

server.tool(
    "meteo_paris",
    "Get current weather in Paris",
    {},
    async () => {
        const states: MeteoState[] = ["sun", "fog", "clouds", "rain"];
        const state = states[Math.floor(Math.random() * states.length)];
        const temperature = Math.round(5 + Math.random() * 25);
        return {
            content: [{ type: "text", text: JSON.stringify({ temperature, state }) }],
        };
    },
);

const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: () => crypto.randomUUID(),
});

await server.connect(transport);

app.all("/mcp", (c) => transport.handleRequest(c.req.raw));

export default app;
