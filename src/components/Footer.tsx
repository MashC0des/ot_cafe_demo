"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/data/cafeData";
import { OddThreeEmblem } from "@/components/OddThreeMark";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0A0A0B] border-t-[3px] border-[#B51A1A] text-[#F6F6F4] pt-24 pb-12 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-white/12">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <OddThreeEmblem className="h-8 w-8" />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E03535]">
                OddThree Coffee Club
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl leading-[1.02] font-normal tracking-[-0.03em]">
              Come hang until midnight<span className="text-[#E03535]">.</span>
            </h2>
            <p className="max-w-sm text-sm text-white/60 leading-relaxed">
              Drops on new single-origin beans, Reading Room dates, and weekend
              NOOSH pop-ups.
            </p>

            <form onSubmit={handleSubscribe} className="max-w-md pt-2">
              <div className="flex items-center border-b border-white/25 pb-3 transition-colors focus-within:border-[#B51A1A]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 ml-4 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#B51A1A] hover:text-white transition-colors cursor-pointer"
                >
                  {subscribed ? "Joined" : "Subscribe"}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm">
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E03535]">
                Club
              </h3>
              <ul className="space-y-2.5 text-white/85">
                <li>
                  <Link href="/order" className="link-sweep">
                    Menu
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="link-sweep">
                    Reserve
                  </Link>
                </li>
                <li>
                  <Link href="/philosophy" className="link-sweep">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="link-sweep">
                    The Space
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="link-sweep">
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E03535]">
                Where We At?
              </h3>
              <p className="text-white/85 leading-relaxed">
                {BRAND.address}
              </p>
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="block font-mono text-xs tabular-nums text-white/65 hover:text-[#B51A1A] transition-colors"
              >
                {BRAND.phone}
              </a>
              <div className="pt-1 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-wider text-white/60">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B51A1A] transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B51A1A] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B51A1A] transition-colors"
                >
                  Maps
                </a>
              </div>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E03535]">
                Hours
              </h3>
              <p className="text-white/85">Mon – Sun</p>
              <p className="font-mono text-xs tabular-nums text-white/65">
                8:30 AM — 12:00 AM
              </p>
              <p className="text-xs text-white/45 pt-1">
                Free parking at IWC
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-white/45">
          <p>© 2026 OddThree Coffee Club</p>
          <p className="font-mono tracking-[0.1em] uppercase text-[10px]">
            we are odd people and we like odd stuff
          </p>
        </div>
      </div>
    </footer>
  );
}
