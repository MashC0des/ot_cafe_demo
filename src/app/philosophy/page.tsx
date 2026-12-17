import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/cafeData";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A]">
              Our Story
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-normal tracking-[-0.035em] text-[#111111]">
              We are odd people and we like odd stuff.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#555555] max-w-lg">
              We are three odd founders behind OddThree Coffee Club—united with
              a single vision of bringing the best coffees across the world to
              Vesu, Surat.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/order"
                className="inline-flex h-11 items-center bg-[#B51A1A] px-7 text-[13px] font-medium text-white hover:bg-[#111111] transition-colors"
              >
                Explore Menu
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center border border-black/20 px-7 text-[13px] font-medium text-[#111111] hover:border-black transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEEF1]">
              <Image
                src="/images/odd-latte.jpg"
                alt="Signature red ceramic cup at OddThree Coffee Club"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
