"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS, BRAND } from "@/data/cafeData";
import { InteractiveSchmucksCup } from "@/components/SchmucksMark";

export function ExperiencesSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section className="bg-[#F7C6D0] text-[#173F2D] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        {/* Left: Interactive Cup Doodle & Flavor Remix */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <InteractiveSchmucksCup />
        </div>

        {/* Right: Minimal City Light Quotes & Culture */}
        <div className="lg:col-span-7 space-y-10">
          <div className="flex items-baseline justify-between border-b-2 border-[#173F2D]/20 pb-4">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl sm:text-4xl font-bold"
            >
              CITY LIGHT WORD
            </h2>
            <span className="font-mono text-xs font-semibold">
              {BRAND.rating}
            </span>
          </div>

          <div className="min-h-[140px] flex items-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -18 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <p className="text-2xl sm:text-3xl font-medium leading-snug text-[#14231B]">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#173F2D]/80">
                  {current.author} · {current.role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center border-2 border-[#173F2D] text-[#173F2D] hover:bg-[#173F2D] hover:text-[#F7C6D0] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center border-2 border-[#173F2D] text-[#173F2D] hover:bg-[#173F2D] hover:text-[#F7C6D0] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <span className="font-mono text-xs uppercase text-[#173F2D]/75">
              Morning takeaways? Call {BRAND.shortPhone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
