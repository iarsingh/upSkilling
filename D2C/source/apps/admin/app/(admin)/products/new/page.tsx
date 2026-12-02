// Add a new product.
import Link from "next/link";
import { ProductForm } from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <>
      <Link href="/products" className="muted">← Products</Link>
      <h1 style={{ marginTop: 8 }}>Add product</h1>
      <ProductForm />
    </>
  );
}
