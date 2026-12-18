"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksMenuPosterCard } from "@/components/SchmucksMark";

export function PhilosophySection() {
  return (
    <section className="bg-[#FAF5EB] py-20 sm:py-28 border-b-2 border-[#14231B]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Odd-Shaped Brand Collage: Tilted Menu Poster + Blob Photo */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <SchmucksMenuPosterCard />
          <div className="relative aspect-square w-full overflow-hidden shape-blob-b border-[3px] border-[#14231B] shadow-[6px_6px_0px_#173F2D] bg-[#ECEEF1]">
            <Image
              src="/images/odd-concrete.jpg"
              alt="Schmucks concrete counter and interior"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Bold Bouncy Narrative + Pill Specs */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block -rotate-2 rounded-full bg-[#173F2D] px-4 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F7C6D0]">
            The Vibe
          </span>
          <h2
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl font-bold leading-[1.0] text-[#173F2D]"
          >
            QUICK COFFEE RUNS, SOLO DATES &amp; LATE-NIGHT HANGS
          </h2>
          <p className="text-base leading-relaxed text-[#14231B]/80">
            Tucked beside Ashok Pan in Ashiyana Apartment, Schmucks pairs a
            forest-green curved awning and matte-black wavy arch bar with
            playful specials, cold-foam matchas, and checkerboard boxes packed
            with sourdough schmuckwiches.
          </p>

          <dl className="divide-y-2 divide-[#14231B]/12 border-y-2 border-[#14231B]/12 text-sm">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="font-semibold text-[#173F2D]">Matcha Bar</dt>
              <dd className="text-right text-[#14231B]">
                Matcha Cloud, Green Flag, Peach Please &amp; Strawberry
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="font-semibold text-[#173F2D]">House Specials</dt>
              <dd className="text-right text-[#14231B]">
                Coffee Cloud, Cran Brew, Popcorn Latte &amp; G&amp;T
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="font-semibold text-[#173F2D]">Saturday Ritual</dt>
              <dd className="text-right text-[#14231B]">
                House Tiramisu — Only on Saturdays (₹290)
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="font-semibold text-[#173F2D]">Takeaway</dt>
              <dd className="text-right font-mono text-[#14231B]">
                {BRAND.phone} · {BRAND.shortAddress}
              </dd>
            </div>
          </dl>

          <div className="pt-1">
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-5 py-2.5 text-sm font-bold text-[#173F2D] shadow-[3px_3px_0px_#14231B] hover:-translate-y-0.5 transition-transform"
            >
              About @getschmucked →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
