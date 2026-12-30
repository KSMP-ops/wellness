"use client";

import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="no-print border-b border-[#D8CFC0]/70 bg-[#263B32] text-[#FAF8F2]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11.5px] sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[#EAE4D8]">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#A6B9A2]" aria-hidden />
          <span>
            <strong className="font-semibold text-[#FAF8F2]">
              Interactive Presentation Demo
            </strong>{" "}
            — Sample availability, placeholder clinic profiles, and simulated test payments only.
          </span>
        </p>
        <Link
          href="/admin"
          className="font-medium text-[#FAF8F2] underline decoration-[#879B83] underline-offset-4 transition-colors hover:text-[#D8E5D5]"
        >
          Open Admin Sandbox →
        </Link>
      </div>
    </div>
  );
}
