// packages/design-system-mcp/src/tools/get-design-tokens.ts
import { z } from "zod";
import { getDesignTokens, CHARACTER_LIMIT } from "../data.mjs";
var inputSchema = z.object({
  query: z.string().optional().describe("Optional filter: case-insensitive substring match against token lines"),
  response_format: z.enum(["markdown", "json"]).default("markdown").describe("Output format: 'markdown' (default) or 'json' (wraps content in JSON object)")
}).strict();
async function handler({ query, response_format }) {
  const tokens = await getDesignTokens();
  let content = tokens.content;
  if (query) {
    const q = query.toLowerCase();
    const lines = content.split("\n");
    const matched = lines.filter(line => line.toLowerCase().includes(q));
    if (matched.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No design tokens found matching "${query}". Try a broader query or call without a filter to see all tokens.`
          }
        ],
        isError: true
      };
    }
    content = `# Design tokens matching "${query}"\n\n` + matched.join("\n");
  }
  let text;
  if (response_format === "json") {
    text = JSON.stringify({ content }, null, 2);
  } else {
    text = content;
  }
  if (text.length > CHARACTER_LIMIT) {
    text = text.slice(0, CHARACTER_LIMIT) + "\n\n[Response truncated. Use the 'query' parameter to filter for specific tokens.]";
  }
  return {
    content: [
      {
        type: "text",
        text
      }
    ],
    structuredContent: { content }
  };
}
function register(server) {
  server.registerTool(
    "wpds_get_design_tokens",
    {
      title: "Get WordPress Design System Design Tokens",
      description: "Get the WordPress Design System design tokens reference (colors, spacing, typography, elevation, etc.). Optionally filter by query string to match specific tokens.",
      inputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true
      }
    },
    handler
  );
}
export {
  handler,
  register
};
