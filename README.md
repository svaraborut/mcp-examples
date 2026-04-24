# 🧩 MCP Server Examples

TypeScript MCP server examples built with Bun, Hono, and `@modelcontextprotocol/sdk`. All tools exposed by these servers are dummies — they exist only to exercise the transport and routing logic. The real value is in the patterns each server demonstrates:

- `/mcp` — simple MCP
- `/mcp/:id` — dynamic MCPs
- `/proxy` — proxy MCP


## 🚀 Quick Start

```bash
bun install
bun run dev       # starts all servers at http://localhost:3000
```

To inspect any endpoint with the MCP Inspector UI, open a second terminal:

```bash
bun run inspect
```

---

## ⚡ Simple MCP

**`src/simple.ts`**

Demonstrates the baseline pattern for a stateless MCP server over HTTP. The key idea is that the server uses **stateless transport** (`sessionIdGenerator: undefined`), which means a fresh `McpServer` instance is created for every incoming request. This sidesteps session management entirely and makes the server trivially horizontally scalable — there is no in-memory state to share across requests.

---

## 🔀 Dynamic MCP

**`src/dynamic.ts`**

Demonstrates how to serve **different tool sets from a single server** based on a URL parameter. The `:id` segment is read at request time and used to look up a group of tools before the `McpServer` is created. Because tool registration happens inside `createMcpTransport(id)`, each request gets a server that only knows about the tools relevant to that group. A `_default` group is always merged in on top, providing a set of tools available at every endpoint. This approach requires no dynamic filtering or handler overrides — the tool boundary is enforced at registration time.

---

## 🔁 Proxy MCP

**`src/proxy.ts`**

Demonstrates how to build a **proxy server that aggregates tools from remote MCP endpoints** alongside its own local tools.

The core technique is intercepting the request handlers that `registerTool` installs (`tools/list` and `tools/call`) and wrapping them to add remote behaviour:

- **`tools/list`** — the original handler lists local tools; the override appends the tool lists fetched from each configured remote.
- **`tools/call`** — if the requested tool name matches a remote, the call is forwarded to that remote; otherwise the original local handler runs.

Remote tool names are prefixed (e.g. `srv1_`) before being surfaced to the client, preventing name collisions between remotes and local tools. The remote tool lists are TTL-cached to avoid a round-trip on every request.
