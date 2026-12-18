import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#173F2D]/60">
            L4, beside Ashok Pan · City Light Town, Surat
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl sm:text-6xl lg:text-7xl leading-[0.92] font-bold text-[#173F2D]"
          >
            CURBSIDE COFFEE &amp; STICKY-NOTE WALLS.
          </h1>
          <p className="text-base leading-relaxed text-[#14231B]/80">
            At Ashiyana Apartment in City Light, Schmucks pairs a bright
            green-and-pink takeaway counter with outdoor curbside tables and our
            handwritten guest note wall open daily 7:30 AM to 11:30 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            <div className="relative w-3/5 aspect-[4/5] overflow-hidden shape-blob-a bg-[#F7C6D0]">
              <Image
                src="/images/menu-matcha.jpg"
                alt="Pookie Berry Matcha at Schmucks"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-2/5 aspect-[3/4] overflow-hidden shape-arch bg-[#173F2D] mt-10">
              <Image
                src="/images/odd-redcup.jpg"
                alt="Vietnamese Iced Coffee takeaway cup"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 bg-[#173F2D] p-8 sm:p-12 text-[#FAF5EB] space-y-6">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-3xl sm:text-4xl leading-tight font-bold text-[#F7C6D0]"
            >
              MATCHA, COFFEE &amp; SAVOURY SNACCCS.
            </h2>
            <p className="text-sm leading-relaxed text-[#FAF5EB]/85">
              From Vietnamese iced coffee, Cran Brew, and Coffee Cloud to Pookie
              Berry Matcha, Jalapeno Cheddar Bagels, and Saturday-only Tiramisu,
              everything is made fresh from 7:30 AM till 11:30 PM.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
              <div>
                <p
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl font-bold text-[#F4D35E]"
                >
                  4.4 / 5 ★
                </p>
                <p className="mt-1 text-xs text-white/75">
                  78+ Google reviews in City Light
                </p>
              </div>
              <div>
                <p
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl font-bold text-[#F4D35E]"
                >
                  ₹200–400
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Daily 7:30 AM – 11:30 PM
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-[#F7C6D0]">{BRAND.phone}</p>
              <Link
                href="/booking"
                style={{ fontFamily: "var(--font-display)" }}
                className="inline-flex h-10 items-center bg-[#F7C6D0] px-6 text-xs font-bold text-[#173F2D] hover:bg-[#FAF5EB] transition-colors"
              >
                Hold a Spot →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
