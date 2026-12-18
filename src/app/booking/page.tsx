"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { SPACES, BRAND } from "@/data/cafeData";

const TIME_SLOTS = [
  "8:00 AM",
  "11:00 AM",
  "3:30 PM",
  "6:30 PM",
  "9:00 PM",
  "10:30 PM",
];

function BookingContent() {
  const searchParams = useSearchParams();
  const initialSpace = searchParams.get("space") || SPACES[0].id;

  const [selectedSpaceId, setSelectedSpaceId] = useState(
    SPACES.some((s) => s.id === initialSpace) ? initialSpace : SPACES[0].id
  );
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("2026-12-20");
  const [time, setTime] = useState("6:30 PM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selectedSpace = SPACES.find((s) => s.id === selectedSpaceId) ?? SPACES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#14231B] pb-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#173F2D] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0] mb-3">
              Table Hold &amp; Curbside Takeaway
            </span>
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#173F2D]"
            >
              COME, GET SCHMUCKED
            </h1>
            <p className="mt-3 text-sm text-[#14231B]/75 leading-relaxed">
              Hold a round bistro table outside, grab a bar stool under the wavy
              arch, or pre-book your morning takeaway from 7:30 AM.
            </p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-5 py-2 text-xs font-bold text-[#173F2D] shadow-[3px_3px_0px_#14231B] self-start"
          >
            WhatsApp {BRAND.phone} →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            {SPACES.map((space) => {
              const active = space.id === selectedSpaceId;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedSpaceId(space.id)}
                  className={`flex w-full items-center gap-5 rounded-[1.8rem] border-2 border-[#14231B] p-4 text-left transition cursor-pointer ${
                    active
                      ? "bg-[#173F2D] text-[#FAF5EB] shadow-[5px_5px_0px_#F7C6D0]"
                      : "bg-white text-[#14231B] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden shape-blob-a border-2 border-[#F7C6D0] bg-[#ECEEF1]">
                    <Image
                      src={space.image}
                      alt={space.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2
                      style={{ fontFamily: "var(--font-display)" }}
                      className={`text-xl font-bold ${
                        active ? "text-[#F7C6D0]" : "text-[#173F2D]"
                      }`}
                    >
                      {space.name}
                    </h2>
                    <p
                      className={`mt-1 text-xs truncate ${
                        active ? "text-[#FAF5EB]/80" : "text-[#14231B]/70"
                      }`}
                    >
                      {space.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-[2.2rem] border-[3px] border-[#14231B] bg-white p-7 sm:p-10 shadow-[8px_8px_0px_#173F2D]">
            {confirmed ? (
              <div className="py-12 text-center space-y-5">
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-4xl font-bold text-[#173F2D]"
                >
                  SPOT HELD!
                </h2>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#14231B]/80">
                  See you soon, <strong className="text-[#173F2D]">{name || "Friend"}</strong>.
                  Your spot for <strong>{guests}</strong> at{" "}
                  <strong>{selectedSpace.name}</strong> on{" "}
                  <strong>{date}</strong> at <strong>{time}</strong> is ready.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="h-11 rounded-full bg-[#F7C6D0] border-2 border-[#14231B] px-6 text-xs font-bold text-[#173F2D] hover:bg-[#173F2D] hover:text-white transition-colors cursor-pointer"
                >
                  New reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b-2 border-[#14231B]/10 pb-4 flex items-baseline justify-between">
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-2xl font-bold text-[#173F2D]"
                  >
                    {selectedSpace.name}
                  </h3>
                  <span className="rounded-full bg-[#F4D35E] px-3 py-0.5 font-mono text-[11px] font-bold text-[#14231B]">
                    {selectedSpace.capacity}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs font-bold text-[#173F2D] mb-2 block">
                      Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full rounded-xl border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-bold text-[#173F2D] mb-2 block">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full rounded-xl border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 6, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <span className="text-xs font-bold text-[#173F2D] mb-2.5 block">
                    Arrival Time
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-full py-2 font-mono text-xs tabular-nums transition cursor-pointer border-2 ${
                          time === slot
                            ? "border-[#14231B] bg-[#173F2D] text-[#F7C6D0] font-bold"
                            : "border-[#14231B]/20 bg-[#FAF5EB] text-[#14231B] hover:border-[#173F2D]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs font-bold text-[#173F2D] mb-2 block">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Patel"
                      className="w-full rounded-xl border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-bold text-[#173F2D] mb-2 block">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 92745 44599"
                      className="w-full rounded-xl border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-bold text-[#173F2D] mb-2 block">
                    Notes (Optional)
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Curbside takeaway, oat milk matcha, Saturday tiramisu hold..."
                    className="w-full rounded-xl border-2 border-[#14231B]/25 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="h-12 w-full rounded-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[4px_4px_0px_#F7C6D0] transition-colors hover:bg-[#F7C6D0] hover:text-[#173F2D] cursor-pointer"
                >
                  Confirm Table Hold
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF5EB]" />}>
      <BookingContent />
    </Suspense>
  );
}
