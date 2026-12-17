"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { EXPERIENCES } from "@/data/cafeData";
import { VinylSketchSVG } from "@/components/VinylSketchSVG";

const SKETCH_PATHS: Record<string, string> = {
  cowork: "/images/exp-cowork.jpg",
  cupping: "/images/exp-cupping.jpg",
  cinema: "/images/exp-cinema.jpg",
  games: "/images/exp-games.jpg",
  evenings: "/images/exp-evenings.jpg",
};

export function ExperiencesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.0005,
  });

  const x = useTransform(smoothProgress, [0, 1], ["6%", "-62%"]);

  return (
    <section className="relative bg-[#121213] text-[#F6F6F4]">
      {/* Desktop Sticky Horizontal Track */}
      <div ref={containerRef} className="hidden md:block relative h-[340vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-6xl px-14 pb-8 pt-6 flex items-baseline justify-between">
            <h2 className="text-4xl lg:text-5xl font-normal tracking-[-0.035em] text-[#F6F6F4]">
              Club gatherings<span className="text-[#E03535]">.</span>
            </h2>
            <span className="font-mono text-[11px] tabular-nums tracking-[0.1em] uppercase text-[#E03535]">
              06
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <motion.div
              style={{ x }}
              className="flex gap-6 px-14 will-change-transform"
            >
              {EXPERIENCES.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="group flex h-[60vh] max-h-[510px] w-[360px] lg:w-[385px] shrink-0 flex-col justify-between bg-[#ECEEF1] border-t-[3px] border-[#B51A1A] p-8 text-[#121213]"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#B51A1A]/25 pb-3 font-mono text-[10px] tracking-[0.08em] uppercase text-[#5C5E64]">
                      <span>{exp.schedule}</span>
                      <span className="tabular-nums font-medium text-[#B51A1A]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-normal tracking-[-0.025em] text-[#121213]">
                      {exp.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C5E64]">
                      {exp.description}
                    </p>
                  </div>

                  <div className="relative mt-4 h-48 w-full overflow-hidden">
                    {exp.sketchKey === "vinyl" ? (
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                        <VinylSketchSVG />
                      </div>
                    ) : (
                      <Image
                        src={SKETCH_PATHS[exp.sketchKey]}
                        alt={exp.title}
                        fill
                        className="object-contain grayscale brightness-[1.09] contrast-[1.28] mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Experience */}
      <div className="md:hidden py-20 px-6 space-y-8">
        <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
          <h2 className="text-3xl font-normal tracking-[-0.03em] text-[#F6F6F4]">
            Club gatherings.
          </h2>
          <span className="font-mono text-[11px] tabular-nums text-white/55">06</span>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className="flex h-[440px] w-[82vw] shrink-0 snap-center flex-col justify-between bg-[#ECEEF1] p-6 text-[#121213]"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#121213]/12 pb-2.5 font-mono text-[10px] tracking-[0.08em] uppercase text-[#5C5E64]">
                  <span>{exp.schedule}</span>
                  <span className="tabular-nums text-[#B51A1A]">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 text-xl font-normal tracking-[-0.02em] text-[#121213]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5E64]">
                  {exp.description}
                </p>
              </div>
              <div className="relative h-44 w-full overflow-hidden">
                {exp.sketchKey === "vinyl" ? (
                  <VinylSketchSVG />
                ) : (
                  <Image
                    src={SKETCH_PATHS[exp.sketchKey]}
                    alt={exp.title}
                    fill
                    className="object-contain grayscale brightness-[1.09] contrast-[1.28] mix-blend-multiply"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
