"use client";

import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksSnoopyIcon } from "@/components/SchmucksMark";

export function VisitSection() {
  return (
    <section className="relative bg-[#FAF5EB] text-[#173F2D]">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#173F2D]/60">
              {BRAND.hours} · {BRAND.rating}
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="mt-4 text-5xl sm:text-7xl lg:text-8xl leading-[0.9] font-bold tracking-tight text-[#173F2D]"
            >
              BESIDE
              <br />
              ASHOK PAN.
            </h2>
            <p className="mt-6 max-w-lg text-base sm:text-lg text-[#14231B]/80 leading-relaxed">
              {BRAND.address}. Curbside bistro tables outdoors, bar inside, and
              car-window takeaway from 7:30 AM.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/booking"
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-flex items-center bg-[#173F2D] px-7 py-3.5 text-sm font-bold text-[#F7C6D0] hover:bg-[#14231B] transition-colors"
              >
                Hold a spot →
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-[#173F2D] border-b border-[#173F2D]/40 pb-1 hover:border-[#173F2D]"
              >
                WhatsApp {BRAND.shortPhone}
              </a>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-[#173F2D] border-b border-[#173F2D]/40 pb-1 hover:border-[#173F2D]"
              >
                Directions
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-[#173F2D] border-b border-[#173F2D]/40 pb-1 hover:border-[#173F2D]"
              >
                @getschmucked
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="inline-flex flex-col items-start lg:items-end gap-3 text-left lg:text-right">
              <div className="h-16 w-16 rounded-full bg-[#F7C6D0] flex items-center justify-center p-2.5 text-[#14231B]">
                <SchmucksSnoopyIcon className="h-11 w-11" />
              </div>
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="text-xl text-[#173F2D]"
              >
                &ldquo;your daily neighbourhood café&rdquo;
              </p>
              <p className="font-mono text-xs text-[#173F2D]/60">
                Saturday Tiramisu drops 6 PM · till it&apos;s gone
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="checker-green-pink h-3.5 w-full opacity-90" />
    </section>
  );
}
