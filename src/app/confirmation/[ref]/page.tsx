import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ConfirmationView } from "@/components/receipt/ConfirmationView";

export default function ConfirmationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F2]">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]" />
            }
          >
            <ConfirmationView />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
