"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MENU_ITEMS, ADD_ONS, BRAND, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { SchmucksNewBadge } from "@/components/SchmucksMark";

const CATEGORIES: Array<"All" | MenuItem["category"]> = [
  "All",
  "Coffee",
  "House Specials",
  "Matcha",
  "Frappe & Shake",
  "Snaccc?",
  "Desserts",
];

const CARD_SHAPES = [
  "shape-blob-a",
  "shape-arch",
  "shape-flower",
  "shape-blob-b",
];

export default function OrderPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [activeCat, setActiveCat] = useState<"All" | MenuItem["category"]>("All");
  const { addItem, totalItems, openDrawer, subtotal } = useCart();

  useEffect(() => {
    fetch("/api/menu", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setMenuItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeCat === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCat);

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#14231B]/15 pb-8">
          <div>
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-6xl lg:text-7xl leading-[0.9] font-bold text-[#173F2D]"
            >
              SCHMUCKS MENU
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#14231B]/75">
              Daily 7:30 AM – 11:30 PM · City Light Town ({BRAND.shortPhone})
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="self-start bg-[#173F2D] px-6 py-3 text-xs font-mono font-bold uppercase text-[#F7C6D0] hover:bg-[#14231B] transition-colors cursor-pointer"
            >
              Bag ({totalItems}) · ₹{subtotal}
            </button>
          )}
        </div>

        {/* Typographic Zine Category Switcher */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#14231B]/10 pb-5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              style={{ fontFamily: "var(--font-display)" }}
              className={`text-lg sm:text-xl font-bold transition cursor-pointer ${
                activeCat === cat
                  ? "text-[#173F2D] underline decoration-[#F7C6D0] decoration-4 underline-offset-4"
                  : "text-[#14231B]/40 hover:text-[#173F2D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Minimal Odd-Shaped Menu Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {filtered.map((item, idx) => (
            <article key={item.id} className="group flex flex-col justify-between">
              <div>
                <div
                  className={`relative aspect-[4/3.6] w-full overflow-hidden bg-[#F7C6D0]/50 ${
                    CARD_SHAPES[idx % CARD_SHAPES.length]
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      style={{ fontFamily: "var(--font-display)" }}
                      className="text-xl font-bold text-[#173F2D]"
                    >
                      {item.name}
                    </h2>
                    {item.isNew && <SchmucksNewBadge />}
                  </div>
                  <span className="font-mono text-sm font-bold tabular-nums text-[#173F2D] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#173F2D]/60">
                  {item.category}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#14231B]/75">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="mt-4 self-start border-b border-[#173F2D]/40 pb-0.5 text-xs font-mono font-bold uppercase tracking-wider text-[#173F2D] hover:border-[#173F2D] cursor-pointer"
              >
                + Add to bag
              </button>
            </article>
          ))}
        </div>

        {/* Minimal Add-Ons Bar */}
        <div className="mt-20 bg-[#173F2D] text-[#FAF5EB] p-7 sm:p-9">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-3 mb-5">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-xl font-bold uppercase tracking-wider text-[#F7C6D0]"
            >
              ADD ONS · ₹50
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs font-mono">
            {ADD_ONS.map((addon) => (
              <div key={addon.title} className="border-b border-white/10 pb-2">
                <p>{addon.title}</p>
                <p className="text-[#F7C6D0] font-bold mt-1">₹{addon.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
