"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { ServiceCard } from "@/components/services/ServiceCard";

export function FeaturedServicesSection() {
  const { activeServices } = useWellnessStore();

  const featured = activeServices.filter((s) => s.isFeatured).slice(0, 4);
  const displayList = featured.length >= 3 ? featured : activeServices.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col justify-between gap-6 border-b border-[#EAE4D8] pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]">
            Signature Offerings
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-[#263B32] sm:text-5xl">
            Care tailored to where you are today.
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-8 transition-colors hover:text-[#5F745B]"
        >
          View all {activeServices.length} services & fees
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {displayList.map((service) => (
          <ServiceCard key={service.id} service={service} compact />
        ))}
      </div>
    </section>
  );
}
