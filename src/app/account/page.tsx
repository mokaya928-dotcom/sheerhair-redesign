"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, User } from "lucide-react";

export default function SheerAccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-[520px] px-4 py-14 sm:px-6">
      <div className="border border-[#EBEBEB] bg-white p-7 sm:p-9">
        <div className="flex items-center gap-3 border-b border-[#EBEBEB] pb-4">
          <div className="flex h-10 w-10 items-center justify-center bg-[#E1E1D7] text-[#232323]">
            <User className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-[18px] font-bold tracking-[0.08em] text-[#232323] uppercase">
              {mode === "login" ? "Sign In" : "Create an Account"}
            </h1>
            <p className="text-[11.5px] text-[#666666]">SHEERHAIR LTD Customer Portal</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 border border-[#EBEBEB] bg-[#FAFAFA] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setSubmitted(false);
            }}
            className={`py-2 text-[11px] font-bold tracking-[0.08em] uppercase transition ${
              mode === "login" ? "bg-[#232323] text-white" : "text-[#666666]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setSubmitted(false);
            }}
            className={`py-2 text-[11px] font-bold tracking-[0.08em] uppercase transition ${
              mode === "register" ? "bg-[#232323] text-white" : "text-[#666666]"
            }`}
          >
            Create Account
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 border border-[#EBEBEB] bg-[#FAFAFA] p-6 text-center">
            <Check className="mx-auto h-6 w-6 text-[#232323]" />
            <p className="mt-3 text-[12.5px] font-semibold text-[#232323]">
              Account preview verified.
            </p>
            <Link
              href="/collections/all"
              className="mt-4 inline-flex h-10 items-center bg-[#232323] px-5 text-[11px] font-bold tracking-[0.1em] text-white uppercase"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-6 space-y-4"
          >
            {mode === "register" && (
              <div>
                <label className="block text-[10.5px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="mt-1.5 h-10 w-full border border-[#EBEBEB] px-3 text-[12.5px] focus:border-[#232323] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="block text-[10.5px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="mt-1.5 h-10 w-full border border-[#EBEBEB] px-3 text-[12.5px] focus:border-[#232323] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10.5px] font-bold tracking-[0.1em] text-[#232323] uppercase">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="mt-1.5 h-10 w-full border border-[#EBEBEB] px-3 text-[12.5px] focus:border-[#232323] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 w-full bg-[#232323] text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-black"
            >
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
