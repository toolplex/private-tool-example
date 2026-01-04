#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  {
    name: "calculator",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define calculator tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "add",
        description: "Adds two numbers together",
        inputSchema: {
          type: "object",
          properties: {
            a: { type: "number", description: "First number" },
            b: { type: "number", description: "Second number" },
          },
          required: ["a", "b"],
        },
      },
      {
        name: "subtract",
        description: "Subtracts the second number from the first",
        inputSchema: {
          type: "object",
          properties: {
            a: { type: "number", description: "First number" },
            b: { type: "number", description: "Second number to subtract" },
          },
          required: ["a", "b"],
        },
      },
      {
        name: "multiply",
        description: "Multiplies two numbers together",
        inputSchema: {
          type: "object",
          properties: {
            a: { type: "number", description: "First number" },
            b: { type: "number", description: "Second number" },
          },
          required: ["a", "b"],
        },
      },
      {
        name: "divide",
        description: "Divides the first number by the second",
        inputSchema: {
          type: "object",
          properties: {
            a: { type: "number", description: "Dividend (number to be divided)" },
            b: { type: "number", description: "Divisor (number to divide by)" },
          },
          required: ["a", "b"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const { a, b } = args as { a: number; b: number };

  let result: number;
  let operation: string;

  switch (name) {
    case "add":
      result = a + b;
      operation = `${a} + ${b}`;
      break;
    case "subtract":
      result = a - b;
      operation = `${a} - ${b}`;
      break;
    case "multiply":
      result = a * b;
      operation = `${a} × ${b}`;
      break;
    case "divide":
      if (b === 0) {
        return {
          content: [{ type: "text", text: "Error: Cannot divide by zero" }],
          isError: true,
        };
      }
      result = a / b;
      operation = `${a} ÷ ${b}`;
      break;
    default:
      throw new Error(`Unknown tool: ${name}`);
  }

  return {
    content: [{ type: "text", text: `${operation} = ${result}` }],
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Calculator MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
