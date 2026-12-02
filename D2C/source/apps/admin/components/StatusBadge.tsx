// Coloured label for an order status.
import { STATUS_LABELS } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`badge ${status}`}>{STATUS_LABELS[status]}</span>;
}
