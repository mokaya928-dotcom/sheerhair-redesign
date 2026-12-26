"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { SHEER_COLLECTIONS, SHEER_PRODUCTS } from "@/data/sheerhair/catalog";
import { SHEER_SITE } from "@/data/sheerhair/site";
import type { SheerProduct, SheerVariant } from "@/data/sheerhair/types";
import { useSheerStore } from "./SheerContext";

function QuickViewContent({
  product,
  onClose,
  onAdd,
  formatPrice,
}: {
  product: SheerProduct;
  onClose: () => void;
  onAdd: (product: SheerProduct, variant?: SheerVariant, quantity?: number) => void;
  formatPrice: (pence: number) => string;
}) {
  const [qvVariantId, setQvVariantId] = useState<number>(
    (product.variants.find((v) => v.available) ?? product.variants[0])?.id ?? 0
  );
  const [qvImgIdx, setQvImgIdx] = useState(0);

  const qvVariant =
    product.variants.find((v) => v.id === qvVariantId) ?? product.variants[0];

  return (
    <div className="relative z-10 grid w-full max-w-[820px] grid-cols-1 overflow-hidden border border-[#EBEBEB] bg-white shadow-2xl md:grid-cols-2">
      <button
        type="button"
        aria-label="Close quick view"
        onClick={onClose}
        className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center border border-[#EBEBEB] bg-white text-[#232323] hover:border-[#232323]"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="relative bg-[#F7F7F7] flex flex-col">
        <div className="aspect-[3/4] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[qvImgIdx] || product.featuredImage}
            alt={product.title}
            className={`h-full w-full ${
              product.category === "Hair Care"
                ? "object-contain p-8 bg-[#FAFAFA]"
                : "object-cover object-top"
            }`}
          />
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto border-t border-[#EBEBEB] bg-white p-2.5">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setQvImgIdx(i)}
                className={`h-14 w-12 shrink-0 overflow-hidden border ${
                  i === qvImgIdx ? "border-[#232323]" : "border-[#EBEBEB] opacity-70"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between p-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
            {product.category}
          </p>
          <h2 className="mt-1.5 text-[18px] font-bold tracking-[0.04em] text-[#232323] uppercase">
            {product.title}
          </h2>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-[18px] font-bold text-black">
              {formatPrice(qvVariant?.pricePence ?? product.pricePence)}
            </span>
            {!(qvVariant?.available ?? product.available) && (
              <span className="bg-[#232323] px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-white uppercase">
                Sold Out
              </span>
            )}
          </div>

          {product.options.length > 0 && (
            <div className="mt-5">
              <p className="text-[10.5px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                Select {product.options[0].name}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const active = v.id === qvVariant?.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setQvVariantId(v.id)}
                      className={`border px-3 py-1.5 text-[11px] font-semibold transition ${
                        active
                          ? "border-[#232323] bg-[#232323] text-white"
                          : v.available
                          ? "border-[#EBEBEB] bg-white text-[#232323] hover:border-[#232323]"
                          : "border-[#EBEBEB] bg-[#FAFAFA] text-[#999999] line-through"
                      }`}
                    >
                      {v.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <p className="mt-5 text-[12px] leading-relaxed text-[#666666] line-clamp-5 whitespace-pre-line">
            {product.description}
          </p>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[#EBEBEB] pt-4">
          <button
            type="button"
            disabled={!(qvVariant?.available ?? product.available)}
            onClick={() => onAdd(product, qvVariant, 1)}
            className="h-11 w-full bg-[#232323] text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-black disabled:cursor-not-allowed disabled:bg-[#EBEBEB] disabled:text-[#868686]"
          >
            {qvVariant?.available ?? product.available
              ? "Add to Shopping Cart"
              : "Sold Out"}
          </button>
          <Link
            href={`/products/${product.handle}`}
            onClick={onClose}
            className="flex h-10 w-full items-center justify-center gap-1.5 border border-[#EBEBEB] text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase transition hover:border-[#232323]"
          >
            <span>Full Product Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SheerOverlays() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotalPence,
    formatPrice,
    searchOpen,
    setSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
  } = useSheerStore();

  const [query, setQuery] = useState("");
  const [checkoutDone, setCheckoutDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
        setQuickViewProduct(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen, setSearchOpen, setQuickViewProduct]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHEER_PRODUCTS.slice(0, 6);
    return SHEER_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* 1. Slide-Over Shopping Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setCartOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EBEBEB] px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#232323]" />
                <h2 className="text-[12px] font-bold tracking-[0.14em] text-[#232323] uppercase">
                  Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setCartOpen(false)}
                className="p-1 text-[#666666] hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-[#E1E1D7] px-6 py-2 text-center text-[10.5px] font-semibold tracking-[0.08em] text-[#232323] uppercase">
              FREE SHIPPING ON ALL ORDERS * · SAME DAY DISPATCH BEFORE 3PM BST
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutDone ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E1E1D7] text-[#232323]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-[14px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                    Order Request Ready
                  </h3>
                  <p className="mt-2 max-w-[280px] text-[12px] leading-relaxed text-[#666666]">
                    This redesigned storefront previews your shopping bag and Klarna checkout flow. For live checkout or salon inquiries contact{" "}
                    {SHEER_SITE.footer.contact.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutDone(false);
                      setCartOpen(false);
                    }}
                    className="mt-6 bg-[#232323] px-6 py-2.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-black"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#999999] stroke-[1.25]" />
                  <p className="mt-4 text-[12px] font-semibold tracking-[0.1em] text-[#232323] uppercase">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1.5 text-[12px] text-[#666666]">
                    Explore our Raw Vietnamese, Indonesian &amp; Virgin Lace units.
                  </p>
                  <Link
                    href="/collections/all"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 bg-[#232323] px-6 py-2.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-black"
                  >
                    Shop All Products
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#EBEBEB]">
                  {cart.map((item) => (
                    <li key={item.variantId} className="flex gap-4 py-4">
                      <Link
                        href={`/products/${item.handle}`}
                        onClick={() => setCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden border border-[#EBEBEB] bg-[#F7F7F7]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.handle}`}
                              onClick={() => setCartOpen(false)}
                              className="text-[11.5px] font-semibold tracking-[0.06em] text-[#232323] uppercase hover:underline"
                            >
                              {item.title}
                            </Link>
                            <button
                              type="button"
                              aria-label={`Remove ${item.title}`}
                              onClick={() => removeItem(item.variantId)}
                              className="text-[#868686] hover:text-black"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          {item.variantTitle !== "Standard" && (
                            <p className="mt-0.5 text-[11px] text-[#666666]">
                              Option: {item.variantTitle}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#EBEBEB]">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateQuantity(item.variantId, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[#323232] hover:bg-[#FAFAFA]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-[11px] font-semibold text-[#232323]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateQuantity(item.variantId, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[#323232] hover:bg-[#FAFAFA]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-[12.5px] font-bold text-black">
                            {formatPrice(item.pricePence * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && !checkoutDone && (
              <div className="border-t border-[#EBEBEB] bg-[#FAFAFA] px-6 py-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.1em] text-[#666666] uppercase">
                    Subtotal
                  </span>
                  <span className="text-[15px] font-bold text-black">
                    {formatPrice(subtotalPence)}
                  </span>
                </div>
                <p className="text-[11px] text-[#666666]">
                  Or 3 interest-free payments of{" "}
                  <strong className="text-[#232323]">
                    {formatPrice(Math.round(subtotalPence / 3))}
                  </strong>{" "}
                  with Klarna. No refund or exchange on all orders.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex h-10 items-center justify-center border border-[#232323] bg-white text-[11px] font-bold tracking-[0.08em] text-[#232323] uppercase transition hover:bg-[#F7F7F7]"
                  >
                    View Cart
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setCheckoutDone(true);
                    }}
                    className="inline-flex h-10 items-center justify-center bg-[#232323] text-[11px] font-bold tracking-[0.08em] text-white uppercase transition hover:bg-black"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 2. Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setQuickViewProduct(null)}
          />
          <QuickViewContent
            key={quickViewProduct.handle}
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onAdd={addToCart}
            formatPrice={formatPrice}
          />
        </div>
      )}

      {/* 3. Instant Storefront Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-16">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[680px] overflow-hidden border border-[#EBEBEB] bg-white shadow-2xl">
            <div className="flex items-center gap-3 border-b border-[#EBEBEB] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#666666]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search wigs, raw bundles, HD closures, lace glue..."
                className="flex-1 text-[13px] text-[#232323] placeholder:text-[#868686] focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#666666] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {SHEER_COLLECTIONS.filter((c) => c.liveCount > 0).map((col) => (
                  <Link
                    key={col.handle}
                    href={`/collections/${col.handle}`}
                    onClick={() => setSearchOpen(false)}
                    className="border border-[#EBEBEB] bg-[#FAFAFA] px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#323232] uppercase hover:border-[#232323]"
                  >
                    {col.title} ({col.liveCount})
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {searchResults.map((p) => (
                  <Link
                    key={p.handle}
                    href={`/products/${p.handle}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 border border-[#EBEBEB] p-2.5 transition hover:border-[#232323] hover:bg-[#FAFAFA]"
                  >
                    <div className="h-14 w-12 shrink-0 overflow-hidden bg-[#F7F7F7]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.featuredImage}
                        alt={p.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-semibold tracking-[0.04em] text-[#232323] uppercase">
                        {p.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#666666]">
                        {p.category} · {formatPrice(p.minPricePence)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {searchResults.length === 0 && (
                <p className="py-10 text-center text-[12px] text-[#666666]">
                  No products matched &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
