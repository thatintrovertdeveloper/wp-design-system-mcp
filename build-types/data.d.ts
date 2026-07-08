import type { Component, ComponentDetail } from './types';
/**
 * Clear cached data. Intended for testing.
 */
export declare function resetCache(): void;
/**
 * Get all components from allowed packages.
 *
 * @return Parsed component list.
 */
export declare function getComponents(): Promise<Component[]>;
/**
 * Get detailed documentation for a single component by name.
 *
 * @param name - The component name (case-insensitive).
 * @return The component detail, or null if not found.
 */
export declare function getComponentDetail(name: string): Promise<ComponentDetail | null>;
/**
 * Get the design tokens reference document as markdown.
 *
 * @return The tokens markdown content.
 */
export declare function getDesignTokens(): Promise<{
    content: string;
}>;
//# sourceMappingURL=data.d.ts.map