// packages/design-system-mcp/src/format.ts
function formatComponentSummary(component, headingLevel) {
  const heading = "#".repeat(headingLevel);
  const lines = [`${heading} ${component.name}`];
  if (component.description) {
    lines.push("", component.description);
  }
  return lines;
}
function formatComponents(components) {
  const lines = ["# WordPress Design System Components"];
  for (const component of components) {
    lines.push("", ...formatComponentSummary(component, 2));
  }
  return lines.join("\n");
}
function formatComponentDetail(detail) {
  const lines = formatComponentSummary(detail, 1);
  lines.push("", `**Package:** \`${detail.packageName}\``);
  if (detail.importStatement) {
    lines.push(
      "",
      "## Import",
      "",
      "```ts",
      detail.importStatement,
      "```"
    );
  }
  if (detail.props.length > 0) {
    lines.push("", "## Props", "");
    for (const prop of detail.props) {
      const required = prop.required ? " **(required)**" : "";
      const defaultNote = prop.defaultValue ? ` (default: \`${prop.defaultValue}\`)` : "";
      lines.push(
        `### \`${prop.name}\`: \`${prop.type}\`${required}${defaultNote}`,
        ""
      );
      if (prop.description) {
        lines.push(prop.description, "");
      }
    }
  }
  if (detail.stories.length > 0) {
    lines.push("", "## Examples", "");
    for (const story of detail.stories) {
      lines.push(`### ${story.name}`);
      if (story.snippet) {
        lines.push("", "```tsx", story.snippet, "```");
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}
function formatComponentsJson(components) {
  return JSON.stringify({ components }, null, 2);
}
function formatComponentDetailJson(detail) {
  return JSON.stringify(detail, null, 2);
}
export {
  formatComponentDetail,
  formatComponentDetailJson,
  formatComponents,
  formatComponentsJson
};
//# sourceMappingURL=format.mjs.map
