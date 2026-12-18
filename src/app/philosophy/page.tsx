import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksMenuPosterCard } from "@/components/SchmucksMark";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332]">
              @getschmucked · City Light
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-normal tracking-[-0.035em] text-[#141514]">
              Your daily neighbourhood café.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#555555] max-w-lg">
              Matcha, coffee, and savoury snacccs served daily from 7:30 AM to
              11:30 PM beside Ashok Pan in City Light Town, Surat—built for
              morning car-window runs, solo dates, and unplanned evening hangs.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/order"
                className="inline-flex h-11 items-center bg-[#1B4332] px-7 text-[13px] font-medium text-[#F4B6C2] hover:bg-[#141514] hover:text-white transition-colors"
              >
                Explore Menu
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center border border-black/20 px-7 text-[13px] font-medium text-[#141514] hover:border-[#1B4332] transition-colors"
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
