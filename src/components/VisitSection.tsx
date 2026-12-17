import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export function VisitSection() {
  return (
    <section className="bg-[#F7F7F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A]">
            Where We At?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
            3rd Floor, 310, IWC, VIP Road, Vesu
          </h2>
          <p className="text-sm sm:text-base text-[#555555] max-w-xl">
            Walk-ins are always welcome—open Monday to Sunday from 8:30 AM to
            12:00 AM with free lot &amp; street parking at International Wealth
            Centre.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <Link
            href="/booking"
            className="flex h-12 items-center justify-center bg-[#B51A1A] px-5 text-[13px] font-medium text-white hover:bg-[#111111] transition-colors"
          >
            Book a Table
          </Link>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#111111] hover:border-black transition-colors"
          >
            WhatsApp Us
          </a>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#111111] hover:border-black transition-colors"
          >
            Google Maps
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center border border-black/20 bg-white px-5 text-[13px] font-medium text-[#111111] hover:border-black transition-colors"
          >
            @odd.three
          </a>
        </div>
      </div>
    </section>
  );
}
