"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, ADD_ONS, MenuItem } from "@/data/cafeData";
import { useCart } from "@/context/CartContext";
import { SchmucksNewBadge } from "@/components/SchmucksMark";

const CATEGORIES: Array<{
  key: MenuItem["category"];
  label: string;
  shape: string;
  photo: string;
}> = [
  {
    key: "Coffee",
    label: "COFFEE",
    shape: "shape-arch",
    photo: "/images/odd-redcup.jpg",
  },
  {
    key: "House Specials",
    label: "SPECIALS",
    shape: "shape-blob-a",
    photo: "/images/menu-yuzu.jpg",
  },
  {
    key: "Matcha",
    label: "MATCHA",
    shape: "shape-flower",
    photo: "/images/menu-matcha.jpg",
  },
  {
    key: "Snaccc?",
    label: "SNACCC?",
    shape: "shape-blob-b",
    photo: "/images/menu-tartine.jpg",
  },
  {
    key: "Desserts",
    label: "DESSERTS",
    shape: "rounded-full",
    photo: "/images/menu-cheesecake.jpg",
  },
];

export function MenuMarqueeSection() {
  const [activeKey, setActiveKey] = useState<MenuItem["category"]>("House Specials");
  const { addItem } = useCart();

  const activeCategory = CATEGORIES.find((c) => c.key === activeKey) ?? CATEGORIES[1];
  const items = MENU_ITEMS.filter((m) => m.category === activeKey);

  return (
    <section className="bg-[#173F2D] text-[#FAF5EB] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Oversized Interactive Category Typography */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-1">
              {CATEGORIES.map((cat) => {
                const isActive = cat.key === activeKey;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveKey(cat.key)}
                    style={{ fontFamily: "var(--font-display)" }}
                    className={`block text-left text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.02] transition-all cursor-pointer ${
                      isActive
                        ? "text-[#F7C6D0] translate-x-3 -rotate-1"
                        : "text-[#FAF5EB]/30 hover:text-[#FAF5EB]/80"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Odd-shaped dynamic photo for selected category */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.key}
                initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.94, rotate: 3 }}
                transition={{ duration: 0.3 }}
                className={`relative w-[240px] sm:w-[270px] aspect-square overflow-hidden bg-[#FAF5EB] ${activeCategory.shape}`}
              >
                <Image
                  src={activeCategory.photo}
                  alt={activeCategory.label}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Clean Minimal Unboxed Item Spread */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-baseline justify-between border-b border-[#F7C6D0]/25 pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F7C6D0]">
                tap any item to add
              </span>
              <Link
                href="/order"
                className="text-sm font-medium text-[#FAF5EB] hover:text-[#F7C6D0] transition-colors"
              >
                Full menu →
              </Link>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={activeKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="divide-y divide-[#FAF5EB]/12"
              >
                {items.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => addItem(item)}
                    className="group flex items-baseline justify-between gap-4 py-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          style={{ fontFamily: "var(--font-display)" }}
                          className="text-xl sm:text-2xl font-bold text-[#FAF5EB] group-hover:text-[#F7C6D0] transition-colors"
                        >
                          {item.name}
                        </span>
                        {item.isNew && <SchmucksNewBadge />}
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#FAF5EB]/65">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-base font-semibold tabular-nums text-[#F7C6D0]">
                        ₹{item.price}
                      </span>
                      <span className="font-mono text-xs text-[#F4D35E] opacity-0 group-hover:opacity-100 transition-opacity">
                        +
                      </span>
                    </div>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* Concise Add-Ons Line */}
            <div className="pt-4 border-t border-[#F7C6D0]/25 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#FAF5EB]/80">
              <span className="text-[#F4D35E] font-semibold">ADD ONS ₹50:</span>
              {ADD_ONS.map((a) => (
                <span key={a.title}>{a.title}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Giant Bouncy Marquee */}
      <div className="mt-20 border-y border-[#F7C6D0]/25 py-4 overflow-hidden">
        <div
          style={{ fontFamily: "var(--font-display)" }}
          className="animate-marquee flex w-max items-center gap-10 text-2xl sm:text-3xl font-bold uppercase text-[#F7C6D0]"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap">
              COME, GET SCHMUCKED · MATCHA CLOUD · VIETNAMESE · TIRAMISU SATURDAYS ·
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
