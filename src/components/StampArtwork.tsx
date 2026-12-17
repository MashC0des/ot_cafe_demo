"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { OddThreeEmblem } from "@/components/OddThreeMark";

export function StampArtwork() {
  return (
    <motion.div
      whileHover={{ rotate: -1, scale: 1.01 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group stamp-frame w-full max-w-[360px] sm:max-w-[390px] mx-auto select-none"
    >
      {/* Crimson OddThree Menu-Cover Tribute Plate */}
      <div className="relative border border-[#B51A1A]/25 bg-[#B51A1A] p-5 sm:p-6 text-[#FFFFFF] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/25 pb-2.5 font-mono text-[10px] tracking-[0.1em] uppercase text-white/85">
          <span>MON – SUN</span>
          <span className="tabular-nums">8:30 AM – 12:00 AM</span>
        </div>

        <div className="relative my-5 aspect-[4/4.3] w-full overflow-hidden bg-[#121213]">
          <Image
            src="/images/odd-latte.jpg"
            alt="OddThree red cup latte art"
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute right-3 top-3 rounded-full overflow-hidden">
            <OddThreeEmblem className="h-9 w-9" />
          </div>
        </div>

        <div className="border-t border-white/25 pt-3 text-center">
          <p className="text-lg font-medium tracking-[-0.02em] text-white">
            OddThree Coffee Club
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-white/80">
            odd coffee · odd people · odd place · odd food
          </p>
        </div>
      </div>
    </motion.div>
  );
}
