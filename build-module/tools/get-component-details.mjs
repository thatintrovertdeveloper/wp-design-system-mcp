// packages/design-system-mcp/src/tools/get-component-details.ts
import { z } from "zod";
import { getComponentDetail } from "../data.mjs";
import { formatComponentDetail, formatComponentDetailJson } from "../format.mjs";
var inputSchema = z.object({
  name: z.union([
    z.string().min(1),
    z.array(z.string().min(1)).min(1).max(10)
  ]).describe(
    'A component name, or an array of component names to fetch in a single call (e.g. "Button" or ["Button", "Tabs"]).'
  ),
  response_format: z.enum(["markdown", "json"]).default("markdown").describe("Output format: 'markdown' (human-readable, default) or 'json' (machine-readable)")
}).strict();
async function handler({ name, response_format }) {
  const names = Array.isArray(name) ? name : [name];
  const sections = [];
  const structured = [];
  const missing = [];
  for (const componentName of names) {
    const detail = await getComponentDetail(componentName);
    if (detail) {
      if (response_format === "json") {
        structured.push(detail);
      } else {
        sections.push(formatComponentDetail(detail));
      }
    } else {
      missing.push(componentName);
    }
  }
  if (sections.length === 0 && structured.length === 0) {
    const list = missing.map(n => `"${n}"`).join(", ");
    return {
      content: [
        {
          type: "text",
          text: `No components were found for: ${list}. Try using wpds_get_components to see all available component names.`
        }
      ],
      isError: true
    };
  }
  let text;
  if (response_format === "json") {
    text = JSON.stringify({ components: structured }, null, 2);
  } else {
    text = sections.join("\n\n---\n\n");
  }
  if (missing.length > 0) {
    const list = missing.map(n => `"${n}"`).join(", ");
    text += `\n\n---\n\n_No components were found for: ${list}. Try using wpds_get_components to see all available component names._`;
  }
  return {
    content: [
      {
        type: "text",
        text
      }
    ],
    structuredContent: { components: structured }
  };
}
function register(server) {
  server.registerTool(
    "wpds_get_component_details",
    {
      title: "Get WordPress Design System Component Details",
      description: "Get detailed documentation for one or more WordPress Design System components including props, usage examples, and import statements. Pass multiple names to fetch several components in a single call instead of making repeated calls.",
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
