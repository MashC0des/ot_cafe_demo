"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SCHMUCKS_WORDS = [
  { word: "Coffee.", isBrand: false },
  { word: "કૉફી.", isBrand: false },   // Gujarati
  { word: "कॉफ़ी.", isBrand: false },   // Hindi
  { word: "抹茶.", isBrand: false },     // Japanese (Matcha)
  { word: "Snaccc?", isBrand: false },
  { word: "schmucks.", isBrand: true },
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
        if (prev >= SCHMUCKS_WORDS.length - 1) {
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

  const current = SCHMUCKS_WORDS[index];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="schmucks-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B4332] select-none"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={current.word}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className={`text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.035em] ${
                current.isBrand ? "text-[#F4B6C2]" : "text-white"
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
