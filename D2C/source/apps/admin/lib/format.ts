// Turning stored values into text people read, and back.

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2 });

// 189900 → "₹1,899"
export function formatRupees(paise: number): string {
  return rupees.format(paise / 100);
}

// "1899.50" → 189950. Returns NaN when the text isn't a number.
export function rupeesToPaise(text: string): number {
  return Math.round(Number(text) * 100);
}

// ISO date → "29 Oct, 7:33 pm" in Indian time.
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

export const STATUS_LABELS = {
  NEW: "New",
  PACKED: "Packed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
} as const;
