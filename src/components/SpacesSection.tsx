"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SPACES, SpaceItem } from "@/data/cafeData";

const SPACE_SHAPES = [
  "shape-blob-a",
  "shape-arch",
  "rounded-[3rem] -rotate-1",
];

export function SpacesSection() {
  const [selectedSpace, setSelectedSpace] = useState<SpaceItem | null>(null);

  return (
    <section className="bg-[#13231B] text-[#FAF5EB] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#F7C6D0]/20 pb-8 mb-14">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F4D35E] mb-2">
              The Space
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F7C6D0]"
            >
              INSIDE &amp; CURBSIDE
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#FAF5EB]/75">
            Round bistro tables under the green awning, our wavy matte-black
            arch bar, and sticky-note walls indoors.
          </p>
        </div>

        {/* 3 Distinct Odd-Shaped Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SPACES.map((space, idx) => (
            <div
              key={space.id}
              onClick={() => setSelectedSpace(space)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelectedSpace(space);
              }}
              className="group cursor-pointer"
            >
              <div
                className={`relative aspect-[4/4.4] w-full overflow-hidden border-[3px] border-[#F7C6D0] bg-[#173F2D] shadow-[6px_6px_0px_#F7C6D0] transition-transform duration-500 group-hover:-translate-y-1.5 ${
                  SPACE_SHAPES[idx % SPACE_SHAPES.length]
                }`}
              >
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 space-y-1.5 text-center sm:text-left">
                <span className="inline-block rounded-full bg-[#F7C6D0]/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F7C6D0]">
                  {space.capacity}
                </span>
                <h3
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl font-bold text-[#FAF5EB] group-hover:text-[#F4D35E] transition-colors"
                >
                  {space.name}
                </h3>
                <p className="text-sm text-[#FAF5EB]/70 leading-relaxed">
                  {space.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Space Detail Modal */}
      <AnimatePresence>
        {selectedSpace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSpace(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[2rem] border-[3px] border-[#14231B] bg-[#FAF5EB] text-[#14231B] shadow-[8px_8px_0px_#F7C6D0]"
            >
              <button
                type="button"
                onClick={() => setSelectedSpace(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#14231B] bg-[#F7C6D0] text-[#173F2D] hover:bg-[#173F2D] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-64 md:h-auto min-h-[320px]">
                <Image
                  src={selectedSpace.image}
                  alt={selectedSpace.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-[#173F2D] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F7C6D0]">
                    {selectedSpace.capacity}
                  </span>
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-3xl font-bold text-[#173F2D]"
                  >
                    {selectedSpace.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#14231B]/80">
                    {selectedSpace.description}
                  </p>
                  <ul className="space-y-2 border-t-2 border-[#14231B]/10 pt-4 text-xs text-[#14231B]">
                    {selectedSpace.features.map((feat) => (
                      <li key={feat}>— {feat}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/booking?space=${selectedSpace.id}`}
                  onClick={() => setSelectedSpace(null)}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#173F2D] border-2 border-[#14231B] px-6 text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors"
                >
                  Hold a Table / Order Curbside
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
