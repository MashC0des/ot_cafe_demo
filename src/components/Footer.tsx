"use client";

import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { OddThreeEmblem } from "@/components/OddThreeMark";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-12 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <OddThreeEmblem className="h-7 w-7" />
              <span className="text-base font-medium tracking-[-0.02em]">
                OddThree Coffee Club
              </span>
            </div>
            <p className="text-sm text-white/60 max-w-xs leading-relaxed">
              {BRAND.shortTagline}
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-white/45">
                Explore
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <Link href="/order" className="hover:text-[#E03535] transition-colors">
                    Menu
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#E03535] transition-colors">
                    Spaces
                  </Link>
                </li>
                <li>
                  <Link href="/philosophy" className="hover:text-[#E03535] transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-[#E03535] transition-colors">
                    Reserve
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#E03535] transition-colors">
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-white/45">
                Visit
              </h3>
              <p className="text-white/85 leading-relaxed text-xs sm:text-sm">
                {BRAND.address}
              </p>
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="block font-mono text-xs text-white/65 hover:text-white transition-colors"
              >
                {BRAND.phone}
              </a>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-white/45">
                Hours &amp; Social
              </h3>
              <p className="text-white/85 text-xs sm:text-sm">Mon – Sun</p>
              <p className="font-mono text-xs text-white/65">
                8:30 AM – 12:00 AM
              </p>
              <div className="pt-2 flex gap-4 text-xs text-white/75">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E03535] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E03535] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© 2026 OddThree Coffee Club</p>
          <p>IWC 310, VIP Road, Vesu, Surat</p>
        </div>
      </div>
    </footer>
  );
}
