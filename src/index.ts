#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// =============================================================================
// Product catalog data
//
// Replace this with your own data source — a REST API, database, CSV file, etc.
// This mock data is here so the tool works out of the box.
// =============================================================================

interface Product {
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorderPoint: number;
  description: string;
}

const products: Product[] = [
  {
    sku: "WDG-001",
    name: "Standard Widget",
    category: "Widgets",
    price: 12.99,
    stock: 340,
    reorderPoint: 100,
    description: "General-purpose widget, fits most assemblies.",
  },
  {
    sku: "WDG-002",
    name: "Heavy-Duty Widget",
    category: "Widgets",
    price: 24.99,
    stock: 85,
    reorderPoint: 50,
    description: "Reinforced widget for high-stress applications.",
  },
  {
    sku: "GZM-001",
    name: "Micro Gizmo",
    category: "Gizmos",
    price: 7.5,
    stock: 12,
    reorderPoint: 30,
    description: "Compact gizmo for precision work.",
  },
  {
    sku: "GZM-002",
    name: "Mega Gizmo",
    category: "Gizmos",
    price: 45.0,
    stock: 200,
    reorderPoint: 40,
    description: "Full-size gizmo with extended capability.",
  },
  {
    sku: "SPR-001",
    name: "Copper Sprocket",
    category: "Sprockets",
    price: 8.75,
    stock: 0,
    reorderPoint: 25,
    description: "Standard copper sprocket, 12mm bore.",
  },
  {
    sku: "SPR-002",
    name: "Titanium Sprocket",
    category: "Sprockets",
    price: 34.5,
    stock: 48,
    reorderPoint: 20,
    description: "Lightweight sprocket for high-RPM use.",
  },
];

// =============================================================================
// MCP Server
// =============================================================================

const server = new McpServer({
  name: "product-catalog",
  version: "1.0.0",
});

// Tool: Search products by name, SKU, or category
server.registerTool(
  "search_products",
  {
    description: "Search the product catalog by name, SKU, or category",
    inputSchema: {
      query: z.string().describe("Search term (matches name, SKU, or category)"),
    },
  },
  async ({ query }) => {
    const q = query.toLowerCase();
    const matches = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      return {
        content: [{ type: "text" as const, text: `No products found for "${query}".` }],
      };
    }

    const lines = matches.map(
      (p) => `${p.sku} — ${p.name} (${p.category}) — $${p.price.toFixed(2)} — ${p.stock} in stock`
    );

    return {
      content: [{ type: "text" as const, text: lines.join("\n") }],
    };
  }
);

// Tool: Get full details for a single product
server.registerTool(
  "get_product",
  {
    description: "Get full details for a product by SKU",
    inputSchema: {
      sku: z.string().describe("Product SKU (e.g. WDG-001)"),
    },
  },
  async ({ sku }) => {
    const product = products.find((p) => p.sku.toUpperCase() === sku.toUpperCase());

    if (!product) {
      return {
        content: [{ type: "text" as const, text: `No product found with SKU "${sku}".` }],
      };
    }

    const status =
      product.stock === 0
        ? "OUT OF STOCK"
        : product.stock < product.reorderPoint
          ? "LOW STOCK"
          : "In Stock";

    const text = [
      `${product.name} (${product.sku})`,
      `Category: ${product.category}`,
      `Price: $${product.price.toFixed(2)}`,
      `Stock: ${product.stock} units — ${status}`,
      `Reorder Point: ${product.reorderPoint}`,
      `Description: ${product.description}`,
    ].join("\n");

    return {
      content: [{ type: "text" as const, text }],
    };
  }
);

// Tool: List products that need restocking
server.registerTool(
  "get_low_stock",
  {
    description: "List products that are below their reorder point or out of stock",
  },
  async () => {
    const lowStock = products.filter((p) => p.stock <= p.reorderPoint);

    if (lowStock.length === 0) {
      return {
        content: [{ type: "text" as const, text: "All products are above reorder levels." }],
      };
    }

    const lines = lowStock.map((p) => {
      const tag = p.stock === 0 ? "[OUT OF STOCK]" : "[LOW]";
      return `${tag} ${p.sku} — ${p.name} — ${p.stock}/${p.reorderPoint} units`;
    });

    return {
      content: [
        {
          type: "text" as const,
          text: `${lowStock.length} product(s) need attention:\n\n${lines.join("\n")}`,
        },
      ],
    };
  }
);

// =============================================================================
// Start server
// =============================================================================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
