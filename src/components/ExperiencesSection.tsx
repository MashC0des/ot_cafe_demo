"use client";

import Image from "next/image";
import Link from "next/link";

const MOMENTS = [
  {
    title: "Quick Schmucks Runs",
    when: "Daily · From 7:30 AM",
    tag: "Call 92745-44599",
    shape: "shape-arch",
    description:
      "Morning curbside takeaways in signature green-straw cups and 4-cup carriers before work or lectures.",
    image: "/images/odd-redcup.jpg",
  },
  {
    title: "Clocked In For The Day",
    when: "Solo Dates & Work",
    tag: "Schmucks Inside",
    shape: "shape-blob-a",
    description:
      "Bring your laptop or a good book—matcha clouds, double chocolate cookies, and calm indoor seating.",
    image: "/images/odd-steelbar.jpg",
  },
  {
    title: "Saturdays = Tiramisu",
    when: "Every Saturday",
    tag: "Limited Batch · ₹290",
    shape: "shape-ticket",
    description:
      "Espresso-soaked layers with rich mascarpone cream—only on Saturdays until the tray sells out.",
    image: "/images/menu-cheesecake.jpg",
  },
];

export function ExperiencesSection() {
  return (
    <section className="bg-[#F7C6D0] text-[#14231B] py-20 sm:py-28 border-b-2 border-[#14231B]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#173F2D]/25 pb-8 mb-14">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#173F2D] mb-2">
              @getschmucked
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#173F2D]"
            >
              DAILY RITUALS AT CITY LIGHT
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center rounded-full bg-[#173F2D] px-5 py-2.5 text-sm font-semibold text-[#FAF5EB] hover:bg-[#14231B] transition-colors self-start sm:self-auto"
          >
            Read café notes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {MOMENTS.map((item) => (
            <article key={item.title} className="group flex flex-col">
              <div
                className={`relative aspect-[4/3.6] w-full overflow-hidden border-[3px] border-[#14231B] bg-[#FAF5EB] shadow-[6px_6px_0px_#173F2D] ${item.shape}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-center justify-between font-mono text-xs">
                <span className="rounded-full bg-[#173F2D] px-3 py-0.5 font-semibold text-[#FAF5EB]">
                  {item.when}
                </span>
                <span className="text-[#173F2D] font-medium">{item.tag}</span>
              </div>
              <h3
                style={{ fontFamily: "var(--font-display)" }}
                className="mt-3 text-2xl font-bold text-[#173F2D]"
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#14231B]/80">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
