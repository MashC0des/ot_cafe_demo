"use client";

import Image from "next/image";
import Link from "next/link";

const MOMENTS = [
  {
    title: "Quick Schmucks Runs",
    when: "Daily · From 7:30 AM",
    tag: "Call 92745-44599",
    description:
      "Morning curbside takeaways in signature green-straw cups and 4-cup carriers before work or lectures.",
    image: "/images/odd-redcup.jpg",
  },
  {
    title: "Clocked In For The Day",
    when: "Solo Dates & Work",
    tag: "Schmucks Inside",
    description:
      "Bring your laptop or a good book—matcha clouds, double chocolate cookies, and calm indoor seating.",
    image: "/images/odd-steelbar.jpg",
  },
  {
    title: "Saturdays = Tiramisu",
    when: "Every Saturday",
    tag: "Limited Batch · ₹290",
    description:
      "Espresso-soaked layers with rich mascarpone cream—only on Saturdays until the tray sells out.",
    image: "/images/menu-cheesecake.jpg",
  },
];

export function ExperiencesSection() {
  return (
    <section className="bg-[#F9F7F2] py-20 sm:py-28 border-b border-black/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-8 mb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332] mb-2">
              @getschmucked
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#141514]">
              Daily rituals at City Light
            </h2>
          </div>
          <Link
            href="/journal"
            className="text-sm font-medium text-[#141514] hover:text-[#1B4332] transition-colors"
          >
            Read café notes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOMENTS.map((item) => (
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
                <span className="font-medium text-[#1B4332]">{item.when}</span>
                <span>{item.tag}</span>
              </div>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#141514]">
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
