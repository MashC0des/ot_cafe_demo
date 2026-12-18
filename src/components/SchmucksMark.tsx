export function SchmucksEmblem({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-label="Schmucks logo"
    >
      <circle cx="40" cy="40" r="38" fill="#1B4332" />
      <text
        x="40"
        y="37"
        textAnchor="middle"
        fill="#F4B6C2"
        fontSize="16"
        fontWeight="700"
        letterSpacing="-0.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        SCHM
      </text>
      <text
        x="40"
        y="55"
        textAnchor="middle"
        fill="#F4B6C2"
        fontSize="16"
        fontWeight="700"
        letterSpacing="-0.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        UCKS
      </text>
      {/* Playful Snoopy-inspired white ear/collar accent */}
      <circle cx="31" cy="48" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function SchmucksNewBadge() {
  return (
    <span className="inline-block -rotate-6 bg-[#B52A2A] px-1.5 py-[1px] font-mono text-[8px] font-medium uppercase tracking-[0.06em] text-white leading-none select-none">
      new
    </span>
  );
}

export function SchmucksMenuPosterCard() {
  return (
    <div className="relative bg-[#1B4332] text-[#F9F7F2] p-7 sm:p-9 flex flex-col justify-between aspect-[4/4.6] w-full select-none overflow-hidden border border-[#1B4332]">
      {/* Top schedule row */}
      <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#F4B6C2]">
        <span>MON – SUN</span>
        <span>7:30 AM – 11:30 PM</span>
      </div>

      {/* Center stacked wordmark */}
      <div className="my-auto text-center space-y-3">
        <div className="inline-flex items-center justify-center rounded-full border border-[#F4B6C2]/30 px-4 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#F4B6C2]">
          COFFEE | MATCHA AND MORE
        </div>
        <p className="text-5xl sm:text-6xl font-medium tracking-[-0.045em] leading-[0.86] text-[#F4B6C2]">
          SCHM
          <br />
          UCKS
        </p>
        <p className="text-xs font-mono tracking-[0.12em] text-white/80 pt-1">
          @getschmucked · City Light, Surat
        </p>
      </div>

      {/* Bottom checkerboard strip + tagline */}
      <div className="space-y-3">
        <div
          className="h-3 w-full opacity-90"
          style={{
            backgroundImage:
              "repeating-conic-gradient(#F4B6C2 0% 25%, #1B4332 0% 50%)",
            backgroundSize: "12px 12px",
          }}
        />
        <p className="text-center font-mono text-[11px] tracking-[0.1em] uppercase text-white/90">
          Come, get schmucked!
        </p>
      </div>
    </div>
  );
}
