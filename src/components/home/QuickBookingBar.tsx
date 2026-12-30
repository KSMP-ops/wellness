"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDurationLong, formatInr } from "@/lib/format";

export function QuickBookingBar() {
  const router = useRouter();
  const { activeServices } = useWellnessStore();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    activeServices[1]?.slug || activeServices[0]?.slug || ""
  );

  const selected = useMemo(
    () =>
      activeServices.find((s) => s.slug === selectedSlug) ||
      activeServices[1] ||
      activeServices[0],
    [activeServices, selectedSlug]
  );

  const handleReserve = () => {
    if (!selected) {
      router.push("/book");
      return;
    }
    router.push(`/book?service=${encodeURIComponent(selected.slug)}`);
  };

  if (!selected) return null;

  return (
    <div className="rounded-2xl border border-[#D8CFC0] bg-white/95 p-3 shadow-[0_24px_60px_-32px_rgba(38,59,50,0.28)] backdrop-blur-sm sm:rounded-full sm:p-2 sm:pl-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex flex-1 flex-col gap-0.5 sm:min-w-0">
          <label
            htmlFor="hero-quick-service"
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]"
          >
            Quick Concierge Booking
          </label>
          <select
            id="hero-quick-service"
            value={selected.slug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="w-full cursor-pointer bg-transparent pr-2 text-sm font-medium text-[#263B32] focus:outline-none"
          >
            {activeServices.map((srv) => (
              <option key={srv.id} value={srv.slug}>
                {srv.name} — {formatInr(srv.priceInr)}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden h-9 w-[1px] bg-[#EAE4D8] sm:block" aria-hidden />

        <div className="flex items-center justify-between gap-4 border-t border-[#EAE4D8] pt-3 sm:border-t-0 sm:pt-0">
          <div className="flex items-center gap-3 text-left sm:pr-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#43594F] whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-[#879B83]" aria-hidden />
              {formatDurationLong(selected.durationMinutes)}
            </span>
            <span className="font-serif text-xl font-semibold text-[#263B32] whitespace-nowrap">
              {formatInr(selected.priceInr)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleReserve}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#263B32] px-5 py-3 text-xs font-medium tracking-wide text-[#FAF8F2] transition-all duration-300 hover:bg-[#1B2B24]"
          >
            Reserve
            <ArrowRight className="h-3.5 w-3.5 text-[#A6B9A2]" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
