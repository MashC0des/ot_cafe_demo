"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GREETINGS = [
  "odd coffee.",
  "odd people.",
  "odd place.",
  "odd food.",
  "odd three.",
];

let hasPlayedSplash = false;

export function isSplashDone() {
  return hasPlayedSplash;
}

export function Preloader() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(() => !hasPlayedSplash);

  useEffect(() => {
    if (hasPlayedSplash) return;
    hasPlayedSplash = true;
    document.body.style.overflow = "hidden";

    const wordTimer = setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          clearInterval(wordTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 220);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 1380);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="oddthree-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F6F6F4] select-none"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={GREETINGS[index]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className={`text-3xl md:text-5xl font-normal tracking-[-0.035em] ${
                index === GREETINGS.length - 1
                  ? "text-[#B51A1A]"
                  : "text-[#121213]"
              }`}
            >
              {GREETINGS[index]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
