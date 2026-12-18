"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { STICKY_NOTES, StickyNoteItem } from "@/data/cafeData";

const NOTE_COLORS = {
  pink: "bg-[#F7C6D0] text-[#173F2D]",
  cream: "bg-white text-[#14231B]",
  green: "bg-[#173F2D] text-[#FAF5EB]",
};

export function PhilosophySection() {
  const [notes, setNotes] = useState<StickyNoteItem[]>(STICKY_NOTES);
  const [draft, setDraft] = useState("");

  const handlePinNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const colors: Array<StickyNoteItem["color"]> = ["pink", "cream", "green"];
    const nextNote: StickyNoteItem = {
      id: `user-${Date.now()}`,
      text: cleaned,
      author: "you",
      color: colors[notes.length % colors.length],
      rotate: notes.length % 2 === 0 ? -3 : 4,
    };
    setNotes((prev) => [nextNote, ...prev]);
    setDraft("");
  };

  return (
    <section
      id="inside-wall"
      className="bg-[#FAF5EB] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Wall Header + Interactive Pin Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.9] text-[#173F2D]"
            >
              schmucks
              <span className="block text-[#F7C6D0] [-webkit-text-stroke:2px_#173F2D]">
                INSIDE
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm sm:text-base text-[#14231B]/75">
              Our real wall in City Light is covered in sticky notes &amp;
              doodles. Drag a note or pin your own below.
            </p>
          </div>

          <form
            onSubmit={handlePinNote}
            className="lg:col-span-5 flex items-center gap-2 border-b-2 border-[#173F2D] pb-2"
          >
            <input
              type="text"
              maxLength={90}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a sticky note for the wall..."
              aria-label="Write a sticky note"
              className="w-full bg-transparent text-sm text-[#14231B] placeholder:text-[#14231B]/45 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#173F2D] px-4 py-2 font-mono text-xs font-semibold uppercase text-[#F7C6D0] hover:bg-[#14231B] transition-colors cursor-pointer"
            >
              Pin it
            </button>
          </form>
        </div>

        {/* Interactive Wall: Draggable Sticky Notes + 2 Odd-Shaped Food Cutouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {notes.map((note) => (
              <motion.div
                key={note.id}
                drag
                dragConstraints={{ left: -18, right: 18, top: -18, bottom: 18 }}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
                whileTap={{ scale: 0.98 }}
                style={{ rotate: note.rotate }}
                className={`cursor-grab active:cursor-grabbing p-5 min-h-[155px] flex flex-col justify-between shadow-[4px_4px_0px_#14231B] ${
                  NOTE_COLORS[note.color]
                }`}
              >
                <p className="text-sm font-medium leading-snug">{note.text}</p>
                <span className="mt-4 block font-mono text-[10px] uppercase opacity-70">
                  — {note.author}
                </span>
              </motion.div>
            ))}
          </div>

          {/* 2 Giant Odd-Shaped Real Food Photos (Zero Fake Rooms!) */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px]">
            <motion.div
              whileHover={{ rotate: 6, scale: 1.03 }}
              className="relative w-[240px] sm:w-[275px] aspect-square overflow-hidden shape-flower bg-[#173F2D]"
            >
              <Image
                src="/images/menu-flatbread.jpg"
                alt="The Sourdough Schmuckwich"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              whileHover={{ rotate: -4, scale: 1.04 }}
              className="absolute -bottom-4 right-2 sm:right-0 w-[165px] sm:w-[190px] aspect-square overflow-hidden shape-blob-b bg-[#F7C6D0]"
            >
              <Image
                src="/images/menu-croissant.jpg"
                alt="Bagels and baked bites at Schmucks"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
