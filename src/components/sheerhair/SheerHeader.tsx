"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { SHEER_SITE } from "@/data/sheerhair/site";
import { SHEER_PRODUCTS } from "@/data/sheerhair/catalog";
import type { CurrencyCode } from "@/data/sheerhair/types";
import { useSheerStore } from "./SheerContext";

export function SheerHeader() {
  const pathname = usePathname();
  const {
    currency,
    setCurrency,
    totalCount,
    setCartOpen,
    setSearchOpen,
    formatPrice,
  } = useSheerStore();

  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const activeCurrency =
    SHEER_SITE.currencies.find((c) => c.code === currency) ?? SHEER_SITE.currencies[0];

  const featuredForMenu = (label: string) => {
    if (label === "RAW HAIR") {
      return SHEER_PRODUCTS.filter((p) => p.collections.includes("raw-hair")).slice(0, 3);
    }
    if (label === "VIRGIN HAIR") {
      return SHEER_PRODUCTS.filter((p) => p.collections.includes("virgin-hair")).slice(0, 3);
    }
    return [];
  };

  return (
    <>
      {bannerVisible && (
        <div className="relative bg-[#E1E1D7] text-[#232323] border-b border-[#d4d4c8]">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-2 text-[11px] font-medium tracking-[0.08em] uppercase sm:px-6">
            <span className="hidden text-[#666666] lg:inline">
              FREE SHIPPING ON ALL ORDERS *
            </span>
            <p className="mx-auto text-center leading-tight">
              {SHEER_SITE.announcement}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/pages/fittings"
                className="hidden text-[#232323] underline underline-offset-4 hover:opacity-70 lg:inline"
              >
                WIG FITTINGS
              </Link>
              <button
                type="button"
                aria-label="Close announcement"
                onClick={() => setBannerVisible(false)}
                className="p-0.5 text-[#3C3C3C] transition hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-[#EBEBEB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Mobile trigger + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#EBEBEB] text-[#232323] transition hover:bg-[#FAFAFA] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="sheerhair home"
            >
              <div className="relative h-9 w-9 overflow-hidden bg-[#FAFAFA] ring-1 ring-[#EBEBEB] transition group-hover:ring-[#232323]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHEER_SITE.logoSrc}
                  alt="sheerhair"
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
              <div className="hidden xl:flex flex-col">
                <span className="text-[13px] font-bold tracking-[0.22em] text-[#000000] uppercase leading-none">
                  SHEERHAIR
                </span>
                <span className="mt-1 text-[9px] font-medium tracking-[0.16em] text-[#666666] uppercase leading-none">
                  LONDON · RAW &amp; VIRGIN
                </span>
              </div>
              <span className="hidden sm:inline xl:hidden text-[12px] font-bold tracking-[0.18em] text-[#000000] uppercase leading-none">
                SHEERHAIR
              </span>
            </Link>
          </div>

          {/* Center: Desktop Mega-Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {SHEER_SITE.nav.map((item) => {
              const isActive =
                pathname === item.href ||
                item.children.some((c) => pathname === c.href);
              const hasChildren = item.children.length > 0;
              const isSale = item.label === "SALE";

              return (
                <div
                  key={item.label}
                  className="relative py-6"
                  onMouseEnter={() => setHoveredNav(hasChildren ? item.label : null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-[11px] xl:text-[11.5px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                      isSale
                        ? "text-[#E95144] hover:text-[#8F1010]"
                        : isActive
                        ? "text-black"
                        : "text-[#323232] hover:text-black"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown className="h-3 w-3 text-[#868686] transition-transform duration-200" />
                    )}
                    {isActive && (
                      <span className="absolute bottom-4 left-0 right-0 h-[1.5px] bg-[#232323]" />
                    )}
                  </Link>

                  {hasChildren && hoveredNav === item.label && (
                    <div className="fixed left-0 right-0 top-[74px] z-50 border-y border-[#EBEBEB] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
                      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-8 px-6 py-7">
                        <div className="col-span-3 border-r border-[#EBEBEB] pr-6">
                          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#868686] uppercase">
                            SHOP {item.label}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            <li>
                              <Link
                                href={item.href}
                                onClick={() => setHoveredNav(null)}
                                className="block text-[12px] font-semibold tracking-[0.06em] text-[#232323] uppercase hover:underline underline-offset-4"
                              >
                                ALL {item.label}
                              </Link>
                            </li>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setHoveredNav(null)}
                                  className="block text-[12px] font-medium tracking-[0.04em] text-[#666666] uppercase transition hover:text-black hover:translate-x-0.5"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-9">
                          <div className="mb-3 flex items-center justify-between">
                            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#868686] uppercase">
                              FEATURED {item.label} UNITS
                            </p>
                            <Link
                              href={item.href}
                              onClick={() => setHoveredNav(null)}
                              className="text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase underline underline-offset-4"
                            >
                              VIEW COLLECTION →
                            </Link>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            {featuredForMenu(item.label).map((prod) => (
                              <Link
                                key={prod.handle}
                                href={`/products/${prod.handle}`}
                                onClick={() => setHoveredNav(null)}
                                className="group flex items-center gap-3.5 border border-[#EBEBEB] bg-[#FAFAFA] p-2.5 transition hover:border-[#232323] hover:bg-white"
                              >
                                <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#F7F7F7]">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={prod.featuredImage}
                                    alt={prod.title}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-[11px] font-semibold tracking-[0.04em] text-[#232323] uppercase">
                                    {prod.title}
                                  </p>
                                  <p className="mt-1 text-[11px] font-medium text-[#666666]">
                                    {prod.priceVaries ? "from " : ""}
                                    {formatPrice(prod.minPricePence)}
                                  </p>
                                  {!prod.available && (
                                    <span className="mt-1 inline-block text-[9px] font-semibold uppercase tracking-[0.1em] text-[#868686]">
                                      Sold Out
                                    </span>
                                  )}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Currency, Search, Account, Bag */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCurrencyOpen((v) => !v)}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#EBEBEB] bg-[#FAFAFA] px-2.5 text-[11px] font-semibold tracking-[0.06em] text-[#232323] transition hover:border-[#232323]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeCurrency.flag}
                  alt={activeCurrency.code}
                  className="h-3 w-4 object-cover"
                />
                <span>{activeCurrency.code}</span>
                <ChevronDown className="h-3 w-3 text-[#666666]" />
              </button>

              {currencyOpen && (
                <div
                  className="absolute right-0 mt-1.5 w-32 border border-[#EBEBEB] bg-white py-1 shadow-lg"
                  onMouseLeave={() => setCurrencyOpen(false)}
                >
                  {SHEER_SITE.currencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCurrency(c.code as CurrencyCode);
                        setCurrencyOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[11px] font-medium tracking-[0.05em] transition hover:bg-[#F7F7F7] ${
                        currency === c.code ? "bg-[#F7F7F7] font-bold text-black" : "text-[#3C3C3C]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.flag} alt={c.code} className="h-3 w-4 object-cover" />
                      <span>{c.code}</span>
                      <span className="ml-auto text-[#868686]">{c.symbol.trim()}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#EBEBEB] bg-white px-2.5 text-[11px] font-medium text-[#323232] transition hover:border-[#232323] hover:text-black"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline uppercase tracking-[0.06em]">Search</span>
            </button>

            <Link
              href="/account"
              aria-label="Sign in or Create an account"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#EBEBEB] text-[#323232] transition hover:border-[#232323] hover:text-black"
            >
              <User className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping cart"
              className="inline-flex h-9 items-center gap-2 rounded-sm bg-[#232323] px-3 text-[11px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-black"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E1E1D7] px-1 text-[10px] font-bold text-[#232323]">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EBEBEB] px-5 py-4">
              <span className="text-[12px] font-bold tracking-[0.2em] text-black uppercase">
                SHEERHAIR MENU
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-[#323232] hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-[#EBEBEB]">
                {SHEER_SITE.nav.map((item) => {
                  const hasChildren = item.children.length > 0;
                  const expanded = mobileExpanded === item.label;
                  return (
                    <li key={item.label} className="py-3">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-[12.5px] font-semibold tracking-[0.08em] uppercase ${
                            item.label === "SALE" ? "text-[#E95144]" : "text-[#232323]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpanded(expanded ? null : item.label)
                            }
                            className="p-1 text-[#666666]"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                      {hasChildren && expanded && (
                        <ul className="mt-2.5 space-y-2 border-l border-[#EBEBEB] pl-3">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1 text-[11.5px] font-medium tracking-[0.06em] text-[#666666] uppercase hover:text-black"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-[#EBEBEB] pt-5 space-y-2.5">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#868686] uppercase">
                  {SHEER_SITE.footer.helpHeading}
                </p>
                {SHEER_SITE.footer.helpLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[11.5px] font-medium tracking-[0.05em] text-[#3C3C3C] uppercase hover:text-black"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#EBEBEB] bg-[#FAFAFA] px-5 py-4 flex items-center justify-between">
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[11px] font-semibold tracking-[0.08em] text-[#232323] uppercase"
              >
                Sign in or Create an account
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
