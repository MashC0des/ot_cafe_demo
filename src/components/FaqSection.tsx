"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "@/data/cafeData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative min-h-[72svh] w-full bg-[#F6F6F4] py-24 sm:py-32 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 border-b border-[#B51A1A]/25 pb-5 flex items-baseline justify-between">
          <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#121213]">
            Good to know<span className="text-[#B51A1A]">.</span>
          </h2>
          <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#B51A1A]">
            0{FAQS.length}
          </span>
        </div>

        <div className="divide-y divide-[#121213]/12 border-b border-[#121213]/12">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group"
                >
                  <span
                    className={`text-lg sm:text-xl font-normal tracking-[-0.02em] transition-colors duration-300 ${
                      isOpen
                        ? "text-[#B51A1A]"
                        : "text-[#121213] group-hover:text-[#B51A1A]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span className="text-xl font-light text-[#5C5E64] select-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[14px] sm:text-[15px] leading-relaxed text-[#5C5E64]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
