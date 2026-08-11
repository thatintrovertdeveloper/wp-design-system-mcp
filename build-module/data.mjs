// packages/design-system-mcp/src/data.ts
import {
  packageNameFromPath,
  parseComponents,
  parseComponentDetail
} from "./parse-components.mjs";
var COMPONENTS_MANIFEST_URL = process.env.COMPONENTS_MANIFEST_URL || "https://wordpress.github.io/gutenberg/manifests/components.json";
var DESIGN_TOKENS_URL = process.env.DESIGN_TOKENS_URL || "https://raw.githubusercontent.com/WordPress/gutenberg/refs/heads/trunk/packages/theme/docs/tokens.md";
var CHARACTER_LIMIT = 25000;
var cachedComponents = null;
var cachedTokens = null;
function resetCache() {
  cachedComponents = null;
  cachedTokens = null;
}
async function fetchComponents() {
  if (cachedComponents) {
    return cachedComponents;
  }
  const response = await fetch(COMPONENTS_MANIFEST_URL);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch components manifest: ${response.status} ${response.statusText}`
    );
  }
  const manifest = await response.json();
  const filtered = {};
  for (const [key, component] of Object.entries(manifest.components)) {
    if (packageNameFromPath(component.path)) {
      filtered[key] = component;
    }
  }
  cachedComponents = filtered;
  return cachedComponents;
}
async function getComponents() {
  const components = await fetchComponents();
  return parseComponents(components);
}
async function getComponentDetail(name) {
  const components = await fetchComponents();
  return parseComponentDetail(components, name);
}
async function getDesignTokens() {
  if (!cachedTokens) {
    const response = await fetch(DESIGN_TOKENS_URL);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch design tokens: ${response.status} ${response.statusText}`
      );
    }
    cachedTokens = await response.text();
  }
  return { content: cachedTokens };
}
export {
  CHARACTER_LIMIT,
  getComponentDetail,
  getComponents,
  getDesignTokens,
  resetCache
};
//# sourceMappingURL=data.mjs.map
