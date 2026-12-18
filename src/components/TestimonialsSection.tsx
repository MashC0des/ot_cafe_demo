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
    <section className="bg-white py-20 sm:py-28 border-b border-black/10">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-black/10 pb-5 mb-12">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#141514]">
            What City Light says
          </h2>
          <span className="text-xs font-medium text-[#1B4332]">
            {BRAND.rating}
          </span>
        </div>

        <div className="flex items-center justify-between gap-6 sm:gap-12">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-black/15 text-[#141514] transition-colors hover:border-[#1B4332] hover:text-[#1B4332] cursor-pointer"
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
                <p className="text-xl sm:text-2xl font-normal leading-snug tracking-[-0.02em] text-[#141514]">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p className="text-xs uppercase tracking-[0.08em] text-[#666666]">
                  {current.author} · {current.role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-black/15 text-[#141514] transition-colors hover:border-[#1B4332] hover:text-[#1B4332] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
