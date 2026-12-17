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
            className="fixed inset-0 z-[70] bg-[#0A0A0B]/50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[80] flex w-full max-w-md flex-col bg-[#F6F6F4] text-[#121213] border-l border-[#121213]/12"
            aria-label="Order Bag"
          >
            <div className="flex items-center justify-between border-b border-[#121213]/12 px-6 py-5">
              <h2 className="text-xl font-normal tracking-[-0.02em]">Your Order</h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center text-[#121213] hover:text-[#B51A1A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <h3 className="text-3xl font-normal tracking-[-0.03em] text-[#121213]">
                  Order received.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5E64]">
                  {fulfillment === "pickup"
                    ? "We're pulling your shots at The Steel Bar (3rd Floor, IWC, Vesu). Ready in ~12 minutes."
                    : "Your order is confirmed for local Vesu dispatch."}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 h-11 bg-[#121213] px-7 text-[12px] font-medium text-[#F6F6F4] hover:bg-[#B51A1A] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="text-xl text-[#5C5E64]">Your bag is empty.</p>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5">
                  <div className="grid grid-cols-2 border border-[#121213]/15 font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={`py-2.5 transition cursor-pointer ${
                        fulfillment === "pickup"
                          ? "bg-[#121213] text-[#F6F6F4]"
                          : "text-[#5C5E64] hover:text-[#121213]"
                      }`}
                    >
                      Bar Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`py-2.5 transition cursor-pointer ${
                        fulfillment === "delivery"
                          ? "bg-[#121213] text-[#F6F6F4]"
                          : "text-[#5C5E64] hover:text-[#121213]"
                      }`}
                    >
                      Table Service
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#121213]/10">
                  {items.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 py-4 first:pt-1"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-[#ECEEF1]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-normal leading-tight truncate">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-[#5C5E64]">
                          ₹{item.price}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center border border-[#121213]/20 hover:bg-[#121213] hover:text-white transition cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs tabular-nums">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center border border-[#121213]/20 hover:bg-[#121213] hover:text-white transition cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-mono text-sm tabular-nums">
                          ₹{item.price * quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[10px] uppercase tracking-wider text-[#5C5E64] hover:text-[#B51A1A] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#121213]/12 px-6 py-5 space-y-4">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5C5E64]">
                      Subtotal (+5% GST at bar)
                    </span>
                    <span className="font-mono text-xl tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="h-12 w-full bg-[#B51A1A] text-[12px] font-medium text-white transition-colors hover:bg-[#121213] cursor-pointer"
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
