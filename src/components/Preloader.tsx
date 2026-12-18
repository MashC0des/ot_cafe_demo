"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SchmucksSnoopyIcon } from "@/components/SchmucksMark";

const SCHMUCKS_WORDS = [
  "COFFEE.",
  "કૉફી.",
  "कॉफ़ी.",
  "抹茶.",
  "SNACCC?",
  "SCHMUCKS.",
];

export function Preloader() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const wordTimer = setInterval(() => {
      setIndex((prev) => {
        if (prev >= SCHMUCKS_WORDS.length - 1) {
          clearInterval(wordTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 230);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 1680);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const currentWord = SCHMUCKS_WORDS[index];
  const isFinal = index === SCHMUCKS_WORDS.length - 1;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="schmucks-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#173F2D] px-6 select-none"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <SchmucksSnoopyIcon className="h-12 w-12" />
            <div className="min-h-[76px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWord}
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  style={{ fontFamily: "var(--font-display)" }}
                  className={`text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.02em] ${
                    isFinal ? "text-[#F7C6D0]" : "text-[#FAF5EB]"
                  }`}
                >
                  {currentWord}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#F7C6D0]/80">
              MATCHA · COFFEE · SAVOURY
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
