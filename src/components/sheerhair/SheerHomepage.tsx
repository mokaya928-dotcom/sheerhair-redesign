"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { SheerInstagramIcon } from "./SheerIcons";
import { SHEER_COLLECTIONS, SHEER_PRODUCTS } from "@/data/sheerhair/catalog";
import { SHEER_SITE } from "@/data/sheerhair/site";
import type { SheerInstaPost, SheerProduct } from "@/data/sheerhair/types";
import { SheerProductCard } from "./SheerProductCard";
import { useSheerStore } from "./SheerContext";

type HomeFilterTab = "all" | "raw-hair" | "virgin-hair" | "hair-products";
type SortMode = "featured" | "price-asc" | "price-desc" | "title-asc";

export function SheerHomepage() {
  const { formatPrice, addToCart, setQuickViewProduct } = useSheerStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<HomeFilterTab>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [activeInsta, setActiveInsta] = useState<SheerInstaPost | null>(null);

  const slides = SHEER_SITE.heroSlides;
  const currentSlide = slides[slideIdx] ?? slides[0];

  const careItems = useMemo(() => {
    const byHandle = new Map(SHEER_PRODUCTS.map((p) => [p.handle, p]));
    return SHEER_SITE.careBannerProducts
      .map((b) => ({
        ...b,
        product: byHandle.get(b.handle),
      }))
      .filter((x): x is { handle: string; image: string; href: string; product: SheerProduct } =>
        Boolean(x.product)
      );
  }, []);

  const filteredProducts = useMemo(() => {
    let list = SHEER_PRODUCTS.filter((p) => {
      if (activeTab === "all") return true;
      return p.collections.includes(activeTab);
    });
    if (inStockOnly) {
      list = list.filter((p) => p.available);
    }
    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.minPricePence - b.minPricePence);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.minPricePence - a.minPricePence);
    } else if (sortBy === "title-asc") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeTab, inStockOnly, sortBy]);

  const tabCounts = useMemo(
    () => ({
      all: SHEER_PRODUCTS.length,
      "raw-hair": SHEER_PRODUCTS.filter((p) => p.collections.includes("raw-hair")).length,
      "virgin-hair": SHEER_PRODUCTS.filter((p) => p.collections.includes("virgin-hair")).length,
      "hair-products": SHEER_PRODUCTS.filter((p) => p.collections.includes("hair-products")).length,
    }),
    []
  );

  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);
  const prevSlide = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length);

  return (
    <div className="bg-white">
      {/* 1. Upgraded Editorial Hero Showcase */}
      <section className="border-b border-[#EBEBEB] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:py-8">
          <div className="overflow-hidden border border-[#EBEBEB] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            {/* Hero Visual Stage */}
            <div className="relative aspect-[3/2] sm:aspect-[16/7] w-full overflow-hidden bg-[#E1E1D7]">
              <Link href={currentSlide.ctaHref} className="block h-full w-full">
                {/* Desktop Banner Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentSlide.pcImage}
                  alt={currentSlide.title}
                  className="hidden sm:block h-full w-full object-cover object-center transition-opacity duration-500"
                />
                {/* Mobile Banner Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentSlide.mobileImage}
                  alt={currentSlide.title}
                  className="block sm:hidden h-full w-full object-cover object-center transition-opacity duration-500"
                />
              </Link>

              {/* Left / Right Slide Controls */}
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[#EBEBEB] bg-white/90 text-[#232323] backdrop-blur-sm transition hover:bg-[#232323] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[#EBEBEB] bg-white/90 text-[#232323] backdrop-blur-sm transition hover:bg-[#232323] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Slide Counter Pill */}
              <div className="absolute right-4 bottom-4 bg-white/95 border border-[#EBEBEB] px-3 py-1 text-[10.5px] font-bold tracking-[0.14em] text-[#232323] uppercase backdrop-blur-sm">
                0{slideIdx + 1} / 0{slides.length}
              </div>
            </div>

            {/* Upgraded Hero Caption & Chapter Control Strip */}
            <div className="grid grid-cols-1 border-t border-[#EBEBEB] bg-white lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-[#EBEBEB]">
                <div>
                  <span className="inline-block bg-[#E1E1D7] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#232323] uppercase">
                    {currentSlide.eyebrow}
                  </span>
                  <h1 className="mt-3 text-[20px] font-bold tracking-[0.04em] text-[#232323] uppercase sm:text-[22px]">
                    {currentSlide.title}
                  </h1>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#666666]">
                    {currentSlide.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={currentSlide.ctaHref}
                    className="inline-flex h-10 items-center gap-2 bg-[#232323] px-5 text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-black"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/collections/all"
                    className="inline-flex h-10 items-center border border-[#EBEBEB] bg-[#FAFAFA] px-4 text-[11px] font-semibold tracking-[0.1em] text-[#232323] uppercase transition hover:border-[#232323]"
                  >
                    All 27 Products
                  </Link>
                </div>
              </div>

              {/* 4-Tab Interactive Hero Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:col-span-7 divide-y sm:divide-y-0 sm:divide-x divide-[#EBEBEB]">
                {slides.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`group flex flex-col justify-between p-4 text-left transition ${
                        active
                          ? "bg-[#FAFAFA] border-t-2 border-t-[#232323]"
                          : "bg-white hover:bg-[#FAFAFA]"
                      }`}
                    >
                      <span className="text-[10px] font-bold tracking-[0.14em] text-[#868686] uppercase">
                        0{idx + 1}
                      </span>
                      <div className="mt-4">
                        <p
                          className={`text-[11px] font-bold tracking-[0.06em] uppercase leading-snug ${
                            active ? "text-black" : "text-[#3C3C3C] group-hover:text-black"
                          }`}
                        >
                          {s.title}
                        </p>
                        <p className="mt-1 text-[10px] text-[#666666] uppercase tracking-[0.06em]">
                          {s.ctaLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Storefront Quick-Access Collection Strip */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "ALL PRODUCTS", href: "/collections/all", count: SHEER_PRODUCTS.length },
              {
                label: "RAW HAIR",
                href: "/collections/raw-hair",
                count: SHEER_COLLECTIONS.find((c) => c.handle === "raw-hair")?.liveCount ?? 6,
              },
              {
                label: "VIRGIN HAIR",
                href: "/collections/virgin-hair",
                count: SHEER_COLLECTIONS.find((c) => c.handle === "virgin-hair")?.liveCount ?? 12,
              },
              {
                label: "HAIR CARE",
                href: "/collections/hair-products",
                count: SHEER_COLLECTIONS.find((c) => c.handle === "hair-products")?.liveCount ?? 9,
              },
              { label: "WIG FITTINGS", href: "/pages/fittings", count: null },
              { label: "SIZE GUIDE", href: "/pages/size-guide", count: null },
            ].map((q) => (
              <Link
                key={q.label}
                href={q.href}
                className="flex items-center justify-between border border-[#EBEBEB] bg-white px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase transition hover:border-[#232323] hover:bg-[#E1E1D7]/35"
              >
                <span className="truncate">{q.label}</span>
                {q.count !== null ? (
                  <span className="ml-2 bg-[#F7F7F7] px-1.5 py-0.5 text-[10px] font-bold text-[#666666]">
                    {q.count}
                  </span>
                ) : (
                  <ArrowRight className="ml-2 h-3 w-3 shrink-0 text-[#666666]" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Signature Hair Care Trio (Upgrading the 3 unlabelled cutouts) */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:py-14">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#EBEBEB] pb-4">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
              SHEERHAIR ESSENTIALS
            </p>
            <h2 className="mt-1 text-[20px] font-bold tracking-[0.06em] text-[#232323] uppercase">
              LACE &amp; HAIR CARE COLLECTION
            </h2>
          </div>
          <Link
            href="/collections/hair-products"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase underline underline-offset-4 hover:opacity-70"
          >
            <span>Shop All Hair Care ({tabCounts["hair-products"]})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {careItems.map(({ product, image, href }) => (
            <div
              key={product.handle}
              className="group flex flex-col border border-[#EBEBEB] bg-white transition hover:border-[#232323] hover:shadow-[0_12px_30px_rgba(0,0,0,0.05)]"
            >
              <Link
                href={href}
                className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#FAFAFA] p-6"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt={product.title}
                  className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105"
                />
                {!product.available && (
                  <span className="absolute right-3 top-3 bg-[#232323] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.1em] text-white uppercase">
                    Sold Out
                  </span>
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between border-t border-[#EBEBEB] p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={href}
                      className="text-[13px] font-bold tracking-[0.06em] text-[#232323] uppercase hover:underline underline-offset-4"
                    >
                      {product.title}
                    </Link>
                    <span className="text-[13px] font-bold text-black shrink-0">
                      {formatPrice(product.pricePence)}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-[#666666] line-clamp-2">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="h-9 flex-1 border border-[#EBEBEB] bg-white text-[10.5px] font-semibold tracking-[0.08em] text-[#232323] uppercase transition hover:border-[#232323]"
                  >
                    Quick View
                  </button>
                  {product.available ? (
                    <button
                      type="button"
                      onClick={() => addToCart(product, product.variants[0], 1)}
                      className="h-9 flex-1 bg-[#232323] text-[10.5px] font-bold tracking-[0.08em] text-white uppercase transition hover:bg-black"
                    >
                      Add to Bag
                    </button>
                  ) : (
                    <Link
                      href={href}
                      className="inline-flex h-9 flex-1 items-center justify-center bg-[#F0F0F0] text-[10.5px] font-semibold tracking-[0.08em] text-[#666666] uppercase"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Upgraded Interactive Product Display Showcase */}
      <section className="border-y border-[#EBEBEB] bg-[#FAFAFA] py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[#EBEBEB] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
                CURATED STOREFRONT CATALOG
              </p>
              <h2 className="mt-1 text-[20px] font-bold tracking-[0.06em] text-[#232323] uppercase">
                WIGS, RAW BUNDLES, FRONTALS &amp; CARE
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `All (${tabCounts.all})` },
                  { id: "virgin-hair", label: `Virgin Hair (${tabCounts["virgin-hair"]})` },
                  { id: "raw-hair", label: `Raw Hair (${tabCounts["raw-hair"]})` },
                  { id: "hair-products", label: `Hair Care (${tabCounts["hair-products"]})` },
                ] as const
              ).map((t) => {
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`h-9 px-3.5 text-[11px] font-semibold tracking-[0.08em] uppercase border transition ${
                      active
                        ? "border-[#232323] bg-[#232323] text-white"
                        : "border-[#EBEBEB] bg-white text-[#323232] hover:border-[#232323]"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter & Display Control Toolbar */}
          <div className="mt-4 mb-6 flex flex-wrap items-center justify-between gap-3 bg-white border border-[#EBEBEB] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#666666]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#232323]" />
                <span>
                  Showing <strong className="text-[#232323]">{filteredProducts.length}</strong>{" "}
                  items
                </span>
              </span>

              <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold tracking-[0.06em] text-[#232323] uppercase">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#232323]"
                />
                <span>In Stock Only</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:inline-flex items-center border border-[#EBEBEB] bg-[#FAFAFA] p-0.5">
                {([3, 4] as const).map((cols) => (
                  <button
                    key={cols}
                    type="button"
                    onClick={() => setGridCols(cols)}
                    className={`px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] uppercase transition ${
                      gridCols === cols
                        ? "bg-[#232323] text-white"
                        : "text-[#666666] hover:text-black"
                    }`}
                  >
                    {cols} Col
                  </button>
                ))}
              </div>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="h-8 border border-[#EBEBEB] bg-white px-2.5 text-[11px] font-semibold tracking-[0.04em] text-[#232323] focus:border-[#232323] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div
            className={`grid grid-cols-2 gap-3.5 sm:gap-5 ${
              gridCols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {filteredProducts.map((product) => (
              <SheerProductCard key={product.handle} product={product} />
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/collections/all"
              className="inline-flex h-11 items-center gap-2 border border-[#232323] bg-white px-7 text-[11px] font-bold tracking-[0.12em] text-[#232323] uppercase transition hover:bg-[#232323] hover:text-white"
            >
              <span>Open Full Catalog &amp; Filters</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Balanced Editorial Lookbook Gallery (Fixes original 3+2 blank-hole grid) */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#EBEBEB] pb-4">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
              SHEERHAIR LOOKBOOK
            </p>
            <h2 className="mt-1 text-[20px] font-bold tracking-[0.06em] text-[#232323] uppercase">
              HD LACE &amp; RAW TEXTURE GALLERY
            </h2>
          </div>
          <Link
            href="/collections/raw-hair"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase underline underline-offset-4 hover:opacity-70"
          >
            <span>Explore Raw &amp; Virgin Units</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Row 1: 2 balanced feature portraits, Row 2: 3 balanced portraits — zero empty cells */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:grid-cols-12">
          {SHEER_SITE.lookbook.map((item, idx) => {
            const spanClass =
              idx < 2
                ? "sm:col-span-3 lg:col-span-6 aspect-[4/4.4]"
                : "sm:col-span-2 lg:col-span-4 aspect-[3/4]";
            return (
              <Link
                key={item.id}
                href={item.collectionHref}
                className={`group relative overflow-hidden border border-[#EBEBEB] bg-[#F7F7F7] ${spanClass}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-5 opacity-95 transition">
                  <div className="flex items-center justify-between gap-2 text-white">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#E1E1D7] uppercase">
                        0{idx + 1} · SHEERHAIR
                      </p>
                      <p className="mt-0.5 text-[13px] font-bold tracking-[0.06em] uppercase">
                        {item.label}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-white text-[#232323] transition group-hover:bg-[#E1E1D7]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Policies & Salon Promise Strip (exact policy statements preserved) */}
      <section className="border-y border-[#EBEBEB] bg-[#E1E1D7]/45">
        <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              href={SHEER_SITE.policiesBar[0].href}
              className="flex items-center justify-between gap-4 border border-[#EBEBEB] bg-white px-5 py-4 transition hover:border-[#232323]"
            >
              <div className="flex items-center gap-3.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#232323] stroke-[1.5]" />
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                    {SHEER_SITE.policiesBar[0].text}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#666666]">
                    Read Return &amp; Warranty Policy
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#666666]" />
            </Link>

            <Link
              href={SHEER_SITE.policiesBar[1].href}
              className="flex items-center justify-between gap-4 border border-[#EBEBEB] bg-white px-5 py-4 transition hover:border-[#232323]"
            >
              <div className="flex items-center gap-3.5">
                <Truck className="h-5 w-5 shrink-0 text-[#232323] stroke-[1.5]" />
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                    {SHEER_SITE.policiesBar[1].text}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#666666]">
                    Same day dispatch before 3pm BST
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#666666]" />
            </Link>

            <Link
              href="/pages/fittings"
              className="flex items-center justify-between gap-4 border border-[#EBEBEB] bg-white px-5 py-4 transition hover:border-[#232323]"
            >
              <div className="flex items-center gap-3.5">
                <Calendar className="h-5 w-5 shrink-0 text-[#232323] stroke-[1.5]" />
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                    Fitting &amp; Styling Appointments
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#666666]">
                    209 Old Kent Road, London SE1 5NA
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#666666]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SHEER HAIR ON INSTAGRAM */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#EBEBEB] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#EBEBEB] bg-[#FAFAFA] text-[#232323]">
              <SheerInstagramIcon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
                {SHEER_SITE.instagramHandle}
              </p>
              <h2 className="text-[18px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                {SHEER_SITE.instafeedTitle}
              </h2>
            </div>
          </div>
          <a
            href={SHEER_SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase underline underline-offset-4 hover:opacity-70"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Follow {SHEER_SITE.instagramHandle}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SHEER_SITE.instafeed.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActiveInsta(post)}
              className="group relative aspect-square overflow-hidden border border-[#EBEBEB] bg-[#F7F7F7] text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.src}
                alt={post.caption}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              {post.isVideo && (
                <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white">
                  <Play className="h-3 w-3 fill-white" />
                </span>
              )}
              <div className="absolute inset-0 flex flex-col justify-end bg-black/65 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-[11px] leading-snug text-white line-clamp-4">
                  {post.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Instagram Post Lightbox Modal */}
      {activeInsta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setActiveInsta(null)}
          />
          <div className="relative z-10 grid w-full max-w-[740px] grid-cols-1 overflow-hidden border border-[#EBEBEB] bg-white shadow-2xl sm:grid-cols-2">
            <button
              type="button"
              aria-label="Close Instagram preview"
              onClick={() => setActiveInsta(null)}
              className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center border border-[#EBEBEB] bg-white text-[#232323]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-square bg-[#F7F7F7]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeInsta.src}
                alt={activeInsta.caption}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 border-b border-[#EBEBEB] pb-3">
                  <SheerInstagramIcon className="h-4 w-4 text-[#232323]" />
                  <span className="text-[12px] font-bold tracking-[0.08em] text-[#232323] uppercase">
                    {SHEER_SITE.instagramHandle}
                  </span>
                </div>
                <p className="mt-4 text-[12.5px] leading-relaxed text-[#3C3C3C] whitespace-pre-line">
                  {activeInsta.caption}
                </p>
              </div>
              <a
                href={activeInsta.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-10 items-center justify-center gap-2 bg-[#232323] text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-black"
              >
                <span>View on Instagram</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
