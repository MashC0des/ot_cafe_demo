"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { SPACES, BRAND } from "@/data/cafeData";

const TIME_SLOTS = [
  "9:30 AM",
  "12:00 PM",
  "4:00 PM",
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
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/10 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
              Reservations · IWC 3rd Floor
            </p>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#111111]">
              Book a table
            </h1>
            <p className="mt-3 text-sm text-[#555555] leading-relaxed">
              Hold seating at The Steel Bar, The Concrete Floor, or The Balcony
              Terrace in Vesu—open daily 8:30 AM – 12:00 AM.
            </p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[#B51A1A] hover:underline underline-offset-4 self-start"
          >
            Message on WhatsApp →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 divide-y divide-black/10 border-y border-black/10">
            {SPACES.map((space) => {
              const active = space.id === selectedSpaceId;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedSpaceId(space.id)}
                  className={`flex w-full items-center gap-5 py-5 text-left transition-opacity cursor-pointer ${
                    active ? "opacity-100" : "opacity-50 hover:opacity-85"
                  }`}
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#ECEEF1]">
                    <Image
                      src={space.image}
                      alt={space.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-medium tracking-[-0.02em] text-[#111111]">
                      {space.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#555555] truncate">
                      {space.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 border border-black/15 bg-[#F7F7F8] p-7 sm:p-10">
            {confirmed ? (
              <div className="py-12 text-center space-y-5">
                <h2 className="text-3xl font-normal tracking-[-0.025em] text-[#111111]">
                  Table held
                </h2>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#555555]">
                  See you soon, <strong className="text-[#111111]">{name || "Friend"}</strong>.
                  Your spot for <strong>{guests}</strong> at{" "}
                  <strong>{selectedSpace.name}</strong> on{" "}
                  <strong>{date}</strong> at <strong>{time}</strong> is ready.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="h-10 border border-black/25 px-6 text-[12px] font-medium hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  New reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-black/10 pb-4 flex items-baseline justify-between">
                  <h3 className="text-2xl font-normal tracking-[-0.025em] text-[#111111]">
                    {selectedSpace.name}
                  </h3>
                  <span className="text-xs font-medium text-[#B51A1A]">
                    {selectedSpace.capacity}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs font-medium text-[#555555] mb-2 block">
                      Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full border border-black/20 bg-white px-4 py-3 text-sm focus:border-[#B51A1A] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-[#555555] mb-2 block">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full border border-black/20 bg-white px-4 py-3 text-sm focus:border-[#B51A1A] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 6, 8, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <span className="text-xs font-medium text-[#555555] mb-2.5 block">
                    Arrival Time
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2.5 font-mono text-xs tabular-nums transition cursor-pointer border ${
                          time === slot
                            ? "border-[#B51A1A] bg-[#B51A1A] text-white"
                            : "border-black/15 bg-white text-[#111111] hover:border-black"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs font-medium text-[#555555] mb-2 block">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Patel"
                      className="w-full border border-black/20 bg-white px-4 py-3 text-sm focus:border-[#B51A1A] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-[#555555] mb-2 block">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98988 11030"
                      className="w-full border border-black/20 bg-white px-4 py-3 text-sm focus:border-[#B51A1A] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-[#555555] mb-2 block">
                    Notes (Optional)
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Reading Room meetup, balcony table, chess board..."
                    className="w-full border border-black/20 bg-white px-4 py-3 text-sm focus:border-[#B51A1A] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="h-12 w-full bg-[#B51A1A] text-[13px] font-medium text-white transition-colors hover:bg-[#111111] cursor-pointer"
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
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <BookingContent />
    </Suspense>
  );
}
