// Which public path goes to which service.
// Each service owns its URL prefix, so the gateway only removes "/api":
// /api/products/7 → product-service /products/7.
import type { Response } from "express";
import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const services = [
  { name: "auth", prefix: "/api/auth", url: process.env.AUTH_SERVICE_URL },
  { name: "product", prefix: "/api/products", url: process.env.PRODUCT_SERVICE_URL },
  { name: "order", prefix: "/api/orders", url: process.env.ORDER_SERVICE_URL },
];

export const routes = Router();

for (const service of services) {
  if (!service.url) throw new Error(`The ${service.name} service URL is missing in .env`);

  routes.use(
    createProxyMiddleware({
      target: service.url,
      pathFilter: service.prefix,
      pathRewrite: { "^/api": "" },
      on: {
        error: (_error, _req, res) => {
          (res as Response).status(502).json({ error: `The ${service.name} service is not responding` });
        },
      },
    }),
  );
}
