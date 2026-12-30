import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookingFlow } from "@/components/booking/BookingFlow";

export default function BookPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F2]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="h-96 animate-pulse rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]" />
            </div>
          }
        >
          <BookingFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
