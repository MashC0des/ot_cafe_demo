"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

let hasPlayedSplash = false;

export function isSplashDone() {
  return hasPlayedSplash;
}

export function Preloader() {
  const [visible, setVisible] = useState(() => !hasPlayedSplash);

  useEffect(() => {
    if (hasPlayedSplash) return;
    hasPlayedSplash = true;
    document.body.style.overflow = "hidden";

    const exitTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 850);

    return () => {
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
            opacity: 0,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#B51A1A] text-white select-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <span className="block text-2xl sm:text-3xl font-medium tracking-[-0.03em]">
              OddThree Coffee Club
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
