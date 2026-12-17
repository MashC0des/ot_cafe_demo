"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { BRAND } from "@/data/cafeData";
import { OddThreeEmblem } from "@/components/OddThreeMark";

const NAV_LINKS = [
  { label: "Menu", href: "/order" },
  { label: "Reserve", href: "/booking" },
  { label: "Our Story", href: "/philosophy" },
  { label: "The Club", href: "/about" },
  { label: "Journal", href: "/journal" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 px-6 sm:px-10 md:px-14 flex items-center justify-between transition-colors duration-300 ${
          scrolled && !menuOpen
            ? "bg-[#F6F6F4]/92 backdrop-blur-md text-[#121213] border-b border-[#B51A1A]/20"
            : "text-[#F6F6F4] mix-blend-difference pointer-events-none"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="pointer-events-auto inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] uppercase hover:text-[#B51A1A] transition-colors"
        >
          {scrolled && !menuOpen && <OddThreeEmblem className="h-5 w-5 shrink-0" />}
          <span>OddThree</span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-7 sm:gap-9">
          <Link
            href="/order"
            className="hidden sm:inline-block text-[11px] font-medium tracking-[0.08em] uppercase link-sweep hover:text-[#B51A1A] transition-colors"
          >
            Menu
          </Link>
          <Link
            href="/booking"
            className="hidden sm:inline-block text-[11px] font-medium tracking-[0.08em] uppercase link-sweep hover:text-[#B51A1A] transition-colors"
          >
            Reserve
          </Link>
          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="bg-[#B51A1A] px-3 py-1 text-[11px] font-medium tracking-[0.08em] uppercase tabular-nums text-white hover:bg-[#121213] transition-colors cursor-pointer"
            >
              Bag ({totalItems})
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="oddthree-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="text-[11px] font-medium tracking-[0.08em] uppercase link-sweep cursor-pointer"
          >
            {menuOpen ? "Close" : "Index"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="oddthree-nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F6F6F4] px-6 sm:px-10 md:px-14 pt-24 pb-12 text-[#121213]"
          >
            <div className="mx-auto w-full max-w-4xl flex items-center gap-3">
              <OddThreeEmblem className="h-8 w-8" />
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#5C5E64]">
                {BRAND.shortTagline}
              </span>
            </div>

            <nav aria-label="Full index" className="mx-auto w-full max-w-4xl">
              <ul className="divide-y divide-[#121213]/12 border-y border-[#121213]/12">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.45 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between py-4 sm:py-5 transition-colors hover:text-[#B51A1A]"
                    >
                      <span className="text-4xl sm:text-5xl font-normal tracking-[-0.03em]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#5C5E64] group-hover:text-[#B51A1A]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto w-full max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] tracking-[0.08em] uppercase text-[#5C5E64]">
              <span>{BRAND.shortAddress}</span>
              <span>{BRAND.hours}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
