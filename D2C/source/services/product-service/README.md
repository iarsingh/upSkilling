# product-service

Products and their size/colour variants, with price and stock. Port **4002**, database `product_db`.
Prices are whole paise (₹499.50 = `49950`).

| Method | Path | What it does |
|---|---|---|
| GET | `/products?search=` | All products with variants, newest first. `search` matches the name. |
| GET | `/products/low-stock` | Variants with stock ≤ 5 on visible products, lowest stock first. |
| GET | `/products/:id` | One product with its variants. |
| POST | `/products` | Create a product: `{ name, description?, category?, imageUrl?, variants: [{ size?, color?, sku, pricePaise, stock }] }`. |
| PUT | `/products/:id` | Replace a product and its variants. Send variant `id` to update one; leave it out to add one; a variant missing from the list is deleted. |
| PATCH | `/products/:id/active` | `{ isActive }` hides or shows a product. Products are never hard-deleted. |

Setup: copy `.env.example` to `.env`, then `npm run db:setup`. The seed adds 6 sample LadyOra products.
