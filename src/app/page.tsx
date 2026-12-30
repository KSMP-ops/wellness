import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Shield,
  Sparkles,
  Clock,
  HeartHandshake,
  UserRound,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { DemoLabel } from "@/components/ui/Badge";
import { CLINICIAN_PLACEHOLDERS, DEMO_TESTIMONIALS } from "@/lib/seed-data";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Shield,
    title: "Quiet Confidentiality",
    description:
      "Every booking touchpoint is designed with privacy in mind — from non-PII slot availability checks to discreet appointment confirmations.",
  },
  {
    icon: HeartHandshake,
    title: "Thoughtful, Unhurried Care",
    description:
      "Session lengths from 30-minute brainstorming to 120-minute relational and assessment windows give each conversation the space it deserves.",
  },
  {
    icon: Clock,
    title: "Effortless Online Scheduling",
    description:
      "Browse transparent INR fees, see live sample availability, reserve a slot in minutes, and receive an instant booking receipt.",
  },
  {
    icon: Sparkles,
    title: "In-Person, Online & Home Visits",
    description:
      "Flexible formats support individual therapy, couples, families, and home visits according to your comfort and accessibility needs.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F2]">
      <SiteHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-[#EAE4D8]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-12">
            <div className="lg:col-span-7 animate-calm-in">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#879B83]" aria-hidden />
                PsychKeys Wellness Center
              </div>

              <h1 className="mt-5 font-serif text-[44px] font-medium leading-[1.06] tracking-[-0.01em] text-[#263B32] sm:text-[58px] lg:text-[64px]">
                Your Journey Towards a{" "}
                <span className="italic text-[#5F745B]">Healthier Mind</span>{" "}
                Begins Here.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.72] text-[#43594F] sm:text-[17px]">
                A calm, thoughtfully structured space for therapy, guided
                reflection, couples and family support, and comprehensive
                assessments — paired with one seamless online booking journey.
              </p>

              <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#263B32] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
                >
                  <Calendar className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
                  Book an Appointment
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-7 py-3.5 text-sm font-medium text-[#263B32] transition-colors hover:border-[#879B83] hover:bg-[#F3EFE7]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4 text-[#5F745B]" aria-hidden />
                </Link>
              </div>

              {/* Calm editorial highlights */}
              <div className="mt-9 grid max-w-lg grid-cols-3 gap-6 border-t border-[#EAE4D8] pt-6">
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#263B32]">
                    9
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#5F745B]">
                    Tailored Services
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#263B32]">
                    30–120
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#5F745B]">
                    Min Sessions
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#263B32]">
                    6 Steps
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#5F745B]">
                    Seamless Booking
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-[440px]">
                <div className="overflow-hidden rounded-[28px] border border-[#EAE4D8] bg-[#EAE4D8] shadow-[0_24px_60px_-28px_rgba(38,59,50,0.28)]">
                  <Image
                    src="/images/hero-sanctuary.jpg"
                    alt="Sunlit calm therapy sanctuary interior with ivory walls, bouclé armchair, and olive plant"
                    width={900}
                    height={1200}
                    priority
                    className="aspect-[4/4.6] max-h-[530px] w-full object-cover"
                  />
                </div>

                {/* Quiet floating availability cue */}
                <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-[#EAE4D8] bg-white/95 p-4 backdrop-blur-sm shadow-[0_18px_40px_-22px_rgba(38,59,50,0.25)] sm:left-6 sm:right-auto sm:w-72">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                    Interactive Demo Schedule
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-[#263B32]">
                    Reserve your quiet hour
                  </p>
                  <p className="mt-1 text-xs text-[#43594F]">
                    Sample hours: Mon–Sat, 9:30 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-24 border-b border-[#EAE4D8] bg-[#F3EFE7]/60"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#EAE4D8] bg-white">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Quiet minimalist counseling lounge with two linen chairs and travertine table"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#5F745B]">
                Illustrative studio photography — final clinic photography to be added upon approval.
              </p>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]">
                About PsychKeys
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.12] text-[#263B32] sm:text-5xl">
                Designed around stillness, clarity, and respectful care.
              </h2>
              <p className="mt-6 text-[15.5px] leading-[1.8] text-[#43594F]">
                PsychKeys Wellness Center envisions mental wellbeing care that
                feels calm from the very first interaction — free from rushed
                booking forms, cluttered portals, or impersonal clinic language.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.8] text-[#43594F]">
                Whether you are seeking a brief 30-minute brainstorming space,
                ongoing individual therapy, relational support for couples and
                families, or a structured psychometric assessment, every step is
                transparent, gentle, and built to respect your pace.
              </p>

              <div className="mt-8 grid gap-4 border-t border-[#D8CFC0] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#263B32]">
                    Transparent Pricing
                  </p>
                  <p className="mt-1 text-sm text-[#43594F]">
                    Clear INR fees and session durations shown before you reserve.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#263B32]">
                    Continuous Booking
                  </p>
                  <p className="mt-1 text-sm text-[#43594F]">
                    Select, schedule, pay (demo), and receive your PDF receipt in one flow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED SERVICES */}
        <FeaturedServicesSection />

        {/* WHY CHOOSE US */}
        <section className="border-y border-[#EAE4D8] bg-[#263B32] text-[#FAF8F2]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6B9A2]">
                  Why Choose PsychKeys
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-[#FAF8F2] sm:text-5xl">
                  Thoughtful details at every step of care.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="max-w-lg text-[15px] leading-relaxed text-[#EAE4D8]/80 lg:ml-auto">
                  Every element of the experience — from soft visual calm to
                  real-time conflict prevention on booking slots — reflects the
                  standard of a modern, client-first wellness practice.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#879B83]/30 bg-[#1B2B24]/50 p-7"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#879B83]/45 bg-[#263B32] text-[#A6B9A2]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium text-[#FAF8F2]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#EAE4D8]/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* THERAPISTS (PLACEHOLDERS ONLY — NO FABRICATED CREDENTIALS) */}
        <section
          id="therapists"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <DemoLabel>Approved Profiles Pending</DemoLabel>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.1] text-[#263B32] sm:text-5xl">
                Our Clinicians & Practitioners
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#43594F]">
                For accuracy and ethics, this presentation demo displays
                placeholder cards reserved for PsychKeys Wellness Center&apos;s
                verified practitioner names, qualifications, and council
                registrations.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CLINICIAN_PLACEHOLDERS.map((clinician) => (
              <article
                key={clinician.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D8] bg-white"
              >
                <div className="flex aspect-[4/3] flex-col items-center justify-center border-b border-[#EAE4D8] bg-[#F3EFE7] px-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8CFC0] bg-white text-[#879B83]">
                    <UserRound className="h-9 w-9" aria-hidden />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                    Portrait Placeholder
                  </p>
                  <p className="mt-1 text-xs text-[#43594F]">
                    Clinic-approved photo to be added
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-[26px] font-medium text-[#263B32]">
                    {clinician.displayName}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5F745B]">
                    {clinician.roleTitle}
                  </p>
                  <p className="mt-2 rounded-lg border border-dashed border-[#D8CFC0] bg-[#FAF8F2] px-3 py-1.5 text-[11px] text-[#43594F]">
                    {clinician.registrationPlaceholder}
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#43594F]">
                    {clinician.bio}
                  </p>

                  <div className="mt-5 border-t border-[#EAE4D8] pt-4 text-xs text-[#43594F]">
                    <p>
                      <strong className="font-semibold text-[#263B32]">
                        Focus Area:
                      </strong>{" "}
                      {clinician.specialization}
                    </p>
                    <p className="mt-1">
                      <strong className="font-semibold text-[#263B32]">
                        Languages:
                      </strong>{" "}
                      {clinician.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS (CLEARLY LABELLED DEMO CONTENT) */}
        <section className="border-y border-[#EAE4D8] bg-[#F3EFE7]/75">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <div className="text-center">
              <DemoLabel>Demo Content — Illustrative Sample Only</DemoLabel>
              <h2 className="mt-4 font-serif text-4xl font-medium text-[#263B32] sm:text-5xl">
                Client Reflections Layout
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#43594F]">
                The cards below contain clearly identified placeholder copy so
                you can preview the design before substituting verified,
                consented client testimonials.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {DEMO_TESTIMONIALS.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#EAE4D8] bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                        {item.serviceTag}
                      </span>
                      <span className="rounded-full border border-[#E6D3B3] bg-[#F6EFE2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#785322]">
                        Demo Copy
                      </span>
                    </div>
                    <blockquote className="mt-5 font-serif text-[22px] italic leading-snug text-[#263B32]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-[#EAE4D8] pt-4">
                    <p className="text-sm font-medium text-[#263B32]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5F745B]">
                      {item.context}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ + CALM BOTANICAL CALLOUT */}
        <section
          id="faq"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]">
                Common Questions
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-[#263B32] sm:text-5xl">
                Clarity before your first visit.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#43594F]">
                Questions about how the booking journey, demo payments, or
                configurable services work? Everything is outlined transparently
                here.
              </p>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#EAE4D8] bg-white">
                <Image
                  src="/images/botanical-still-life.jpg"
                  alt="Ceramic vessel with dried eucalyptus beside a linen journal and brass pen"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <div className="rounded-[28px] border border-[#EAE4D8] bg-[#EAE4D8]/65 px-6 py-16 text-center sm:px-12 lg:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5F745B]">
              Begin the Demo Journey
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium leading-[1.1] text-[#263B32] sm:text-5xl">
              Experience the full appointment flow from selection to receipt.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#43594F]">
              Walk through live service selection, calendar availability, form
              validation, simulated payment, downloadable PDF confirmation, and
              admin management.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#263B32] px-8 py-3.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
              >
                <Calendar className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
                Book an Appointment
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-7 py-3.5 text-sm font-medium text-[#263B32] transition-colors hover:bg-[#FAF8F2]"
              >
                Preview Admin Dashboard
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
