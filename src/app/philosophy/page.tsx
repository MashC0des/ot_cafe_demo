import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksMenuPosterCard } from "@/components/SchmucksMark";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full bg-[#173F2D] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0]">
              @getschmucked · City Light
            </span>
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[0.98] font-bold text-[#173F2D]"
            >
              YOUR DAILY NEIGHBOURHOOD CAFÉ.
            </h1>
            <p className="text-base leading-relaxed text-[#14231B]/80 max-w-lg">
              Matcha, coffee, and savoury snacccs served daily from 7:30 AM to
              11:30 PM beside Ashok Pan in City Light Town, Surat—built for
              morning car-window runs, solo dates, and unplanned evening hangs.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/order"
                className="inline-flex h-12 items-center rounded-full bg-[#173F2D] border-2 border-[#14231B] px-7 text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors"
              >
                Explore Menu
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-full bg-white border-2 border-[#14231B] px-7 text-sm font-bold text-[#14231B] shadow-[3px_3px_0px_#173F2D] hover:bg-[#F4D35E] transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[420px]">
              <SchmucksMenuPosterCard />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
