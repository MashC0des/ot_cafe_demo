"use client";

import { useState } from "react";
import Image from "next/image";
import { MENU_ITEMS, ADD_ONS, SHOP_ODD_SIDE, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { MustTryStamp } from "@/components/OddThreeMark";

const CATEGORIES: Array<"All" | MenuItem["category"]> = [
  "All",
  "Japanese Style Sandos",
  "Open Toasts",
  "Bagels",
  "Country Loaf & Croissant",
  "Beverages",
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
              5% GST applicable on all items. Kindly inform our team about any
              allergies.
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
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-medium tracking-[-0.02em] text-[#111111]">
                      {item.name}
                    </h2>
                    {item.mustTry && <MustTryStamp />}
                  </div>
                  <span className="font-mono text-sm tabular-nums text-[#111111] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#666666]">{item.notes}</p>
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

        {/* Add-Ons & Shop the Odd Side Reference */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-black/10 pt-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A]">
              Shop the Odd Side
            </h2>
            <p className="text-xs italic text-[#666666]">ask for options at the bar</p>
            <ul className="space-y-2 border-l border-black/15 pl-4 text-sm text-[#111111]">
              {SHOP_ODD_SIDE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-[#B51A1A] text-white p-6 sm:p-8">
            <h2 className="text-center text-xs font-medium uppercase tracking-[0.28em] mb-5">
              A D D &nbsp; O N S
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-xs">
              {ADD_ONS.map((addon) => (
                <div key={addon.title} className="border-b border-white/20 pb-2.5">
                  <div className="flex items-baseline justify-between gap-2 font-mono uppercase tracking-[0.08em]">
                    <span className="font-medium">{addon.title}</span>
                    {addon.price && <span className="tabular-nums">{addon.price}</span>}
                  </div>
                  <p className="mt-1 text-white/80">{addon.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
