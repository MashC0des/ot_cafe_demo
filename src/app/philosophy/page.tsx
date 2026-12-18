import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { InteractiveSchmucksCup } from "@/components/SchmucksMark";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-6xl lg:text-7xl leading-[0.92] font-bold text-[#173F2D]"
            >
              YOUR DAILY NEIGHBOURHOOD CAFÉ.
            </h1>
            <p className="text-base leading-relaxed text-[#14231B]/80 max-w-lg">
              Matcha, coffee, and savoury snacccs served daily from 7:30 AM to
              11:30 PM beside Ashok Pan in City Light Town, Surat—built for
              morning car-window runs, solo dates, and sticky notes on the wall.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-6">
              <Link
                href="/order"
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-flex h-12 items-center bg-[#173F2D] px-7 text-sm font-bold text-[#F7C6D0] hover:bg-[#14231B] transition-colors"
              >
                Explore Menu →
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-[#173F2D] border-b border-[#173F2D]/40 pb-1 hover:border-[#173F2D]"
              >
                WhatsApp {BRAND.shortPhone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] rounded-[2rem] bg-[#F7C6D0] p-6">
              <InteractiveSchmucksCup />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
