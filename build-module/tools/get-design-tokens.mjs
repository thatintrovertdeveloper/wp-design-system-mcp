// packages/design-system-mcp/src/tools/get-design-tokens.ts
import { getDesignTokens } from "../data.mjs";
function register(server) {
  server.registerTool(
    "get_design_tokens",
    {
      title: "Get Design Tokens",
      description: "Get the WordPress Design System design tokens reference (colors, spacing, typography, elevation, etc.).",
      annotations: {
        readOnlyHint: true
      }
    },
    async () => {
      const tokens = await getDesignTokens();
      return {
        content: [
          {
            type: "text",
            text: tokens.content
          }
        ]
      };
    }
  );
}
export {
  register
};
//# sourceMappingURL=get-design-tokens.mjs.map
