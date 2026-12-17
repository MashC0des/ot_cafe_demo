"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";

export function MenuMarqueeSection() {
  const { addItem } = useCart();
  const drinks = MENU_ITEMS.filter(
    (m) =>
      m.category === "Black & Manual Brews" ||
      m.category === "Milk & Remixed" ||
      m.category === "Matcha & Kombucha"
  ).slice(0, 5);
  const kitchen = MENU_ITEMS.filter((m) => m.category === "100% Veg Kitchen").slice(0, 5);

  const featured = MENU_ITEMS.filter((m) => m.featured);
  const looped = [...featured, ...featured];

  return (
    <section className="bg-white pt-20 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8 mb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
              On the Bar &amp; Kitchen
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
              Beverages &amp; 100% Veg Food
            </h2>
          </div>
          <Link
            href="/order"
            className="text-sm font-medium text-[#B51A1A] hover:underline underline-offset-4 self-start sm:self-auto"
          >
            Full menu &amp; order →
          </Link>
        </div>

        {/* Clean 2-Column Printed Menu Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#666666] pb-3 border-b border-black/10">
              Coffee, Remixed &amp; Matcha
            </h3>
            <ul className="divide-y divide-black/10">
              {drinks.map((item) => (
                <li
                  key={item.id}
                  onClick={() => addItem(item)}
                  className="group flex items-baseline justify-between gap-4 py-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-base font-medium text-[#111111] group-hover:text-[#B51A1A] transition-colors">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#666666] mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-sm tabular-nums text-[#111111]">
                      ₹{item.price}
                    </span>
                    <span className="text-xs font-medium text-[#B51A1A] opacity-0 group-hover:opacity-100 transition-opacity">
                      + Add
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#666666] pb-3 border-b border-black/10">
              100% Vegetarian Kitchen
            </h3>
            <ul className="divide-y divide-black/10">
              {kitchen.map((item) => (
                <li
                  key={item.id}
                  onClick={() => addItem(item)}
                  className="group flex items-baseline justify-between gap-4 py-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-base font-medium text-[#111111] group-hover:text-[#B51A1A] transition-colors">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#666666] mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-sm tabular-nums text-[#111111]">
                      ₹{item.price}
                    </span>
                    <span className="text-xs font-medium text-[#B51A1A] opacity-0 group-hover:opacity-100 transition-opacity">
                      + Add
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Clean Unbadged Photo Strip */}
      <div className="marquee-wrapper w-full overflow-hidden pb-16">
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
