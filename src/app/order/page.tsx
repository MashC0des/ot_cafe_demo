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
    <main className="min-h-screen bg-[#F6F6F4] pt-28 pb-24 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#121213]/12 pb-8">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.035em] text-[#121213]">
              Beverage & Food Menu.
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#5C5E64]">
              100% vegetarian kitchen · 5% GST applicable on all items. Ask our
              baristas for oat, almond, or distilled milk (+₹60), jaggery/honey
              (+₹50), or double caffeine (+₹120).
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="h-11 self-start bg-[#B51A1A] px-6 font-mono text-[11px] font-medium tracking-[0.08em] uppercase tabular-nums text-white hover:bg-[#121213] transition-colors cursor-pointer"
            >
              Order ({totalItems}) · ₹{subtotal}
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-6 border-b border-[#121213]/10 pb-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`pb-1 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activeCat === cat
                  ? "border-b border-[#B51A1A] text-[#B51A1A]"
                  : "text-[#5C5E64] hover:text-[#121213]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Architectural Menu Grid */}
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
                  {item.mustTry && (
                    <span className="absolute left-3 top-3 bg-[#B51A1A] px-2.5 py-1 font-mono text-[9px] font-medium tracking-[0.12em] uppercase text-white">
                      Must Try
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#121213]/12 pt-3">
                  <h2 className="text-xl font-normal tracking-[-0.02em] text-[#121213]">
                    {item.name}
                  </h2>
                  <span className="font-mono text-sm tabular-nums text-[#5C5E64] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#5C5E64]">
                  {item.notes}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C5E64]">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="mt-5 h-10 w-full border border-[#121213]/20 text-[12px] font-medium text-[#121213] transition-colors hover:bg-[#121213] hover:text-white cursor-pointer"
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
