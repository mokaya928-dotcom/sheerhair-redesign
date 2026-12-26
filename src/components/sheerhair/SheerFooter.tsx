"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Check } from "lucide-react";
import { SheerInstagramIcon } from "./SheerIcons";
import { SHEER_SITE } from "@/data/sheerhair/site";

export function SheerFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#EBEBEB] bg-[#FAFAFA] text-[#3C3C3C]">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Salon Address */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden bg-white ring-1 ring-[#EBEBEB]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHEER_SITE.logoSrc}
                  alt="sheerhair"
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
              <span className="text-[13px] font-bold tracking-[0.22em] text-black uppercase">
                SHEERHAIR
              </span>
            </Link>

            <div className="space-y-2 text-[12px] leading-relaxed text-[#666666]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#232323]" />
                <span>{SHEER_SITE.footer.contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#232323]" />
                <a
                  href={`tel:${SHEER_SITE.footer.contact.phone}`}
                  className="hover:text-black transition"
                >
                  {SHEER_SITE.footer.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#232323]" />
                <a
                  href={`mailto:${SHEER_SITE.footer.contact.email}`}
                  className="hover:text-black transition"
                >
                  {SHEER_SITE.footer.contact.email}
                </a>
              </p>
            </div>

            <div className="pt-1">
              <a
                href={SHEER_SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#EBEBEB] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#232323] uppercase transition hover:border-[#232323]"
              >
                <SheerInstagramIcon className="h-3.5 w-3.5" />
                <span>{SHEER_SITE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: LET US HELP YOU (exact links) */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.12em] text-[#232323] uppercase">
              {SHEER_SITE.footer.helpHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SHEER_SITE.footer.helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[11.5px] font-medium tracking-[0.05em] text-[#666666] uppercase transition hover:text-black"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: COLLECTIONS */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.12em] text-[#232323] uppercase">
              COLLECTIONS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SHEER_SITE.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[11.5px] font-medium tracking-[0.05em] text-[#666666] uppercase transition hover:text-black"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter (exact heading & placeholder) */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.1em] text-[#232323] uppercase">
              {SHEER_SITE.footer.newsletter.heading}
            </h3>
            <p className="mt-2 text-[12px] leading-relaxed text-[#666666]">
              Restocks, custom ready-to-wear drops, and salon fitting openings at our Old Kent Road studio.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={SHEER_SITE.footer.newsletter.placeholder}
                className="h-10 min-w-0 flex-1 border border-[#EBEBEB] bg-white px-3.5 text-[12px] text-[#232323] placeholder:text-[#868686] focus:border-[#232323] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 bg-[#232323] px-5 text-[11px] font-bold tracking-[0.1em] text-white uppercase transition hover:bg-black"
              >
                {SHEER_SITE.footer.newsletter.button}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#232323]">
                <Check className="h-3.5 w-3.5" />
                <span>You&apos;re on the Sheer Hair drop list.</span>
              </p>
            )}

            <div className="mt-5 border-t border-[#EBEBEB] pt-4 flex flex-wrap items-center gap-2">
              <span className="border border-[#EBEBEB] bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#323232] uppercase">
                KLARNA AVAILABLE AT CHECKOUT
              </span>
              <span className="border border-[#EBEBEB] bg-[#E1E1D7] px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#232323] uppercase">
                DISPATCH BEFORE 3PM BST
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EBEBEB] bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-[#868686] sm:flex-row sm:px-6">
          <address className="not-italic tracking-[0.03em]">
            {SHEER_SITE.footer.copyright}
          </address>
          <div className="flex items-center gap-4 text-[10.5px] uppercase tracking-[0.08em]">
            <Link href="/policies/shipping-policy" className="hover:text-black">
              Free Shipping *
            </Link>
            <Link href="/policies/refund-policy" className="hover:text-black">
              No Refund / Exchange Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
