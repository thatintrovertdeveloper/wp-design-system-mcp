// packages/design-system-mcp/src/tools/get-components.ts
import { getComponents } from "../data.mjs";
import { formatComponents } from "../format.mjs";
function register(server) {
  server.registerTool(
    "get_components",
    {
      title: "Get Components",
      description: "Get a list of all available WordPress Design System components with their package names and descriptions.",
      annotations: {
        readOnlyHint: true
      }
    },
    async () => {
      const components = await getComponents();
      return {
        content: [
          {
            type: "text",
            text: formatComponents(components)
          }
        ]
      };
    }
  );
}
export {
  register
};
//# sourceMappingURL=get-components.mjs.map
