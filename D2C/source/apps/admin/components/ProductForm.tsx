// Form to add a product or edit one: details plus a table of variants (size, colour, price, stock).
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { rupeesToPaise } from "@/lib/format";
import type { Product } from "@/lib/types";

// A variant row as typed in the form. Price is in rupees here, converted to paise on save.
type VariantRow = { id?: number; size: string; color: string; sku: string; price: string; stock: string };

const emptyRow: VariantRow = { size: "", color: "", sku: "", price: "", stock: "0" };

function toRows(product: Product): VariantRow[] {
  return product.variants.map((v) => ({
    id: v.id,
    size: v.size,
    color: v.color,
    sku: v.sku,
    price: String(v.pricePaise / 100),
    stock: String(v.stock),
  }));
}

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? "");
  const [rows, setRows] = useState<VariantRow[]>(product ? toRows(product) : [emptyRow]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function updateRow(index: number, field: keyof VariantRow, value: string) {
    setRows(rows.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");

    const variants = rows.map((row) => ({
      id: row.id,
      size: row.size,
      color: row.color,
      sku: row.sku,
      pricePaise: rupeesToPaise(row.price),
      stock: Number(row.stock),
    }));
    if (variants.some((v) => !(v.pricePaise > 0) || !Number.isInteger(v.stock))) {
      setError("Every variant needs a price and a whole-number stock");
      return;
    }

    setSaving(true);
    try {
      const body = { name, category, description, imageUrl, variants };
      if (product) {
        const saved = await api<Product>(`/products/${product.id}`, { method: "PUT", body });
        // New variants now have ids; keep them so the next save updates instead of re-adding.
        setRows(toRows(saved));
        setMessage("Saved");
      } else {
        const created = await api<Product>("/products", { method: "POST", body });
        router.push(`/products/${created.id}`);
      }
    } catch (err) {
      setError((err as Error).message);
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="card">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <input id="category" className="input" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Kurta Sets" />
        </div>
        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea id="description" className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="imageUrl">Image URL</label>
          <input id="imageUrl" className="input" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://…" />
        </div>
      </div>

      <div className="spread" style={{ margin: "20px 0 10px" }}>
        <h2 style={{ margin: 0 }}>Variants</h2>
        <button type="button" className="button plain" onClick={() => setRows([...rows, emptyRow])}>Add variant</button>
      </div>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Size</th>
              <th>Colour</th>
              <th>SKU</th>
              <th>Price (₹)</th>
              <th>Stock</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td><input className="input" aria-label="Size" value={row.size} onChange={(e) => updateRow(index, "size", e.target.value)} /></td>
                <td><input className="input" aria-label="Colour" value={row.color} onChange={(e) => updateRow(index, "color", e.target.value)} /></td>
                <td><input className="input" aria-label="SKU" value={row.sku} onChange={(e) => updateRow(index, "sku", e.target.value)} required /></td>
                <td><input className="input" aria-label="Price" inputMode="decimal" value={row.price} onChange={(e) => updateRow(index, "price", e.target.value)} required /></td>
                <td><input className="input" aria-label="Stock" inputMode="numeric" value={row.stock} onChange={(e) => updateRow(index, "stock", e.target.value)} required /></td>
                <td>
                  {rows.length > 1 && (
                    <button type="button" className="button plain" onClick={() => setRows(rows.filter((_, i) => i !== index))}>Remove</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <div className="row" style={{ marginTop: 16 }}>
        <button className="button" disabled={saving}>{saving ? "Saving…" : product ? "Save changes" : "Add product"}</button>
      </div>
    </form>
  );
}
