"use client";

import { useState } from "react";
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
  "rounded-[2.2rem]",
  "shape-blob-b",
];

export default function OrderPage() {
  const [activeCat, setActiveCat] = useState<"All" | MenuItem["category"]>("All");
  const { addItem, totalItems, openDrawer, subtotal } = useCart();

  const filtered =
    activeCat === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCat);

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-[#14231B] pb-8">
          <div>
            <span className="inline-block rounded-full bg-[#173F2D] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0] mb-3">
              {BRAND.subBio}
            </span>
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#173F2D]"
            >
              SCHMUCKS MENU
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#14231B]/75">
              Available daily 7:30 AM – 11:30 PM for dine-in or morning curbside
              takeaway ({BRAND.phone}).
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="h-12 self-start rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-6 text-sm font-bold tabular-nums text-[#173F2D] shadow-[3px_3px_0px_#14231B] hover:bg-[#173F2D] hover:text-[#F7C6D0] transition-colors cursor-pointer"
            >
              Order ({totalItems}) · ₹{subtotal}
            </button>
          )}
        </div>

        {/* Pill Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                activeCat === cat
                  ? "border-[#14231B] bg-[#173F2D] text-[#F7C6D0] shadow-[2px_2px_0px_#14231B]"
                  : "border-[#14231B]/20 bg-white text-[#14231B] hover:border-[#14231B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Odd-Shaped Menu Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-[2rem] border-2 border-[#14231B] bg-white p-5 shadow-[5px_5px_0px_#173F2D]"
            >
              <div>
                <div
                  className={`relative aspect-[4/3.3] w-full overflow-hidden border-2 border-[#14231B] bg-[#F7C6D0] ${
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

                <div className="mt-4 flex items-baseline justify-between gap-4">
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
                <p className="mt-1 font-mono text-[11px] text-[#173F2D]/70">
                  {item.notes}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#14231B]/75">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="mt-5 h-10 w-full rounded-full border-2 border-[#14231B] bg-[#F7C6D0] text-xs font-bold text-[#173F2D] transition-colors hover:bg-[#173F2D] hover:text-[#FAF5EB] cursor-pointer"
              >
                + Add to bag
              </button>
            </article>
          ))}
        </div>

        {/* Add-Ons Panel */}
        <div className="mt-20 rounded-[2rem] border-[3px] border-[#14231B] bg-[#173F2D] text-[#FAF5EB] p-7 sm:p-9 shadow-[6px_6px_0px_#F4D35E]">
          <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-5">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-lg font-bold uppercase tracking-wider text-[#F7C6D0]"
            >
              ADD ONS
            </h2>
            <span className="rounded-full bg-[#F4D35E] px-3 py-0.5 font-mono text-xs font-bold text-[#14231B]">
              ₹50 each
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs font-mono">
            {ADD_ONS.map((addon) => (
              <div key={addon.title} className="border-b border-white/15 pb-2">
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
