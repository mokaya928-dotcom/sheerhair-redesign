"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SHEER_PRODUCTS } from "@/data/sheerhair/catalog";
import { SheerProductCard } from "@/components/sheerhair/SheerProductCard";

export default function SheerSearchPage() {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHEER_PRODUCTS;
    return SHEER_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
      <div className="border-b border-[#EBEBEB] pb-6">
        <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
          SHEERHAIR CATALOG SEARCH
        </p>
        <h1 className="mt-1 text-[24px] font-bold tracking-[0.06em] text-[#232323] uppercase">
          Search Products
        </h1>

        <div className="mt-4 flex max-w-xl items-center gap-3 border border-[#EBEBEB] bg-[#FAFAFA] px-4 py-2.5 focus-within:border-[#232323] focus-within:bg-white">
          <Search className="h-4 w-4 text-[#666666]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search raw bundles, virgin wigs, lace frontals, lace glue..."
            className="flex-1 bg-transparent text-[13px] text-[#232323] placeholder:text-[#868686] focus:outline-none"
          />
        </div>
      </div>

      <p className="mt-5 mb-5 text-[11.5px] text-[#666666]">
        Showing <strong className="text-[#232323]">{matches.length}</strong> products
      </p>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {matches.map((p) => (
          <SheerProductCard key={p.handle} product={p} />
        ))}
      </div>
    </div>
  );
}
