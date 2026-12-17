"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { isSplashDone } from "@/components/Preloader";
import { BRAND } from "@/data/cafeData";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [baseDelay] = useState(() => (isSplashDone() ? 0.04 : 0.78));

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.0005,
  });

  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={ref}
      className="relative bg-white pt-16 border-b border-black/10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Typography Block */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A]">
              IWC 310 · Vesu, Surat
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.02] tracking-[-0.035em] text-[#111111]">
              Good coffee, better company. Brewed otherwise.
            </h1>

            <p className="max-w-md text-[15px] leading-relaxed text-[#555555]">
              {BRAND.tagline} House-brewed kombucha, single-origin manual pours,
              and a 100% vegetarian kitchen open daily until midnight.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/order"
                className="inline-flex h-11 items-center justify-center bg-[#B51A1A] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#111111]"
              >
                View Menu & Order
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-11 items-center justify-center border border-black/20 px-6 text-[13px] font-medium text-[#111111] transition-colors hover:border-black"
              >
                Book a Table
              </Link>
            </div>

            <div className="pt-6 border-t border-black/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#555555]">
              <div>
                <span className="block text-[#111111] font-medium">Hours</span>
                <span>Daily 8:30 AM – 12 AM</span>
              </div>
              <div>
                <span className="block text-[#111111] font-medium">Kitchen</span>
                <span>100% Vegetarian</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[#111111] font-medium">Address</span>
                <span>3rd Floor, IWC, VIP Rd</span>
              </div>
            </div>
          </motion.div>

          {/* Right Clean Studio Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: baseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/4.6] sm:aspect-[5/4.8] w-full overflow-hidden bg-[#ECEEF1]">
              <motion.div style={{ scale: imageScale }} className="h-full w-full">
                <Image
                  src="/images/odd-redcup.jpg"
                  alt="Espresso pulling into OddThree red ceramic cup"
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
