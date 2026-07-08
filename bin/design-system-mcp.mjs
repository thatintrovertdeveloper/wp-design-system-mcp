#!/usr/bin/env node
// import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createServer } from '@wordpress/design-system-mcp';

const transport = new StdioServerTransport();
const server = createServer();

await server.connect( transport );
