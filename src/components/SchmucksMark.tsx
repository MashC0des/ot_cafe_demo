"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SchmucksSnoopyIcon({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-label="Schmucks cool pup icon"
    >
      <g fill="#FAF5EB" stroke="#14231B" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M 18 28 C 14 28, 12 34, 17 38 C 22 41, 31 39, 36 37 L 36 48 C 36 53, 46 53, 47 47 L 47 34 C 50 28, 49 18, 40 16 C 31 14, 24 20, 18 28 Z" />
        <path
          d="M 42 20 C 48 19, 53 26, 49 34 C 46 39, 41 37, 41 30 Z"
          fill="#14231B"
        />
        <rect x="26" y="21" width="12" height="6" rx="2" fill="#14231B" />
        <path d="M 38 24 L 46 21" stroke="#14231B" strokeWidth="2" />
        <circle cx="15" cy="31" r="2.6" fill="#14231B" stroke="none" />
        <path d="M 35 39 L 47 39" stroke="#F7C6D0" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function SchmucksStackedLogo({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const textSize =
    size === "sm"
      ? "text-[18px]"
      : size === "lg"
      ? "text-6xl sm:text-7xl"
      : "text-3xl sm:text-4xl";
  const snoopySize =
    size === "sm"
      ? "h-3.5 w-3.5 -ml-0.5 mr-0.5"
      : size === "lg"
      ? "h-11 w-11 sm:h-12 sm:w-12 -ml-2 mr-0.5"
      : "h-6 w-6 -ml-1 mr-0.5";

  return (
    <div
      style={{ fontFamily: "var(--font-display)" }}
      className={`inline-flex flex-col items-center leading-[0.82] font-bold tracking-[-0.03em] text-[#F7C6D0] select-none ${textSize} ${className}`}
      aria-label="SCHMUCKS"
    >
      <div className="flex items-baseline">
        <span className="-rotate-6 inline-block">S</span>
        <span className="rotate-2 inline-block">C</span>
        <span className="-rotate-3 inline-block">H</span>
        <span className="rotate-6 inline-block">M</span>
      </div>
      <div className="flex items-center">
        <span className="-rotate-6 inline-block">U</span>
        <span className="rotate-3 inline-flex items-center">
          <span>C</span>
          <SchmucksSnoopyIcon className={snoopySize} />
        </span>
        <span className="-rotate-3 inline-block">K</span>
        <span className="rotate-6 inline-block">S</span>
      </div>
    </div>
  );
}

export function SchmucksNewBadge() {
  return (
    <span className="inline-block -rotate-6 bg-[#C42B2B] px-1.5 py-[2px] font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-white leading-none select-none">
      new
    </span>
  );
}

const CUP_DRINKS = [
  {
    name: "Matcha Cloud",
    bottom: "#FAF5EB",
    mid: "#4E8D5C",
    top: "#FFFFFF",
    note: "GREEN FLAG ENERGY",
  },
  {
    name: "Pookie Berry Matcha",
    bottom: "#E45B6E",
    mid: "#589A67",
    top: "#F7C6D0",
    note: "POOKIE BERRY RUN",
  },
  {
    name: "Vietnamese Iced",
    bottom: "#EFE0C9",
    mid: "#6E4327",
    top: "#D8BA98",
    note: "CLOCKED IN FOR THE DAY",
  },
  {
    name: "Cran Brew",
    bottom: "#B8293D",
    mid: "#3D2418",
    top: "#F4D35E",
    note: "COME, GET SCHMUCKED!",
  },
];

export function InteractiveSchmucksCup() {
  const [drinkIdx, setDrinkIdx] = useState(0);
  const current = CUP_DRINKS[drinkIdx];

  return (
    <div className="flex flex-col items-center gap-5 select-none">
      <motion.div
        whileHover={{ rotate: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96, rotate: 2 }}
        onClick={() => setDrinkIdx((i) => (i + 1) % CUP_DRINKS.length)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setDrinkIdx((i) => (i + 1) % CUP_DRINKS.length);
          }
        }}
        className="cursor-pointer group"
        aria-label="Tap cup to cycle drink"
      >
        <svg viewBox="0 0 240 310" className="w-[215px] sm:w-[245px] h-auto">
          {/* Signature Schmucks Forest-Green Straw */}
          <path
            d="M 134 12 L 122 110"
            stroke="#173F2D"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Clear Cup Body */}
          <clipPath id="cup-clip">
            <path d="M 60 88 L 180 88 L 164 275 Q 120 288 76 275 Z" />
          </clipPath>

          <g clipPath="url(#cup-clip)">
            <motion.rect
              key={`${current.name}-bot`}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              x="55"
              y="205"
              width="130"
              height="85"
              fill={current.bottom}
            />
            <motion.rect
              key={`${current.name}-mid`}
              initial={{ y: 150 }}
              animate={{ y: 132 }}
              transition={{ duration: 0.35 }}
              x="55"
              y="132"
              width="130"
              height="80"
              fill={current.mid}
            />
            <rect x="55" y="96" width="130" height="42" fill={current.top} />
            {/* Ice cubes */}
            <rect
              x="82"
              y="142"
              width="24"
              height="24"
              rx="4"
              fill="#FFFFFF"
              fillOpacity="0.35"
              transform="rotate(-12 94 154)"
            />
            <rect
              x="126"
              y="150"
              width="26"
              height="26"
              rx="4"
              fill="#FFFFFF"
              fillOpacity="0.3"
              transform="rotate(14 139 163)"
            />
          </g>

          {/* Cup Outline & Dome Lid */}
          <path
            d="M 60 88 L 180 88 L 164 275 Q 120 288 76 275 Z"
            fill="none"
            stroke="#14231B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 56 88 C 66 44, 174 44, 184 88 Z"
            fill="#FFFFFF"
            fillOpacity="0.55"
            stroke="#14231B"
            strokeWidth="3"
          />
          <rect
            x="52"
            y="84"
            width="136"
            height="10"
            rx="5"
            fill="#FAF5EB"
            stroke="#14231B"
            strokeWidth="2.8"
          />

          {/* Stacked SCHM/UCKS Print on Cup */}
          <text
            x="120"
            y="186"
            textAnchor="middle"
            fill="#FAF5EB"
            fontSize="22"
            fontWeight="700"
            fontFamily="var(--font-display)"
            letterSpacing="-1"
          >
            SCHM
          </text>
          <text
            x="120"
            y="206"
            textAnchor="middle"
            fill="#FAF5EB"
            fontSize="22"
            fontWeight="700"
            fontFamily="var(--font-display)"
            letterSpacing="-1"
          >
            UCKS
          </text>

          {/* Handwritten Marker Note on Cup */}
          <text
            x="120"
            y="244"
            textAnchor="middle"
            fill="#14231B"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="monospace"
            transform="rotate(-3 120 244)"
          >
            {current.note}
          </text>
        </svg>
      </motion.div>

      <div className="text-center space-y-1">
        <AnimatePresence mode="wait">
          <motion.p
            key={current.name}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            style={{ fontFamily: "var(--font-display)" }}
            className="text-xl font-bold text-[#173F2D]"
          >
            {current.name}
          </motion.p>
        </AnimatePresence>
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75">
          tap cup to remix ({drinkIdx + 1}/{CUP_DRINKS.length})
        </p>
      </div>
    </div>
  );
}
