"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { SEATING_OPTIONS, BRAND } from "@/data/cafeData";

const TIME_SLOTS = [
  "7:45 AM",
  "10:30 AM",
  "3:30 PM",
  "6:30 PM",
  "9:00 PM",
  "10:30 PM",
];

function BookingContent() {
  const searchParams = useSearchParams();
  const initialSpot = searchParams.get("spot") || SEATING_OPTIONS[0].id;

  const [selectedId, setSelectedId] = useState(
    SEATING_OPTIONS.some((s) => s.id === initialSpot)
      ? initialSpot
      : SEATING_OPTIONS[0].id
  );
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("2026-12-20");
  const [time, setTime] = useState("6:30 PM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selected =
    SEATING_OPTIONS.find((s) => s.id === selectedId) ?? SEATING_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#14231B]/15 pb-8">
          <div className="max-w-2xl">
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-6xl lg:text-7xl leading-[0.92] font-bold text-[#173F2D]"
            >
              HOLD A SPOT
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#14231B]/75 leading-relaxed">
              Grab a round bistro table outside, tuck into the bar inside, or
              pre-book morning car-window takeaway from 7:30 AM.
            </p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#173F2D] border-b border-[#173F2D]/40 pb-1 hover:border-[#173F2D] self-start"
          >
            WhatsApp {BRAND.shortPhone} →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            {SEATING_OPTIONS.map((spot) => {
              const active = spot.id === selectedId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`flex w-full items-center gap-5 p-4 text-left transition cursor-pointer border-b ${
                    active
                      ? "bg-[#173F2D] text-[#FAF5EB] border-[#173F2D]"
                      : "bg-transparent text-[#14231B] border-[#14231B]/15 hover:bg-white/60"
                  }`}
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden shape-blob-a bg-[#F7C6D0]">
                    <Image
                      src={spot.image}
                      alt={spot.name}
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
                      {spot.name}
                    </h2>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        active ? "text-[#FAF5EB]/80" : "text-[#14231B]/70"
                      }`}
                    >
                      {spot.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white p-7 sm:p-10 border border-[#14231B]/12">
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
                  Your spot for <strong>{guests}</strong> ({selected.name}) on{" "}
                  <strong>{date}</strong> at <strong>{time}</strong> is noted.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="bg-[#173F2D] px-6 py-2.5 text-xs font-bold text-[#F7C6D0] hover:bg-[#14231B] transition-colors cursor-pointer"
                >
                  Hold another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#14231B]/10 pb-4 flex items-baseline justify-between">
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-2xl font-bold text-[#173F2D]"
                  >
                    {selected.name}
                  </h3>
                  <span className="font-mono text-xs text-[#173F2D]/70">
                    {selected.note}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block">
                      Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full border border-[#14231B]/20 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full border border-[#14231B]/20 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2.5 block">
                    Arrival Time
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2 font-mono text-xs tabular-nums transition cursor-pointer border ${
                          time === slot
                            ? "border-[#173F2D] bg-[#173F2D] text-[#F7C6D0] font-bold"
                            : "border-[#14231B]/15 bg-[#FAF5EB] text-[#14231B] hover:border-[#173F2D]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Patel"
                      className="w-full border border-[#14231B]/20 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 92745 44599"
                      className="w-full border border-[#14231B]/20 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block">
                    Order or Note (Optional)
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Car-window takeaway, Oat Pookie Berry Matcha, Saturday Tiramisu hold..."
                    className="w-full border border-[#14231B]/20 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#173F2D] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="h-12 w-full bg-[#173F2D] text-sm font-bold text-[#F7C6D0] transition-colors hover:bg-[#14231B] cursor-pointer"
                >
                  Confirm Spot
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
