import React from "react";
import type { AppointmentStatus, PaymentStatus } from "@/lib/types";

export function AppointmentStatusBadge({
  status,
}: {
  status: AppointmentStatus;
}) {
  const styles: Record<AppointmentStatus, string> = {
    confirmed: "bg-[#E9EFE7] text-[#263B32] border-[#C9D6C6]",
    pending_payment: "bg-[#F6EFE2] text-[#785322] border-[#E6D3B3]",
    completed: "bg-[#EAE4D8] text-[#263B32] border-[#D8CFC0]",
    cancelled: "bg-[#F5E9E7] text-[#7A352E] border-[#E4C7C2]",
  };
  const labels: Record<AppointmentStatus, string> = {
    confirmed: "Confirmed",
    pending_payment: "Pending Payment",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const styles: Record<PaymentStatus, string> = {
    simulated_paid: "bg-[#E9EFE7] text-[#263B32] border-[#C9D6C6]",
    razorpay_test_paid: "bg-[#E6EFEF] text-[#1F4240] border-[#BCD4D3]",
    pending: "bg-[#F6EFE2] text-[#785322] border-[#E6D3B3]",
    failed: "bg-[#F5E9E7] text-[#7A352E] border-[#E4C7C2]",
    refunded: "bg-[#EFECE6] text-[#575148] border-[#DBD4C9]",
  };
  const labels: Record<PaymentStatus, string> = {
    simulated_paid: "Simulated Paid (Demo)",
    razorpay_test_paid: "Razorpay Test Paid",
    pending: "Payment Pending",
    failed: "Failed",
    refunded: "Refunded (Demo)",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export function DemoLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-[#F3EFE7] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#879B83]" aria-hidden />
      {children}
    </span>
  );
}
