"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SPACES, SpaceItem } from "@/data/cafeData";

export function SpacesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSpace, setSelectedSpace] = useState<SpaceItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.0005,
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-52%"]);
  const progressScale = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  return (
    <section className="relative bg-[#121213] text-[#F6F6F4]">
      {/* Desktop Sticky Horizontal Scroll */}
      <div ref={containerRef} className="hidden md:block relative h-[260vh]">
        <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex items-center gap-10 pl-14 pr-24 will-change-transform"
          >
            <div className="w-[30vw] max-w-[360px] shrink-0 pr-6 space-y-5">
              <div className="flex items-baseline justify-between border-b border-[#B51A1A]/50 pb-3 font-mono text-[11px] tracking-[0.08em] uppercase text-white/65">
                <span>IWC · 3rd Floor</span>
                <span className="tabular-nums text-[#E03535]">03</span>
              </div>
              <h2 className="text-5xl lg:text-6xl leading-[0.98] font-normal tracking-[-0.035em] text-[#F6F6F4]">
                Three zones<span className="text-[#E03535]">.</span>
              </h2>
              <p className="text-sm text-white/65 leading-relaxed max-w-xs">
                Raw concrete, brushed stainless steel, warm indirect light, and
                a 3rd-floor Vesu terrace. Select a zone to inspect or book.
              </p>

              <div className="pt-3 max-w-[160px]">
                <div className="h-px w-full bg-white/20 overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressScale }}
                    className="h-full origin-left bg-[#B51A1A]"
                  />
                </div>
              </div>
            </div>

            {SPACES.map((space, idx) => (
              <div
                key={space.id}
                onClick={() => setSelectedSpace(space)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedSpace(space);
                }}
                className="group relative w-[34vw] max-w-[430px] shrink-0 cursor-pointer"
              >
                <div className="relative h-[64vh] w-full overflow-hidden bg-[#0A0A0B] border-b-2 border-transparent transition-colors duration-300 group-hover:border-[#B51A1A]">
                  <Image
                    src={space.image}
                    alt={space.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/15 pt-3">
                  <div>
                    <h3 className="text-2xl font-normal tracking-[-0.025em] text-[#F6F6F4] group-hover:text-[#E03535] transition-colors">
                      {space.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/60">
                      {space.tagline}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#E03535]">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile Clean Swipe */}
      <div className="md:hidden py-20 px-6 space-y-8">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-white/55">
            <span>IWC · 3rd Floor</span>
            <span className="tabular-nums">03</span>
          </div>
          <h2 className="text-4xl font-normal tracking-[-0.03em] text-[#F6F6F4]">
            Three zones.
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {SPACES.map((space, idx) => (
            <div
              key={space.id}
              onClick={() => setSelectedSpace(space)}
              className="w-[82vw] shrink-0 snap-center cursor-pointer"
            >
              <div className="relative h-[400px] w-full overflow-hidden bg-[#0A0A0B]">
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-white/15 pt-2.5">
                <div>
                  <h3 className="text-xl font-normal tracking-[-0.02em] text-[#F6F6F4]">
                    {space.name}
                  </h3>
                  <p className="text-xs text-white/65">{space.tagline}</p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#B51A1A]">
                  0{idx + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architectural Detail Modal */}
      <AnimatePresence>
        {selectedSpace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSpace(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0A0A0B]/80 p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#F6F6F4] text-[#121213]"
            >
              <button
                type="button"
                onClick={() => setSelectedSpace(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-[#F6F6F4] text-[#121213] hover:bg-[#B51A1A] hover:text-white transition-colors cursor-pointer"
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
                  <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#B51A1A]">
                    {selectedSpace.capacity}
                  </p>
                  <h3 className="text-3xl font-normal tracking-[-0.03em] text-[#121213]">
                    {selectedSpace.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C5E64]">
                    {selectedSpace.description}
                  </p>
                  <ul className="space-y-2 border-t border-[#121213]/12 pt-4">
                    {selectedSpace.features.map((feat) => (
                      <li key={feat} className="text-xs text-[#121213]/85">
                        — {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/booking?space=${selectedSpace.id}`}
                  onClick={() => setSelectedSpace(null)}
                  className="inline-flex h-11 items-center justify-center bg-[#B51A1A] px-6 text-[12px] font-medium text-white transition-colors hover:bg-[#121213]"
                >
                  Hold a table here
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
