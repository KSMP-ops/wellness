import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "../brand/Logo";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-[#EAE4D8] bg-[#263B32] text-[#EAE4D8]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EAE4D8]/80">
              A calm, thoughtful space designed for clarity, emotional resilience,
              and purposeful wellbeing. Built as an interactive appointment
              booking platform demonstration.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#879B83]/40 bg-[#1B2B24]/60 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#C9D6C6]">
              Interactive Demo — Placeholder Business Details
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A6B9A2]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-[#EAE4D8]/85 transition-colors hover:text-white"
                >
                  Wellness Services
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="text-[#EAE4D8]/85 transition-colors hover:text-white"
                >
                  Book an Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-[#EAE4D8]/85 transition-colors hover:text-white"
                >
                  About PsychKeys
                </Link>
              </li>
              <li>
                <Link
                  href="/#therapists"
                  className="text-[#EAE4D8]/85 transition-colors hover:text-white"
                >
                  Therapists (Placeholders)
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-[#EAE4D8]/85 transition-colors hover:text-white"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#C9D6C6] transition-colors hover:text-white"
                >
                  Demo Admin Dashboard →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A6B9A2]">
              Contact (Placeholders)
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#EAE4D8]/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#879B83]"
                  aria-hidden
                />
                <span>[Clinic Suite & Street Address, City, PIN — Pending Approval]</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#879B83]" aria-hidden />
                <span>[+91 XXXXX XXXXX — Placeholder]</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#879B83]" aria-hidden />
                <span>[care@psychkeys.example — Placeholder]</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#879B83]"
                  aria-hidden
                />
                <span>[Mon – Sat, 9:30 AM – 7:00 PM IST — Sample Schedule]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#879B83]/25 pt-7 text-xs text-[#EAE4D8]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 PsychKeys Wellness Center. Presentation Demo.
          </p>
          <p>
            Not a medical emergency service. All bookings, testimonials, and payments shown are simulated demo records.
          </p>
        </div>
      </div>
    </footer>
  );
}
