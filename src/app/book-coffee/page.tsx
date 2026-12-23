"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Check, Coffee, Trash2, Clock, Sparkles } from "lucide-react";
import { MENU_ITEMS, ADD_ONS, BRAND, MenuItem } from "@/data/cafeData";
import { SchmucksNewBadge, SchmucksSnoopyIcon } from "@/components/SchmucksMark";
import type { OrderFulfillment, CoffeeOrder } from "@/lib/orderStore";

const CATEGORIES: Array<"All" | MenuItem["category"]> = [
  "All",
  "Coffee",
  "House Specials",
  "Matcha",
  "Frappe & Shake",
  "Snaccc?",
  "Desserts",
];

const FULFILLMENT_OPTIONS: Array<{
  value: OrderFulfillment;
  label: string;
  hint: string;
}> = [
  { value: "Curbside Takeaway", label: "Curbside", hint: "Grab at L4 counter" },
  { value: "Car Window", label: "Car Window", hint: "Call 92745-44599" },
  { value: "At the Table", label: "At Table", hint: "Serve inside / outside" },
];

const PICKUP_SLOTS = [
  "ASAP (~10 mins)",
  "8:00 AM",
  "9:30 AM",
  "12:00 PM",
  "4:30 PM",
  "6:30 PM",
  "8:30 PM",
  "10:00 PM",
];

const CARD_SHAPES = [
  "shape-blob-a",
  "shape-arch",
  "shape-blob-b",
  "shape-flower",
];

interface SelectedTicketItem {
  key: string;
  item: MenuItem;
  quantity: number;
  addOns: string[];
}

export default function BookCoffeePage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [activeCat, setActiveCat] = useState<"All" | MenuItem["category"]>("Coffee");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [ticketItems, setTicketItems] = useState<SelectedTicketItem[]>([]);

  useEffect(() => {
    fetch("/api/menu", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setMenuItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  const [fulfillment, setFulfillment] = useState<OrderFulfillment>("Curbside Takeaway");
  const [pickupTime, setPickupTime] = useState<string>("ASAP (~10 mins)");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [tableOrCarNote, setTableOrCarNote] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<CoffeeOrder | null>(null);

  const filteredMenu = useMemo(() => {
    if (activeCat === "All") return menuItems;
    return menuItems.filter((m) => m.category === activeCat);
  }, [activeCat, menuItems]);

  const toggleAddOn = (title: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(title) ? prev.filter((a) => a !== title) : [...prev, title]
    );
  };

  const addToTicket = (item: MenuItem) => {
    const addOnSnapshot = [...selectedAddOns].sort();
    const key = `${item.id}::${addOnSnapshot.join("|")}`;

    setTicketItems((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { key, item, quantity: 1, addOns: addOnSnapshot }];
    });
    setErrorMsg(null);
  };

  const updateQty = (key: string, delta: number) => {
    setTicketItems((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const removeTicketItem = (key: string) => {
    setTicketItems((prev) => prev.filter((e) => e.key !== key));
  };

  const subtotal = useMemo(
    () =>
      ticketItems.reduce((sum, entry) => {
        const addOnCost = entry.addOns.length * 50;
        return sum + (entry.item.price + addOnCost) * entry.quantity;
      }, 0),
    [ticketItems]
  );

  const totalCups = useMemo(
    () => ticketItems.reduce((sum, e) => sum + e.quantity, 0),
    [ticketItems]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketItems.length === 0) {
      setErrorMsg("Pick at least one coffee, matcha, or snaccc first!");
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          fulfillment,
          pickupTime,
          tableOrCarNote: tableOrCarNote.trim(),
          notes: notes.trim(),
          items: ticketItems.map((entry) => ({
            id: entry.item.id,
            name: entry.item.name,
            category: entry.item.category,
            price: entry.item.price,
            quantity: entry.quantity,
            image: entry.item.image,
            addOns: entry.addOns,
            addOnTotal: entry.addOns.length * 50,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not place order. Please try again.");
        setSubmitting(false);
        return;
      }

      setConfirmedOrder(data.order);
      setTicketItems([]);
      setSelectedAddOns([]);
      setTableOrCarNote("");
      setNotes("");
    } catch {
      setErrorMsg("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-16">
      {/* Forest Green Hero Header — same theme as Landing Page */}
      <section className="relative bg-[#173F2D] text-[#FAF5EB] overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F7C6D0] mb-3">
                Pre-Order · Skip the Line · City Light Town
              </p>
              <h1
                style={{ fontFamily: "var(--font-display)" }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-[-0.02em] text-[#F7C6D0]"
              >
                BOOK YOUR
                <br />
                <span className="text-[#FAF5EB]">COFFEE RUN.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm sm:text-base text-[#FAF5EB]/80 leading-relaxed">
                Build your cups, tap your add-ons, and lock in a pickup time or
                table. Orders land live on the Schmucks barista desk.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 bg-[#FAF5EB] text-[#14231B] px-4 py-3 -rotate-1 shadow-[4px_4px_0px_#F7C6D0]">
                <SchmucksSnoopyIcon className="h-8 w-8 shrink-0" />
                <div className="text-xs leading-snug">
                  <p className="font-bold text-[#173F2D]">Freshly pulled</p>
                  <p className="font-mono text-[10px] text-[#14231B]/65">
                    {BRAND.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="checker-green-pink h-5 w-full" />
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 sm:px-10 py-12 sm:py-16">
        <AnimatePresence mode="wait">
          {confirmedOrder ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto max-w-2xl bg-white border-2 border-[#14231B] p-8 sm:p-12 shadow-[8px_8px_0px_#F7C6D0]"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#14231B]/20 pb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#173F2D]/65">
                    Order Confirmed · Live on Barista Desk
                  </p>
                  <h2
                    style={{ fontFamily: "var(--font-display)" }}
                    className="mt-1 text-4xl sm:text-5xl font-bold text-[#173F2D]"
                  >
                    {confirmedOrder.orderCode}
                  </h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#173F2D] text-[#F7C6D0]">
                  <Check className="h-7 w-7 stroke-[3]" />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="bg-[#FAF5EB] border border-[#14231B]/15 p-3">
                  <p className="text-[#14231B]/55 uppercase">Name</p>
                  <p className="mt-1 font-bold text-[#173F2D]">
                    {confirmedOrder.customerName}
                  </p>
                </div>
                <div className="bg-[#FAF5EB] border border-[#14231B]/15 p-3">
                  <p className="text-[#14231B]/55 uppercase">Mode</p>
                  <p className="mt-1 font-bold text-[#173F2D]">
                    {confirmedOrder.fulfillment}
                  </p>
                </div>
                <div className="bg-[#FAF5EB] border border-[#14231B]/15 p-3 col-span-2 sm:col-span-1">
                  <p className="text-[#14231B]/55 uppercase">Pickup Slot</p>
                  <p className="mt-1 font-bold text-[#173F2D]">
                    {confirmedOrder.pickupTime}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-b border-[#14231B]/15 py-5">
                {confirmedOrder.items.map((it, idx) => (
                  <div
                    key={`${it.id}-${idx}`}
                    className="flex items-start justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#173F2D]">
                        {it.quantity}× {it.name}
                      </p>
                      {it.addOns && it.addOns.length > 0 && (
                        <p className="font-mono text-[11px] text-[#14231B]/60">
                          + {it.addOns.join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-mono font-bold tabular-nums text-[#173F2D]">
                      ₹{(it.price + (it.addOnTotal ?? 0)) * it.quantity}
                    </span>
                  </div>
                ))}
                <div className="flex items-baseline justify-between pt-3 border-t border-dashed border-[#14231B]/20">
                  <span className="font-mono text-xs uppercase text-[#14231B]/65">
                    Total Payable at Café
                  </span>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#173F2D]">
                    ₹{confirmedOrder.subtotal}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmedOrder(null)}
                  className="h-12 flex-1 min-w-[160px] bg-[#173F2D] text-[#F7C6D0] border-2 border-[#14231B] px-6 text-sm font-bold shadow-[3px_3px_0px_#F4D35E] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer"
                >
                  Book Another Coffee
                </button>
                <Link
                  href="/order"
                  className="inline-flex h-12 items-center justify-center border-2 border-[#14231B] bg-[#FAF5EB] px-6 text-sm font-bold text-[#173F2D] hover:bg-[#F7C6D0] transition-colors"
                >
                  Back to Menu
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="builder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* LEFT: Menu Builder */}
              <div className="lg:col-span-7 xl:col-span-8 space-y-8">
                {/* Category Tabs */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 border-b-2 border-[#14231B]/15 pb-4">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      style={{ fontFamily: "var(--font-display)" }}
                      className={`text-lg sm:text-xl font-bold transition cursor-pointer ${
                        activeCat === cat
                          ? "text-[#173F2D] underline decoration-[#F7C6D0] decoration-4 underline-offset-4"
                          : "text-[#14231B]/40 hover:text-[#173F2D]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Add-ons Strip (Optional customization applied when adding items) */}
                <div className="bg-white border-2 border-[#14231B] p-4 sm:p-5 shadow-[4px_4px_0px_#173F2D]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#173F2D] flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#173F2D]" />
                      Select Add-Ons (+₹50 each) before tapping a drink
                    </p>
                    {selectedAddOns.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAddOns([])}
                        className="font-mono text-[10px] uppercase text-[#C42B2B] hover:underline cursor-pointer"
                      >
                        Clear ({selectedAddOns.length})
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ADD_ONS.map((addon) => {
                      const active = selectedAddOns.includes(addon.title);
                      return (
                        <button
                          key={addon.title}
                          type="button"
                          onClick={() => toggleAddOn(addon.title)}
                          className={`px-3 py-1.5 font-mono text-xs font-semibold border transition cursor-pointer ${
                            active
                              ? "bg-[#173F2D] text-[#F7C6D0] border-[#14231B]"
                              : "bg-[#FAF5EB] text-[#14231B] border-[#14231B]/25 hover:border-[#173F2D]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {addon.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Menu Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {filteredMenu.map((item, idx) => (
                    <article
                      key={item.id}
                      className="group flex flex-col justify-between bg-white border-2 border-[#14231B]/15 hover:border-[#14231B] p-4 transition-all hover:shadow-[4px_4px_0px_#F7C6D0]"
                    >
                      <div className="flex gap-4">
                        <div
                          className={`relative h-24 w-24 shrink-0 overflow-hidden bg-[#F7C6D0]/50 ${
                            CARD_SHAPES[idx % CARD_SHAPES.length]
                          }`}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              style={{ fontFamily: "var(--font-display)" }}
                              className="text-lg font-bold leading-tight text-[#173F2D]"
                            >
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm font-bold tabular-nums text-[#173F2D] shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="font-mono text-[10px] uppercase text-[#173F2D]/55">
                              {item.category}
                            </span>
                            {item.isNew && <SchmucksNewBadge />}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#14231B]/75">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => addToTicket(item)}
                        className="mt-4 flex h-10 w-full items-center justify-center gap-2 bg-[#173F2D] text-[#F7C6D0] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#F7C6D0] hover:text-[#173F2D] border border-[#14231B] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add{selectedAddOns.length > 0 ? ` (+${selectedAddOns.length} add-on)` : " to Order"}
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              {/* RIGHT: Sticky Order Ticket Form */}
              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
                <form
                  onSubmit={handleSubmit}
                  className="bg-white border-2 border-[#14231B] shadow-[6px_6px_0px_#F7C6D0] overflow-hidden"
                >
                  <div className="bg-[#173F2D] text-[#FAF5EB] px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Coffee className="h-5 w-5 text-[#F7C6D0]" />
                      <h2
                        style={{ fontFamily: "var(--font-display)" }}
                        className="text-xl font-bold text-[#F7C6D0]"
                      >
                        ORDER TICKET
                      </h2>
                    </div>
                    <span className="font-mono text-xs bg-[#F7C6D0] text-[#173F2D] font-bold px-2.5 py-0.5">
                      {totalCups} {totalCups === 1 ? "cup" : "items"}
                    </span>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Selected Items List */}
                    {ticketItems.length === 0 ? (
                      <div className="border-2 border-dashed border-[#14231B]/20 bg-[#FAF5EB] py-8 px-4 text-center">
                        <p
                          style={{ fontFamily: "var(--font-display)" }}
                          className="text-lg font-bold text-[#173F2D]"
                        >
                          No cups picked yet!
                        </p>
                        <p className="mt-1 text-xs text-[#14231B]/65">
                          Tap any drink on the left to start your order.
                        </p>
                      </div>
                    ) : (
                      <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1">
                        {ticketItems.map((entry) => {
                          const unitPrice =
                            entry.item.price + entry.addOns.length * 50;
                          return (
                            <div
                              key={entry.key}
                              className="flex items-start justify-between gap-3 border-b border-[#14231B]/12 pb-2.5"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-[#173F2D] truncate">
                                  {entry.item.name}
                                </p>
                                {entry.addOns.length > 0 && (
                                  <p className="font-mono text-[10px] text-[#14231B]/60">
                                    + {entry.addOns.join(", ")}
                                  </p>
                                )}
                                <div className="mt-1.5 flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => updateQty(entry.key, -1)}
                                    className="flex h-6 w-6 items-center justify-center border border-[#14231B] bg-[#FAF5EB] hover:bg-[#173F2D] hover:text-white cursor-pointer"
                                    aria-label="Decrease"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="font-mono text-xs font-bold tabular-nums w-4 text-center">
                                    {entry.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQty(entry.key, 1)}
                                    className="flex h-6 w-6 items-center justify-center border border-[#14231B] bg-[#FAF5EB] hover:bg-[#173F2D] hover:text-white cursor-pointer"
                                    aria-label="Increase"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeTicketItem(entry.key)}
                                    className="ml-1 text-[#C42B2B] hover:opacity-75 cursor-pointer"
                                    aria-label="Remove item"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                              <span className="font-mono text-sm font-bold tabular-nums text-[#173F2D] shrink-0">
                                ₹{unitPrice * entry.quantity}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Fulfillment Selector */}
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-2 block font-bold">
                        How are you picking up?
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {FULFILLMENT_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setFulfillment(opt.value)}
                            className={`p-2 text-center border transition cursor-pointer ${
                              fulfillment === opt.value
                                ? "bg-[#173F2D] text-[#F7C6D0] border-[#14231B]"
                                : "bg-[#FAF5EB] text-[#14231B] border-[#14231B]/20 hover:border-[#173F2D]"
                            }`}
                          >
                            <span className="block text-xs font-bold leading-tight">
                              {opt.label}
                            </span>
                            <span
                              className={`block font-mono text-[9px] mt-0.5 ${
                                fulfillment === opt.value
                                  ? "text-[#FAF5EB]/75"
                                  : "text-[#14231B]/55"
                              }`}
                            >
                              {opt.hint}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Pickup Time */}
                    <label className="block">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-1.5 flex items-center gap-1.5 font-bold">
                        <Clock className="h-3.5 w-3.5" />
                        Pickup / Ready Time
                      </span>
                      <select
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full border border-[#14231B]/25 bg-[#FAF5EB] px-3 py-2.5 text-sm font-mono focus:border-[#173F2D] focus:outline-none"
                      >
                        {PICKUP_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>

                    {/* Customer Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-1 block font-bold">
                          Your Name *
                        </span>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Kavya Patel"
                          className="w-full border border-[#14231B]/25 bg-[#FAF5EB] px-3 py-2.5 text-sm focus:border-[#173F2D] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-1 block font-bold">
                          Phone *
                        </span>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+91 98251 00000"
                          className="w-full border border-[#14231B]/25 bg-[#FAF5EB] px-3 py-2.5 text-sm focus:border-[#173F2D] focus:outline-none"
                        />
                      </label>
                    </div>

                    {/* Conditional Table/Car detail */}
                    {fulfillment !== "Curbside Takeaway" && (
                      <label className="block">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-1 block font-bold">
                          {fulfillment === "Car Window"
                            ? "Car Model / Number"
                            : "Table Number / Spot"}
                        </span>
                        <input
                          type="text"
                          value={tableOrCarNote}
                          onChange={(e) => setTableOrCarNote(e.target.value)}
                          placeholder={
                            fulfillment === "Car Window"
                              ? "White Swift · GJ05"
                              : "Table 2 near sticky wall"
                          }
                          className="w-full border border-[#14231B]/25 bg-[#FAF5EB] px-3 py-2.5 text-sm focus:border-[#173F2D] focus:outline-none"
                        />
                      </label>
                    )}

                    {/* Notes */}
                    <label className="block">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#173F2D]/75 mb-1 block font-bold">
                        Barista Note (Optional)
                      </span>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Less sweet, extra hot, green straw..."
                        className="w-full border border-[#14231B]/25 bg-[#FAF5EB] px-3 py-2 text-sm focus:border-[#173F2D] focus:outline-none"
                      />
                    </label>

                    {errorMsg && (
                      <p className="bg-[#C42B2B]/10 border border-[#C42B2B]/40 px-3 py-2 text-xs font-semibold text-[#C42B2B]">
                        {errorMsg}
                      </p>
                    )}

                    {/* Total & Submit */}
                    <div className="border-t-2 border-dashed border-[#14231B]/20 pt-4 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono text-xs uppercase text-[#14231B]/70">
                          Total (Pay at café)
                        </span>
                        <span className="font-mono text-2xl font-bold tabular-nums text-[#173F2D]">
                          ₹{subtotal}
                        </span>
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="h-12 w-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] transition-colors hover:bg-[#F7C6D0] hover:text-[#173F2D] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? "Sending to Barista..." : "Place Coffee Order"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
