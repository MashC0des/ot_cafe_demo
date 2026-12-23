import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import {
  OrderStatus,
  computeOrderStats,
  readOrders,
  writeOrders,
} from "@/lib/orderStore";

export const dynamic = "force-dynamic";

const VALID_STATUSES: OrderStatus[] = [
  "Pending",
  "Brewing",
  "Ready",
  "Completed",
  "Cancelled",
];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminId = await getAuthenticatedAdmin();
  if (!adminId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const orders = readOrders();
    const index = orders.findIndex((o) => o.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    const current = orders[index];
    const nextStatus: OrderStatus = VALID_STATUSES.includes(body.status)
      ? body.status
      : current.status;
    const nextNotes =
      typeof body.notes === "string" ? body.notes.trim() : current.notes;

    const updated = {
      ...current,
      status: nextStatus,
      notes: nextNotes || undefined,
      updatedAt: new Date().toISOString(),
    };

    orders[index] = updated;
    writeOrders(orders);

    return NextResponse.json({
      order: updated,
      stats: computeOrderStats(orders),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to update order." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminId = await getAuthenticatedAdmin();
  if (!adminId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const orders = readOrders();
  const nextOrders = orders.filter((o) => o.id !== id);

  if (nextOrders.length === orders.length) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  writeOrders(nextOrders);
  return NextResponse.json({
    deleted: id,
    stats: computeOrderStats(nextOrders),
  });
}
