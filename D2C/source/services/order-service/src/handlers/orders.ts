// Orders: list, view, move to the next status, and today's summary.
import type { Request, Response } from "express";
import { z } from "zod";
import { db } from "../db";
import { OrderStatus } from "../generated/prisma";

// Which statuses an order may move to from each status.
const NEXT_STATUSES: Record<OrderStatus, OrderStatus[]> = {
  NEW: ["PACKED", "CANCELLED"],
  PACKED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

const statusSchema = z.nativeEnum(OrderStatus, { message: "Unknown order status" });

// Reads the :id from the URL. Returns null when it isn't a number.
function readId(req: Request): number | null {
  const id = Number(req.params.id);
  return Number.isInteger(id) ? id : null;
}

// Midnight today in India (UTC+5:30), as a UTC date.
function startOfTodayInIndia(): Date {
  const indiaOffsetMs = 5.5 * 60 * 60 * 1000;
  const nowInIndia = new Date(Date.now() + indiaOffsetMs);
  nowInIndia.setUTCHours(0, 0, 0, 0);
  return new Date(nowInIndia.getTime() - indiaOffsetMs);
}

export async function listOrders(req: Request, res: Response) {
  let status: OrderStatus | undefined;
  if (req.query.status) {
    const parsed = statusSchema.safeParse(req.query.status);
    if (!parsed.success) {
      res.status(400).json({ error: "Unknown order status" });
      return;
    }
    status = parsed.data;
  }
  const orders = await db.order.findMany({
    where: status ? { status } : {},
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
}

// The order plus the statuses it can move to next, so the admin app knows which buttons to show.
export async function getOrder(req: Request, res: Response) {
  const id = readId(req);
  const order = id && (await db.order.findUnique({ where: { id }, include: { items: true } }));
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json({ ...order, nextStatuses: NEXT_STATUSES[order.status] });
}

export async function updateOrderStatus(req: Request, res: Response) {
  const id = readId(req);
  const input = z.object({ status: statusSchema }).safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: "Unknown order status" });
    return;
  }
  const order = id && (await db.order.findUnique({ where: { id } }));
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  const newStatus = input.data.status;
  if (!NEXT_STATUSES[order.status].includes(newStatus)) {
    res.status(409).json({ error: `An order that is ${order.status} can't be moved to ${newStatus}` });
    return;
  }

  // Only update if the status is still what we just read. If two people click
  // at the same time, the second one gets an error instead of skipping a step.
  const { count } = await db.order.updateMany({
    where: { id: order.id, status: order.status },
    data: { status: newStatus },
  });
  if (count === 0) {
    res.status(409).json({ error: "This order was just changed by someone else. Reload and try again." });
    return;
  }

  const updated = await db.order.findUniqueOrThrow({ where: { id: order.id }, include: { items: true } });
  res.json({ ...updated, nextStatuses: NEXT_STATUSES[updated.status] });
}

export async function getSummary(_req: Request, res: Response) {
  const today = { createdAt: { gte: startOfTodayInIndia() } };
  const [ordersToday, revenue, ordersToPack] = await Promise.all([
    db.order.count({ where: today }),
    db.order.aggregate({ where: { ...today, status: { not: "CANCELLED" } }, _sum: { totalPaise: true } }),
    db.order.count({ where: { status: "NEW" } }),
  ]);
  res.json({ ordersToday, revenueTodayPaise: revenue._sum.totalPaise ?? 0, ordersToPack });
}
