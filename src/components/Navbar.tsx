"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SchmucksStackedLogo } from "@/components/SchmucksMark";
import { BRAND } from "@/data/cafeData";

const NAV_LINKS = [
  { label: "Menu", href: "/order" },
  { label: "Spaces", href: "/about" },
  { label: "Story", href: "/philosophy" },
  { label: "Reserve", href: "/booking" },
  { label: "Notes", href: "/journal" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[72px] bg-[#173F2D]/95 backdrop-blur-md border-b-2 border-[#F7C6D0]/25">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-3 transition-transform hover:-rotate-2"
          >
            <SchmucksStackedLogo size="sm" />
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium tracking-wide transition-colors ${
                    active
                      ? "rounded-full bg-[#F7C6D0] px-3.5 py-1 text-[#173F2D]"
                      : "text-[#FAF5EB]/85 hover:text-[#F7C6D0]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="rounded-full bg-[#F4D35E] border-2 border-[#14231B] px-4 py-1.5 text-xs font-bold uppercase text-[#14231B] shadow-[2px_2px_0px_#F7C6D0] hover:translate-y-0.5 transition cursor-pointer"
              >
                Bag ({totalItems})
              </button>
            )}
          </nav>

          <div className="flex md:hidden items-center gap-3">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="rounded-full bg-[#F4D35E] px-3 py-1 text-xs font-bold text-[#14231B] cursor-pointer"
              >
                Bag ({totalItems})
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="rounded-full bg-[#F7C6D0] p-2 text-[#173F2D] cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[#173F2D] px-6 py-8 md:hidden flex flex-col justify-between text-[#FAF5EB]">
          <ul className="divide-y divide-[#F7C6D0]/20 border-y border-[#F7C6D0]/20">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{ fontFamily: "var(--font-display)" }}
                  className="block py-4 text-3xl font-bold text-[#F7C6D0] hover:text-[#F4D35E]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs text-[#F7C6D0]/80">
            {BRAND.shortAddress} · {BRAND.hours}
          </p>
        </div>
      )}
    </>
  );
}
