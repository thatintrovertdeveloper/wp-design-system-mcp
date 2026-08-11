// packages/design-system-mcp/src/tools/get-components.ts
import { z } from "zod";
import { getComponents } from "../data.mjs";
import { formatComponents, formatComponentsJson } from "../format.mjs";
var inputSchema = z.object({
  query: z.string().optional().describe("Optional filter: case-insensitive substring match against component name or description"),
  response_format: z.enum(["markdown", "json"]).default("markdown").describe("Output format: 'markdown' (human-readable, default) or 'json' (machine-readable)")
}).strict();
async function handler({ query, response_format }) {
  let components = await getComponents();
  if (query) {
    const q = query.toLowerCase();
    components = components.filter(c =>
      c.name.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q))
    );
  }
  const text = response_format === "json"
    ? formatComponentsJson(components)
    : formatComponents(components);
  return {
    content: [{ type: "text", text }],
    structuredContent: { components }
  };
}
function register(server) {
  server.registerTool(
    "wpds_get_components",
    {
      title: "Get WordPress Design System Components",
      description: "Get a list of all available WordPress Design System components with their package names and descriptions. Optionally filter by query string matching component name or description.",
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
