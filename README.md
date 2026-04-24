# MCP Server Examples

## Quick Start

```bash
bun install
bun run dev
```

To inspect with the MCP Inspector UI, open a second terminal:

```bash
bun run inspect
```

## Simple MCP `/src/simple.ts`

Very primitive MCP server which exposes dummy tools used to test connections. Tools available:

- `calculator_sum` sum two numbers
- `meteo_paris` tool returning random temperature and state `'sun' | 'fog' | 'clouds' | 'rain'`
