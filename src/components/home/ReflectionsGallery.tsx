"use client";

import React, { useState } from "react";
import { DEMO_TESTIMONIALS } from "@/lib/seed-data";
import { DemoLabel } from "@/components/ui/Badge";

export function ReflectionsGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DEMO_TESTIMONIALS[activeIndex];

  return (
    <section className="border-y border-[#EAE4D8] bg-[#F3EFE7]/75">
      <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <DemoLabel>Demo Content — Illustrative Sample Only</DemoLabel>

        <div className="mt-10 border-y border-[#D8CFC0] py-12 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F745B]">
            {current.serviceTag} · Placeholder Entry {String(activeIndex + 1).padStart(2, "0")}
          </p>

          <blockquote
            key={current.id}
            className="mx-auto mt-6 max-w-3xl font-serif text-[30px] italic font-normal leading-[1.32] text-[#263B32] sm:text-[42px] animate-calm-in"
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-8">
            <p className="text-sm font-medium text-[#263B32]">
              {current.label}
            </p>
            <p className="mt-1 text-xs text-[#5F745B]">{current.context}</p>
          </div>
        </div>

        {/* Minimal Editorial Index Selector */}
        <div
          className="mt-8 flex items-center justify-center gap-6"
          role="tablist"
          aria-label="Illustrative sample reflections"
        >
          {DEMO_TESTIMONIALS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-center gap-1.5 transition-colors ${
                  active ? "text-[#263B32]" : "text-[#879B83] hover:text-[#263B32]"
                }`}
              >
                <span className="font-serif text-lg italic">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`h-[1.5px] transition-all duration-300 ${
                    active ? "w-10 bg-[#263B32]" : "w-4 bg-[#D8CFC0] group-hover:w-7"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
