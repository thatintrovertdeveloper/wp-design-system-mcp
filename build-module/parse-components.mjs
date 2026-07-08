// packages/design-system-mcp/src/parse-components.ts
var EXPORT_ALIASES = {
  "@wordpress/components:ConfirmDialog": "__experimentalConfirmDialog",
  "@wordpress/components:InputControl": "__experimentalInputControl",
  "@wordpress/components:ItemGroup": "__experimentalItemGroup",
  "@wordpress/components:ToggleGroupControl": "__experimentalToggleGroupControl",
  "@wordpress/components:TreeGrid": "__experimentalTreeGrid",
  "@wordpress/components:Truncate": "__experimentalTruncate"
};
function buildImportStatement(name, packageName) {
  const exported = EXPORT_ALIASES[`${packageName}:${name}`];
  return exported ? `import { ${exported} as ${name} } from '${packageName}';` : `import { ${name} } from '${packageName}';`;
}
function packageNameFromPath(storyPath) {
  const match = storyPath.match(/\.\.\/packages\/([^/]+)\//);
  return match ? `@wordpress/${match[1]}` : null;
}
function canonicalComponentName(name) {
  return name.split(".", 1)[0];
}
function parseProps(rawProps) {
  return Object.entries(rawProps).filter(([, propInfo]) => {
    const description = (propInfo.description || "").toLowerCase();
    return !description.includes("@deprecated") && !description.includes("@ignore");
  }).map(([propName, propInfo]) => ({
    name: propName,
    // Prefer `raw` when present, as it carries the source-authored type
    // expression a consumer could use directly. Primitives emit only
    // `name`, so fall back if `raw` is not present.
    type: propInfo.type?.raw || propInfo.type?.name || "unknown",
    required: propInfo.required || false,
    description: propInfo.description || "",
    defaultValue: propInfo.defaultValue?.value ?? null
  }));
}
function parseComponents(components) {
  const byKey = /* @__PURE__ */ new Map();
  for (const component of Object.values(components)) {
    const packageName = packageNameFromPath(component.path);
    if (!packageName) {
      continue;
    }
    const name = canonicalComponentName(component.name);
    const key = `${packageName}:${name}`;
    const existing = byKey.get(key);
    const description = component.description || "";
    if (!existing) {
      byKey.set(key, { name, description, packageName });
    } else {
      existing.description ||= description;
    }
  }
  return Array.from(byKey.values()).sort(
    (a, b) => a.name.localeCompare(b.name)
  );
}
function parseComponentDetail(components, name) {
  let detail = null;
  for (const component of Object.values(components)) {
    const canonicalName = canonicalComponentName(component.name);
    if (canonicalName.toLowerCase() !== name.toLowerCase()) {
      continue;
    }
    const pkg = packageNameFromPath(component.path);
    if (!pkg) {
      continue;
    }
    const description = component.description || "";
    const props = parseProps(component.reactComponentMeta?.props || {});
    const stories = component.stories || [];
    if (!detail) {
      detail = {
        name: canonicalName,
        description,
        packageName: pkg,
        importStatement: buildImportStatement(canonicalName, pkg),
        props,
        stories: [...stories]
      };
    } else if (detail.packageName === pkg) {
      detail.description ||= description;
      if (detail.props.length === 0) {
        detail.props = props;
      }
      detail.stories.push(...stories);
    }
  }
  return detail;
}
export {
  packageNameFromPath,
  parseComponentDetail,
  parseComponents,
  parseProps
};
//# sourceMappingURL=parse-components.mjs.map
