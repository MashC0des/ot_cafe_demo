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
      {/* Cute beagle pup wearing shades inspired by the Schmucks mark */}
      <g fill="#FAF5EB" stroke="#14231B" strokeWidth="2.2" strokeLinejoin="round">
        {/* Head & snout */}
        <path d="M 18 28 C 14 28, 12 34, 17 38 C 22 41, 31 39, 36 37 L 36 48 C 36 53, 46 53, 47 47 L 47 34 C 50 28, 49 18, 40 16 C 31 14, 24 20, 18 28 Z" />
        {/* Floppy dark ear */}
        <path
          d="M 42 20 C 48 19, 53 26, 49 34 C 46 39, 41 37, 41 30 Z"
          fill="#14231B"
        />
        {/* Cool sunglasses */}
        <rect x="26" y="21" width="12" height="6" rx="2" fill="#14231B" />
        <path d="M 38 24 L 46 21" stroke="#14231B" strokeWidth="2" />
        {/* Nose */}
        <circle cx="15" cy="31" r="2.6" fill="#14231B" stroke="none" />
        {/* Pink collar */}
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
      ? "text-[17px]"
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

export function SchmucksEmblem({
  className = "h-11 w-11",
}: {
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-[#173F2D] border-2 border-[#F7C6D0]/80 p-1.5 shadow-sm ${className}`}
    >
      <SchmucksStackedLogo size="sm" className="scale-[0.72]" />
    </div>
  );
}

export function SchmucksNewBadge() {
  return (
    <span className="inline-block -rotate-6 rounded-full bg-[#C42B2B] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-white leading-none select-none">
      new!
    </span>
  );
}

export function SchmucksMenuPosterCard() {
  return (
    <div className="relative rounded-[2.2rem] -rotate-1 bg-[#173F2D] text-[#FAF5EB] p-7 sm:p-8 flex flex-col justify-between aspect-[4/4.7] w-full select-none overflow-hidden border-[3px] border-[#14231B] shadow-[6px_6px_0px_#F7C6D0]">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#F7C6D0]">
        <span>MON – SUN</span>
        <span>7:30 AM – 11:30 PM</span>
      </div>

      <div className="my-auto flex flex-col items-center text-center gap-3">
        <span className="rounded-full bg-[#F7C6D0] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#173F2D]">
          COFFEE | MATCHA &amp; MORE
        </span>
        <SchmucksStackedLogo size="lg" />
        <p className="font-mono text-[11px] tracking-[0.1em] text-[#FAF5EB]/85 pt-1">
          @getschmucked · City Light
        </p>
      </div>

      <div className="space-y-2.5">
        <div className="checker-green-pink h-3.5 w-full rounded-full" />
        <p
          style={{ fontFamily: "var(--font-display)" }}
          className="text-center text-sm tracking-wide text-[#F4D35E]"
        >
          Come, get schmucked!
        </p>
      </div>
    </div>
  );
}
