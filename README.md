# PsychKeys Wellness Center — Interactive Appointment Booking Demo

A calm, premium wellness website and integrated appointment booking platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and a **Supabase-ready PostgreSQL schema**.

## Features Included

- **Homepage (`/`)**: Editorial hero, bespoke wellness photography, PsychKeys SVG emblem, About, Featured Services, Why Choose Us, Clinician placeholder profiles, clearly labelled Demo Testimonials, accessible FAQ accordion, and Footer with contact placeholders.
- **Services Catalog (`/services`)**: All 9 PsychKeys services with configurable INR pricing & durations, category filters, search, sorting, detail modal, and direct booking deep-links.
- **6-Step Booking Flow (`/book`)**: Continuous experience with progress indicator, interactive calendar (respects clinic hours, blocked dates, and duration buffers), disabled/unselectable booked slots, Zod-validated customer form, review step, and sticky summary.
- **Checkout & Payments**: Supports **Razorpay TEST MODE** when `rzp_test_` credentials are supplied via `/api/payments/razorpay/order` and `/api/payments/razorpay/verify` (live `rzp_live_` keys are explicitly blocked). Falls back gracefully to a clearly labelled **Simulated Demo Payment** flow (UPI / Card / Net Banking + Pending Payment option).
- **Confirmation & PDF Receipt (`/confirmation/[ref]`)**: Unique booking reference, payment status badges, printable view, and client-side downloadable PDF demo receipt (`jsPDF`).
- **Protected Demo Admin Dashboard (`/admin`)**:
  - Demo login: `demo@psychkeys.example` / `PsychKeysDemo2026`
  - Overview KPIs + 7-day SVG appointment bar chart
  - Interactive Calendar with one-click date blocking/unblocking
  - Searchable/filterable Bookings table, status actions, manual demo entry, CSV export
  - Service & Pricing Management (changes update live on `/services` & `/book`)
  - Clinic hours, slot interval, buffer, and Blocked Dates management

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Connecting Supabase & Razorpay TEST MODE

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Test keys ONLY — live keys are rejected in demo mode
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

Apply the database schema and seed data inside `supabase/migrations/0001_initial_schema.sql` and `supabase/seed.sql`.

## Important Demo Notice

All clinician cards, testimonials, clinic contact details, bookings, and payment confirmations in this repository are **illustrative demo placeholders**. No real financial transactions occur.
