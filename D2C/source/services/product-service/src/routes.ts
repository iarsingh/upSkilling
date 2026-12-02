// URL → handler mapping for the product service.
import { Router } from "express";
import {
  createProduct,
  getProduct,
  listLowStock,
  listProducts,
  setProductActive,
  updateProduct,
} from "./handlers/products";

export const routes = Router();

routes.get("/products", listProducts);
routes.get("/products/low-stock", listLowStock); // must come before /products/:id
routes.get("/products/:id", getProduct);
routes.post("/products", createProduct);
routes.put("/products/:id", updateProduct);
routes.patch("/products/:id/active", setProductActive);
