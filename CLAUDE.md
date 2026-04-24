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

- `src/index.ts` — entry point
- `src/simple.ts` — server exposing dummy tools
- `src/dynamic.ts` — server exposing variable tools depending on the entry url
- `src/proxy.ts` — server proxying mcp requests to multiple other endpoints
