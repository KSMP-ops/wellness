"use client";

import React from "react";
import { Download } from "lucide-react";
import { jsPDF } from "jspdf";
import {
  formatDisplayDate,
  formatDurationLong,
  formatTime12h,
} from "@/lib/format";
import type { Appointment } from "@/lib/types";

export function DownloadReceiptButton({
  appointment,
}: {
  appointment: Appointment;
}) {
  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const w = doc.internal.pageSize.getWidth();

    // Warm ivory header band
    doc.setFillColor(38, 59, 50); // #263B32 Deep Forest
    doc.rect(0, 0, w, 120, "F");

    doc.setTextColor(250, 248, 242);
    doc.setFont("times", "bold");
    doc.setFontSize(26);
    doc.text("PsychKeys Wellness Center", 48, 58);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(198, 214, 198);
    doc.text("APPOINTMENT RECEIPT — INTERACTIVE DEMO ONLY", 48, 80);

    // Demo notice ribbon
    doc.setFillColor(246, 239, 226);
    doc.setDrawColor(230, 211, 179);
    doc.roundedRect(48, 144, w - 96, 42, 6, 6, "FD");
    doc.setTextColor(110, 75, 30);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text(
      "DEMO RECEIPT — NOT A REAL FINANCIAL TRANSACTION OR TAX INVOICE",
      64,
      169
    );

    // Reference & Status
    doc.setTextColor(38, 59, 50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("REFERENCE NUMBER", 48, 220);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(appointment.referenceCode, 48, 242);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("PAYMENT STATUS", w - 210, 220);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    const payLabel =
      appointment.paymentStatus === "simulated_paid"
        ? "Simulated Paid (Demo)"
        : appointment.paymentStatus === "razorpay_test_paid"
        ? "Razorpay Test Paid"
        : "Pending Payment";
    doc.text(payLabel, w - 210, 242);

    // Divider
    doc.setDrawColor(234, 228, 216);
    doc.line(48, 265, w - 48, 265);

    const rows: Array<[string, string]> = [
      ["Service", appointment.serviceName],
      ["Duration", formatDurationLong(appointment.durationMinutes)],
      ["Format", appointment.deliveryMode],
      ["Appointment Date", formatDisplayDate(appointment.appointmentDate)],
      [
        "Time Slot",
        `${formatTime12h(appointment.startTime)} - ${formatTime12h(
          appointment.endTime
        )} (IST)`,
      ],
      ["Client Name", appointment.customerName],
      ["Email", appointment.customerEmail],
      ["Mobile", appointment.customerPhone],
      ["Payment Method", appointment.paymentMethod],
      ["Payment Ref", appointment.paymentReference || "Pending"],
      [
        "Booking Note",
        appointment.bookingNote || "None provided",
      ],
    ];

    let y = 300;
    for (const [label, value] of rows) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(95, 116, 91);
      doc.text(label, 48, y);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(38, 59, 50);
      const wrapped = doc.splitTextToSize(value, w - 260);
      doc.text(wrapped, 200, y);
      y += Math.max(24, wrapped.length * 14 + 10);
    }

    // Total box
    doc.setFillColor(243, 239, 231);
    doc.roundedRect(48, y + 12, w - 96, 56, 8, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(95, 116, 91);
    doc.text("TOTAL AMOUNT (DEMO)", 68, y + 44);

    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.setTextColor(38, 59, 50);
    doc.text(
      `INR ${appointment.amountInr.toLocaleString("en-IN")}`,
      w - 68,
      y + 46,
      { align: "right" }
    );

    // Footer
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(115, 125, 120);
    doc.text(
      "PsychKeys Wellness Center — Placeholder address & contact details pending approval.",
      48,
      770
    );
    doc.text(
      `Generated ${new Date().toLocaleString("en-IN")} | Interactive Presentation Demo`,
      48,
      786
    );

    doc.save(`PsychKeys-Demo-Receipt-${appointment.referenceCode}.pdf`);
  };

  return (
    <button
      type="button"
      onClick={handleDownloadPdf}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263B32] px-6 py-3 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24]"
    >
      <Download className="h-4 w-4 text-[#A6B9A2]" aria-hidden />
      Download Demo Receipt (PDF)
    </button>
  );
}
