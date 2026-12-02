// Adds sample orders when there are none, so the admin app has something to show
// until the storefront exists. Orders are spread over the last few days.
import { db } from "../src/db";
import type { OrderStatus, PaymentMethod } from "../src/generated/prisma";

type SampleOrder = {
  customerName: string;
  customerPhone: string;
  address: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  daysAgo: number;
  items: { productName: string; variantLabel?: string; quantity: number; pricePaise: number }[];
};

const orders: SampleOrder[] = [
  { customerName: "Priya Sharma", customerPhone: "+919812345670", address: "12, MG Road, Indore, MP 452001", paymentMethod: "COD", status: "NEW", daysAgo: 0, items: [{ productName: "Maroon Gota Patti Anarkali Set", variantLabel: "M / Maroon", quantity: 1, pricePaise: 189900 }] },
  { customerName: "Ananya Iyer", customerPhone: "+919845012345", address: "45, 3rd Cross, Jayanagar, Bengaluru, KA 560011", paymentMethod: "PREPAID", status: "NEW", daysAgo: 0, items: [{ productName: "Banarasi Silk Dupatta", variantLabel: "Rani Pink", quantity: 2, pricePaise: 64900 }] },
  { customerName: "Neha Gupta", customerPhone: "+919911223344", address: "B-14, Lajpat Nagar II, New Delhi, DL 110024", paymentMethod: "COD", status: "NEW", daysAgo: 0, items: [{ productName: "Oxidised Silver Jhumka", quantity: 1, pricePaise: 34900 }, { productName: "Mustard Block-Print Kurta", variantLabel: "M / Mustard", quantity: 1, pricePaise: 79900 }] },
  { customerName: "Kavya Reddy", customerPhone: "+919701234567", address: "Plot 22, Jubilee Hills, Hyderabad, TS 500033", paymentMethod: "PREPAID", status: "PACKED", daysAgo: 1, items: [{ productName: "Chanderi Co-ord Set", variantLabel: "M / Powder Blue", quantity: 1, pricePaise: 149900 }] },
  { customerName: "Sneha Patil", customerPhone: "+919822334455", address: "Flat 302, Kothrud, Pune, MH 411038", paymentMethod: "COD", status: "PACKED", daysAgo: 1, items: [{ productName: "Bandhani Georgette Saree", variantLabel: "Red", quantity: 1, pricePaise: 219900 }] },
  { customerName: "Ritu Verma", customerPhone: "+919415566778", address: "17, Hazratganj, Lucknow, UP 226001", paymentMethod: "COD", status: "NEW", daysAgo: 1, items: [{ productName: "Mustard Block-Print Kurta", variantLabel: "M / Mustard", quantity: 2, pricePaise: 79900 }] },
  { customerName: "Meera Nair", customerPhone: "+919847001122", address: "TC 9/12, Vazhuthacaud, Thiruvananthapuram, KL 695014", paymentMethod: "PREPAID", status: "SHIPPED", daysAgo: 2, items: [{ productName: "Maroon Gota Patti Anarkali Set", variantLabel: "S / Maroon", quantity: 1, pricePaise: 189900 }] },
  { customerName: "Pooja Singh", customerPhone: "+919334455667", address: "Boring Road, Patna, BR 800001", paymentMethod: "COD", status: "SHIPPED", daysAgo: 2, items: [{ productName: "Oxidised Silver Jhumka", quantity: 3, pricePaise: 34900 }] },
  { customerName: "Aditi Joshi", customerPhone: "+919426778899", address: "8, CG Road, Ahmedabad, GJ 380009", paymentMethod: "PREPAID", status: "DELIVERED", daysAgo: 3, items: [{ productName: "Banarasi Silk Dupatta", variantLabel: "Bottle Green", quantity: 1, pricePaise: 64900 }] },
  { customerName: "Shreya Das", customerPhone: "+919830112233", address: "21, Salt Lake Sector V, Kolkata, WB 700091", paymentMethod: "COD", status: "DELIVERED", daysAgo: 3, items: [{ productName: "Chanderi Co-ord Set", variantLabel: "L / Powder Blue", quantity: 1, pricePaise: 149900 }] },
  { customerName: "Fatima Khan", customerPhone: "+919829445566", address: "C-Scheme, Jaipur, RJ 302001", paymentMethod: "COD", status: "CANCELLED", daysAgo: 4, items: [{ productName: "Bandhani Georgette Saree", variantLabel: "Red", quantity: 1, pricePaise: 219900 }] },
  { customerName: "Divya Menon", customerPhone: "+919884556677", address: "Anna Nagar West, Chennai, TN 600040", paymentMethod: "PREPAID", status: "DELIVERED", daysAgo: 4, items: [{ productName: "Mustard Block-Print Kurta", variantLabel: "M / Mustard", quantity: 1, pricePaise: 79900 }, { productName: "Oxidised Silver Jhumka", quantity: 1, pricePaise: 34900 }] },
  { customerName: "Simran Kaur", customerPhone: "+919815667788", address: "Model Town, Ludhiana, PB 141002", paymentMethod: "COD", status: "DELIVERED", daysAgo: 5, items: [{ productName: "Maroon Gota Patti Anarkali Set", variantLabel: "L / Maroon", quantity: 1, pricePaise: 189900 }] },
  { customerName: "Nisha Bhatt", customerPhone: "+919412778899", address: "Rajpur Road, Dehradun, UK 248001", paymentMethod: "PREPAID", status: "CANCELLED", daysAgo: 5, items: [{ productName: "Banarasi Silk Dupatta", variantLabel: "Rani Pink", quantity: 1, pricePaise: 64900 }] },
  { customerName: "Lakshmi Rao", customerPhone: "+919886990011", address: "Indiranagar, Bengaluru, KA 560038", paymentMethod: "COD", status: "SHIPPED", daysAgo: 6, items: [{ productName: "Chanderi Co-ord Set", variantLabel: "M / Powder Blue", quantity: 1, pricePaise: 149900 }] },
];

async function main() {
  if ((await db.order.count()) > 0) {
    console.log("Orders already exist, skipping seed");
    return;
  }
  // Oldest first, so order numbers go up with time.
  for (const { daysAgo, items, ...order } of [...orders].sort((a, b) => b.daysAgo - a.daysAgo)) {
    const totalPaise = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
    await db.order.create({ data: { ...order, totalPaise, createdAt, items: { create: items } } });
  }
  console.log(`Added ${orders.length} orders`);
}

main().finally(() => db.$disconnect());
