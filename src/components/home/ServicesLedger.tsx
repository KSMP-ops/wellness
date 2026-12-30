"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDurationLong, formatInr } from "@/lib/format";

export function ServicesLedger() {
  const { activeServices } = useWellnessStore();

  const curated = useMemo(() => {
    const featured = activeServices.filter((s) => s.isFeatured);
    // Show a refined 6-row editorial index (prioritizing featured first)
    const rest = activeServices.filter((s) => !s.isFeatured);
    return [...featured, ...rest].slice(0, 6);
  }, [activeServices]);

  const [activeId, setActiveId] = useState<string>("");

  const activeService = useMemo(
    () => curated.find((s) => s.id === activeId) || curated[0] || null,
    [curated, activeId]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#263B32]/20 pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F745B]">
            Session Menu · Configurable INR Fees
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.06] text-[#263B32] sm:text-5xl lg:text-[56px]">
            A quiet index of{" "}
            <span className="italic text-[#5F745B]">care & inquiry.</span>
          </h2>
        </div>

        <Link
          href="/services"
          className="editorial-link w-fit text-sm font-medium text-[#263B32]"
        >
          Browse all {activeServices.length} offerings
          <ArrowRight className="h-4 w-4 text-[#5F745B]" aria-hidden />
        </Link>
      </div>

      {/* Editorial Ledger + Sticky Live Preview */}
      <div className="mt-4 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="divide-y divide-[#EAE4D8] border-b border-[#EAE4D8] lg:col-span-7">
          {curated.map((service, index) => {
            const isActive = activeService?.id === service.id;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className={`group relative transition-colors duration-300 ${
                  isActive ? "bg-[#F3EFE7]/75" : "hover:bg-[#F3EFE7]/45"
                }`}
              >
                <div className="flex flex-col gap-4 px-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className="flex flex-1 items-baseline gap-5 text-left"
                  >
                    <span
                      className={`font-serif text-lg italic transition-colors ${
                        isActive ? "text-[#263B32]" : "text-[#879B83]"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-[28px] font-medium leading-none text-[#263B32] sm:text-[34px]">
                          {service.name}
                        </h3>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                          {service.category}
                        </span>
                      </div>
                      <p className="mt-2 max-w-md text-xs leading-relaxed text-[#43594F] sm:text-[13px]">
                        {service.tagline}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-5 pl-9 sm:justify-end sm:pl-0">
                    <div className="text-left sm:text-right">
                      <span className="block font-serif text-2xl font-semibold leading-none text-[#263B32]">
                        {formatInr(service.priceInr)}
                      </span>
                      <span className="mt-1 block text-[11px] text-[#5F745B]">
                        {formatDurationLong(service.durationMinutes)}
                      </span>
                    </div>

                    <Link
                      href={`/book?service=${encodeURIComponent(service.slug)}`}
                      aria-label={`Book ${service.name}`}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                          : "border-[#D8CFC0] bg-white text-[#263B32] group-hover:border-[#263B32]"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Editorial Preview Folio */}
        {activeService && (
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-[#EAE4D8] bg-[#263B32] p-7 text-[#FAF8F2] sm:p-9">
              <div className="flex items-center justify-between gap-3 border-b border-[#879B83]/30 pb-5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#A6B9A2]">
                  {activeService.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#EAE4D8]/85">
                  <Clock className="h-3.5 w-3.5 text-[#A6B9A2]" aria-hidden />
                  {formatDurationLong(activeService.durationMinutes)}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-4xl font-medium leading-[1.08] text-[#FAF8F2]">
                {activeService.name}
              </h3>

              <p className="mt-4 text-sm leading-[1.75] text-[#EAE4D8]/82">
                {activeService.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#879B83]/25 pt-5 text-[13px] text-[#EAE4D8]">
                {activeService.includes.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A6B9A2]"
                      aria-hidden
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeService.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-full border border-[#879B83]/40 bg-[#1B2B24]/70 px-3 py-1 text-[11px] font-medium text-[#C9D6C6]"
                  >
                    {mode}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-end justify-between gap-4 border-t border-[#879B83]/30 pt-6">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A6B9A2]">
                    Session Fee
                  </span>
                  <span className="font-serif text-4xl font-medium leading-none text-white">
                    {formatInr(activeService.priceInr)}
                  </span>
                </div>

                <Link
                  href={`/book?service=${encodeURIComponent(activeService.slug)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F2] px-6 py-3 text-xs font-semibold tracking-wide text-[#263B32] transition-colors hover:bg-[#EAE4D8]"
                >
                  Reserve Session
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
