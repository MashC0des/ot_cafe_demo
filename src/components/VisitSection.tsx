import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export function VisitSection() {
  return (
    <section className="bg-[#F4D35E] text-[#14231B] py-20 sm:py-24 border-b-2 border-[#14231B]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block rounded-full bg-[#173F2D] px-4 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F7C6D0]">
            Visit Schmucks
          </span>
          <h2
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl font-bold leading-[1.02] text-[#173F2D]"
          >
            L4, BESIDE ASHOK PAN, CITY LIGHT TOWN
          </h2>
          <p className="text-sm sm:text-base text-[#14231B]/85 max-w-xl">
            Ashiyana Apartment, Athwa, Surat 395007. Open daily 7:30 AM to
            11:30 PM—drop in for a solo date or call{" "}
            <span className="font-mono font-bold">92745-44599</span> for
            morning curbside takeaway.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <Link
            href="/booking"
            className="flex h-12 items-center justify-center rounded-full bg-[#173F2D] border-2 border-[#14231B] px-5 text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#14231B] hover:bg-[#14231B] hover:text-white transition-colors"
          >
            Book / Takeaway
          </Link>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center rounded-full bg-[#FAF5EB] border-2 border-[#14231B] px-5 text-sm font-bold text-[#14231B] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] transition-colors"
          >
            WhatsApp Us
          </a>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center rounded-full bg-[#FAF5EB] border-2 border-[#14231B] px-5 text-sm font-bold text-[#14231B] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] transition-colors"
          >
            Google Maps
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-5 text-sm font-bold text-[#173F2D] shadow-[3px_3px_0px_#14231B] hover:bg-[#FAF5EB] transition-colors"
          >
            @getschmucked
          </a>
        </div>
      </div>
    </section>
  );
}
