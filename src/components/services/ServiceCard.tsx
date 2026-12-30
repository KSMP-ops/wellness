"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Video, Home } from "lucide-react";
import { formatDurationLong, formatInr } from "@/lib/format";
import type { DeliveryMode, WellnessService } from "@/lib/types";

function ModeIcon({ mode }: { mode: DeliveryMode }) {
  if (mode === "Online") return <Video className="h-3 w-3" aria-hidden />;
  if (mode === "Home Visit") return <Home className="h-3 w-3" aria-hidden />;
  return <MapPin className="h-3 w-3" aria-hidden />;
}

interface ServiceCardProps {
  service: WellnessService;
  onInspect?: (service: WellnessService) => void;
  compact?: boolean;
}

export function ServiceCard({
  service,
  onInspect,
  compact = false,
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#EAE4D8] bg-white p-6 transition-all duration-300 hover:border-[#879B83]/70 hover:shadow-[0_14px_40px_-20px_rgba(38,59,50,0.18)] sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#F3EFE7] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
            {service.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#43594F]">
            <Clock className="h-3.5 w-3.5 text-[#879B83]" aria-hidden />
            {formatDurationLong(service.durationMinutes)}
          </span>
        </div>

        <h3 className="mt-5 font-serif text-[26px] font-medium leading-tight text-[#263B32]">
          {service.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#43594F]">
          {compact ? service.tagline : service.description}
        </p>

        {!compact && service.includes.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-[#EAE4D8]/80 pt-4 text-[13px] text-[#43594F]">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#879B83]"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.deliveryModes.map((mode) => (
            <span
              key={mode}
              className="inline-flex items-center gap-1 rounded-full border border-[#EAE4D8] bg-[#FAF8F2] px-2.5 py-0.5 text-[11px] font-medium text-[#43594F]"
            >
              <ModeIcon mode={mode} />
              {mode}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-end justify-between gap-4 border-t border-[#EAE4D8] pt-5">
        <div>
          <span className="block text-[10.5px] uppercase tracking-[0.14em] text-[#5F745B]">
            Session Fee
          </span>
          <span className="font-serif text-[28px] font-semibold leading-none text-[#263B32]">
            {formatInr(service.priceInr)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(service)}
              className="rounded-full border border-[#D8CFC0] px-3.5 py-2 text-xs font-medium text-[#263B32] transition-colors hover:bg-[#F3EFE7]"
            >
              Details
            </button>
          )}
          <Link
            href={`/book?service=${encodeURIComponent(service.slug)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#263B32] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
          >
            Book
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
