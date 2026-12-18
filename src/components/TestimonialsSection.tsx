"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS, BRAND } from "@/data/cafeData";

export function TestimonialsSection() {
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
    <section className="bg-[#FAF5EB] py-20 sm:py-28 border-b-2 border-[#14231B]">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="rounded-[2.4rem] border-[3px] border-[#14231B] bg-white p-8 sm:p-14 shadow-[8px_8px_0px_#173F2D]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#14231B]/12 pb-5 mb-10">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl sm:text-4xl font-bold text-[#173F2D]"
            >
              WHAT CITY LIGHT SAYS
            </h2>
            <span className="inline-block rounded-full bg-[#F4D35E] border border-[#14231B] px-3.5 py-1 font-mono text-xs font-bold text-[#14231B]">
              {BRAND.rating}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 sm:gap-10">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#14231B] bg-[#F7C6D0] text-[#173F2D] transition-colors hover:bg-[#173F2D] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="min-h-[180px] flex-1 flex items-center justify-center text-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -18 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 max-w-2xl mx-auto"
                >
                  <p className="text-lg sm:text-2xl font-medium leading-snug text-[#14231B]">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#173F2D]">
                    {current.author} · {current.role}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#14231B] bg-[#F7C6D0] text-[#173F2D] transition-colors hover:bg-[#173F2D] hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
