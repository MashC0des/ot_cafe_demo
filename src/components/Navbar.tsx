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
  { label: "Book Coffee", href: "/book-coffee" },
  { label: "Wall", href: "/#inside-wall" },
  { label: "Visit", href: "/booking" },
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
      <header className="fixed inset-x-0 top-0 z-50 h-16 bg-[#173F2D]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center transition-transform hover:-rotate-3"
          >
            <SchmucksStackedLogo size="sm" />
          </Link>

          <nav aria-label="Primary" className="hidden sm:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-[#F7C6D0]"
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
                className="font-mono text-xs font-semibold uppercase text-[#173F2D] bg-[#F7C6D0] px-3 py-1 cursor-pointer hover:bg-[#FAF5EB] transition-colors"
              >
                Bag ({totalItems})
              </button>
            )}
          </nav>

          <div className="flex sm:hidden items-center gap-3">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="font-mono text-xs font-bold bg-[#F7C6D0] text-[#173F2D] px-2.5 py-1 cursor-pointer"
              >
                Bag ({totalItems})
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="p-1.5 text-[#F7C6D0] cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#173F2D] px-6 py-8 sm:hidden flex flex-col justify-between text-[#FAF5EB]">
          <ul className="space-y-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{ fontFamily: "var(--font-display)" }}
                  className="block py-2 text-3xl font-bold text-[#F7C6D0]"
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
