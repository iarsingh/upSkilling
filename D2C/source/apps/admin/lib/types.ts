// Shapes of the data the gateway returns. Money is in whole paise.

export type Variant = {
  id: number;
  size: string;
  color: string;
  sku: string;
  pricePaise: number;
  stock: number;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  isActive: boolean;
  variants: Variant[];
};

export type LowStockVariant = Variant & { product: { id: number; name: string } };

export type OrderStatus = "NEW" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export type Order = {
  id: number;
  customerName: string;
  customerPhone: string;
  address: string;
  paymentMethod: "COD" | "PREPAID";
  status: OrderStatus;
  totalPaise: number;
  createdAt: string;
  items: { id: number; productName: string; variantLabel: string; quantity: number; pricePaise: number }[];
  nextStatuses?: OrderStatus[]; // only on a single order
};

export type Summary = {
  ordersToday: number;
  revenueTodayPaise: number;
  ordersToPack: number;
};
