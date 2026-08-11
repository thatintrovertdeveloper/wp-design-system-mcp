// packages/design-system-mcp/src/index.ts
import { McpServer } from "@modelcontextprotocol/server";
import { registerTools } from "./tools/index.mjs";
import { parseComponents, parseComponentDetail } from "./parse-components.mjs";
function createServer() {
  const server = new McpServer(
    {
      name: "WordPress Design System",
      version: "0.7.0"
    },
    {
      instructions: [
        "Provides discovery and usage information for the WordPress Design System. Covers components in `@wordpress/components` and `@wordpress/ui`, and the underlying design tokens from `@wordpress/theme` exposed as `--wpds-*` CSS custom properties.",
        'In a typical flow, a user will often refer to components by generic names ("button", "dropdown menu") that don\'t match the actual export. Call `wpds_get_components` first to map the request to canonical component names (use the optional `query` parameter to filter), then `wpds_get_component_details` for one or more of those names to get props, descriptions, and usage notes.',
        "`wpds_get_design_tokens` covers the semantic, themeable design tokens that the components are built on. Use the optional `query` parameter to filter for specific tokens. While these can be used for custom styling that adapts to the current design system theme settings, prefer using the available component APIs when available.",
        "All tools support a `response_format` parameter: use 'markdown' (default) for human-readable output or 'json' for machine-readable structured data."
      ].join("\n\n")
    }
  );
  registerTools(server);
  return server;
}
export {
  createServer,
  parseComponentDetail,
  parseComponents
};
//# sourceMappingURL=index.mjs.map
