"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS, SHOP_ODD_SIDE, ADD_ONS, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { MustTryStamp } from "@/components/OddThreeMark";

function MenuRow({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}) {
  return (
    <li
      onClick={() => onSelect(item)}
      className="group flex items-start justify-between gap-4 py-2.5 cursor-pointer"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-medium text-[#111111] group-hover:text-[#B51A1A] transition-colors">
            {item.name}
          </span>
          {item.mustTry && <MustTryStamp />}
        </div>
        <p className="mt-0.5 text-xs leading-snug text-[#666666]">
          {item.description}
        </p>
      </div>
      <span className="font-mono text-sm font-medium tabular-nums text-[#111111] shrink-0 pt-0.5">
        {item.price}
      </span>
    </li>
  );
}

export function MenuMarqueeSection() {
  const { addItem } = useCart();

  const sandos = MENU_ITEMS.filter((m) => m.category === "Japanese Style Sandos");
  const openToasts = MENU_ITEMS.filter((m) => m.category === "Open Toasts");
  const bagels = MENU_ITEMS.filter((m) => m.category === "Bagels");
  const countryAndCroissant = MENU_ITEMS.filter(
    (m) => m.category === "Country Loaf & Croissant"
  );
  const countryLoaf = countryAndCroissant.slice(0, 3);
  const croissants = countryAndCroissant.slice(3);

  const featured = MENU_ITEMS.filter((m) => m.featured);
  const looped = [...featured, ...featured];

  return (
    <section className="bg-white pt-20 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/15 pb-6 mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
              F O O D · 100% Vegetarian
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
              On the Bar &amp; Kitchen
            </h2>
          </div>
          <Link
            href="/order"
            className="text-sm font-medium text-[#B51A1A] hover:underline underline-offset-4 self-start sm:self-auto"
          >
            Full menu &amp; order →
          </Link>
        </div>

        {/* Authentic OddThree Crosshair Food Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/15">
          {/* Top-Left: Japanese Style Sandos + Open Toasts */}
          <div className="lg:pr-10 pb-10 lg:border-r border-black/15 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A] shrink-0">
                  Japanese Style Sandos
                </h3>
                <div className="h-px flex-1 bg-black/20" />
              </div>
              <ul className="divide-y divide-black/6">
                {sandos.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A] shrink-0">
                  Bagels
                </h3>
                <div className="h-px flex-1 bg-black/20" />
              </div>
              <ul className="divide-y divide-black/6">
                {bagels.slice(0, 2).map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>
          </div>

          {/* Top-Right: Open Toasts + remaining Bagels + Country Loaf / Croissant */}
          <div className="lg:pl-10 pb-10 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-black/20" />
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A] shrink-0">
                  Open Toasts
                </h3>
              </div>
              <ul className="divide-y divide-black/6">
                {openToasts.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 border-t border-black/15">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A] mb-3">
                  Country Loaf
                </h3>
                <ul className="divide-y divide-black/6">
                  {countryLoaf.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A] mb-3">
                  Croissant
                </h3>
                <ul className="divide-y divide-black/6">
                  {croissants.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Shop the Odd Side + Crimson Add-Ons Panel (from printed beverage menu) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 mb-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-black/25" />
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#B51A1A]">
                Shop the Odd Side
              </h3>
              <div className="h-px flex-1 bg-black/25" />
            </div>
            <p className="text-xs italic text-[#666666]">ask for options</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 border-l border-black/15 pl-4 text-sm text-[#111111]">
              {SHOP_ODD_SIDE.map((item) => (
                <span key={item} className="leading-snug">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#B51A1A] text-white p-6 sm:p-8">
            <h3 className="text-center text-xs font-medium uppercase tracking-[0.28em] mb-5">
              A D D &nbsp; O N S
            </h3>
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
            <p className="mt-5 text-center text-[11px] text-white/85">
              5% GST applicable on all items · kindly inform our team about any allergies
            </p>
          </div>
        </div>
      </div>

      {/* Clean Unbadged Photo Strip */}
      <div className="marquee-wrapper w-full overflow-hidden pb-16 pt-4">
        <div className="animate-marquee flex w-max gap-5 px-3">
          {looped.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => addItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") addItem(item);
              }}
              className="group w-[250px] sm:w-[290px] shrink-0 cursor-pointer"
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#ECEEF1]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="eager"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#111111] group-hover:text-[#B51A1A] transition-colors truncate">
                  {item.name}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#666666] shrink-0">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Signature OddThree Crimson Band */}
      <div className="w-full overflow-hidden bg-[#B51A1A] py-3.5 text-white">
        <div className="animate-marquee flex w-max items-center gap-8 text-[12px] font-medium tracking-[0.14em] uppercase">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">
              ODD COFFEE · ODD PEOPLE · ODD PLACE · ODD FOOD · GOOD COFFEE, BETTER COMPANY ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
