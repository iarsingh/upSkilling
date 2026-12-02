// Dashboard: today's numbers, the latest orders and products running low.
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OrdersTable } from "@/components/OrdersTable";
import { api } from "@/lib/api";
import { formatRupees } from "@/lib/format";
import type { LowStockVariant, Order, Summary } from "@/lib/types";

export default function DashboardPage() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [lowStock, setLowStock] = useState<LowStockVariant[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api<Summary>("/orders/summary"),
      api<Order[]>("/orders"),
      api<LowStockVariant[]>("/products/low-stock"),
    ])
      .then(([summaryData, orderData, lowStockData]) => {
        setSummary(summaryData);
        setOrders(orderData.slice(0, 5));
        setLowStock(lowStockData);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!summary) return <p className="muted">Loading…</p>;

  return (
    <>
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="card stat">
          <div className="muted">Orders today</div>
          <div className="value">{summary.ordersToday}</div>
        </div>
        <div className="card stat">
          <div className="muted">Revenue today</div>
          <div className="value">{formatRupees(summary.revenueTodayPaise)}</div>
        </div>
        <Link href="/orders" className="card stat">
          <div className="muted">Orders to pack</div>
          <div className="value">{summary.ordersToPack}</div>
        </Link>
      </div>

      <div className="dashboard-grid">
        <div>
          <div className="spread">
            <h2>Latest orders</h2>
            <Link href="/orders" className="muted">All orders →</Link>
          </div>
          <OrdersTable orders={orders} />
        </div>

        <div>
          <h2>Low stock</h2>
          <div className="table-box">
            {lowStock.length === 0 ? (
              <div className="card muted">All products have enough stock.</div>
            ) : (
              <table>
                <tbody>
                  {lowStock.map((variant) => (
                    <tr key={variant.id}>
                      <td>
                        <Link href={`/products/${variant.product.id}`}>{variant.product.name}</Link>
                        <div className="muted">{[variant.size, variant.color].filter(Boolean).join(" / ") || variant.sku}</div>
                      </td>
                      <td className="number">
                        {variant.stock === 0 ? <span className="badge CANCELLED">Sold out</span> : `${variant.stock} left`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
