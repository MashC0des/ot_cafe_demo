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
            className="fixed inset-0 z-[70] bg-black/45"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[80] flex w-full max-w-md flex-col bg-white text-[#141514] border-l border-black/10"
            aria-label="Order Bag"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <h2 className="text-lg font-medium tracking-[-0.02em]">Your Order</h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center text-[#141514] hover:text-[#1B4332] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  Order received
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                  {fulfillment === "pickup"
                    ? "Your cups & snacccs are queued at Schmucks (L4, City Light). Ready for curbside pickup in ~10 minutes."
                    : "Confirmed for table service at Schmucks."}
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 h-11 bg-[#1B4332] px-7 text-[13px] font-medium text-[#F4B6C2] hover:bg-[#141514] hover:text-white transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="text-base text-[#555555]">Your bag is empty.</p>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5">
                  <div className="grid grid-cols-2 border border-black/15 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={`py-2.5 transition cursor-pointer ${
                        fulfillment === "pickup"
                          ? "bg-[#1B4332] text-[#F4B6C2]"
                          : "text-[#555555] hover:text-[#141514]"
                      }`}
                    >
                      Curbside Takeaway
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`py-2.5 transition cursor-pointer ${
                        fulfillment === "delivery"
                          ? "bg-[#1B4332] text-[#F4B6C2]"
                          : "text-[#555555] hover:text-[#141514]"
                      }`}
                    >
                      At the Table
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-black/10">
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
                        <p className="text-sm font-medium leading-tight truncate">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-[#555555]">
                          ₹{item.price}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center border border-black/20 hover:bg-[#1B4332] hover:text-white transition cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs tabular-nums">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center border border-black/20 hover:bg-[#1B4332] hover:text-white transition cursor-pointer"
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
                          className="text-[11px] text-[#666666] hover:text-[#B52A2A] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-black/10 px-6 py-5 space-y-4">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-xs text-[#555555]">Subtotal</span>
                    <span className="font-mono text-lg font-medium tabular-nums">
                      ₹{subtotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="h-12 w-full bg-[#1B4332] text-[13px] font-medium text-[#F4B6C2] transition-colors hover:bg-[#141514] hover:text-white cursor-pointer"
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
