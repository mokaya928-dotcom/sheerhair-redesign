"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, SlidersHorizontal } from "lucide-react";
import { SHEER_COLLECTIONS } from "@/data/sheerhair/catalog";
import type { SheerCollection, SheerProduct } from "@/data/sheerhair/types";
import { SheerProductCard } from "./SheerProductCard";

interface SheerCollectionViewProps {
  handle: string;
  collection: SheerCollection | null;
  products: SheerProduct[];
}

type SortMode = "featured" | "price-asc" | "price-desc" | "title-asc";

export function SheerCollectionView({
  handle,
  collection,
  products,
}: SheerCollectionViewProps) {
  const [inStockOnly, setInStockOnly] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const title = handle === "all" ? "ALL PRODUCTS" : collection?.title ?? handle.toUpperCase();

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (inStockOnly && !p.available) return false;
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      return true;
    });
    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.minPricePence - b.minPricePence);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.minPricePence - a.minPricePence);
    } else if (sortBy === "title-asc") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [products, inStockOnly, categoryFilter, sortBy]);

  return (
    <div className="bg-white">
      {/* Collection Header */}
      <div className="border-b border-[#EBEBEB] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-[#666666]">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/collections/all" className="hover:text-black">
              Collections
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-semibold text-[#232323] uppercase">{title}</span>
          </nav>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-[24px] font-bold tracking-[0.06em] text-[#232323] uppercase sm:text-[28px]">
                {title}
              </h1>
              {collection?.description ? (
                <p className="mt-1 text-[12px] tracking-[0.06em] text-[#666666] uppercase">
                  {collection.description}
                </p>
              ) : (
                <p className="mt-1 text-[12.5px] text-[#666666]">
                  Same day dispatch available on orders placed before 3pm BST · Free shipping on all orders *
                </p>
              )}
            </div>
            <div className="inline-flex items-center gap-2 border border-[#EBEBEB] bg-white px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase">
              <span>{products.length}</span>
              <span className="text-[#666666]">Products</span>
            </div>
          </div>

          {/* Quick Collection Switcher Pills */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            <Link
              href="/collections/all"
              className={`border px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase transition ${
                handle === "all"
                  ? "border-[#232323] bg-[#232323] text-white"
                  : "border-[#EBEBEB] bg-white text-[#323232] hover:border-[#232323]"
              }`}
            >
              All Products
            </Link>
            {SHEER_COLLECTIONS.filter((c) => c.liveCount > 0).map((col) => {
              const active = col.handle === handle;
              return (
                <Link
                  key={col.handle}
                  href={`/collections/${col.handle}`}
                  className={`border px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase transition ${
                    active
                      ? "border-[#232323] bg-[#232323] text-white"
                      : "border-[#EBEBEB] bg-white text-[#323232] hover:border-[#232323]"
                  }`}
                >
                  {col.title} ({col.liveCount})
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
        {products.length === 0 ? (
          <div className="border border-[#EBEBEB] bg-[#FAFAFA] px-6 py-16 text-center">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
              {title}
            </p>
            <h2 className="mt-2 text-[18px] font-bold tracking-[0.06em] text-[#232323] uppercase">
              Restocking Soon
            </h2>
            <p className="mx-auto mt-2 max-w-[440px] text-[12.5px] leading-relaxed text-[#666666]">
              No units are currently published in this collection on sheerhair.co.uk. Explore our active Raw Hair, Virgin Hair, and Hair Care ranges below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/collections/virgin-hair"
                className="inline-flex h-10 items-center gap-2 bg-[#232323] px-5 text-[11px] font-bold tracking-[0.1em] text-white uppercase hover:bg-black"
              >
                <span>Shop Virgin Hair</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/collections/raw-hair"
                className="inline-flex h-10 items-center gap-2 border border-[#232323] bg-white px-5 text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase hover:bg-[#FAFAFA]"
              >
                <span>Shop Raw Hair</span>
              </Link>
              <Link
                href="/collections/all"
                className="inline-flex h-10 items-center gap-2 border border-[#EBEBEB] bg-white px-5 text-[11px] font-semibold tracking-[0.1em] text-[#323232] uppercase hover:border-[#232323]"
              >
                <span>View All 27 Products</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Upgraded Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-[#EBEBEB] bg-[#FAFAFA] px-4 py-3">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#666666]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#232323]" />
                  <span>
                    Showing <strong className="text-[#232323]">{filtered.length}</strong> of{" "}
                    {products.length}
                  </span>
                </span>

                {categories.length > 2 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`border px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] uppercase transition ${
                          categoryFilter === cat
                            ? "border-[#232323] bg-[#232323] text-white"
                            : "border-[#EBEBEB] bg-white text-[#3C3C3C] hover:border-[#232323]"
                        }`}
                      >
                        {cat === "all" ? "All Types" : cat}
                      </button>
                    ))}
                  </div>
                )}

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
                <div className="hidden md:inline-flex items-center border border-[#EBEBEB] bg-white p-0.5">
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
                  className="h-8 border border-[#EBEBEB] bg-white px-2.5 text-[11px] font-semibold text-[#232323] focus:border-[#232323] focus:outline-none"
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
              {filtered.map((p) => (
                <SheerProductCard key={p.handle} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
