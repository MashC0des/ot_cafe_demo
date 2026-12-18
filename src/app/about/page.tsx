import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332]">
            The Space · City Light Town
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-normal tracking-[-0.035em] text-[#141514]">
            Forest-green awning, wavy black arch &amp; sticky-note walls.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#555555]">
            Located at L4, Ashiyana Apartment beside Ashok Pan, Schmucks pairs
            casual curbside bistro tables with a cozy matte-black espresso &amp;
            matcha counter open daily until 11:30 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative aspect-[4/4.5] overflow-hidden bg-[#ECEEF1]">
            <Image
              src="/images/odd-steelbar.jpg"
              alt="Schmucks espresso and matcha bar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between bg-[#141514] p-8 sm:p-12 text-white">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl leading-tight font-normal tracking-[-0.03em]">
                Matcha, coffee &amp; savoury snacccs.
              </h2>
              <p className="text-sm leading-relaxed text-white/70">
                From Vietnamese iced coffee, Cran Brew, and Coffee Cloud to
                Pookie Berry Matcha, Jalapeno Cheddar Bagels, and Saturday-only
                Tiramisu, everything is packed in our signature green-and-pink
                branding.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
                <div>
                  <p className="text-2xl font-medium text-[#F4B6C2]">4.4 / 5</p>
                  <p className="mt-1 text-xs text-white/65">
                    78+ Google reviews in City Light, Surat
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-medium text-[#F4B6C2]">₹200–400</p>
                  <p className="mt-1 text-xs text-white/65">
                    Daily 7:30 AM – 11:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-white/65">
                <p>{BRAND.address}</p>
                <p className="mt-0.5 font-mono text-[#F4B6C2]">{BRAND.phone}</p>
              </div>
              <Link
                href="/booking"
                className="inline-flex h-10 items-center bg-[#1B4332] px-6 text-[12px] font-medium text-[#F4B6C2] hover:bg-white hover:text-[#141514] transition-colors"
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
