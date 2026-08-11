# AGENTS.md

## What this is

Published npm package (`@wordpress/design-system-mcp`) — an MCP server for the WordPress Design System. **Not a development repo.** It's a built snapshot of the [Gutenberg monorepo](https://github.com/WordPress/gutenberg/tree/HEAD/packages/design-system-mcp/) (see `package.json` `gitHead`). Source is TypeScript in the monorepo; do not edit `build-module/` or `build-types/` — they are compiled artifacts, and any source fix belongs upstream.

## Architecture

- **Entry:** `bin/design-system-mcp.mjs` → `createServer()` → stdio MCP transport
- **3 MCP tools:** `get_components`, `get_component_details`, `get_design_tokens`
- **Data is fetched at runtime over the network, not bundled.** No data = no useful responses without connectivity.
  - Components manifest: `https://wordpress.github.io/gutenberg/manifests/components.json`
  - Design tokens: `https://raw.githubusercontent.com/WordPress/gutenberg/refs/heads/trunk/packages/theme/docs/tokens.md`
- **Env overrides for local testing:** `COMPONENTS_MANIFEST_URL`, `DESIGN_TOKENS_URL` (e.g. point at saved local fixtures)

## Key details

- ESM-only (`"type": "module"`), Node >= 20.10.0 (relies on global `fetch`); no build/test/lint scripts exist here
- `get_component_details` accepts a single name or an array (max 10); name matching is case-insensitive on the canonical component name
- Manifest entries are filtered to `@wordpress/*` packages (path must match `../packages/<pkg>/`), deduped by canonical name, sorted alphabetically
- Some components have experimental export aliases (e.g. `ConfirmDialog` → `__experimentalConfirmDialog`) — handled in `parse-components.mjs` `EXPORT_ALIASES`
- Props marked `@deprecated` or `@ignore` are filtered out
- Component data is cached in-memory after first fetch; `resetCache()` clears it

## Skills

- The repo-local [mcp-builder](.agents/skills/mcp-builder/SKILL.md) skill (locked via `skills-lock.json`) covers building/extending MCP servers — load it before changing server code.
