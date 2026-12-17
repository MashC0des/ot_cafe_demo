"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { PHILOSOPHY_PILLARS } from "@/data/cafeData";
import { StampArtwork } from "@/components/StampArtwork";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.0005,
  });

  const leftY = useTransform(smoothProgress, [0, 1], [38, -32]);
  const rightY = useTransform(smoothProgress, [0, 1], [-26, 28]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[95svh] w-full bg-[#F6F6F4] py-24 sm:py-32 px-6 sm:px-10 md:px-14 flex items-center overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        <motion.div
          style={{ y: leftY }}
          className="lg:col-span-7 space-y-12"
        >
          <div className="space-y-4">
            <div className="h-[2px] w-12 bg-[#B51A1A]" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.02] font-normal tracking-[-0.035em] text-[#121213]">
              Three odd founders. One coffee club<span className="text-[#B51A1A]">.</span>
            </h2>
            <p className="max-w-lg text-[15px] text-[#5C5E64] leading-relaxed pt-1">
              We united with a vision of bringing the best coffees across the
              world to Vesu, Surat. We are odd people, and we like odd stuff—so
              we built a space that brews otherwise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="border-l-2 border-[#B51A1A] pl-4"
              >
                <h3 className="text-xl sm:text-2xl font-normal tracking-[-0.02em] text-[#121213]">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#B51A1A]">
                  {pillar.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y: rightY }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <StampArtwork />
        </motion.div>
      </div>
    </section>
  );
}
