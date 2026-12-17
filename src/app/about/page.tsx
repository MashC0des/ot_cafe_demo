import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A]">
            The Space · IWC 310
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-normal tracking-[-0.035em] text-[#111111]">
            Concrete, brushed steel &amp; world coffee on the 3rd floor.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#555555]">
            Tucked inside International Wealth Centre on VIP Road, Vesu,
            OddThree Coffee Club pairs raw concrete surfaces and warm lighting
            with house-brewed kombucha and a 100% vegetarian kitchen open until
            midnight.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative aspect-[4/4.5] overflow-hidden bg-[#ECEEF1]">
            <Image
              src="/images/odd-steelbar.jpg"
              alt="OddThree stainless steel coffee bar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between bg-[#111111] p-8 sm:p-12 text-white">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl leading-tight font-normal tracking-[-0.03em]">
                Good coffee. Better company.
              </h2>
              <p className="text-sm leading-relaxed text-white/70">
                From manual V60, Kalita, and AeroPress extractions to Nitro cold
                brews, Cold Foam Matcha, and Japanese tofu sandos, every corner
                is designed for unhurried conversation and focus.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
                <div>
                  <p className="text-2xl font-medium text-[#E03535]">4.8 / 5</p>
                  <p className="mt-1 text-xs text-white/65">
                    111+ Google reviews in Vesu, Surat
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-medium text-[#E03535]">100% Veg</p>
                  <p className="mt-1 text-xs text-white/65">
                    Kitchen open daily 8:30 AM – 12:00 AM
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
                className="inline-flex h-10 items-center bg-[#B51A1A] px-6 text-[12px] font-medium text-white hover:bg-white hover:text-[#111111] transition-colors"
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
