// Products and their variants: list, view, create, edit, hide/show, low stock.
import type { Request, Response } from "express";
import { z } from "zod";
import { db } from "../db";
import { Prisma } from "../generated/prisma";

const LOW_STOCK_LIMIT = 5;

const variantSchema = z.object({
  id: z.number().int().optional(), // present when editing an existing variant
  size: z.string().trim().default(""),
  color: z.string().trim().default(""),
  sku: z.string().trim().min(1, "Each variant needs a SKU"),
  pricePaise: z.number().int().positive("Price must be more than 0"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
});

const productSchema = z.object({
  name: z.string().trim().min(1, "Product name is required"),
  description: z.string().trim().default(""),
  category: z.string().trim().default(""),
  imageUrl: z.string().trim().default(""),
  variants: z.array(variantSchema).min(1, "Add at least one variant"),
});

// Reads the :id from the URL. Returns null when it isn't a number.
function readId(req: Request): number | null {
  const id = Number(req.params.id);
  return Number.isInteger(id) ? id : null;
}

function isDuplicateSku(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export async function listProducts(req: Request, res: Response) {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const products = await db.product.findMany({
    where: search ? { name: { contains: search, mode: "insensitive" } } : {},
    include: { variants: { orderBy: { id: "asc" } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(products);
}

export async function getProduct(req: Request, res: Response) {
  const id = readId(req);
  const product = id && (await db.product.findUnique({ where: { id }, include: { variants: { orderBy: { id: "asc" } } } }));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(product);
}

export async function createProduct(req: Request, res: Response) {
  const input = productSchema.safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: input.error.issues[0].message });
    return;
  }

  const { variants, ...fields } = input.data;
  try {
    const product = await db.product.create({
      data: { ...fields, variants: { create: variants.map(({ id, ...variant }) => variant) } },
      include: { variants: true },
    });
    res.status(201).json(product);
  } catch (error) {
    if (!isDuplicateSku(error)) throw error;
    res.status(409).json({ error: "A variant with this SKU already exists" });
  }
}

// Replaces the product's fields and variants with what was sent:
// variants with an id are updated, new ones are created, missing ones are deleted.
export async function updateProduct(req: Request, res: Response) {
  const id = readId(req);
  const input = productSchema.safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: input.error.issues[0].message });
    return;
  }
  if (!id || !(await db.product.findUnique({ where: { id } }))) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const { variants, ...fields } = input.data;
  const keptIds = variants.flatMap((variant) => (variant.id ? [variant.id] : []));
  const ownIds = (await db.variant.findMany({ where: { productId: id }, select: { id: true } })).map((v) => v.id);
  if (keptIds.some((variantId) => !ownIds.includes(variantId))) {
    res.status(400).json({ error: "A variant in the list does not belong to this product" });
    return;
  }
  try {
    await db.$transaction(async (tx) => {
      await tx.product.update({ where: { id }, data: fields });
      await tx.variant.deleteMany({ where: { productId: id, id: { notIn: keptIds } } });
      for (const { id: variantId, ...variant } of variants) {
        if (variantId) await tx.variant.update({ where: { id: variantId, productId: id }, data: variant });
        else await tx.variant.create({ data: { ...variant, productId: id } });
      }
    });
  } catch (error) {
    if (!isDuplicateSku(error)) throw error;
    res.status(409).json({ error: "A variant with this SKU already exists" });
    return;
  }
  res.json(await db.product.findUnique({ where: { id }, include: { variants: { orderBy: { id: "asc" } } } }));
}

// Hidden products stay in the database (old orders may mention them), they just stop showing.
export async function setProductActive(req: Request, res: Response) {
  const id = readId(req);
  const input = z.object({ isActive: z.boolean() }).safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: "Send isActive as true or false" });
    return;
  }
  if (!id || !(await db.product.findUnique({ where: { id } }))) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(await db.product.update({ where: { id }, data: { isActive: input.data.isActive } }));
}

export async function listLowStock(_req: Request, res: Response) {
  const variants = await db.variant.findMany({
    where: { stock: { lte: LOW_STOCK_LIMIT }, product: { isActive: true } },
    include: { product: { select: { id: true, name: true } } },
    orderBy: { stock: "asc" },
  });
  res.json(variants);
}
