"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Search } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Modal } from "@/components/ui/Modal";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDurationLong, formatInr } from "@/lib/format";
import type { ServiceCategory, WellnessService } from "@/lib/types";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Individual",
  "Couples & Family",
  "Assessments",
  "In-Home",
];

export default function ServicesPage() {
  const { activeServices, hydrated } = useWellnessStore();
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "duration">("featured");
  const [inspected, setInspected] = useState<WellnessService | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = activeServices.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return list;
  }, [activeServices, category, query, sortBy]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F2]">
      <SiteHeader />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-[#EAE4D8] bg-[#F3EFE7]/55">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]">
              Services & Transparent Fees
            </p>
            <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1 className="font-serif text-4xl font-medium leading-[1.08] text-[#263B32] sm:text-5xl lg:text-[58px]">
                  Support thoughtfully shaped for every chapter.
                </h1>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#43594F]">
                  Explore all {activeServices.length} configurable wellness
                  sessions and assessments. Fees and durations update live when
                  edited in the{" "}
                  <Link
                    href="/admin"
                    className="font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4"
                  >
                    Demo Admin Dashboard
                  </Link>
                  .
                </p>
              </div>
              <Link
                href="/book"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#263B32] px-6 py-3 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
              >
                Start Booking Flow
                <ArrowRight className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* Controls */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#EAE4D8] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#263B32] text-[#FAF8F2]"
                        : "border border-[#EAE4D8] bg-[#FAF8F2] text-[#43594F] hover:border-[#879B83] hover:text-[#263B32]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#879B83]"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services..."
                  className="w-full rounded-full border border-[#D8CFC0] bg-[#FAF8F2] py-2 pl-10 pr-4 text-sm text-[#263B32] placeholder:text-[#5F745B]/70 sm:w-56"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                      | "featured"
                      | "price-asc"
                      | "price-desc"
                      | "duration"
                  )
                }
                aria-label="Sort services"
                className="rounded-full border border-[#D8CFC0] bg-[#FAF8F2] px-4 py-2 text-sm text-[#263B32]"
              >
                <option value="featured">Default Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Duration: Shortest First</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {!hydrated ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-80 animate-pulse rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-[#D8CFC0] bg-white px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#263B32]">
                No matching services found
              </p>
              <p className="mt-2 text-sm text-[#43594F]">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="mt-5 rounded-full border border-[#D8CFC0] px-5 py-2 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onInspect={setInspected}
                />
              ))}
            </div>
          )}

          {/* Subtle note */}
          <div className="mt-14 rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]/70 p-6 text-sm text-[#43594F] sm:flex sm:items-center sm:justify-between">
            <p>
              Prices are illustrative INR session fees for the PsychKeys
              Wellness Center demo and can be configured anytime in the Admin
              Dashboard.
            </p>
            <Link
              href="/book"
              className="mt-4 inline-flex shrink-0 items-center gap-1.5 font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4 sm:ml-6 sm:mt-0"
            >
              Book a session <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <Modal
        open={Boolean(inspected)}
        onClose={() => setInspected(null)}
        title={inspected?.name ?? ""}
        subtitle={inspected?.tagline}
      >
        {inspected && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#E9EFE7] px-3 py-1 text-xs font-semibold text-[#263B32]">
                {inspected.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE4D8] bg-white px-3 py-1 text-xs text-[#43594F]">
                <Clock className="h-3.5 w-3.5 text-[#879B83]" aria-hidden />
                {formatDurationLong(inspected.durationMinutes)}
              </span>
              <span className="font-serif text-2xl font-semibold text-[#263B32]">
                {formatInr(inspected.priceInr)}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#43594F]">
              {inspected.description}
            </p>

            <div className="rounded-xl border border-[#EAE4D8] bg-white p-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                What&apos;s Included
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#263B32]">
                {inspected.includes.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5F745B]"
                      aria-hidden
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Available Formats
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {inspected.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-full border border-[#D8CFC0] bg-white px-3 py-1 text-xs font-medium text-[#263B32]"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-[#EAE4D8] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setInspected(null)}
                className="rounded-full border border-[#D8CFC0] px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
              >
                Close
              </button>
              <Link
                href={`/book?service=${encodeURIComponent(inspected.slug)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263B32] px-6 py-2.5 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
              >
                Select & Book
                <ArrowRight className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </Modal>

      <SiteFooter />
    </div>
  );
}
