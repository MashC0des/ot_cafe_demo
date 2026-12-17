import Link from "next/link";
import { PHILOSOPHY_PILLARS, BRAND } from "@/data/cafeData";
import { StampArtwork } from "@/components/StampArtwork";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#F6F6F4] pt-28 pb-24 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-6xl space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <h1 className="text-4xl sm:text-5xl md:text-6xl leading-[1.02] font-normal tracking-[-0.035em] text-[#121213]">
              We are odd people and we like odd stuff.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#5C5E64] max-w-lg">
              We are three odd founders behind OddThree Coffee Club—united with
              a single vision of bringing the best coffees across the world to
              Vesu, Surat.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/order"
                className="inline-flex h-11 items-center bg-[#121213] px-7 text-[13px] font-medium text-[#F6F6F4] hover:bg-[#B51A1A] transition-colors"
              >
                Explore menu
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center border border-[#121213]/25 px-7 text-[13px] font-medium text-[#121213] hover:border-[#121213] transition-colors"
              >
                WhatsApp the club
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <StampArtwork />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#121213]/12 pt-14">
          {PHILOSOPHY_PILLARS.map((p) => (
            <div key={p.title} className="border-l border-[#B51A1A] pl-5 space-y-2">
              <h2 className="text-2xl font-normal tracking-[-0.02em] text-[#121213]">
                {p.title}
              </h2>
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#5C5E64]">
                {p.subtitle}
              </p>
              <p className="text-[13px] text-[#5C5E64] leading-relaxed pt-1">
                Served daily at IWC 3rd Floor from 8:30 AM until midnight.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
