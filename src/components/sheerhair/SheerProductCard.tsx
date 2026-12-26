"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Plus, Check } from "lucide-react";
import type { SheerProduct } from "@/data/sheerhair/types";
import { useSheerStore } from "./SheerContext";

interface SheerProductCardProps {
  product: SheerProduct;
  compact?: boolean;
}

export function SheerProductCard({ product, compact = false }: SheerProductCardProps) {
  const { formatPrice, addToCart, setQuickViewProduct } = useSheerStore();
  const [selectedVariantId, setSelectedVariantId] = useState<number>(
    (product.variants.find((v) => v.available) ?? product.variants[0])?.id ?? 0
  );
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const isHairCare = product.category === "Hair Care";
  const secondaryImage = product.images.length > 1 ? product.images[1] : null;
  const activePrice = selectedVariant?.pricePence ?? product.minPricePence;
  const isVariantAvailable = selectedVariant?.available ?? product.available;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isVariantAvailable) return;
    addToCart(product, selectedVariant, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col border border-[#EBEBEB] bg-white transition-all duration-300 hover:border-[#232323] hover:shadow-[0_12px_32px_rgba(0,0,0,0.05)]">
      {/* Studio Image Pedestal */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F7]">
        <Link
          href={`/products/${product.handle}`}
          className="block h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.featuredImage}
            alt={product.title}
            className={`h-full w-full transition-all duration-500 ${
              isHairCare
                ? "object-contain p-5 bg-[#FAFAFA] group-hover:scale-105"
                : "object-cover object-top group-hover:scale-[1.03]"
            } ${secondaryImage ? "group-hover:opacity-0" : ""}`}
          />
          {secondaryImage && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={secondaryImage}
              alt={`${product.title} alternate view`}
              className={`absolute inset-0 h-full w-full opacity-0 transition-all duration-500 group-hover:opacity-100 ${
                isHairCare
                  ? "object-contain p-5 bg-[#FAFAFA]"
                  : "object-cover object-top group-hover:scale-[1.03]"
              }`}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 right-2.5 flex items-start justify-between gap-2">
          <span className="bg-white/95 px-2 py-1 text-[9.5px] font-semibold tracking-[0.1em] text-[#3C3C3C] uppercase backdrop-blur-sm border border-[#EBEBEB]">
            {product.category}
          </span>
          {!product.available ? (
            <span className="bg-[#232323] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.1em] text-white uppercase">
              Sold Out
            </span>
          ) : product.images.length > 1 ? (
            <span className="bg-[#E1E1D7] px-2 py-1 text-[9.5px] font-semibold tracking-[0.08em] text-[#232323] uppercase">
              {product.images.length} Views
            </span>
          ) : null}
        </div>

        {/* Hover Quick-Action Bar (Desktop/Tablet) */}
        <div className="hidden sm:flex absolute inset-x-2.5 bottom-2.5 items-center gap-1.5 opacity-0 translate-y-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 border border-[#EBEBEB] bg-white/95 px-2.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#232323] uppercase backdrop-blur-sm transition hover:border-[#232323] hover:bg-white"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Quick View</span>
          </button>

          {isVariantAvailable && (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 bg-[#232323] px-2.5 text-[10.5px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-black"
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-3" : "p-4"}`}>
        <div>
          <Link
            href={`/products/${product.handle}`}
            className="block text-[12px] font-semibold tracking-[0.06em] text-[#232323] uppercase leading-snug transition hover:underline underline-offset-4 line-clamp-2"
          >
            {product.title}
          </Link>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <p className="text-[13px] font-bold text-[#000000]">
              {product.priceVaries && selectedVariantId === product.variants[0]?.id ? (
                <span className="font-normal text-[#666666] mr-1 text-[11px]">from</span>
              ) : null}
              {formatPrice(activePrice)}
            </p>
            {product.available && activePrice >= 3000 && (
              <span className="text-[10px] font-medium text-[#666666]">
                3 × {formatPrice(Math.round(activePrice / 3))} Klarna
              </span>
            )}
          </div>
        </div>

        {/* Inline Variant Selector Pills */}
        {!compact && product.options.length > 0 && product.variants.length > 1 && (
          <div className="mt-3 border-t border-[#F0F0F0] pt-2.5">
            <div className="flex items-center justify-between text-[9.5px] font-semibold tracking-[0.08em] text-[#868686] uppercase mb-1.5">
              <span>{product.options[0].name}</span>
              <span>{product.variants.length} options</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {product.variants.slice(0, 5).map((v) => {
                const active = v.id === selectedVariant?.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`min-w-[28px] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] border transition ${
                      active
                        ? "border-[#232323] bg-[#232323] text-white"
                        : v.available
                        ? "border-[#EBEBEB] bg-[#FAFAFA] text-[#3C3C3C] hover:border-[#232323]"
                        : "border-[#F0F0F0] bg-white text-[#999999] line-through"
                    }`}
                  >
                    {v.title}
                  </button>
                );
              })}
              {product.variants.length > 5 && (
                <Link
                  href={`/products/${product.handle}`}
                  className="px-1.5 py-0.5 text-[10px] font-medium text-[#666666] underline underline-offset-2"
                >
                  +{product.variants.length - 5}
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Compact Mobile Quick Actions */}
        <div className="mt-3 flex sm:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="h-8 flex-1 border border-[#EBEBEB] bg-white text-[10px] font-semibold tracking-[0.06em] text-[#232323] uppercase"
          >
            View
          </button>
          {isVariantAvailable && (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="h-8 flex-1 bg-[#232323] text-[10px] font-bold tracking-[0.06em] text-white uppercase"
            >
              {justAdded ? "Added" : "Add"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
