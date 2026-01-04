# Calculator MCP Server

Example ToolPlex private tool: A simple calculator MCP server that provides basic arithmetic operations.

## IMPORTANT (Remove this section before publishing)

* This repository is a simple demonstration of a Model Context Protocol server that can be customized and published to the ToolPlex private tool registry.
* Private tools are accessible only to individual ToolPlex Pro users, and
  organization users.
* Replace all instances of `<YOUR_SCOPE_ID>` in this README and
in the package.json with your real scope ID before publishing to registry.toolplex.ai.
* Find your scope ID: https://toolplex.ai/docs/features/private-tools.

## Installation

```bash
npx @<YOUR_ORG_SCOPE_ID>/calculator@latest
```

Using `@latest` ensures you always get the newest version.

## Tools

### `add`
Adds two numbers together.

**Parameters:**
- `a` (number, required): First number
- `b` (number, required): Second number

**Example:**
```json
{ "a": 5, "b": 3 }
```
**Result:** `5 + 3 = 8`

### `subtract`
Subtracts the second number from the first.

**Parameters:**
- `a` (number, required): First number
- `b` (number, required): Second number to subtract

**Example:**
```json
{ "a": 10, "b": 4 }
```
**Result:** `10 - 4 = 6`

### `multiply`
Multiplies two numbers together.

**Parameters:**
- `a` (number, required): First number
- `b` (number, required): Second number

**Example:**
```json
{ "a": 6, "b": 7 }
```
**Result:** `6 × 7 = 42`

### `divide`
Divides the first number by the second.

**Parameters:**
- `a` (number, required): Dividend (number to be divided)
- `b` (number, required): Divisor (number to divide by)

**Example:**
```json
{ "a": 20, "b": 4 }
```
**Result:** `20 ÷ 4 = 5`

**Note:** Division by zero returns an error.

## MCP Configuration

Add to your MCP client config:

```json
{
  "mcpServers": {
    "calculator": {
      "command": "npx",
      "args": ["@<YOUR_ORG_SCOPE_ID>/calculator@latest"]
    }
  }
}
```

## Requirements

- Node.js 18+

## License

UNLICENSED - Private package
