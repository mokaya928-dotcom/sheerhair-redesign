"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useSheerStore } from "@/components/sheerhair/SheerContext";

export default function SheerCartPage() {
  const { cart, subtotalPence, formatPrice, updateQuantity, removeItem, clearCart } =
    useSheerStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-14">
      <div className="border-b border-[#EBEBEB] pb-4 flex items-end justify-between">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
            SHEERHAIR BAG
          </p>
          <h1 className="mt-1 text-[24px] font-bold tracking-[0.06em] text-[#232323] uppercase">
            Shopping Cart
          </h1>
        </div>
        <Link
          href="/collections/all"
          className="text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase underline underline-offset-4"
        >
          Continue Shopping
        </Link>
      </div>

      {orderPlaced ? (
        <div className="mt-8 border border-[#EBEBEB] bg-[#FAFAFA] p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E1E1D7]">
            <Check className="h-6 w-6 text-[#232323]" />
          </div>
          <h2 className="mt-4 text-[18px] font-bold tracking-[0.06em] text-[#232323] uppercase">
            Order Summary Confirmed
          </h2>
          <p className="mx-auto mt-2 max-w-[420px] text-[12.5px] text-[#666666]">
            Your redesigned shopping bag flow works end-to-end. Continue browsing our Raw &amp; Virgin Hair collections below.
          </p>
          <Link
            href="/collections/all"
            className="mt-6 inline-flex h-10 items-center bg-[#232323] px-6 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
          >
            Back to Storefront
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="mt-8 border border-[#EBEBEB] bg-[#FAFAFA] p-14 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#999999] stroke-[1.25]" />
          <p className="mt-4 text-[13px] font-semibold tracking-[0.08em] text-[#232323] uppercase">
            Your shopping cart is empty
          </p>
          <Link
            href="/collections/all"
            className="mt-6 inline-flex h-10 items-center gap-2 bg-[#232323] px-6 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
          >
            <span>Browse All 27 Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 border border-[#EBEBEB] divide-y divide-[#EBEBEB]">
            {cart.map((item) => (
              <div key={item.variantId} className="flex gap-4 p-4 sm:p-5">
                <Link
                  href={`/products/${item.handle}`}
                  className="h-28 w-24 shrink-0 overflow-hidden border border-[#EBEBEB] bg-[#F7F7F7]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.handle}`}
                        className="text-[13px] font-bold tracking-[0.06em] text-[#232323] uppercase hover:underline"
                      >
                        {item.title}
                      </Link>
                      {item.variantTitle !== "Standard" && (
                        <p className="mt-1 text-[11.5px] text-[#666666]">
                          Option: {item.variantTitle}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      className="text-[#868686] hover:text-black"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#EBEBEB]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center hover:bg-[#FAFAFA]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-[12px] font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center hover:bg-[#FAFAFA]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-[14px] font-bold text-black">
                      {formatPrice(item.pricePence * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="border border-[#EBEBEB] bg-[#FAFAFA] p-6 space-y-4">
              <h2 className="text-[13px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                Order Summary
              </h2>
              <div className="flex justify-between text-[12.5px]">
                <span className="text-[#666666]">Shipping</span>
                <span className="font-semibold text-[#232323]">FREE *</span>
              </div>
              <div className="border-t border-[#EBEBEB] pt-3 flex justify-between text-[15px] font-bold text-black">
                <span>Total</span>
                <span>{formatPrice(subtotalPence)}</span>
              </div>
              <p className="text-[11px] text-[#666666]">
                Available at checkout with Klarna: 3 ×{" "}
                <strong className="text-[#232323]">
                  {formatPrice(Math.round(subtotalPence / 3))}
                </strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setOrderPlaced(true);
                }}
                className="h-11 w-full bg-[#232323] text-[11px] font-bold tracking-[0.12em] text-white uppercase hover:bg-black"
              >
                Proceed to Checkout
              </button>
              <p className="text-[10.5px] text-center text-[#868686] uppercase tracking-[0.06em]">
                No refund or exchange on all orders.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
