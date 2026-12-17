"use client";

import { useState } from "react";
import Image from "next/image";
import { MENU_ITEMS, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";

const CATEGORIES: Array<"All" | MenuItem["category"]> = [
  "All",
  "Black & Manual Brews",
  "Milk & Remixed",
  "Matcha & Kombucha",
  "100% Veg Kitchen",
  "Shop the Odd Side",
];

export default function OrderPage() {
  const [activeCat, setActiveCat] = useState<"All" | MenuItem["category"]>("All");
  const { addItem, totalItems, openDrawer, subtotal } = useCart();

  const filtered =
    activeCat === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCat);

  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
              All-Vegetarian Kitchen &amp; Slow Bar
            </p>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#111111]">
              Beverage &amp; Food Menu
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#555555]">
              5% GST applicable on all items. Ask our baristas for oat, almond,
              or distilled milk (+₹60), jaggery or honey (+₹50), or double
              caffeine (+₹120).
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="h-11 self-start bg-[#B51A1A] px-6 text-[13px] font-medium tabular-nums text-white hover:bg-[#111111] transition-colors cursor-pointer"
            >
              Order ({totalItems}) · ₹{subtotal}
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-6 border-b border-black/10 pb-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`pb-1 text-xs font-medium transition-colors cursor-pointer ${
                activeCat === cat
                  ? "border-b-2 border-[#B51A1A] text-[#B51A1A]"
                  : "text-[#666666] hover:text-[#111111]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Unbadged Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((item) => (
            <article key={item.id} className="group flex flex-col justify-between">
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEEF1]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h2 className="text-lg font-medium tracking-[-0.02em] text-[#111111]">
                    {item.name}
                  </h2>
                  <span className="font-mono text-sm tabular-nums text-[#111111] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#B51A1A]">
                  {item.notes}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="mt-5 h-10 w-full border border-black/20 text-[12px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                Add to order
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
