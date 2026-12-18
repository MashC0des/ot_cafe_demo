import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="inline-block rounded-full bg-[#173F2D] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0]">
            The Space · City Light Town
          </span>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl lg:text-6xl leading-[0.98] font-bold text-[#173F2D]"
          >
            FOREST-GREEN AWNING, WAVY BLACK ARCH &amp; STICKY-NOTE WALLS
          </h1>
          <p className="text-base leading-relaxed text-[#14231B]/80">
            Located at L4, Ashiyana Apartment beside Ashok Pan, Schmucks pairs
            casual curbside bistro tables with a cozy matte-black espresso &amp;
            matcha counter open daily until 11:30 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-square overflow-hidden shape-blob-a border-[3px] border-[#14231B] shadow-[8px_8px_0px_#F7C6D0] bg-[#ECEEF1]">
            <Image
              src="/images/odd-steelbar.jpg"
              alt="Schmucks espresso and matcha bar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between rounded-[2.2rem] border-[3px] border-[#14231B] bg-[#173F2D] p-8 sm:p-12 text-[#FAF5EB] shadow-[8px_8px_0px_#F4D35E]">
            <div className="space-y-6">
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl sm:text-4xl leading-tight font-bold text-[#F7C6D0]"
              >
                MATCHA, COFFEE &amp; SAVOURY SNACCCS.
              </h2>
              <p className="text-sm leading-relaxed text-[#FAF5EB]/85">
                From Vietnamese iced coffee, Cran Brew, and Coffee Cloud to
                Pookie Berry Matcha, Jalapeno Cheddar Bagels, and Saturday-only
                Tiramisu, everything is packed in our signature green-and-pink
                branding.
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
            </div>

            <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-white/80">
                <p>{BRAND.address}</p>
                <p className="mt-0.5 font-mono text-[#F7C6D0]">{BRAND.phone}</p>
              </div>
              <Link
                href="/booking"
                className="inline-flex h-10 items-center rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-6 text-xs font-bold text-[#173F2D] hover:bg-[#F4D35E] transition-colors"
              >
                Book / Takeaway
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
