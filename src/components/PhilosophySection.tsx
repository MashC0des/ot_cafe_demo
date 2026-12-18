"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksMenuPosterCard } from "@/components/SchmucksMark";

export function PhilosophySection() {
  return (
    <section className="bg-[#F9F7F2] py-20 sm:py-28 border-b border-black/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Brand Menu Poster Card + Concrete Interior Photo */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <SchmucksMenuPosterCard />
          <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#E5E7EB]">
            <Image
              src="/images/odd-concrete.jpg"
              alt="Schmucks concrete counter and interior"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Authentic Schmucks narrative + spec list */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332]">
            The Vibe
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.08] tracking-[-0.03em] text-[#141514]">
            Quick coffee runs, solo dates &amp; late-night City Light hangs
          </h2>
          <p className="text-[15px] leading-relaxed text-[#555555]">
            Tucked beside Ashok Pan in Ashiyana Apartment, Schmucks pairs a
            forest-green curved awning and matte-black wavy arch bar with
            playful specials, cold-foam matchas, and checkerboard boxes packed
            with sourdough schmuckwiches.
          </p>

          <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Matcha Bar</dt>
              <dd className="text-[#141514] font-medium">
                Matcha Cloud, Green Flag, Peach Please &amp; Strawberry
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">House Specials</dt>
              <dd className="text-[#141514] font-medium">
                Coffee Cloud, Cran Brew, Popcorn Latte &amp; G&amp;T
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Saturday Ritual</dt>
              <dd className="text-[#141514] font-medium">
                House Tiramisu — Only on Saturdays (₹290)
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Morning Takeaways</dt>
              <dd className="text-[#141514] font-medium font-mono">
                {BRAND.phone} · {BRAND.shortAddress}
              </dd>
            </div>
          </dl>

          <div className="pt-1">
            <Link
              href="/philosophy"
              className="text-sm font-medium text-[#1B4332] hover:underline underline-offset-4"
            >
              About @getschmucked →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
