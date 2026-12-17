"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SPACES, SpaceItem } from "@/data/cafeData";

export function SpacesSection() {
  const [selectedSpace, setSelectedSpace] = useState<SpaceItem | null>(null);

  return (
    <section className="bg-[#111111] text-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-8 mb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#E03535] mb-2">
              The Space
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em]">
              Inside 310, IWC
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/65">
            Curved glass entrance, concrete espresso counter, calm work tables,
            and a 3rd-floor terrace open till midnight.
          </p>
        </div>

        {/* Clean 3-column architectural gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPACES.map((space) => (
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
              <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#1D1D1F]">
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-4 space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-normal tracking-[-0.02em] text-white group-hover:text-[#E03535] transition-colors">
                    {space.name}
                  </h3>
                  <span className="text-xs text-white/50">{space.capacity}</span>
                </div>
                <p className="text-sm text-white/65 leading-relaxed">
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 md:grid-cols-2 overflow-hidden bg-white text-[#111111]"
            >
              <button
                type="button"
                onClick={() => setSelectedSpace(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-white text-[#111111] hover:bg-[#B51A1A] hover:text-white transition-colors cursor-pointer"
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
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#B51A1A]">
                    {selectedSpace.capacity}
                  </p>
                  <h3 className="text-3xl font-normal tracking-[-0.03em]">
                    {selectedSpace.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555555]">
                    {selectedSpace.description}
                  </p>
                  <ul className="space-y-2 border-t border-black/10 pt-4 text-xs text-[#111111]/80">
                    {selectedSpace.features.map((feat) => (
                      <li key={feat}>— {feat}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/booking?space=${selectedSpace.id}`}
                  onClick={() => setSelectedSpace(null)}
                  className="inline-flex h-11 items-center justify-center bg-[#B51A1A] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#111111]"
                >
                  Hold a Table Here
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
