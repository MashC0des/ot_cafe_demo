import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import {
  CoffeeOrder,
  OrderFulfillment,
  OrderItem,
  computeOrderStats,
  generateOrderCode,
  readOrders,
  writeOrders,
} from "@/lib/orderStore";

export const dynamic = "force-dynamic";

const VALID_FULFILLMENTS: OrderFulfillment[] = [
  "Curbside Takeaway",
  "Car Window",
  "At the Table",
];

export async function GET() {
  const adminId = await getAuthenticatedAdmin();
  if (!adminId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = readOrders();
  const stats = computeOrderStats(orders);
  return NextResponse.json({ orders, stats });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const customerName = String(body.customerName ?? "").trim();
    const customerPhone = String(body.customerPhone ?? "").trim();
    const pickupTime = String(body.pickupTime ?? "ASAP (~10 mins)").trim();
    const tableOrCarNote = String(body.tableOrCarNote ?? "").trim();
    const notes = String(body.notes ?? "").trim();
    const fulfillment: OrderFulfillment = VALID_FULFILLMENTS.includes(
      body.fulfillment
    )
      ? body.fulfillment
      : "Curbside Takeaway";

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Customer name and phone number are required." },
        { status: 400 }
      );
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Add at least one item to place an order." },
        { status: 400 }
      );
    }

    const items: OrderItem[] = rawItems.map((entry: Partial<OrderItem>) => {
      const price = Math.max(0, Number(entry.price) || 0);
      const quantity = Math.max(1, Math.round(Number(entry.quantity) || 1));
      const addOns = Array.isArray(entry.addOns)
        ? entry.addOns.map((a) => String(a))
        : [];
      const addOnTotal = Math.max(0, Number(entry.addOnTotal) || 0);
      return {
        id: String(entry.id ?? "item"),
        name: String(entry.name ?? "Coffee Item"),
        category: String(entry.category ?? "Coffee"),
        price,
        quantity,
        image: entry.image ? String(entry.image) : undefined,
        addOns: addOns.length > 0 ? addOns : undefined,
        addOnTotal: addOnTotal > 0 ? addOnTotal : undefined,
      };
    });

    const subtotal = items.reduce(
      (sum, item) => sum + (item.price + (item.addOnTotal ?? 0)) * item.quantity,
      0
    );

    const existing = readOrders();
    const now = new Date().toISOString();
    const newOrder: CoffeeOrder = {
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      orderCode: generateOrderCode(existing),
      customerName,
      customerPhone,
      fulfillment,
      pickupTime,
      tableOrCarNote: tableOrCarNote || undefined,
      notes: notes || undefined,
      items,
      subtotal,
      status: "Pending",
      createdAt: now,
      updatedAt: now,
    };

    const nextOrders = [newOrder, ...existing];
    writeOrders(nextOrders);

    return NextResponse.json(
      { order: newOrder, stats: computeOrderStats(nextOrders) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid order request payload." },
      { status: 400 }
    );
  }
}
