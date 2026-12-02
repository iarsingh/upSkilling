// Adds sample LadyOra products when the catalogue is empty.
import { db } from "../src/db";

const products = [
  {
    name: "Maroon Gota Patti Anarkali Set",
    description: "Flared rayon anarkali with matching pants and chiffon dupatta.",
    category: "Kurta Sets",
    variants: [
      { size: "S", color: "Maroon", sku: "LO-ANK-MR-S", pricePaise: 189900, stock: 6 },
      { size: "M", color: "Maroon", sku: "LO-ANK-MR-M", pricePaise: 189900, stock: 8 },
      { size: "L", color: "Maroon", sku: "LO-ANK-MR-L", pricePaise: 189900, stock: 2 },
    ],
  },
  {
    name: "Mustard Block-Print Kurta",
    description: "Pure cotton straight kurta with hand block print.",
    category: "Kurtas",
    variants: [
      { size: "M", color: "Mustard", sku: "LO-KRT-MU-M", pricePaise: 79900, stock: 12 },
      { size: "L", color: "Mustard", sku: "LO-KRT-MU-L", pricePaise: 79900, stock: 0 },
    ],
  },
  {
    name: "Banarasi Silk Dupatta",
    description: "Zari-woven art silk dupatta, 2.25 m.",
    category: "Dupattas",
    variants: [
      { color: "Rani Pink", sku: "LO-DUP-PK", pricePaise: 64900, stock: 15 },
      { color: "Bottle Green", sku: "LO-DUP-GR", pricePaise: 64900, stock: 4 },
    ],
  },
  {
    name: "Chanderi Co-ord Set",
    description: "Chanderi kurta with straight pants.",
    category: "Kurta Sets",
    variants: [
      { size: "M", color: "Powder Blue", sku: "LO-COR-M", pricePaise: 149900, stock: 6 },
      { size: "L", color: "Powder Blue", sku: "LO-COR-L", pricePaise: 149900, stock: 3 },
    ],
  },
  {
    name: "Bandhani Georgette Saree",
    description: "Georgette saree with unstitched blouse piece.",
    category: "Sarees",
    variants: [{ color: "Red", sku: "LO-SAR-RD", pricePaise: 219900, stock: 5 }],
  },
  {
    name: "Oxidised Silver Jhumka",
    description: "Lightweight oxidised jhumkas.",
    category: "Jewellery",
    variants: [{ sku: "LO-JWL-JHM", pricePaise: 34900, stock: 25 }],
  },
];

async function main() {
  if ((await db.product.count()) > 0) {
    console.log("Products already exist, skipping seed");
    return;
  }
  for (const { variants, ...fields } of products) {
    await db.product.create({ data: { ...fields, variants: { create: variants } } });
  }
  console.log(`Added ${products.length} products`);
}

main().finally(() => db.$disconnect());
