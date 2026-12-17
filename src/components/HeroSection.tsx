"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { isSplashDone } from "@/components/Preloader";
import { BRAND } from "@/data/cafeData";
import { OddThreeEmblem } from "@/components/OddThreeMark";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [baseDelay] = useState(() => (isSplashDone() ? 0.08 : 1.32));
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.0005,
  });

  const textY = useTransform(smoothProgress, [0, 1], [0, -45]);
  const photoY = useTransform(smoothProgress, [0, 1], [0, 50]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden dot-paper flex flex-col justify-between pt-20 pb-6 px-6 sm:px-10 md:px-14"
    >
      <div className="mx-auto max-w-6xl w-full flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center py-2">
        {/* Left: Authentic OddThree voice + upright tight DM Sans */}
        <motion.div
          style={{ y: textY }}
          className="md:col-span-6 space-y-6 lg:space-y-7"
        >
          <div className="flex items-center gap-3">
            <OddThreeEmblem className="h-7 w-7 shrink-0" />
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#B51A1A]">
              OddThree Coffee Club · IWC, Vesu
            </p>
          </div>

          <h1 className="text-[2.75rem] sm:text-[3.7rem] lg:text-[4.2rem] font-normal leading-[1.01] tracking-[-0.035em] text-[#121213]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                We weren&apos;t meant
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: baseDelay + 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                to do the ordinary<span className="text-[#B51A1A]">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="h-[2px] w-14 origin-left bg-[#B51A1A]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: baseDelay + 0.28 }}
            className="max-w-md text-[15px] leading-relaxed text-[#5C5E64]"
          >
            Exceptional specialty coffees, house-brewed kombucha, and a 100%
            vegetarian kitchen on the 3rd floor of IWC—brewing daily until
            midnight.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: baseDelay + 0.38 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/order"
              className="inline-flex h-11 items-center justify-center bg-[#B51A1A] px-7 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#121213]"
            >
              Explore menu
            </Link>
            <Link
              href="/booking"
              className="inline-flex h-11 items-center justify-center border border-[#121213]/30 px-7 text-[13px] font-medium text-[#121213] transition-colors duration-300 hover:border-[#B51A1A] hover:text-[#B51A1A]"
            >
              Book a table
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: Signature Crimson Ceramic Espresso Pull */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: baseDelay + 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6 flex justify-center md:justify-end"
        >
          <div className="relative aspect-[4/5] w-full max-w-[360px] lg:max-w-[405px] overflow-hidden bg-[#ECEEF1] border-b-[3px] border-[#B51A1A]">
            <Image
              src="/images/odd-redcup.jpg"
              alt="Espresso pulling into OddThree red ceramic cup"
              fill
              priority
              className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>

      {/* Quiet bottom bar & 1px scroll hairline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: baseDelay + 0.52, duration: 0.8 }}
        className="mx-auto max-w-6xl w-full flex items-end justify-between font-mono text-[11px] tracking-[0.06em] uppercase text-[#5C5E64]"
      >
        <span>{BRAND.hours}</span>

        <div className="relative h-7 w-px overflow-hidden bg-[#121213]/15" aria-hidden="true">
          <span className="animate-cue absolute inset-x-0 top-0 h-3 bg-[#B51A1A]" />
        </div>

        <span className="hidden sm:inline text-[#B51A1A] font-medium">{BRAND.rating}</span>
      </motion.div>
    </section>
  );
}
