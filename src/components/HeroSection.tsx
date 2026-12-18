"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/data/cafeData";
import { SchmucksSnoopyIcon } from "@/components/SchmucksMark";

const SNOOPY_LINES = [
  "Come, get schmucked!",
  "If he has money for GTA 6, he has money for your matcha.",
  "Tiramisu? Only on Saturdays.",
  "Morning coffee run? Call 92745-44599.",
  "Oat & Almond milk? Always here.",
];

export function HeroSection() {
  const [lineIdx, setLineIdx] = useState(0);

  return (
    <section className="relative bg-[#173F2D] text-[#FAF5EB] pt-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Pure bold type, zero AI pill badges */}
          <div className="lg:col-span-6 space-y-6">
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-7xl lg:text-[5.2rem] font-bold leading-[0.9] tracking-[-0.02em] text-[#F7C6D0]"
            >
              MATCHA.
              <br />
              COFFEE.
              <br />
              <span className="text-[#FAF5EB]">SNACCC?</span>
            </h1>

            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#FAF5EB]/85">
              Your daily neighbourhood café beside Ashok Pan in City Light
              Town, Surat—brewing 7:30 AM to 11:30 PM.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/order"
                className="inline-flex h-12 items-center justify-center bg-[#F7C6D0] px-7 text-sm font-bold text-[#173F2D] transition-transform hover:-rotate-1"
              >
                Explore Menu
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-12 items-center justify-center border-2 border-[#FAF5EB]/60 px-7 text-sm font-semibold text-[#FAF5EB] transition-colors hover:bg-[#FAF5EB] hover:text-[#173F2D]"
              >
                Morning Takeaway
              </Link>
            </div>

            <p className="pt-4 font-mono text-xs text-[#F7C6D0]/80">
              {BRAND.shortAddress} · {BRAND.hours}
            </p>
          </div>

          {/* Right: Giant Odd-Shaped Photo Cutouts + Interactive Snoopy */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[430px] sm:min-h-[510px]">
            {/* Huge Organic Blob: Matcha Cloud */}
            <motion.div
              whileHover={{ rotate: 2, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative w-[310px] sm:w-[400px] aspect-square overflow-hidden shape-blob-a bg-[#FAF5EB]"
            >
              <Image
                src="/images/menu-matcha.jpg"
                alt="Iced Matcha Cloud"
                fill
                priority
                className="object-cover"
              />
            </motion.div>

            {/* Giant Arch Cutout Overlapping Lower-Left: Espresso Pull */}
            <motion.div
              whileHover={{ rotate: -5, scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="absolute -bottom-3 left-0 sm:left-2 w-[155px] sm:w-[190px] aspect-[3/3.8] overflow-hidden shape-arch bg-[#14231B] -rotate-6"
            >
              <Image
                src="/images/odd-redcup.jpg"
                alt="Espresso pour at Schmucks"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Interactive Snoopy Wall Art Speech Bubble (Click to cycle!) */}
            <button
              type="button"
              onClick={() => setLineIdx((i) => (i + 1) % SNOOPY_LINES.length)}
              className="group absolute -top-2 right-0 sm:right-2 max-w-[235px] text-left cursor-pointer"
              aria-label="Tap Snoopy for a note"
            >
              <div className="flex items-start gap-2.5 bg-[#FAF5EB] text-[#14231B] p-3.5 rotate-3 transition-transform group-hover:rotate-0 shadow-[4px_4px_0px_#F7C6D0]">
                <SchmucksSnoopyIcon className="h-9 w-9 shrink-0 transition-transform group-hover:-rotate-12" />
                <div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={lineIdx}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs font-medium leading-snug text-[#173F2D]"
                    >
                      &ldquo;{SNOOPY_LINES[lineIdx]}&rdquo;
                    </motion.p>
                  </AnimatePresence>
                  <span className="mt-1 block font-mono text-[9px] uppercase text-[#14231B]/55">
                    tap snoopy
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="checker-green-pink h-5 w-full" />
    </section>
  );
}
