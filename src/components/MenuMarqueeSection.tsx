"use client";

import Image from "next/image";
import Link from "next/link";
import { MENU_ITEMS } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";

export function MenuMarqueeSection() {
  const { addItem } = useCart();
  const featured = MENU_ITEMS.filter((m) => m.featured);
  const looped = [...featured, ...featured];

  return (
    <section className="relative w-full bg-[#F6F6F4] pt-24 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 md:px-14 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.02] font-normal tracking-[-0.035em] text-[#121213]">
            Must tries<span className="text-[#B51A1A]">.</span>
          </h2>
          <p className="mt-2 text-sm text-[#5C5E64]">
            100% vegetarian kitchen & world specialty brews. Tap any plate to build your order.
          </p>
        </div>
        <Link
          href="/order"
          className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#B51A1A] link-sweep self-start sm:self-auto"
        >
          Full beverage & food menu →
        </Link>
      </div>

      {/* Continuous Marquee */}
      <div className="marquee-wrapper w-full overflow-hidden pb-20">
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
              className="group w-[250px] sm:w-[290px] md:w-[310px] shrink-0 cursor-pointer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECEEF1]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="eager"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {item.mustTry && (
                  <span className="absolute left-3 top-3 bg-[#B51A1A] px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.12em] uppercase text-white">
                    Must Try
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#B51A1A]/35 pt-2.5">
                <span className="text-base font-normal tracking-[-0.015em] text-[#121213] group-hover:text-[#B51A1A] transition-colors truncate">
                  {item.name}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#B51A1A] shrink-0">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Signature OddThree Crimson Ticker Band */}
      <div className="w-full overflow-hidden bg-[#B51A1A] py-3.5 text-white">
        <div className="animate-marquee flex w-max items-center gap-8 text-[12px] font-medium tracking-[0.14em] uppercase">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">
              ODD COFFEE. &nbsp; ODD PEOPLE. &nbsp; ODD PLACE. &nbsp; ODD FOOD. &nbsp; GOOD COFFEE, BETTER COMPANY. &nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
