// packages/design-system-mcp/src/tools/get-component-details.ts
import { z } from "zod";
import { getComponentDetail } from "../data.mjs";
import { formatComponentDetail } from "../format.mjs";
var inputSchema = z.object({
  name: z.union([
    z.string().min(1),
    z.array(z.string().min(1)).min(1).max(10)
  ]).describe(
    'A component name, or an array of component names to fetch in a single call (e.g. "Button" or ["Button", "Tabs"]).'
  )
});
async function handler({ name }) {
  const names = Array.isArray(name) ? name : [name];
  const sections = [];
  const missing = [];
  for (const componentName of names) {
    const detail = await getComponentDetail(componentName);
    if (detail) {
      sections.push(formatComponentDetail(detail));
    } else {
      missing.push(componentName);
    }
  }
  if (sections.length === 0) {
    const list = missing.map((n) => `"${n}"`).join(", ");
    return {
      content: [
        {
          type: "text",
          text: `No components were found for: ${list}.`
        }
      ],
      isError: true
    };
  }
  let text = sections.join("\n\n---\n\n");
  if (missing.length > 0) {
    const list = missing.map((n) => `"${n}"`).join(", ");
    text += `

---

_No components were found for: ${list}._`;
  }
  return {
    content: [
      {
        type: "text",
        text
      }
    ]
  };
}
function register(server) {
  server.registerTool(
    "get_component_details",
    {
      title: "Get Component Details",
      description: "Get detailed documentation for one or more WordPress Design System components including props, usage examples, and import statements. Pass multiple names to fetch several components in a single call instead of making repeated calls.",
      inputSchema,
      annotations: {
        readOnlyHint: true
      }
    },
    handler
  );
}
export {
  handler,
  register
};
//# sourceMappingURL=get-component-details.mjs.map
