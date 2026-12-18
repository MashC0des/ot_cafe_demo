import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export function VisitSection() {
  return (
    <section className="bg-[#F9F7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1B4332]">
            Visit Schmucks
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#141514]">
            L4, beside Ashok Pan, City Light Town
          </h2>
          <p className="text-sm sm:text-base text-[#555555] max-w-xl">
            Ashiyana Apartment, Athwa, Surat 395007. Open daily 7:30 AM to
            11:30 PM—drop in for a solo date or call for morning curbside
            takeaway.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <Link
            href="/booking"
            className="flex h-12 items-center justify-center bg-[#1B4332] px-5 text-[13px] font-medium text-[#F4B6C2] hover:bg-[#141514] hover:text-white transition-colors"
          >
            Book / Takeaway
          </Link>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#141514] hover:border-[#1B4332] transition-colors"
          >
            WhatsApp Us
          </a>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#141514] hover:border-[#1B4332] transition-colors"
          >
            Google Maps
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#141514] hover:border-[#1B4332] transition-colors"
          >
            @getschmucked
          </a>
        </div>
      </div>
    </section>
  );
}
