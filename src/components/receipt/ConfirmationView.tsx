"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Printer,
  ArrowLeft,
  Calendar,
  ShieldAlert,
} from "lucide-react";
import {
  AppointmentStatusBadge,
  PaymentStatusBadge,
} from "@/components/ui/Badge";
import { DownloadReceiptButton } from "@/components/receipt/DownloadReceiptButton";
import { useWellnessStore } from "@/lib/store/wellness-store";
import {
  formatDisplayDate,
  formatDurationLong,
  formatInr,
  formatTime12h,
} from "@/lib/format";

export function ConfirmationView() {
  const params = useParams<{ ref: string }>();
  const refCode = decodeURIComponent(params?.ref || "");
  const { hydrated, findAppointmentByRef } = useWellnessStore();

  const appointment = findAppointmentByRef(refCode);

  if (!hydrated) {
    return (
      <div className="h-96 animate-pulse rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]" />
    );
  }

  if (!appointment) {
    return (
      <div className="rounded-3xl border border-[#EAE4D8] bg-white p-10 text-center">
        <h1 className="font-serif text-3xl text-[#263B32]">
          Appointment reference not found
        </h1>
        <p className="mt-3 text-sm text-[#43594F]">
          We couldn&apos;t locate reference{" "}
          <strong className="text-[#263B32]">{refCode}</strong> in this
          browser&apos;s demo records.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/book"
            className="rounded-full bg-[#263B32] px-6 py-3 text-sm font-medium text-[#FAF8F2]"
          >
            Book a New Appointment
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#D8CFC0] px-6 py-3 text-sm font-medium text-[#263B32]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-calm-in">
      <div className="print-receipt-card overflow-hidden rounded-[28px] border border-[#EAE4D8] bg-white shadow-[0_18px_50px_-28px_rgba(38,59,50,0.22)]">
        <div className="bg-[#263B32] px-6 py-10 text-center text-[#FAF8F2] sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#879B83]/50 bg-[#1B2B24] text-[#A6B9A2]">
            {appointment.status === "pending_payment" ? (
              <Clock className="h-7 w-7" />
            ) : (
              <CheckCircle2 className="h-7 w-7" />
            )}
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6B9A2]">
            {appointment.status === "pending_payment"
              ? "Slot Held — Payment Pending (Demo)"
              : "Demo Appointment Confirmed"}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
            {appointment.status === "pending_payment"
              ? "Your session slot is reserved."
              : "We look forward to welcoming you."}
          </h1>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#879B83]/40 bg-[#1B2B24]/60 px-4 py-1.5 text-xs tracking-widest text-[#EAE4D8]">
            REF: <strong className="text-white">{appointment.referenceCode}</strong>
          </p>
        </div>

        <div className="flex items-start gap-3 border-b border-[#E6D3B3] bg-[#F6EFE2] px-6 py-3.5 text-xs text-[#6E4B1E] sm:px-10">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6327]" />
          <span>
            <strong>Interactive Demo Confirmation:</strong> No real payment was
            charged and no live clinic slot was modified. This receipt is
            generated strictly for client presentation.
          </span>
        </div>

        <div className="space-y-6 px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE4D8] pb-5">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                Service Booked
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-[#263B32]">
                {appointment.serviceName}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <AppointmentStatusBadge status={appointment.status} />
              <PaymentStatusBadge status={appointment.paymentStatus} />
            </div>
          </div>

          <dl className="grid gap-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Date
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {formatDisplayDate(appointment.appointmentDate)}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Time Slot
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {formatTime12h(appointment.startTime)} –{" "}
                {formatTime12h(appointment.endTime)} (IST)
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Duration & Format
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {formatDurationLong(appointment.durationMinutes)} ·{" "}
                {appointment.deliveryMode}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Payment Method & Ref
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {appointment.paymentMethod}
                {appointment.paymentReference
                  ? ` (${appointment.paymentReference})`
                  : ""}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Customer Name
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {appointment.customerName}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Contact Details
              </dt>
              <dd className="mt-1 font-medium text-[#263B32]">
                {appointment.customerEmail}
                <span className="block text-xs font-normal text-[#43594F]">
                  {appointment.customerPhone}
                </span>
              </dd>
            </div>
          </dl>

          {appointment.bookingNote && (
            <div className="rounded-xl border border-[#EAE4D8] bg-[#FAF8F2] p-4 text-sm text-[#43594F]">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                Booking Note
              </p>
              <p className="mt-1">{appointment.bookingNote}</p>
            </div>
          )}

          <div className="flex items-baseline justify-between rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]/75 px-6 py-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
              Total Amount (Demo)
            </span>
            <span className="font-serif text-3xl font-semibold text-[#263B32]">
              {formatInr(appointment.amountInr)}
            </span>
          </div>
        </div>
      </div>

      <div className="no-print flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <DownloadReceiptButton appointment={appointment} />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-5 py-3 text-sm font-medium text-[#263B32] transition-colors hover:bg-[#F3EFE7]"
          >
            <Printer className="h-4 w-4 text-[#5F745B]" />
            Print Receipt
          </button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-3 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Homepage
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-medium text-[#5F745B] underline decoration-[#879B83] underline-offset-4 hover:text-[#263B32]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book Another
          </Link>
        </div>
      </div>
    </div>
  );
}
