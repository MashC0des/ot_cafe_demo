"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/data/cafeData";
import { SchmucksSnoopyIcon } from "@/components/SchmucksMark";

export function HeroSection() {
  return (
    <section className="relative bg-[#173F2D] text-[#FAF5EB] pt-[72px] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Giant Bouncy Schmucks Display Letters */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7C6D0]/15 border border-[#F7C6D0]/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0]">
              <span>City Light Town · Athwa, Surat</span>
            </div>

            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-6xl lg:text-[4.8rem] font-bold leading-[0.94] tracking-[-0.02em] text-[#F7C6D0]"
            >
              COME,
              <br />
              GET
              <br />
              <span className="text-[#FAF5EB]">SCHMUCKED!</span>
            </h1>

            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#FAF5EB]/85">
              Your daily neighbourhood café for matcha clouds, Vietnamese
              coffees, quirky house specials, and sourdough schmuckwiches—7:30
              AM to 11:30 PM.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/order"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-7 text-sm font-bold text-[#173F2D] shadow-[4px_4px_0px_#FAF5EB] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              >
                Explore Menu &amp; Order
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#FAF5EB]/65 px-7 text-sm font-semibold text-[#FAF5EB] transition-colors hover:bg-[#FAF5EB] hover:text-[#173F2D]"
              >
                Book / Takeaway
              </Link>
            </div>

            <div className="pt-5 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#FAF5EB]/15 font-mono text-xs text-[#F7C6D0]/90">
              <span>DAILY · 7:30 AM – 11:30 PM</span>
              <span>CALL {BRAND.phone}</span>
            </div>
          </div>

          {/* Right: Odd-Shaped Photo Collage (Blob + Arch + Tilted Badge) */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[420px] sm:min-h-[490px]">
            {/* Main Organic Blob Photo: Matcha Cloud */}
            <motion.div
              whileHover={{ rotate: 1, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative w-[300px] sm:w-[375px] aspect-square overflow-hidden shape-blob-a border-[4px] border-[#F7C6D0] bg-[#FAF5EB] shadow-2xl"
            >
              <Image
                src="/images/menu-matcha.jpg"
                alt="Iced Matcha Cloud at Schmucks"
                fill
                priority
                className="object-cover"
              />
            </motion.div>

            {/* Secondary Arch Photo Overlapping Bottom-Left */}
            <motion.div
              whileHover={{ rotate: -4, scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="absolute -bottom-2 left-1 sm:left-4 w-[145px] sm:w-[175px] aspect-[3/3.8] overflow-hidden shape-arch border-[3px] border-[#FAF5EB] bg-[#14231B] shadow-[6px_6px_0px_#F4D35E] -rotate-6"
            >
              <Image
                src="/images/odd-redcup.jpg"
                alt="Espresso pull at Schmucks"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Playful Snoopy-Sticker Pill Overlapping Top-Right */}
            <div className="absolute top-2 right-1 sm:right-4 rotate-6 rounded-full bg-[#F4D35E] border-2 border-[#14231B] px-4 py-2 flex items-center gap-2 text-[#14231B] shadow-[4px_4px_0px_#14231B]">
              <SchmucksSnoopyIcon className="h-7 w-7" />
              <div className="leading-tight">
                <span
                  style={{ fontFamily: "var(--font-display)" }}
                  className="block text-xs font-bold uppercase"
                >
                  4.4 ★ Surat
                </span>
                <span className="font-mono text-[9px] uppercase">
                  Matcha · Coffee
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Green & Pink Checkerboard Divider */}
      <div className="checker-green-pink h-6 w-full" />
    </section>
  );
}
