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
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332]">
              City Light Town · Athwa, Surat
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.02] tracking-[-0.035em] text-[#141514]">
              Your daily neighbourhood café. Come, get schmucked.
            </h1>

            <p className="max-w-md text-[15px] leading-relaxed text-[#555555]">
              Matcha clouds, Vietnamese coffees, house-special cold brews, and
              sourdough schmuckwiches beside Ashok Pan—open daily from 7:30 AM
              until 11:30 PM.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/order"
                className="inline-flex h-11 items-center justify-center bg-[#1B4332] px-6 text-[13px] font-medium text-[#F4B6C2] transition-colors hover:bg-[#141514] hover:text-white"
              >
                Explore Menu &amp; Order
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-11 items-center justify-center border border-black/20 px-6 text-[13px] font-medium text-[#141514] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
              >
                Book / Takeaway
              </Link>
            </div>

            <div className="pt-6 border-t border-black/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#555555]">
              <div>
                <span className="block text-[#141514] font-medium">Hours</span>
                <span>Daily 7:30 AM – 11:30 PM</span>
              </div>
              <div>
                <span className="block text-[#141514] font-medium">Focus</span>
                <span>Matcha · Coffee · Snaccc?</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[#141514] font-medium">Takeaway</span>
                <span className="font-mono">{BRAND.phone}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Signature Matcha Cloud Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: baseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/4.6] sm:aspect-[5/4.8] w-full overflow-hidden bg-[#ECEEF1]">
              <motion.div style={{ scale: imageScale }} className="h-full w-full">
                <Image
                  src="/images/menu-matcha.jpg"
                  alt="Iced Matcha Cloud at Schmucks City Light"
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
