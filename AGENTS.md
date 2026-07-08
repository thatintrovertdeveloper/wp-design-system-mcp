# AGENTS.md

## What this is

Published npm package (`@wordpress/design-system-mcp`) — an MCP server for the WordPress Design System. **Not a development repo.** Source lives in the [Gutenberg monorepo](https://github.com/WordPress/gutenberg/tree/HEAD/packages/design-system-mcp/). There are no build/test/lint scripts here; this is a built artifact in `node_modules`.

## Architecture

- **Entry:** `bin/design-system-mcp.mjs` → `createServer()` → stdio MCP transport
- **3 MCP tools:** `get_components`, `get_component_details`, `get_design_tokens`
- **Data sources (fetched at runtime, not bundled):**
  - Components manifest: `https://wordpress.github.io/gutenberg/manifests/components.json`
  - Design tokens: `https://raw.githubusercontent.com/WordPress/gutenberg/refs/heads/trunk/packages/theme/docs/tokens.md`
- **Env overrides:** `COMPONENTS_MANIFEST_URL`, `DESIGN_TOKENS_URL`

## Key details

- ESM-only (`"type": "module"`), Node >= 20.10.0
- Some components have experimental export aliases (e.g. `ConfirmDialog` → `__experimentalConfirmDialog`) — handled in `parse-components.mjs` `EXPORT_ALIASES`
- Props marked `@deprecated` or `@ignore` are filtered out
- Component data is cached in-memory after first fetch; `resetCache()` clears it
