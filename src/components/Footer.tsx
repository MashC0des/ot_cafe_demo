"use client";

import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksStackedLogo } from "@/components/SchmucksMark";

export function Footer() {
  return (
    <footer className="bg-[#173F2D] text-[#FAF5EB] pt-20 pb-12 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b-2 border-[#F7C6D0]/20">
          <div className="md:col-span-5 space-y-5">
            <SchmucksStackedLogo size="md" className="items-start" />
            <p className="text-sm text-[#FAF5EB]/80 max-w-xs leading-relaxed">
              {BRAND.tagline} · {BRAND.subBio}
            </p>
            <p
              style={{ fontFamily: "var(--font-display)" }}
              className="text-base font-bold text-[#F4D35E]"
            >
              {BRAND.ctaLine}
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7C6D0]">
                Explore
              </h3>
              <ul className="space-y-2 text-[#FAF5EB]/90">
                <li>
                  <Link href="/order" className="hover:text-[#F7C6D0] transition-colors">
                    Menu
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#F7C6D0] transition-colors">
                    Spaces
                  </Link>
                </li>
                <li>
                  <Link href="/philosophy" className="hover:text-[#F7C6D0] transition-colors">
                    Story
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-[#F7C6D0] transition-colors">
                    Reserve
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#F7C6D0] transition-colors">
                    Notes
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7C6D0]">
                Visit
              </h3>
              <p className="text-[#FAF5EB]/85 leading-relaxed text-xs sm:text-sm">
                {BRAND.address}
              </p>
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="block font-mono text-xs font-semibold text-[#F4D35E] hover:text-white transition-colors"
              >
                {BRAND.phone}
              </a>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7C6D0]">
                Hours &amp; Social
              </h3>
              <p className="text-[#FAF5EB]/90 text-xs sm:text-sm">Mon – Sun</p>
              <p className="font-mono text-xs text-[#FAF5EB]/75">
                7:30 AM – 11:30 PM
              </p>
              <div className="pt-2 flex gap-4 text-xs text-[#F7C6D0]">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4D35E] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4D35E] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="checker-green-pink h-3 w-full rounded-full mt-8 mb-6 opacity-80" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EB]/65 font-mono">
          <p>© 2026 schmucks · @getschmucked</p>
          <p>City Light Town, Athwa, Surat</p>
        </div>
      </div>
    </footer>
  );
}
