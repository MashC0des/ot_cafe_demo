"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { OddThreeAlienCoverCard } from "@/components/OddThreeMark";

export function PhilosophySection() {
  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-28 border-b border-black/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Authentic OddThree Red Alien Cover Card + Concrete Bar Photo */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <OddThreeAlienCoverCard />
          <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#E5E7EB]">
            <Image
              src="/images/odd-concrete.jpg"
              alt="Minimalist raw concrete coffee counter at OddThree"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Authentic founders narrative + crisp spec table */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A]">
            Our Story
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.08] tracking-[-0.03em] text-[#111111]">
            Three odd founders behind one neighborhood coffee club
          </h2>
          <p className="text-[15px] leading-relaxed text-[#555555]">
            We united with a simple vision: bringing the best coffees across the
            world to Surat without the stiffness of a typical specialty bar.
            Raw concrete walls, warm indirect light, red ceramic cups, and
            tables built to keep you staying a while.
          </p>

          <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Manual Brews</dt>
              <dd className="text-[#111111] font-medium">
                V60, Kalita, AeroPress &amp; French Press
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">House Cold Craft</dt>
              <dd className="text-[#111111] font-medium">
                Nitro, Barrel Cold Brew &amp; Kombucha
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Food Philosophy</dt>
              <dd className="text-[#111111] font-medium">
                100% Vegetarian All-Day Menu
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#555555]">Parking &amp; Access</dt>
              <dd className="text-[#111111] font-medium">
                Free Lot &amp; Street Parking · {BRAND.shortAddress}
              </dd>
            </div>
          </dl>

          <div className="pt-1">
            <Link
              href="/philosophy"
              className="text-sm font-medium text-[#B51A1A] hover:underline underline-offset-4"
            >
              Read our story →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
