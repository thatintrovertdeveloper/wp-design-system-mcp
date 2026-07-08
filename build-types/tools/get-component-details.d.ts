import type { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';
declare const inputSchema: z.ZodObject<{
    name: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
}, z.core.$strip>;
export declare function handler({ name }: z.infer<typeof inputSchema>): Promise<{
    content: {
        type: 'text';
        text: string;
    }[];
    isError: boolean;
} | {
    isError?: undefined;
    content: {
        type: 'text';
        text: string;
    }[];
}>;
/**
 * Register the get_component_details tool.
 *
 * @param server - The MCP server instance.
 */
export declare function register(server: McpServer): void;
export {};
//# sourceMappingURL=get-component-details.d.ts.map