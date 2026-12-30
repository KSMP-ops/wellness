import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { QuickBookingBar } from "@/components/home/QuickBookingBar";
import { ServicesLedger } from "@/components/home/ServicesLedger";
import { ReflectionsGallery } from "@/components/home/ReflectionsGallery";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { DemoLabel } from "@/components/ui/Badge";
import { CLINICIAN_PLACEHOLDERS } from "@/lib/seed-data";

const PILLARS = [
  {
    numeral: "I",
    title: "Quiet Confidentiality",
    description:
      "Every touchpoint is shaped for discretion — from non-PII slot availability queries to calm, private booking confirmations.",
  },
  {
    numeral: "II",
    title: "Unhurried Pace",
    description:
      "Thoughtful session windows from 30-minute clarity talks to 120-minute relational and assessment dialogues.",
  },
  {
    numeral: "III",
    title: "Transparent Fees",
    description:
      "Clear INR session rates and durations displayed up front with zero hidden steps or surprises.",
  },
  {
    numeral: "IV",
    title: "Flexible Settings",
    description:
      "Choose in-person sanctuary care, private online sessions, or discreet home visits where offered.",
  },
];

const BOOKING_JOURNEY = [
  { step: "01", label: "Service" },
  { step: "02", label: "Date" },
  { step: "03", label: "Time Slot" },
  { step: "04", label: "Details" },
  { step: "05", label: "Review" },
  { step: "06", label: "Confirmation" },
];

export default function HomePage() {
  return (
    <div className="editorial-grain flex min-h-screen flex-col bg-[#FAF8F2]">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. ARCHITECTURAL EDITORIAL HERO */}
        <section className="relative overflow-hidden border-b border-[#EAE4D8]">
          {/* Subtle Top Masthead Strip */}
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-b border-[#EAE4D8]/80 px-4 py-3 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#5F745B] sm:px-6 lg:px-8">
            <span>Mental Wellbeing &amp; Assessment Practice</span>
            <span className="hidden sm:inline">Sample Hours · Mon – Sat, 9:30 AM – 7:00 PM IST</span>
            <span>Interactive Demo</span>
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-9 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-12">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 animate-calm-in">
              <p className="font-serif text-lg italic text-[#5F745B] sm:text-xl">
                A quiet place to pause, reflect &amp; begin again.
              </p>

              <h1 className="mt-4 font-serif text-[46px] font-medium leading-[1.01] tracking-[-0.015em] text-[#263B32] sm:text-[62px] lg:text-[72px]">
                Your Journey Towards a{" "}
                <span className="italic font-normal text-[#5F745B]">
                  Healthier Mind
                </span>{" "}
                Begins Here.
              </h1>

              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.78] text-[#43594F]">
                PsychKeys Wellness Center pairs calm, unhurried therapy and
                standardized assessments with an effortless single-flow booking
                experience — designed to feel peaceful before your first
                conversation even begins.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#263B32] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F2] transition-colors duration-300 hover:bg-[#1B2B24]"
                >
                  <Calendar className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
                  Book an Appointment
                </Link>

                <Link
                  href="/services"
                  className="editorial-link text-sm font-medium text-[#263B32]"
                >
                  Explore all 9 services
                  <ArrowRight className="h-4 w-4 text-[#5F745B]" aria-hidden />
                </Link>
              </div>

              {/* Quick Inline Concierge Selector */}
              <div className="mt-10 max-w-2xl">
                <QuickBookingBar />
              </div>
            </div>

            {/* Sculptural Arch Photography Column */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-[380px] lg:max-w-[430px]">
                {/* Offset Architectural Hairline Arch */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-3 -right-3 left-5 top-4 hidden rounded-t-[999px] border border-[#C9D6C6] sm:block"
                />

                <div className="relative overflow-hidden rounded-t-[999px] border border-[#EAE4D8] bg-[#EAE4D8] shadow-[0_30px_70px_-34px_rgba(38,59,50,0.3)]">
                  <Image
                    src="/images/hero-sanctuary.jpg"
                    alt="Sunlit calm therapy sanctuary interior with ivory limewash walls, bouclé chair, and olive tree"
                    width={900}
                    height={1200}
                    priority
                    className="aspect-[3/3.85] w-full object-cover object-bottom"
                  />
                </div>

                {/* Vertical Editorial Caption */}
                <p className="mt-4 flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-[#5F745B]">
                  <span>Sanctuary Study · 01</span>
                  <span>Illustrative Space</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. EDITORIAL MANIFESTO & ASYMMETRIC GALLERY (ABOUT) */}
        <section
          id="about"
          className="scroll-mt-24 border-b border-[#EAE4D8] bg-[#F3EFE7]/55"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            {/* Poetic Manifesto Headline */}
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5F745B]">
                The PsychKeys Philosophy
              </p>
              <h2 className="mt-5 font-serif text-[36px] font-normal leading-[1.18] text-[#263B32] sm:text-[50px] lg:text-[56px]">
                Care shouldn&apos;t feel like a{" "}
                <span className="italic text-[#5F745B]">waiting room</span>. It
                should feel like taking a slow, unhurried breath.
              </h2>
            </div>

            {/* Asymmetric Staggered Photo Pair + Editorial Column */}
            <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="relative lg:col-span-7">
                <div className="overflow-hidden rounded-[4px] border border-[#EAE4D8] bg-white">
                  <Image
                    src="/images/about-studio.jpg"
                    alt="Minimalist counseling lounge with two linen chairs and travertine table"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Overlapping Still Life Inset */}
                <div className="mt-5 w-52 overflow-hidden border-4 border-[#FAF8F2] bg-white shadow-[0_20px_50px_-24px_rgba(38,59,50,0.3)] sm:absolute sm:-bottom-10 sm:-right-8 sm:mt-0 sm:w-64">
                  <Image
                    src="/images/botanical-still-life.jpg"
                    alt="Handmade ceramic vessel with eucalyptus beside linen journal and brass pen"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-6">
                <p className="text-[15.5px] leading-[1.85] text-[#43594F]">
                  Built around calm architecture and clear digital flow,
                  PsychKeys Wellness Center removes the friction from seeking
                  support. No jarring portals, no ambiguous pricing, and no
                  rushed back-to-back intake forms.
                </p>
                <p className="mt-4 text-[15.5px] leading-[1.85] text-[#43594F]">
                  Whether you are booking a 30-minute reflective brainstorming
                  session, deep individual therapy, relational work with a
                  partner or family, or a comprehensive psychometric evaluation,
                  each appointment unfolds with intention.
                </p>

                <dl className="mt-9 divide-y divide-[#D8CFC0] border-y border-[#D8CFC0]">
                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="font-serif text-lg italic text-[#5F745B]">
                      01 · Presence
                    </dt>
                    <dd className="font-medium text-[#263B32]">
                      30 to 120 min unhurried slots
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="font-serif text-lg italic text-[#5F745B]">
                      02 · Privacy
                    </dt>
                    <dd className="font-medium text-[#263B32]">
                      Confidential, RLS-ready design
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="font-serif text-lg italic text-[#5F745B]">
                      03 · Clarity
                    </dt>
                    <dd className="font-medium text-[#263B32]">
                      Upfront INR fees &amp; instant receipt
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE EDITORIAL SESSION MENU (REPLACES GENERIC CARD GRID) */}
        <ServicesLedger />

        {/* 4. DARK FOREST ARCHITECTURAL BAND (WHY CHOOSE US + 6-STEP TIMELINE) */}
        <section className="bg-[#263B32] text-[#FAF8F2]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="flex flex-col justify-between gap-6 border-b border-[#879B83]/30 pb-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6B9A2]">
                  The PsychKeys Standard
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl">
                  Designed with restraint,{" "}
                  <span className="italic font-normal text-[#C9D6C6]">
                    care &amp; dignity.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#EAE4D8]/80">
                Every clinical and digital detail is considered to protect your
                focus and calm — before, during, and after each session.
              </p>
            </div>

            {/* Open Hairline Columns — No Boxed Cards */}
            <div className="grid divide-y divide-[#879B83]/25 border-b border-[#879B83]/25 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {PILLARS.map((item) => (
                <div key={item.numeral} className="py-10 md:px-6 lg:first:pl-0 lg:last:pr-0">
                  <span className="font-serif text-3xl italic text-[#A6B9A2]">
                    {item.numeral}
                  </span>
                  <h3 className="mt-6 font-serif text-[26px] font-medium text-[#FAF8F2]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#EAE4D8]/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Architectural 6-Step Booking Rhythm */}
            <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A6B9A2]">
                One Continuous Booking Journey
              </p>
              <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#EAE4D8]/90">
                {BOOKING_JOURNEY.map((s, idx) => (
                  <li key={s.step} className="inline-flex items-center gap-2">
                    <span className="font-serif text-sm italic text-[#A6B9A2]">
                      {s.step}
                    </span>
                    <span className="tracking-wide">{s.label}</span>
                    {idx < BOOKING_JOURNEY.length - 1 && (
                      <span className="ml-3 text-[#879B83]/60" aria-hidden>
                        —
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              <Link
                href="/book"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#A6B9A2]/50 px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#FAF8F2] hover:text-[#263B32]"
              >
                Walk Through Booking
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. ARCHED MONOGRAPH CLINICIAN PLACEHOLDERS */}
        <section
          id="therapists"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#EAE4D8] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <DemoLabel>Approved Profiles Pending</DemoLabel>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] text-[#263B32] sm:text-5xl">
                Practitioner Portraits
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#43594F]">
              Reserved frames for verified clinicians. No fabricated
              qualifications or placeholder names are published before clinic
              approval.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {CLINICIAN_PLACEHOLDERS.map((clinician, idx) => (
              <article
                key={clinician.id}
                className={`flex flex-col ${idx === 1 ? "md:mt-10" : ""}`}
              >
                {/* Sculptural Arch Placeholder */}
                <div className="relative flex aspect-[3/3.6] flex-col items-center justify-center overflow-hidden rounded-t-[999px] border border-[#D8CFC0] bg-[#F3EFE7] px-8 text-center">
                  <span
                    aria-hidden
                    className="font-serif text-[120px] font-light italic leading-none text-[#263B32]/[0.07] select-none"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-0 bottom-8 px-6">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#5F745B]">
                      Portrait Reserved
                    </p>
                    <p className="mt-1 text-xs text-[#43594F]/85">
                      Approved photography pending
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#263B32]/20 pt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[28px] font-medium text-[#263B32]">
                      {clinician.displayName}
                    </h3>
                    <span className="font-serif text-sm italic text-[#879B83]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#5F745B]">
                    {clinician.roleTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#43594F]">
                    {clinician.bio}
                  </p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#5F745B]">
                    {clinician.specialization}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. MONUMENTAL PULL-QUOTE SWITCHER (DEMO TESTIMONIALS) */}
        <ReflectionsGallery />

        {/* 7. FAQ EDITORIAL FOLIO */}
        <section
          id="faq"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F745B]">
                Before You Arrive
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-[#263B32] sm:text-5xl">
                Answers offered plainly.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-[1.8] text-[#43594F]">
                From how our simulated test payment works to how admin updates
                sync straight to the booking calendar — everything is clear up
                front.
              </p>
              <div className="mt-8">
                <Link
                  href="/book"
                  className="editorial-link text-sm font-medium text-[#263B32]"
                >
                  Experience the booking flow
                  <ArrowRight className="h-4 w-4 text-[#5F745B]" aria-hidden />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 8. ARCHITECTURAL CLOSING INVITATION */}
        <section className="border-t border-[#EAE4D8] bg-[#EAE4D8]/60">
          <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5F745B]">
              Begin the Interactive Demo
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[42px] font-medium leading-[1.08] text-[#263B32] sm:text-[60px]">
              Step into a calmer{" "}
              <span className="italic font-normal text-[#5F745B]">
                way to book care.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#43594F]">
              Select a service, reserve an open time slot, walk through the
              simulated checkout, download your branded PDF receipt, and inspect
              the appointment live inside the Admin Dashboard.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#263B32] px-8 py-4 text-sm font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
              >
                <Calendar className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
                Book an Appointment
              </Link>
              <Link
                href="/admin"
                className="editorial-link text-sm font-medium text-[#263B32]"
              >
                Open Demo Admin Sandbox
                <ArrowRight className="h-4 w-4 text-[#5F745B]" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
