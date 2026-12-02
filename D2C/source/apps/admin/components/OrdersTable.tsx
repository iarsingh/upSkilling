// Table of orders; clicking a row opens the order. Used by the dashboard and the orders page.
"use client";

import { useRouter } from "next/navigation";
import { formatDate, formatRupees } from "@/lib/format";
import type { Order } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function OrdersTable({ orders }: { orders: Order[] }) {
  const router = useRouter();

  if (orders.length === 0) return <div className="card muted">No orders here.</div>;

  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Customer</th>
            <th>Payment</th>
            <th className="number">Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="clickable" onClick={() => router.push(`/orders/${order.id}`)}>
              <td><strong>#{order.id}</strong></td>
              <td>{formatDate(order.createdAt)}</td>
              <td>{order.customerName}</td>
              <td>{order.paymentMethod === "COD" ? "Cash on delivery" : "Prepaid"}</td>
              <td className="number">{formatRupees(order.totalPaise)}</td>
              <td><StatusBadge status={order.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
