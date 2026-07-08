// packages/design-system-mcp/src/tools/index.ts
import { register as getComponents } from "./get-components.mjs";
import { register as getComponentDetails } from "./get-component-details.mjs";
import { register as getDesignTokens } from "./get-design-tokens.mjs";
function registerTools(server) {
  getComponents(server);
  getComponentDetails(server);
  getDesignTokens(server);
}
export {
  registerTools
};
//# sourceMappingURL=index.mjs.map
