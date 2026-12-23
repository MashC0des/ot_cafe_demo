import Link from "next/link";
import { BRAND } from "@/data/cafeData";
import { SchmucksStackedLogo } from "@/components/SchmucksMark";

export function Footer() {
  return (
    <footer className="bg-[#173F2D] text-[#FAF5EB]">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-[#FAF5EB]/15">
          <div className="space-y-4">
            <SchmucksStackedLogo size="md" />
            <p className="text-xs text-[#FAF5EB]/70 max-w-xs leading-relaxed">
              Matcha, coffee &amp; savoury snacccs. Morning takeaways from 7:30 AM.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-2.5">
              <p className="font-mono uppercase tracking-[0.14em] text-[#F7C6D0]/80">
                Explore
              </p>
              <ul className="space-y-2 text-[#FAF5EB]/85">
                <li>
                  <Link href="/book-coffee" className="hover:text-[#F7C6D0]">
                    Book Coffee
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="hover:text-[#F7C6D0]">
                    Menu &amp; Bag
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-[#F7C6D0]">
                    Visit &amp; Takeaway
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#F7C6D0]">
                    City Light Story
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#F7C6D0]">
                    Notes
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono uppercase tracking-[0.14em] text-[#F7C6D0]/80">
                Find Us
              </p>
              <p className="text-[#FAF5EB]/85 leading-relaxed">
                L4, beside Ashok Pan,
                <br />
                Ashiyana Apartment,
                <br />
                City Light Town, Surat 395007
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono uppercase tracking-[0.14em] text-[#F7C6D0]/80">
                Hours &amp; Call
              </p>
              <p className="text-[#FAF5EB]/85">{BRAND.hours}</p>
              <p className="font-mono text-[#F7C6D0]">{BRAND.phone}</p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block underline decoration-[#F7C6D0]/40 hover:text-[#F7C6D0]"
              >
                @getschmucked
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] font-mono text-[#FAF5EB]/55">
          <p>© {new Date().getFullYear()} SCHMUCKS · CITY LIGHT TOWN, SURAT</p>
          <p>COME, GET SCHMUCKED</p>
        </div>
      </div>
    </footer>
  );
}
