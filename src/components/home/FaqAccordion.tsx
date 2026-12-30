"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/seed-data";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="divide-y divide-[#EAE4D8] rounded-2xl border border-[#EAE4D8] bg-white">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-[#FAF8F2]/70 sm:px-8 sm:py-6"
            >
              <span className="font-serif text-[21px] font-medium leading-snug text-[#263B32] sm:text-[23px]">
                {item.question}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8CFC0] text-[#263B32]">
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-sm leading-relaxed text-[#43594F] sm:px-8 sm:pb-7 sm:text-[15px] animate-calm-in">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
