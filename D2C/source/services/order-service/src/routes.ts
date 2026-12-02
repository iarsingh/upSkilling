// URL → handler mapping for the order service.
import { Router } from "express";
import { getOrder, getSummary, listOrders, updateOrderStatus } from "./handlers/orders";

export const routes = Router();

routes.get("/orders", listOrders);
routes.get("/orders/summary", getSummary); // must come before /orders/:id
routes.get("/orders/:id", getOrder);
routes.patch("/orders/:id/status", updateOrderStatus);
