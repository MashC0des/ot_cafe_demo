import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { MenuItem } from "@/data/cafeData";
import {
  MENU_CATEGORIES,
  createUniqueMenuId,
  readMenuItems,
  writeMenuItems,
} from "@/lib/menuStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = readMenuItems();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const adminId = await getAuthenticatedAdmin();
  if (!adminId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    const price = Math.round(Number(body.price));
    const category = MENU_CATEGORIES.includes(body.category)
      ? (body.category as MenuItem["category"])
      : "Coffee";
    const image = String(body.image ?? "/images/menu-cortado.jpg").trim() || "/images/menu-cortado.jpg";
    const isNew = Boolean(body.isNew);
    const featured = Boolean(body.featured);

    if (!name) {
      return NextResponse.json(
        { error: "Item name is required." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "Enter a valid price greater than 0." },
        { status: 400 }
      );
    }
    if (!description) {
      return NextResponse.json(
        { error: "Item description is required." },
        { status: 400 }
      );
    }

    const existing = readMenuItems();
    const newItem: MenuItem = {
      id: createUniqueMenuId(name, existing),
      name,
      category,
      price,
      description,
      image,
      isNew: isNew || undefined,
      featured: featured || undefined,
    };

    const nextItems = [newItem, ...existing];
    writeMenuItems(nextItems);

    return NextResponse.json({ item: newItem, items: nextItems }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid menu item payload." },
      { status: 400 }
    );
  }
}
