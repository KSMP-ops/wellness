"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/seed-data";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="divide-y divide-[#D8CFC0] border-y border-[#D8CFC0]">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-serif text-base italic text-[#879B83]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-[23px] font-medium leading-snug text-[#263B32] transition-colors group-hover:text-[#5F745B] sm:text-[26px]">
                  {item.question}
                </span>
              </div>
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8CFC0] text-[#263B32] transition-colors group-hover:border-[#263B32]">
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="pb-7 pl-9 pr-10 text-sm leading-[1.8] text-[#43594F] sm:text-[15px] animate-calm-in">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
