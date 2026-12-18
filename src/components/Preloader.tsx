"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ODD_WORDS = [
  { word: "Odd.", isBrand: false },
  { word: "અનોખું.", isBrand: false }, // Gujarati — Surat's language
  { word: "अनोखा.", isBrand: false },  // Hindi
  { word: "異.", isBrand: false },      // Japanese
  { word: "Singulier.", isBrand: false },
  { word: "OddThree.", isBrand: true },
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
        if (prev >= ODD_WORDS.length - 1) {
          clearInterval(wordTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 220);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 1580);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const current = ODD_WORDS[index];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="oddthree-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white select-none"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={current.word}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className={`text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.035em] ${
                current.isBrand ? "text-[#B51A1A] font-medium" : "text-[#111111]"
              }`}
            >
              {current.word}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
