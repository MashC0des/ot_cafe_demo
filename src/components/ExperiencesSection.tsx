"use client";

import Image from "next/image";
import Link from "next/link";

const GATHERINGS = [
  {
    title: "Reading Room",
    when: "Thursdays · 4:00 – 6:00 PM",
    partner: "with @openbook.srt",
    description:
      "Quiet communal reading hours on the concrete floor—bring whatever book you're into, grab a flat white, and unwind.",
    image: "/images/space-study.jpg",
  },
  {
    title: "The NOOSH Ritual",
    when: "Weekend Pop-Ups",
    partner: "Bite & Brew",
    description:
      "Collaborative food and coffee pairing sessions experimenting with citrus espresso remixes, house ferments, and small plates.",
    image: "/images/menu-tartine.jpg",
  },
  {
    title: "Manual Brew & Table Nights",
    when: "Daily · 8:30 AM – 12:00 AM",
    partner: "IWC 3rd Floor",
    description:
      "V60, Kalita, and AeroPress pours alongside chess tables and unplanned conversations that keep you here past midnight.",
    image: "/images/odd-latte.jpg",
  },
];

export function ExperiencesSection() {
  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-28 border-b border-black/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8 mb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
              Community
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
              Tables that keep you here
            </h2>
          </div>
          <Link
            href="/journal"
            className="text-sm font-medium text-[#111111] hover:text-[#B51A1A] transition-colors"
          >
            Club notes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GATHERINGS.map((item) => (
            <article key={item.title} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEEF1]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#666666]">
                <span className="font-medium text-[#B51A1A]">{item.when}</span>
                <span>{item.partner}</span>
              </div>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#111111]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
