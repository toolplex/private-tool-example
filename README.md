# Product Catalog — ToolPlex Private Tool Example

A starter template for building custom tools on ToolPlex. Clone this repo, replace the mock data with your own, and publish to your organization's private registry.

See the full guide: [Build a Custom Tool](https://toolplex.ai/docs/guides/build-a-custom-tool)

## Setup

```bash
git clone https://github.com/toolplex/private-tool-example.git my-tool
cd my-tool
npm install
```

### Configure your scope

Replace `<YOUR_SCOPE_ID>` in `package.json` with your organization's Scope ID. Find it in the **Org Settings** panel in ToolPlex Desktop.

```json
{
  "name": "@tp-org-abc123def45/product-catalog"
}
```

## What's included

Three example tools that demonstrate common patterns:

### `search_products`

Search by name, SKU, or category.

```
> "Search for widgets"
WDG-001 — Standard Widget (Widgets) — $12.99 — 340 in stock
WDG-002 — Heavy-Duty Widget (Widgets) — $24.99 — 85 in stock
```

### `get_product`

Get full details for a single product by SKU.

```
> "Get details for GZM-001"
Micro Gizmo (GZM-001)
Category: Gizmos
Price: $7.50
Stock: 12 units — LOW STOCK
```

### `get_low_stock`

List products below their reorder point.

```
> "What needs restocking?"
3 product(s) need attention:
[OUT OF STOCK] SPR-001 — Copper Sprocket — 0/25 units
[LOW] GZM-001 — Micro Gizmo — 12/30 units
[LOW] WDG-002 — Heavy-Duty Widget — 85/50 units
```

## Customize

The mock data lives at the top of `src/index.ts`. Replace it with calls to your own systems:

- **REST API** — use `fetch` to call your internal services
- **Database** — query with `pg`, `mysql2`, `better-sqlite3`, or any driver
- **File** — read from CSV, JSON, or local files

For credentials, use environment variables — never hardcode secrets. Validate them at startup:

```typescript
const API_URL = process.env.MY_API_URL;
const API_TOKEN = process.env.MY_API_TOKEN;

if (!API_URL) throw new Error("MY_API_URL environment variable is required");
if (!API_TOKEN) throw new Error("MY_API_TOKEN environment variable is required");
```

Organization-level env vars set in **Org Settings** are automatically available to cloud tools at runtime.

## Customize display in ToolPlex

The `toolplex` key in `package.json` controls how your tool appears in search results:

```json
{
  "toolplex": {
    "server_name": "Product Catalog",
    "description": "Search products, check stock levels, and find items that need restocking.",
    "keywords": ["inventory", "products", "stock", "catalog"]
  }
}
```

All three fields are optional. If omitted, ToolPlex auto-generates them from your README.

## Build and test

```bash
npm run build
node dist/index.js
```

The server communicates over stdio — if it starts without errors, it's working.

## Publish

```bash
npm login --registry=YOUR_REGISTRY_URL
npm publish --registry=YOUR_REGISTRY_URL
```

Find your registry URL and credentials in the **Org Settings** panel in ToolPlex Desktop.

Your tool will appear in the **Private** tab of the Servers panel within about 30 minutes.

## Publishing updates

Bump the version and publish again:

```bash
npm version patch
npm publish --registry=YOUR_REGISTRY_URL
```

## Requirements

- Node.js 18+
- A ToolPlex organization (Admin or Owner)

## License

UNLICENSED — Private package
