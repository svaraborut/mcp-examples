# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

TypeScript MCP (Model Context Protocol) server examples, built with Bun and Hono.

## Commands

```bash
bun install          # install dependencies
bun run dev          # run with hot reload
bun run start        # run without hot reload
bun run <file.ts>    # run a specific server directly
```

## Architecture

- `index.ts` — entry point
- `src/simple.ts` — minimal MCP server exposing dummy tools (`calculator_sum`, `meteo_paris`) for testing connections
- Each example is a standalone MCP server built with `@modelcontextprotocol/sdk`
- Hono is available for HTTP transport layers where needed
- Runtime: Bun (not Node.js) — use `Bun.*` APIs over Node `fs`/`path` equivalents where applicable
