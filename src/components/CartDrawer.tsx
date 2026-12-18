"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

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

  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [placed, setPlaced] = useState(false);

  const handleCheckout = () => {
    setPlaced(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setPlaced(false);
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

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <h3
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-3xl font-bold text-[#173F2D]"
                >
                  ORDER RECEIVED!
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#14231B]/80">
                  {fulfillment === "pickup"
                    ? "Your cups & snacccs are queued at Schmucks (L4, City Light). Ready for curbside pickup in ~10 minutes."
                    : "Confirmed for table service at Schmucks."}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 h-11 rounded-full bg-[#173F2D] border-2 border-[#14231B] px-7 text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#14231B] hover:bg-[#F7C6D0] hover:text-[#173F2D] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl font-bold text-[#173F2D]"
                >
                  Your bag is empty!
                </p>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5">
                  <div className="grid grid-cols-2 rounded-full border-2 border-[#14231B] bg-white p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={`rounded-full py-2 transition cursor-pointer ${
                        fulfillment === "pickup"
                          ? "bg-[#173F2D] text-[#F7C6D0]"
                          : "text-[#14231B]/70 hover:text-[#173F2D]"
                      }`}
                    >
                      Curbside Takeaway
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`rounded-full py-2 transition cursor-pointer ${
                        fulfillment === "delivery"
                          ? "bg-[#173F2D] text-[#F7C6D0]"
                          : "text-[#14231B]/70 hover:text-[#173F2D]"
                      }`}
                    >
                      At the Table
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
                  {items.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border-2 border-[#14231B] bg-white p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#14231B]">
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
                        <div className="mt-2 flex items-center gap-2.5">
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
                </div>

                <div className="border-t-2 border-[#14231B] bg-white px-6 py-5 space-y-4">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-[#14231B]/70">Subtotal</span>
                    <span className="font-mono text-xl font-bold tabular-nums text-[#173F2D]">
                      ₹{subtotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="h-12 w-full rounded-full bg-[#173F2D] border-2 border-[#14231B] text-sm font-bold text-[#F7C6D0] shadow-[3px_3px_0px_#F4D35E] transition-colors hover:bg-[#F7C6D0] hover:text-[#173F2D] cursor-pointer"
                  >
                    Confirm Order
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
