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
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332] mb-2">
              {BRAND.subBio}
            </p>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#141514]">
              Schmucks Menu
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#555555]">
              Available daily 7:30 AM – 11:30 PM for dine-in or morning curbside
              takeaway ({BRAND.phone}).
            </p>
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="h-11 self-start bg-[#1B4332] px-6 text-[13px] font-medium tabular-nums text-[#F4B6C2] hover:bg-[#141514] hover:text-white transition-colors cursor-pointer"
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
                  ? "border-b-2 border-[#1B4332] text-[#1B4332]"
                  : "text-[#666666] hover:text-[#141514]"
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
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-medium tracking-[-0.02em] text-[#141514]">
                      {item.name}
                    </h2>
                    {item.isNew && <SchmucksNewBadge />}
                  </div>
                  <span className="font-mono text-sm tabular-nums text-[#141514] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#1B4332]">{item.notes}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="mt-5 h-10 w-full border border-black/20 text-[12px] font-medium text-[#141514] transition-colors hover:bg-[#1B4332] hover:text-[#F4B6C2] hover:border-[#1B4332] cursor-pointer"
              >
                Add to order
              </button>
            </article>
          ))}
        </div>

        {/* Add-Ons Panel */}
        <div className="mt-20 bg-[#1B4332] text-white p-7 sm:p-9">
          <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-5">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#F4B6C2]">
              Add Ons
            </h2>
            <span className="font-mono text-xs text-white/85">₹50 each</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs font-mono">
            {ADD_ONS.map((addon) => (
              <div key={addon.title} className="border-b border-white/15 pb-2">
                <p>{addon.title}</p>
                <p className="text-[#F4B6C2] mt-1">₹{addon.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
