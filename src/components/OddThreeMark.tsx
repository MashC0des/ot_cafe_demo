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
      {/* Calligraphic OddThree "3" / "O3" mark */}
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
