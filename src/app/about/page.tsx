import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F6F6F4] pt-28 pb-24 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl leading-[1.02] font-normal tracking-[-0.035em] text-[#121213]">
            Concrete, stainless steel & world coffee on the 3rd floor.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#5C5E64]">
            Tucked inside IWC on VIP Road, Vesu, OddThree Coffee Club pairs a
            curved glass facade and raw concrete interior with warm lighting,
            house-brewed kombucha, and a 100% vegetarian kitchen open till 12 AM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#ECEEF1]">
            <Image
              src="/images/odd-steelbar.jpg"
              alt="OddThree stainless steel coffee bar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between bg-[#121213] p-8 sm:p-12 text-[#F6F6F4]">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl leading-tight font-normal tracking-[-0.03em]">
                Good coffee. Better company.
              </h2>
              <p className="text-sm leading-relaxed text-white/70">
                From manual V60, Kalita, and AeroPress extractions to Nitro cold
                brews, Cold Foam Matcha, and Japanese tofu sandos, every menu
                item is built to keep conversations flowing.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
                <div>
                  <p className="font-mono text-2xl text-[#B51A1A] tabular-nums">4.8 ★</p>
                  <p className="mt-1 text-xs text-white/65">
                    111+ Google reviews in Vesu, Surat
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl text-[#B51A1A] tabular-nums">100%</p>
                  <p className="mt-1 text-xs text-white/65">
                    Vegetarian kitchen · Open 8:30 AM – 12 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-white/65">
                <p>{BRAND.address}</p>
                <p className="mt-0.5 font-mono">{BRAND.phone}</p>
              </div>
              <Link
                href="/booking"
                className="inline-flex h-10 items-center bg-[#B51A1A] px-6 text-[12px] font-medium text-white hover:bg-white hover:text-[#121213] transition-colors"
              >
                Book a table
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
