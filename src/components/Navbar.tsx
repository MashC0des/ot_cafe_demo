"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { OddThreeEmblem } from "@/components/OddThreeMark";

const NAV_LINKS = [
  { label: "Menu", href: "/order" },
  { label: "Spaces", href: "/about" },
  { label: "Story", href: "/philosophy" },
  { label: "Reserve", href: "/booking" },
  { label: "Journal", href: "/journal" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
          scrolled || menuOpen
            ? "bg-white/95 backdrop-blur-md border-b border-black/10"
            : "bg-white border-b border-black/8"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.02em] text-[#111111]"
          >
            <OddThreeEmblem className="h-6 w-6 shrink-0" />
            <span>OddThree</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] transition-colors ${
                    active
                      ? "text-[#B51A1A] font-medium"
                      : "text-[#111111]/75 hover:text-[#111111]"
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
                className="bg-[#B51A1A] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#111111] transition-colors cursor-pointer"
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
                className="bg-[#B51A1A] px-3 py-1 text-[11px] font-medium text-white cursor-pointer"
              >
                Bag ({totalItems})
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="p-1.5 text-[#111111] cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-white px-6 py-8 md:hidden flex flex-col justify-between">
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-4 text-2xl font-normal tracking-[-0.02em] text-[#111111] hover:text-[#B51A1A]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#666666]">
            3rd Floor, 310, IWC, VIP Rd, Vesu, Surat · Daily 8:30 AM – 12:00 AM
          </p>
        </div>
      )}
    </>
  );
}
