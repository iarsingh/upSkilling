// One order: customer, items, and buttons to move it to its next status.
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { api } from "@/lib/api";
import { formatDate, formatRupees, STATUS_LABELS } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<Order>(`/orders/${id}`).then(setOrder).catch((err) => setError(err.message));
  }, [id]);

  async function changeStatus(status: OrderStatus) {
    if (status === "CANCELLED" && !confirm("Cancel this order?")) return;
    setSaving(true);
    setError("");
    try {
      setOrder(await api<Order>(`/orders/${id}/status`, { method: "PATCH", body: { status } }));
    } catch (err) {
      setError((err as Error).message);
    }
    setSaving(false);
  }

  if (!order) return error ? <p className="error">{error}</p> : <p className="muted">Loading…</p>;

  return (
    <>
      <Link href="/orders" className="muted">← Orders</Link>
      <div className="spread" style={{ margin: "8px 0 16px" }}>
        <div className="row">
          <h1 style={{ margin: 0 }}>Order #{order.id}</h1>
          <StatusBadge status={order.status} />
        </div>
        <div className="row">
          {order.nextStatuses?.map((status) =>
            status === "CANCELLED" ? (
              <button key={status} className="button danger" disabled={saving} onClick={() => changeStatus(status)}>
                Cancel order
              </button>
            ) : (
              <button key={status} className="button" disabled={saving} onClick={() => changeStatus(status)}>
                Mark as {STATUS_LABELS[status].toLowerCase()}
              </button>
            ),
          )}
        </div>
      </div>
      {error && <p className="error">{error}</p>}

      <div className="grid">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th className="number">Qty</th>
                <th className="number">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.productName}
                    {item.variantLabel && <div className="muted">{item.variantLabel}</div>}
                  </td>
                  <td className="number">{item.quantity}</td>
                  <td className="number">{formatRupees(item.pricePaise * item.quantity)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={2}><strong>Total</strong></td>
                <td className="number"><strong>{formatRupees(order.totalPaise)}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Customer</h2>
          <p>
            <strong>{order.customerName}</strong>
            <br />
            {order.customerPhone}
            <br />
            {order.address}
          </p>
          <p className="muted">
            Placed {formatDate(order.createdAt)} · {order.paymentMethod === "COD" ? "Cash on delivery" : "Prepaid"}
          </p>
        </div>
      </div>
    </>
  );
}
