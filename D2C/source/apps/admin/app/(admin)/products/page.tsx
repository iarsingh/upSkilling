// Products page: all products with search; click one to edit it.
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatRupees } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Product[]>(`/products?search=${encodeURIComponent(search)}`)
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, [search]);

  return (
    <>
      <div className="spread">
        <h1>Products</h1>
        <div className="row">
          <input className="input" style={{ width: 220 }} placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
          <Link href="/products/new" className="button">Add product</Link>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      {!products ? (
        <p className="muted">Loading…</p>
      ) : products.length === 0 ? (
        <div className="card muted">No products found.</div>
      ) : (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th className="number">Price</th>
                <th className="number">Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const prices = product.variants.map((variant) => variant.pricePaise);
                const totalStock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);
                return (
                  <tr key={product.id} className="clickable" onClick={() => router.push(`/products/${product.id}`)}>
                    <td><strong>{product.name}</strong></td>
                    <td>{product.category}</td>
                    <td className="number">{formatRupees(Math.min(...prices))}</td>
                    <td className="number">{totalStock}</td>
                    <td>{product.isActive ? <span className="badge DELIVERED">Visible</span> : <span className="badge hidden">Hidden</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
