import type { Component, ComponentDetail, ComponentProp, ManifestComponent } from './types';
/**
 * Derive the npm package name from the story file path.
 *
 * Manifest paths look like `../packages/<dir>/src/.../index.story.tsx`. We
 * extract `<dir>` and prepend the `@wordpress/` npm namespace. Curation of
 * which components appear in the manifest is handled upstream via Storybook
 * tags, so this only needs to recognize package-shaped paths.
 *
 * @param storyPath - The story file path from the manifest.
 * @return The npm package name, or null for paths outside `packages/*`.
 */
export declare function packageNameFromPath(storyPath: string): string | null;
/**
 * Parse props from a component's `reactComponentMeta` data, filtering out
 * deprecated and ignored props.
 *
 * @param rawProps - The component meta props record.
 * @return Parsed props with deprecated entries removed.
 */
export declare function parseProps(rawProps: Record<string, {
    required?: boolean;
    type?: {
        name: string;
        raw?: string;
    };
    description?: string;
    defaultValue?: {
        value: string;
    } | null;
}>): ComponentProp[];
/**
 * Parse manifest components into a flat list sorted alphabetically by name.
 * When a component is defined across multiple story files (e.g. a companion
 * file documenting a specific aspect), it is collapsed to a single entry keyed
 * by its canonical name and package.
 *
 * @param components - The manifest components record.
 * @return Flat list of components derived from the manifest.
 */
export declare function parseComponents(components: Record<string, ManifestComponent>): Component[];
/**
 * Find a single component by name (case-insensitive) and return its full
 * detail including props and stories. When a component is spread across
 * multiple story files, stories from every contributing file are collected
 * in manifest order. Descriptions and props are also authored on the component
 * itself, so in principle they should be identical across story files; in
 * practice one file may omit them, so we prefer any non-empty value found.
 *
 * @param components - The manifest components record.
 * @param name       - The component name to look up.
 * @return The component detail, or null if not found.
 */
export declare function parseComponentDetail(components: Record<string, ManifestComponent>, name: string): ComponentDetail | null;
//# sourceMappingURL=parse-components.d.ts.map