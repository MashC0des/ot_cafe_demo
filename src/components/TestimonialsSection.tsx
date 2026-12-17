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
    <section className="relative min-h-[75svh] w-full bg-white py-24 sm:py-32 px-6 sm:px-10 md:px-14 flex items-center justify-center">
      <div className="mx-auto max-w-4xl w-full">
        <div className="flex items-baseline justify-between border-b border-[#B51A1A]/25 pb-4 mb-14">
          <div className="flex items-baseline gap-4">
            <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#121213]">
              Familiar faces<span className="text-[#B51A1A]">.</span>
            </h2>
            <span className="hidden sm:inline font-mono text-[11px] font-medium text-[#B51A1A]">
              {BRAND.rating}
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#B51A1A]">
            0{index + 1} / 0{TESTIMONIALS.length}
          </span>
        </div>

        <div className="flex items-center justify-between gap-6 sm:gap-12">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous guest note"
            className="group flex h-11 w-11 shrink-0 items-center justify-center border border-[#121213]/15 text-[#121213] transition-colors hover:border-[#B51A1A] hover:text-[#B51A1A] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>

          <div className="min-h-[210px] flex-1 flex items-center justify-center text-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5 max-w-2xl mx-auto"
              >
                <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-[#121213]">
                  {current.headline}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#5C5E64]">
                  {current.quote}
                </p>
                <div className="pt-2 text-xs tracking-[0.06em] uppercase text-[#121213]">
                  <span>{current.author}</span>
                  <span className="mx-2 text-[#5C5E64]">·</span>
                  <span className="text-[#5C5E64]">{current.role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next guest note"
            className="group flex h-11 w-11 shrink-0 items-center justify-center border border-[#121213]/15 text-[#121213] transition-colors hover:border-[#B51A1A] hover:text-[#B51A1A] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
