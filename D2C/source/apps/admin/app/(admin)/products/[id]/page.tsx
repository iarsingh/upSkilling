// Edit a product, or hide/show it in the store.
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductForm } from "@/components/ProductForm";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Product>(`/products/${id}`).then(setProduct).catch((err) => setError(err.message));
  }, [id]);

  async function toggleVisible() {
    if (!product) return;
    try {
      const updated = await api<Product>(`/products/${id}/active`, { method: "PATCH", body: { isActive: !product.isActive } });
      setProduct({ ...product, isActive: updated.isActive });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (!product) return error ? <p className="error">{error}</p> : <p className="muted">Loading…</p>;

  return (
    <>
      <Link href="/products" className="muted">← Products</Link>
      <div className="spread" style={{ margin: "8px 0 16px" }}>
        <div className="row">
          <h1 style={{ margin: 0 }}>{product.name}</h1>
          {product.isActive ? <span className="badge DELIVERED">Visible</span> : <span className="badge hidden">Hidden</span>}
        </div>
        <button className="button plain" onClick={toggleVisible}>{product.isActive ? "Hide from store" : "Show in store"}</button>
      </div>
      {error && <p className="error">{error}</p>}
      {/* key: rebuild the form if a different product loads */}
      <ProductForm key={product.id} product={product} />
    </>
  );
}
