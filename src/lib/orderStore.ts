import fs from "fs";
import path from "path";

export type OrderStatus =
  | "Pending"
  | "Brewing"
  | "Ready"
  | "Completed"
  | "Cancelled";

export type OrderFulfillment =
  | "Curbside Takeaway"
  | "Car Window"
  | "At the Table";

export interface OrderItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
  addOns?: string[];
  addOnTotal?: number;
}

export interface CoffeeOrder {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  fulfillment: OrderFulfillment;
  pickupTime: string;
  tableOrCarNote?: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const SEED_ORDERS: CoffeeOrder[] = [
  {
    id: "seed-1001",
    orderCode: "SCH-1001",
    customerName: "Kavya Patel",
    customerPhone: "+91 98251 11223",
    fulfillment: "Curbside Takeaway",
    pickupTime: "ASAP (~10 mins)",
    notes: "Extra ice, green straw pls",
    items: [
      {
        id: "matcha-cloud",
        name: "Matcha Cloud",
        category: "Matcha",
        price: 200,
        quantity: 2,
        image: "/images/menu-matcha.jpg",
        addOns: ["Oat / Almond Milk"],
        addOnTotal: 50,
      },
      {
        id: "sourdough-schmuckwich",
        name: "The Sourdough Schmuckwich",
        category: "Snaccc?",
        price: 250,
        quantity: 1,
        image: "/images/menu-flatbread.jpg",
      },
    ],
    subtotal: 750,
    status: "Brewing",
    createdAt: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
  },
  {
    id: "seed-1002",
    orderCode: "SCH-1002",
    customerName: "Arjun Mehta",
    customerPhone: "+91 99090 44512",
    fulfillment: "Car Window",
    pickupTime: "10:30 AM",
    tableOrCarNote: "White Creta · GJ05",
    notes: "Call when outside Ashok Pan",
    items: [
      {
        id: "vietnamese",
        name: "Vietnamese",
        category: "Coffee",
        price: 160,
        quantity: 2,
        image: "/images/odd-redcup.jpg",
      },
      {
        id: "coffee-cloud",
        name: "Coffee Cloud",
        category: "House Specials",
        price: 248,
        quantity: 1,
        image: "/images/menu-yuzu.jpg",
      },
    ],
    subtotal: 568,
    status: "Pending",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: "seed-1003",
    orderCode: "SCH-1003",
    customerName: "Niharika Shah",
    customerPhone: "+91 98791 66700",
    fulfillment: "At the Table",
    pickupTime: "Now (Inside)",
    tableOrCarNote: "Table 3 · Near Sticky Wall",
    items: [
      {
        id: "popcorn-latte",
        name: "Popcorn Latte",
        category: "House Specials",
        price: 248,
        quantity: 1,
        image: "/images/menu-cortado.jpg",
        addOns: ["Cold Foam"],
        addOnTotal: 50,
      },
      {
        id: "double-chocolate-cookie",
        name: "Double Chocolate Cookie",
        category: "Desserts",
        price: 130,
        quantity: 1,
        image: "/images/menu-croissant.jpg",
      },
    ],
    subtotal: 428,
    status: "Ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
  },
  {
    id: "seed-1004",
    orderCode: "SCH-1004",
    customerName: "Rohan Desai",
    customerPhone: "+91 97120 33099",
    fulfillment: "Curbside Takeaway",
    pickupTime: "9:00 AM",
    items: [
      {
        id: "pookie-berry-matcha",
        name: "Strawberry / Pookie Berry Matcha",
        category: "Matcha",
        price: 260,
        quantity: 1,
        image: "/images/menu-matcha.jpg",
      },
      {
        id: "jalapeno-cheddar-bagel",
        name: "Jalapeno Cheddar Bagel",
        category: "Snaccc?",
        price: 200,
        quantity: 1,
        image: "/images/menu-croissant.jpg",
      },
    ],
    subtotal: 460,
    status: "Completed",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
  },
];

// Global in-memory fallback for serverless/read-only hosts (e.g. Vercel demo)
const globalForOrders = globalThis as typeof globalThis & {
  __schmucksOrdersMemory?: CoffeeOrder[];
};

function sortNewest(orders: CoffeeOrder[]): CoffeeOrder[] {
  return [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

function loadInitialOrders(): CoffeeOrder[] {
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return sortNewest(parsed);
    }
  } catch {
    // ignore read errors on serverless hosts
  }
  return sortNewest(SEED_ORDERS);
}

export function readOrders(): CoffeeOrder[] {
  // Always prefer local disk when writable/present, fall back to memory on Vercel
  if (!globalForOrders.__schmucksOrdersMemory) {
    globalForOrders.__schmucksOrdersMemory = loadInitialOrders();
  }
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Keep memory synced if local file was updated externally
        if (!process.env.VERCEL) {
          globalForOrders.__schmucksOrdersMemory = sortNewest(parsed);
        }
      }
    }
  } catch {
    // fall back to in-memory copy
  }
  return sortNewest(globalForOrders.__schmucksOrdersMemory);
}

export function writeOrders(orders: CoffeeOrder[]): void {
  const sorted = sortNewest(orders);
  globalForOrders.__schmucksOrdersMemory = sorted;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(sorted, null, 2), "utf-8");
  } catch {
    // Read-only filesystem (Vercel): safely stay in memory for live demo
  }
}

export function generateOrderCode(existing: CoffeeOrder[]): string {
  const maxNum = existing.reduce((max, order) => {
    const match = /SCH-(\d+)/.exec(order.orderCode);
    if (!match) return max;
    const num = parseInt(match[1], 10);
    return num > max ? num : max;
  }, 1000);
  return `SCH-${maxNum + 1}`;
}

export function computeOrderStats(orders: CoffeeOrder[]) {
  const active = orders.filter(
    (o) => o.status === "Pending" || o.status === "Brewing"
  ).length;
  const pending = orders.filter((o) => o.status === "Pending").length;
  const brewing = orders.filter((o) => o.status === "Brewing").length;
  const ready = orders.filter((o) => o.status === "Ready").length;
  const completed = orders.filter((o) => o.status === "Completed").length;
  const cancelled = orders.filter((o) => o.status === "Cancelled").length;
  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.subtotal, 0);

  return {
    total: orders.length,
    active,
    pending,
    brewing,
    ready,
    completed,
    cancelled,
    revenue,
  };
}
