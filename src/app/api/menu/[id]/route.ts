import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { MenuItem } from "@/data/cafeData";
import { MENU_CATEGORIES, readMenuItems, writeMenuItems } from "@/lib/menuStore";

export const dynamic = "force-dynamic";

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
    const items = readMenuItems();
    const idx = items.findIndex((m) => m.id === id);

    if (idx === -1) {
      return NextResponse.json({ error: "Menu item not found." }, { status: 404 });
    }

    const current = items[idx];
    const nextName =
      typeof body.name === "string" ? body.name.trim() : current.name;
    const nextDescription =
      typeof body.description === "string"
        ? body.description.trim()
        : current.description;
    const nextPrice =
      body.price !== undefined ? Math.round(Number(body.price)) : current.price;
    const nextCategory = MENU_CATEGORIES.includes(body.category)
      ? (body.category as MenuItem["category"])
      : current.category;
    const nextImage =
      typeof body.image === "string" && body.image.trim()
        ? body.image.trim()
        : current.image;
    const nextIsNew =
      typeof body.isNew === "boolean" ? body.isNew : Boolean(current.isNew);
    const nextFeatured =
      typeof body.featured === "boolean"
        ? body.featured
        : Boolean(current.featured);

    if (!nextName) {
      return NextResponse.json(
        { error: "Item name cannot be empty." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
      return NextResponse.json(
        { error: "Enter a valid price greater than 0." },
        { status: 400 }
      );
    }

    const updated: MenuItem = {
      ...current,
      name: nextName,
      category: nextCategory,
      price: nextPrice,
      description: nextDescription || current.description,
      image: nextImage,
      isNew: nextIsNew || undefined,
      featured: nextFeatured || undefined,
    };

    items[idx] = updated;
    writeMenuItems(items);

    return NextResponse.json({ item: updated, items });
  } catch {
    return NextResponse.json(
      { error: "Unable to update menu item." },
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
  const items = readMenuItems();
  const nextItems = items.filter((m) => m.id !== id);

  if (nextItems.length === items.length) {
    return NextResponse.json({ error: "Menu item not found." }, { status: 404 });
  }

  writeMenuItems(nextItems);
  return NextResponse.json({ deleted: id, items: nextItems });
}
