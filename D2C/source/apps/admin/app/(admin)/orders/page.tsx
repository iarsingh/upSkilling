// Orders page: all orders, filtered by status with tabs.
"use client";

import { useEffect, useState } from "react";
import { OrdersTable } from "@/components/OrdersTable";
import { api } from "@/lib/api";
import { STATUS_LABELS } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const tabs: (OrderStatus | "ALL")[] = ["ALL", "NEW", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function OrdersPage() {
  const [tab, setTab] = useState<OrderStatus | "ALL">("ALL");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setOrders(null);
    api<Order[]>(tab === "ALL" ? "/orders" : `/orders?status=${tab}`)
      .then(setOrders)
      .catch((err) => setError(err.message));
  }, [tab]);

  return (
    <>
      <h1>Orders</h1>
      <div className="tabs">
        {tabs.map((name) => (
          <button key={name} className={tab === name ? "active" : ""} onClick={() => setTab(name)}>
            {name === "ALL" ? "All" : STATUS_LABELS[name]}
          </button>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
      {orders ? <OrdersTable orders={orders} /> : <p className="muted">Loading…</p>}
    </>
  );
}
