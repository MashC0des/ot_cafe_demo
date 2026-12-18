"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS, ADD_ONS, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { SchmucksNewBadge } from "@/components/SchmucksMark";

const MARQUEE_SHAPES = [
  "shape-blob-a rotate-1",
  "shape-arch -rotate-1",
  "rounded-full rotate-2",
  "shape-flower",
  "shape-blob-b -rotate-2",
  "rounded-[2.4rem] rotate-1",
];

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
          <span className="text-[15px] font-semibold text-[#14231B] group-hover:text-[#173F2D] group-hover:underline underline-offset-4 transition-colors">
            {item.name}
          </span>
          {item.isNew && <SchmucksNewBadge />}
        </div>
        <p className="mt-0.5 text-xs leading-snug text-[#14231B]/65">
          {item.description}
        </p>
      </div>
      <span className="font-mono text-sm font-semibold tabular-nums text-[#173F2D] shrink-0 pt-0.5">
        ₹{item.price}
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
    <section className="bg-[#FAF5EB] pt-20 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#14231B] pb-6 mb-10">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#173F2D] mb-2">
              Sips &amp; Snacccs
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#173F2D]"
            >
              SCHMUCKS MENU
            </h2>
          </div>
          <Link
            href="/order"
            className="inline-flex items-center rounded-full bg-[#173F2D] px-5 py-2.5 text-sm font-semibold text-[#F7C6D0] hover:bg-[#14231B] transition-colors self-start sm:self-auto"
          >
            Full menu &amp; order →
          </Link>
        </div>

        {/* Folded Zine Menu Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[2.2rem] border-[3px] border-[#14231B] bg-white p-6 sm:p-10 shadow-[8px_8px_0px_#173F2D]">
          {/* Left Column: Coffee + Matcha */}
          <div className="lg:pr-10 pb-10 lg:pb-0 lg:border-r-2 border-[#14231B]/15 space-y-10">
            <div>
              <span
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-block -rotate-2 rounded-full bg-[#C42B2B] px-4 py-1 text-sm font-bold uppercase tracking-wider text-white mb-4"
              >
                Coffee
              </span>
              <ul className="divide-y divide-[#14231B]/10">
                {coffee.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div>
              <span
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-block rotate-1 rounded-full bg-[#173F2D] px-4 py-1 text-sm font-bold uppercase tracking-wider text-[#F7C6D0] mb-4"
              >
                Matcha
              </span>
              <ul className="divide-y divide-[#14231B]/10">
                {matcha.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: House Specials + Snaccc? + Desserts */}
          <div className="lg:pl-10 space-y-10">
            <div>
              <span
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-block rotate-1 rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-4 py-1 text-sm font-bold uppercase tracking-wider text-[#173F2D] mb-4"
              >
                House Specials
              </span>
              <ul className="divide-y divide-[#14231B]/10">
                {specials.map((item) => (
                  <MenuRow key={item.id} item={item} onSelect={addItem} />
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t-2 border-[#14231B]/15">
              <div>
                <span
                  style={{ fontFamily: "var(--font-display)" }}
                  className="inline-block -rotate-2 rounded-full bg-[#14231B] px-4 py-1 text-sm font-bold uppercase tracking-wider text-[#F4D35E] mb-3"
                >
                  Snaccc?
                </span>
                <ul className="divide-y divide-[#14231B]/10">
                  {snacccs.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>

              <div>
                <span
                  style={{ fontFamily: "var(--font-display)" }}
                  className="inline-block rotate-2 rounded-full bg-[#F4D35E] border-2 border-[#14231B] px-4 py-1 text-sm font-bold uppercase tracking-wider text-[#14231B] mb-3"
                >
                  Desserts
                </span>
                <ul className="divide-y divide-[#14231B]/10">
                  {desserts.map((item) => (
                    <MenuRow key={item.id} item={item} onSelect={addItem} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Add-Ons Panel + Morning Takeaway Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-14 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block rounded-full bg-[#F7C6D0] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#173F2D]">
              Morning Takeaways?
            </span>
            <h3
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl font-bold text-[#173F2D]"
            >
              QUICK SCHMUCKS RUNS FROM 7:30 AM
            </h3>
            <p className="text-sm text-[#14231B]/80">
              Call <span className="font-mono font-semibold text-[#173F2D]">92745-44599</span>{" "}
              for curbside pickup or tap any menu item above to queue your bag.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-[2rem] border-[3px] border-[#14231B] bg-[#173F2D] text-[#FAF5EB] p-6 sm:p-8 shadow-[6px_6px_0px_#F4D35E]">
            <div className="flex items-center justify-between border-b-2 border-[#F7C6D0]/25 pb-3 mb-4">
              <span
                style={{ fontFamily: "var(--font-display)" }}
                className="text-lg font-bold uppercase tracking-wider text-[#F7C6D0]"
              >
                ADD ONS
              </span>
              <span className="rounded-full bg-[#F4D35E] px-3 py-0.5 font-mono text-xs font-bold text-[#14231B]">
                ₹50 each
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
              {ADD_ONS.map((addon) => (
                <div
                  key={addon.title}
                  className="flex items-baseline justify-between border-b border-white/15 pb-2"
                >
                  <span>{addon.title}</span>
                  <span className="text-[#F7C6D0] font-semibold">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Odd-Shaped Photo Strip */}
      <div className="marquee-wrapper w-full overflow-hidden pb-16 pt-2">
        <div className="animate-marquee flex w-max items-center gap-7 px-4">
          {looped.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => addItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") addItem(item);
              }}
              className="group w-[235px] sm:w-[270px] shrink-0 cursor-pointer text-center"
            >
              <div
                className={`relative aspect-square w-full overflow-hidden border-[3px] border-[#14231B] bg-[#F7C6D0] shadow-[5px_5px_0px_#173F2D] transition-transform duration-500 group-hover:scale-105 ${
                  MARQUEE_SHAPES[idx % MARQUEE_SHAPES.length]
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-center gap-2">
                <span
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-base font-bold text-[#173F2D] group-hover:text-[#C42B2B] transition-colors truncate"
                >
                  {item.name}
                </span>
                <span className="font-mono text-xs font-semibold text-[#14231B]/70 shrink-0">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bouncy Schmucks Forest-Green Marquee Band */}
      <div className="w-full overflow-hidden bg-[#173F2D] border-y-2 border-[#14231B] py-4 text-[#F7C6D0]">
        <div
          style={{ fontFamily: "var(--font-display)" }}
          className="animate-marquee flex w-max items-center gap-8 text-lg sm:text-xl font-bold tracking-wide uppercase"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">
              MATCHA · COFFEE · SAVOURY · COME, GET SCHMUCKED! · 7:30 AM – 11:30 PM ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
