"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS, ADD_ONS, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { SchmucksNewBadge } from "@/components/SchmucksMark";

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
          <span className="text-[15px] font-medium text-[#141514] group-hover:text-[#1B4332] transition-colors">
            {item.name}
          </span>
          {item.isNew && <SchmucksNewBadge />}
        </div>
        <p className="mt-0.5 text-xs leading-snug text-[#666666]">
          {item.description}
        </p>
      </div>
      <span className="font-mono text-sm font-medium tabular-nums text-[#141514] shrink-0 pt-0.5">
        {item.price}
      </span>
    </li>
  );
}

export function MenuMarqueeSection() {
  const { addItem } = useCart();

  const coffee = MENU_ITEMS.filter((m) => m.category === "Coffee");
  const specials = MENU_ITEMS.filter((m) => m.category === "House Specials").slice(0, 6);
  const matcha = MENU_ITEMS.filter((m) => m.category === "Matcha");
  const snacccs = MENU_ITEMS.filter((m) => m.category === "Snaccc?").slice(0, 5);
  const desserts = MENU_ITEMS.filter((m) => m.category === "Desserts");

  const featured = MENU_ITEMS.filter((m) => m.featured);
  const looped = [...featured, ...featured];

  return (
    <section className="bg-white pt-20 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/15 pb-6 mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332] mb-2">
              Sips &amp; Snacccs
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#141514]">
              Schmucks Menu
            </h2>
          </div>
          <Link
            href="/order"
            className="text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 self-start sm:self-auto"
          >
            Full menu &amp; order →
          </Link>
        </div>

        {/* Folded 2-Column Printed Schmucks Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/15">
          {/* Left Column: Coffee + Matcha + Desserts */}
          <div className="lg:pr-10 pb-10 lg:border-r border-black/15 space-y-10">
            <div>
              <div className="inline-block bg-[#B52A2A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white mb-4">
                Coffee
              </div>
              <ul className="divide-y divide-black/6">
                {coffee.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div>
              <div className="inline-block bg-[#1B4332] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4B6C2] mb-4">
                Matcha
              </div>
              <ul className="divide-y divide-black/6">
                {matcha.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: House Specials + Snaccc? + Desserts */}
          <div className="lg:pl-10 pb-10 space-y-10">
            <div>
              <div className="inline-block bg-[#B52A2A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white mb-4">
                House Specials
              </div>
              <ul className="divide-y divide-black/6">
                {specials.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-black/15">
              <div>
                <div className="inline-block bg-[#141514] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white mb-3">
                  Snaccc?
                </div>
                <ul className="divide-y divide-black/6">
                  {snacccs.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>

              <div>
                <div className="inline-block bg-[#B52A2A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white mb-3">
                  Desserts
                </div>
                <ul className="divide-y divide-black/6">
                  {desserts.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Add-Ons Panel + Morning Takeaway Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 mb-4 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1B4332]">
              Morning Takeaways?
            </p>
            <h3 className="text-2xl font-normal tracking-[-0.025em] text-[#141514]">
              Quick Schmucks runs from 7:30 AM
            </h3>
            <p className="text-sm text-[#555555]">
              Call <span className="font-mono text-[#141514]">92745-44599</span>{" "}
              for curbside pickup or tap any menu item above to queue your order.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#1B4332] text-white p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-4">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#F4B6C2]">
                Add Ons
              </span>
              <span className="font-mono text-xs text-white/85">₹50 each</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
              {ADD_ONS.map((addon) => (
                <div key={addon.title} className="flex items-baseline justify-between border-b border-white/15 pb-2">
                  <span>{addon.title}</span>
                  <span className="text-[#F4B6C2]">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Unbadged Horizontal Photo Strip */}
      <div className="marquee-wrapper w-full overflow-hidden pb-16 pt-2">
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
                <span className="text-sm font-medium text-[#141514] group-hover:text-[#1B4332] transition-colors truncate">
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

      {/* Signature Forest-Green Ticker Band */}
      <div className="w-full overflow-hidden bg-[#1B4332] py-3.5 text-[#F4B6C2]">
        <div className="animate-marquee flex w-max items-center gap-8 text-[12px] font-medium tracking-[0.14em] uppercase">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">
              MATCHA · COFFEE · SAVOURY · COME, GET SCHMUCKED · 7:30 AM – 11:30 PM ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
