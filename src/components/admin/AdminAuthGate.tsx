"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

const DEMO_EMAIL = "demo@psychkeys.example";
const DEMO_PASS = "PsychKeysDemo2026";

export function AdminAuthGate({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === DEMO_EMAIL &&
      password === DEMO_PASS
    ) {
      setError("");
      onAuthenticated();
      return;
    }
    setError("Invalid demo credentials. Use the sandbox login shown below.");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F2] px-4 py-12">
      <div className="w-full max-w-md animate-calm-in">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/">
            <Logo />
          </Link>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Demo Admin Sandbox
          </span>
        </div>

        <div className="rounded-3xl border border-[#EAE4D8] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(38,59,50,0.22)] sm:p-8">
          <h1 className="font-serif text-3xl font-medium text-[#263B32]">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#43594F]">
            Explore appointments, configurable service pricing, and clinic
            availability controls.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={DEMO_EMAIL}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-4 py-2.5 text-sm text-[#263B32]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-4 py-2.5 text-sm text-[#263B32]"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-[#E4C7C2] bg-[#FAF2F1] px-3.5 py-2.5 text-xs text-[#7A352E]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263B32] px-6 py-3 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
            >
              <Lock className="h-4 w-4 text-[#A6B9A2]" />
              Sign In to Admin Demo
            </button>
          </form>

          {/* Clearly labelled sandbox credentials */}
          <div className="mt-6 rounded-2xl border border-dashed border-[#C9D6C6] bg-[#F3EFE7]/75 p-4 text-xs text-[#43594F]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#263B32]">
                <KeyRound className="h-3.5 w-3.5 text-[#5F745B]" />
                Demo Credentials
              </span>
              <button
                type="button"
                onClick={() => {
                  setEmail(DEMO_EMAIL);
                  setPassword(DEMO_PASS);
                  setError("");
                }}
                className="font-semibold text-[#263B32] underline decoration-[#879B83] underline-offset-4 hover:text-[#5F745B]"
              >
                Auto-fill
              </button>
            </div>
            <p className="mt-2 font-mono text-[11.5px] text-[#263B32]">
              Email: {DEMO_EMAIL}
              <br />
              Pass: {DEMO_PASS}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#5F745B]">
              Client-side demo gate only. Production deployment connects to
              Supabase Auth with Row Level Security (`admin_profiles`).
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#43594F] hover:text-[#263B32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to PsychKeys Website
          </Link>
        </div>
      </div>
    </div>
  );
}
