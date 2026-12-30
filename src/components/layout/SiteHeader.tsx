"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, ShieldCheck } from "lucide-react";
import { Logo } from "../brand/Logo";
import { DemoBanner } from "./DemoBanner";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#therapists", label: "Therapists" },
  { href: "/#faq", label: "FAQ" },
];

function DesktopNavLinks() {
  const pathname = usePathname();
  return (
    <nav
      className="hidden items-center gap-8 md:flex"
      aria-label="Primary navigation"
    >
      {NAV_LINKS.map((item) => {
        const isActive =
          item.href === "/services" && pathname.startsWith("/services");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-[13.5px] font-medium tracking-wide transition-colors ${
              isActive
                ? "text-[#263B32] underline decoration-[#879B83] underline-offset-8"
                : "text-[#43594F] hover:text-[#263B32]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavFallback() {
  return (
    <nav
      className="hidden items-center gap-8 md:flex"
      aria-label="Primary navigation"
    >
      {NAV_LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-[13.5px] font-medium tracking-wide text-[#43594F] transition-colors hover:text-[#263B32]"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({ hideBanner = false }: { hideBanner?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {!hideBanner && <DemoBanner />}
      <header className="no-print sticky top-0 z-40 border-b border-[#EAE4D8] bg-[#FAF8F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <Logo />
          </Link>

          <Suspense fallback={<DesktopNavFallback />}>
            <DesktopNavLinks />
          </Suspense>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white/80 px-3.5 py-2 text-[12.5px] font-medium text-[#263B32] transition-colors hover:border-[#879B83] hover:bg-[#F3EFE7]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#5F745B]" aria-hidden />
              Admin Demo
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-5 py-2.5 text-[13px] font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#A6B9A2]" aria-hidden />
              Book an Appointment
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-full border border-[#EAE4D8] bg-white p-2.5 text-[#263B32] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div className="border-t border-[#EAE4D8] bg-[#FAF8F2] px-4 pb-6 pt-4 md:hidden animate-calm-in">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-[#263B32] transition-colors hover:bg-[#EAE4D8]/60"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-[15px] font-medium text-[#43594F] transition-colors hover:bg-[#EAE4D8]/60"
              >
                <ShieldCheck className="h-4 w-4 text-[#5F745B]" aria-hidden />
                Admin Demo Dashboard
              </Link>
              <div className="mt-3 px-1">
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263B32] px-5 py-3 text-sm font-medium text-[#FAF8F2]"
                >
                  <Calendar className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
                  Book an Appointment
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
