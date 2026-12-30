"use client";

import React from "react";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";

export function ToastRegion() {
  const { toasts, dismissToast } = useWellnessStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print pointer-events-none fixed bottom-5 right-5 z-[60] flex max-w-sm flex-col gap-2.5"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === "error"
            ? AlertCircle
            : toast.tone === "info"
            ? Info
            : CheckCircle2;
        const accent =
          toast.tone === "error"
            ? "border-[#E4C7C2] bg-[#FAF2F1] text-[#7A352E]"
            : "border-[#C9D6C6] bg-[#FFFFFF] text-[#263B32]";
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg animate-calm-in ${accent}`}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#5F745B]" />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#5F745B] hover:text-[#263B32]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
