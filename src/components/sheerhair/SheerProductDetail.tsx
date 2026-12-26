"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { SheerProduct } from "@/data/sheerhair/types";
import { useSheerStore } from "./SheerContext";
import { SheerProductCard } from "./SheerProductCard";

interface SheerProductDetailProps {
  product: SheerProduct;
  related: SheerProduct[];
}

export function SheerProductDetail({ product, related }: SheerProductDetailProps) {
  const { formatPrice, addToCart } = useSheerStore();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<number>(
    (product.variants.find((v) => v.available) ?? product.variants[0])?.id ?? 0
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("details");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const activePrice = selectedVariant?.pricePence ?? product.pricePence;
  const isAvailable = selectedVariant?.available ?? product.available;
  const isHairCare = product.category === "Hair Care";
  const images = product.images.length ? product.images : [product.featuredImage];

  const handleAdd = () => {
    if (!isAvailable) return;
    addToCart(product, selectedVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] text-[#666666]">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/collections/all" className="hover:text-black">
            Products
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-[#232323] uppercase truncate">
            {product.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              {images.length > 1 && (
                <div className="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:col-span-2 sm:flex-col">
                  {images.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImgIdx(i)}
                      className={`aspect-[3/4] w-16 sm:w-full shrink-0 overflow-hidden border bg-[#F7F7F7] transition ${
                        i === activeImgIdx
                          ? "border-[#232323] ring-1 ring-[#232323]"
                          : "border-[#EBEBEB] opacity-75 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`${product.title} view ${i + 1}`}
                        className={`h-full w-full ${
                          isHairCare ? "object-contain p-2" : "object-cover object-top"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}

              <div
                className={`order-1 relative aspect-[3/4] overflow-hidden border border-[#EBEBEB] bg-[#F7F7F7] sm:order-2 ${
                  images.length > 1 ? "sm:col-span-10" : "sm:col-span-12"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[activeImgIdx] || product.featuredImage}
                  alt={product.title}
                  className={`h-full w-full ${
                    isHairCare ? "object-contain p-10 bg-[#FAFAFA]" : "object-cover object-top"
                  }`}
                />
                {!isAvailable && (
                  <span className="absolute right-4 top-4 bg-[#232323] px-3 py-1 text-[10.5px] font-bold tracking-[0.12em] text-white uppercase">
                    Sold Out
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Purchase Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 border border-[#EBEBEB] bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="bg-[#E1E1D7] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#232323] uppercase">
                  {product.category}
                </span>
                <span
                  className={`text-[10.5px] font-semibold tracking-[0.08em] uppercase ${
                    isAvailable ? "text-[#232323]" : "text-[#868686]"
                  }`}
                >
                  {isAvailable ? "In Stock" : "Sold Out"}
                </span>
              </div>

              <h1 className="mt-3 text-[22px] font-bold tracking-[0.04em] text-[#232323] uppercase leading-snug">
                {product.title}
              </h1>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-[24px] font-bold text-black">
                  {formatPrice(activePrice)}
                </span>
                {activePrice >= 3000 && (
                  <span className="text-[11.5px] text-[#666666]">
                    or 3 × <strong className="text-[#232323]">{formatPrice(Math.round(activePrice / 3))}</strong> with Klarna
                  </span>
                )}
              </div>

              {/* Variant Selector */}
              {product.options.length > 0 && product.variants.length > 1 && (
                <div className="mt-6 border-t border-[#EBEBEB] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                      {product.options[0].name}:{" "}
                      <span className="font-semibold text-[#666666]">
                        {selectedVariant?.title}
                      </span>
                    </span>
                    <Link
                      href="/pages/size-guide"
                      className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#666666] underline underline-offset-4 hover:text-black"
                    >
                      <Ruler className="h-3 w-3" />
                      <span>Size Guide</span>
                    </Link>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const active = v.id === selectedVariant?.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariantId(v.id)}
                          className={`min-w-[54px] border px-3.5 py-2 text-[11.5px] font-semibold transition ${
                            active
                              ? "border-[#232323] bg-[#232323] text-white"
                              : v.available
                              ? "border-[#EBEBEB] bg-[#FAFAFA] text-[#232323] hover:border-[#232323]"
                              : "border-[#EBEBEB] bg-white text-[#999999] line-through"
                          }`}
                        >
                          {v.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="mt-6 flex items-center gap-3">
                <div className="inline-flex h-12 items-center border border-[#EBEBEB] bg-[#FAFAFA]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-10 items-center justify-center text-[#232323] hover:bg-white"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-[13px] font-bold text-[#232323]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-full w-10 items-center justify-center text-[#232323] hover:bg-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!isAvailable}
                  onClick={handleAdd}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-[#232323] px-6 text-[11.5px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-black disabled:cursor-not-allowed disabled:bg-[#EBEBEB] disabled:text-[#868686]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Shopping Cart</span>
                    </>
                  ) : isAvailable ? (
                    <span>Add to Shopping Cart</span>
                  ) : (
                    <span>Sold Out</span>
                  )}
                </button>
              </div>

              {/* Micro-Promises */}
              <div className="mt-6 space-y-2.5 border-y border-[#EBEBEB] py-4 text-[11.5px] text-[#3C3C3C]">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 shrink-0 text-[#232323]" />
                  <span>Same day dispatch available on orders placed before 3pm BST</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#232323]" />
                  <span>No refund or exchange on all orders · Free Shipping *</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0 text-[#232323]" />
                  <Link
                    href="/pages/fittings"
                    className="underline underline-offset-4 hover:text-black"
                  >
                    Book a salon fitting at SHEERGLOW, 209 Old Kent Road
                  </Link>
                </div>
              </div>

              {/* Description & Policy Accordions */}
              <div className="divide-y divide-[#EBEBEB]">
                {[
                  {
                    id: "details",
                    title: "Product Description",
                    content:
                      product.description ||
                      "Premium Sheer Hair product crafted for seamless HD lace melts and natural movement.",
                  },
                  {
                    id: "shipping",
                    title: "Processing & Delivery",
                    content:
                      "Orders are processed within 2-5 business days (custom wigs may take 7-14 business days). Express Shipping 2-5 business days, Standard Shipping 5-10 business days, International Shipping 7-21 business days.",
                  },
                  {
                    id: "returns",
                    title: "Return & Refund Policy",
                    content:
                      "All custom wigs are final sale and cannot be returned or refunded. Non-wig items (e.g., hair care products) can be returned within 14 days if unused and in original packaging.",
                  },
                ].map((acc) => {
                  const open = openAccordion === acc.id;
                  return (
                    <div key={acc.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(open ? "" : acc.id)}
                        className="flex w-full items-center justify-between text-left text-[11.5px] font-bold tracking-[0.08em] text-[#232323] uppercase"
                      >
                        <span>{acc.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="mt-2.5 text-[12px] leading-relaxed text-[#666666] whitespace-pre-line">
                          {acc.content}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-[#EBEBEB] pt-12">
            <h2 className="mb-6 text-[18px] font-bold tracking-[0.08em] text-[#232323] uppercase">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <SheerProductCard key={p.handle} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
