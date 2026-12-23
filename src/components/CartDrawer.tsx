"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import type { OrderFulfillment } from "@/lib/orderStore";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();

  const [fulfillment, setFulfillment] =
    useState<OrderFulfillment>("Curbside Takeaway");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg("Enter your name and phone number to confirm.");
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
          pickupTime: "ASAP (~10 mins)",
          notes: notes.trim(),
          items: items.map(({ item, quantity }) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            price: item.price,
            quantity,
            image: item.image,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not place order.");
        setSubmitting(false);
        return;
      }
      setOrderCode(data.order?.orderCode ?? "SCH-NEW");
      clearCart();
      setNotes("");
    } catch {
      setErrorMsg("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setOrderCode(null);
    setErrorMsg(null);
    closeDrawer();
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-black/50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[80] flex w-full max-w-md flex-col bg-[#FAF5EB] text-[#14231B] border-l-[3px] border-[#14231B]"
            aria-label="Order Bag"
          >
            <div className="flex items-center justify-between border-b-2 border-[#14231B] bg-[#173F2D] px-6 py-5 text-[#F7C6D0]">
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-xl font-bold"
              >
                YOUR SCHMUCKS BAG
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7C6D0] text-[#173F2D] hover:bg-[#F4D35E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderCode ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#173F2D] text-[#F7C6D0] mb-4">
                  <Check className="h-7 w-7 stroke-[3]" />
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#173F2D]/65">
                  Order Received · {orderCode}
                </p>
                <h3
                  style={{ fontFamily: "var(--font-display)" }}
                  className="mt-1 text-3xl font-bold text-[#173F2D]"
                >
                  BREWING SOON!
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#14231B]/80">
                  Your cups &amp; snacccs are queued at Schmucks (L4, City Light)
                  for {fulfillment}. Ready in ~10 minutes.
                </p>
                <div className="mt-8 flex flex-col w-full gap-2.5">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="h-11 rounded-full bg-[#173F2D] border-2 border-[#14231B] px-7 text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center gap-4">
                <p
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl font-bold text-[#173F2D]"
                >
                  Your bag is empty!
                </p>
                <Link
                  href="/book-coffee"
                  onClick={handleClose}
                  className="bg-[#173F2D] text-[#F7C6D0] px-5 py-2.5 text-xs font-mono font-bold uppercase hover:bg-[#14231B] transition-colors"
                >
                  Book a Coffee →
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleCheckout}
                className="flex flex-1 flex-col min-h-0"
              >
                <div className="px-6 pt-5">
                  <div className="grid grid-cols-3 rounded-full border-2 border-[#14231B] bg-white p-1 text-[11px] font-bold">
                    {(
                      [
                        { v: "Curbside Takeaway", l: "Curbside" },
                        { v: "Car Window", l: "Car" },
                        { v: "At the Table", l: "Table" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        onClick={() => setFulfillment(opt.v)}
                        className={`rounded-full py-1.5 transition cursor-pointer ${
                          fulfillment === opt.v
                            ? "bg-[#173F2D] text-[#F7C6D0]"
                            : "text-[#14231B]/70 hover:text-[#173F2D]"
                        }`}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                  {items.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border-2 border-[#14231B] bg-white p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#14231B]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold leading-tight truncate text-[#173F2D]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-[#14231B]/70">
                          ₹{item.price}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#14231B] bg-[#FAF5EB] hover:bg-[#173F2D] hover:text-white transition cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#14231B] bg-[#FAF5EB] hover:bg-[#173F2D] hover:text-white transition cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-mono text-sm font-bold tabular-nums text-[#173F2D]">
                          ₹{item.price * quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[11px] font-semibold text-[#C42B2B] hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-xs focus:border-[#173F2D] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Phone *"
                        className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-xs focus:border-[#173F2D] focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Barista note (optional)"
                      className="w-full border border-[#14231B]/25 bg-white px-3 py-2 text-xs focus:border-[#173F2D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t-2 border-[#14231B] bg-white px-6 py-4 space-y-3">
                  {errorMsg && (
                    <p className="text-xs font-semibold text-[#C42B2B]">
                      {errorMsg}
                    </p>
                  )}
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-[#14231B]/70">
                      Subtotal
                    </span>
                    <span className="font-mono text-xl font-bold tabular-nums text-[#173F2D]">
                      ₹{subtotal}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full rounded-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] transition-colors hover:bg-[#F7C6D0] hover:text-[#173F2D] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? "Placing Order..." : "Confirm Order"}
                  </button>
                </div>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
