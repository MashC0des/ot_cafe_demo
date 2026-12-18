export function OddThreeEmblem({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-label="OddThree emblem"
    >
      <circle cx="32" cy="32" r="30" fill="#B51A1A" />
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 24 20 C 28 15, 39 15, 40 22 C 41 28, 30 30, 26 31" />
        <path d="M 26 31 C 36 30, 43 35, 41 43 C 39 50, 24 51, 22 44 C 21 40, 27 37, 34 38" />
        <circle cx="32" cy="18.5" r="1.4" fill="#FFFFFF" stroke="none" />
      </g>
    </svg>
  );
}

export function MustTryStamp() {
  return (
    <span className="inline-block -rotate-6 border border-[#B51A1A]/75 px-1.5 py-[1px] font-mono text-[8px] font-medium uppercase tracking-[0.06em] text-[#B51A1A] leading-none select-none">
      must try
    </span>
  );
}

export function OddThreeAlienCoverCard() {
  return (
    <div className="relative bg-[#B51A1A] text-white p-7 sm:p-9 flex flex-col justify-between aspect-[4/4.6] w-full select-none overflow-hidden">
      {/* Top schedule row matching printed cover */}
      <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-white/90">
        <span>MON – SUN</span>
        <span>8:30 AM – 12:00 AM</span>
      </div>

      {/* Center wordmark */}
      <div className="text-center my-3">
        <p className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] leading-none">
          OddThree
        </p>
        <p className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.36em] uppercase text-white/90">
          COFFEE CLUB
        </p>
      </div>

      {/* Line-art alien resting on a cloud holding an O3 cup */}
      <div className="relative flex-1 flex items-center justify-center my-1">
        <svg
          viewBox="0 0 320 210"
          className="w-full max-w-[300px] h-auto"
          aria-label="OddThree alien on cloud holding coffee cup"
        >
          {/* Corner four-pillar callouts from menu cover */}
          <text x="16" y="42" fill="#FFFFFF" fontSize="10" fontFamily="monospace" opacity="0.9">
            odd coffee
          </text>
          <text x="242" y="88" fill="#FFFFFF" fontSize="10" fontFamily="monospace" opacity="0.9">
            odd people
          </text>
          <text x="12" y="138" fill="#FFFFFF" fontSize="10" fontFamily="monospace" opacity="0.9">
            odd place
          </text>
          <text x="248" y="186" fill="#FFFFFF" fontSize="10" fontFamily="monospace" opacity="0.9">
            odd food
          </text>

          {/* Sparkles / stars */}
          <path d="M 110 38 L 112 43 L 117 45 L 112 47 L 110 52 L 108 47 L 103 45 L 108 43 Z" fill="#FFFFFF" />
          <path d="M 228 54 L 230 58 L 234 60 L 230 62 L 228 66 L 226 62 L 222 60 L 226 58 Z" fill="#FFFFFF" />
          <path d="M 92 162 L 94 166 L 98 168 L 94 170 L 92 174 L 90 170 L 86 168 L 90 166 Z" fill="#FFFFFF" />
          <circle cx="204" cy="36" r="1.8" fill="#FFFFFF" />
          <circle cx="222" cy="142" r="2" fill="#FFFFFF" />

          {/* Alien head & calm expression */}
          <g fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 164 38 C 146 38, 138 54, 144 70 C 149 82, 158 88, 164 88 C 170 88, 179 82, 184 70 C 190 54, 182 38, 164 38 Z" />
            {/* Almond eyes */}
            <ellipse cx="155" cy="60" rx="5.5" ry="3.2" transform="rotate(20 155 60)" fill="#FFFFFF" stroke="none" />
            <ellipse cx="173" cy="60" rx="5.5" ry="3.2" transform="rotate(-20 173 60)" fill="#FFFFFF" stroke="none" />
            {/* Subtle smile */}
            <path d="M 160 76 Q 164 79, 168 76" strokeWidth="1.6" />

            {/* Shoulders & relaxed arm */}
            <path d="M 146 116 C 147 97, 155 90, 164 90 C 174 90, 182 98, 184 114" />
            <path d="M 152 104 C 138 106, 128 102, 120 96" />
            <path d="M 178 104 C 190 112, 178 126, 156 124" />

            {/* Coffee mug held in hand */}
            <rect x="104" y="80" width="18" height="20" rx="2" fill="#B51A1A" />
            <path d="M 104 86 C 97 86, 97 95, 104 95" />
            {/* Tiny O3 mark on mug */}
            <text x="113" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" stroke="none">
              3
            </text>
            {/* Steam curl */}
            <path d="M 113 74 C 110 68, 117 65, 114 59" strokeWidth="1.4" />

            {/* Fluffy cloud */}
            <path
              d="M 102 158 C 86 158, 82 138, 96 130 C 98 114, 122 108, 134 120 C 146 108, 176 112, 184 124 C 200 118, 218 128, 214 142 C 228 144, 228 160, 210 160 Z"
              fill="#B51A1A"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
