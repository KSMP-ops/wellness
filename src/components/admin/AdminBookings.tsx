"use client";

import React, { useMemo, useState } from "react";
import { Download, Plus, Search, Trash2 } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import {
  formatDisplayDate,
  formatInr,
  formatShortDate,
  formatTime12h,
  toDateKey,
} from "@/lib/format";
import {
  AppointmentStatusBadge,
  PaymentStatusBadge,
} from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import type { Appointment, AppointmentStatus } from "@/lib/types";

export function AdminBookings() {
  const {
    appointments,
    activeServices,
    updateAppointmentStatus,
    deleteAppointment,
    createAppointment,
    pushToast,
  } = useWellnessStore();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | AppointmentStatus>("all");
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  // Manual booking form state
  const [mServiceId, setMServiceId] = useState(activeServices[0]?.id || "");
  const [mDate, setMDate] = useState(toDateKey(new Date()));
  const [mTime, setMTime] = useState("16:30");
  const [mName, setMName] = useState("");
  const [mEmail, setMEmail] = useState("");
  const [mPhone, setMPhone] = useState("+919820000000");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments
      .filter((a) => {
        if (statusFilter !== "all" && a.status !== statusFilter) return false;
        if (!q) return true;
        return (
          a.customerName.toLowerCase().includes(q) ||
          a.customerEmail.toLowerCase().includes(q) ||
          a.serviceName.toLowerCase().includes(q) ||
          a.referenceCode.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [appointments, query, statusFilter]);

  const handleExportCsv = () => {
    const headers = [
      "Reference",
      "Date",
      "Start Time",
      "Service",
      "Duration (min)",
      "Amount (INR)",
      "Client",
      "Email",
      "Phone",
      "Status",
      "Payment Status",
    ];
    const rows = filtered.map((a) => [
      a.referenceCode,
      a.appointmentDate,
      a.startTime,
      `"${a.serviceName.replace(/"/g, '""')}"`,
      a.durationMinutes,
      a.amountInr,
      `"${a.customerName.replace(/"/g, '""')}"`,
      a.customerEmail,
      a.customerPhone,
      a.status,
      a.paymentStatus,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `psychkeys-demo-bookings-${toDateKey(new Date())}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast("Exported bookings list as CSV.", "info");
  };

  const handleCreateManual = (e: React.FormEvent) => {
    e.preventDefault();
    const srv = activeServices.find((s) => s.id === mServiceId) || activeServices[0];
    if (!srv) return;
    const res = createAppointment({
      service: srv,
      appointmentDate: mDate,
      startTime: mTime,
      deliveryMode: srv.deliveryModes[0] || "In-Person",
      customerName: mName || "Walk-In Client (Demo)",
      customerEmail: mEmail || "walkin.demo@example.com",
      customerPhone: mPhone || "+919820000000",
      bookingNote: "Manually added from Demo Admin Dashboard.",
      status: "confirmed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated Desk Entry",
      paymentReference: `DEMO-DESK-${Math.floor(1000 + Math.random() * 8999)}`,
    });
    if (res.error) {
      pushToast(res.error, "error");
      return;
    }
    pushToast(`Created booking ${res.appointment?.referenceCode}.`, "success");
    setMName("");
    setMEmail("");
    setAddOpen(false);
  };

  return (
    <div className="space-y-5 animate-calm-in">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#EAE4D8] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#879B83]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ref, client, service..."
              className="w-full rounded-full border border-[#D8CFC0] bg-[#FAF8F2] py-2 pl-10 pr-4 text-sm text-[#263B32] sm:w-64"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | AppointmentStatus)
            }
            aria-label="Filter bookings by status"
            className="rounded-full border border-[#D8CFC0] bg-[#FAF8F2] px-4 py-2 text-sm text-[#263B32]"
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending_payment">Pending Payment</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#263B32] px-4 py-2 text-xs font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
          >
            <Plus className="h-3.5 w-3.5 text-[#A6B9A2]" />
            Add Demo Booking
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#EAE4D8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#EAE4D8] bg-[#FAF8F2] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
              <tr>
                <th className="px-5 py-3.5">Reference</th>
                <th className="px-5 py-3.5">Client</th>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Date & Time</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4D8]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-[#5F745B]"
                  >
                    No appointments match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((apt) => (
                  <tr
                    key={apt.id}
                    className="transition-colors hover:bg-[#FAF8F2]/60"
                  >
                    <td className="px-5 py-4 font-mono text-xs font-medium text-[#263B32]">
                      {apt.referenceCode}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-[#263B32]">
                        {apt.customerName}
                      </p>
                      <p className="text-xs text-[#5F745B]">{apt.customerEmail}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-[#263B32]">{apt.serviceName}</p>
                      <p className="text-xs text-[#5F745B]">
                        {apt.durationMinutes} min · {apt.deliveryMode}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#263B32]">
                      <p className="font-medium">
                        {formatShortDate(apt.appointmentDate)}
                      </p>
                      <p className="text-[#5F745B]">
                        {formatTime12h(apt.startTime)}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-serif text-lg font-semibold text-[#263B32]">
                      {formatInr(apt.amountInr)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <AppointmentStatusBadge status={apt.status} />
                        <PaymentStatusBadge status={apt.paymentStatus} />
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(apt)}
                        className="rounded-full border border-[#D8CFC0] px-3.5 py-1.5 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.referenceCode ?? ""}
        subtitle={selected ? `${selected.serviceName} · ${selected.customerName}` : ""}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <AppointmentStatusBadge status={selected.status} />
              <PaymentStatusBadge status={selected.paymentStatus} />
            </div>

            <dl className="grid gap-4 rounded-xl border border-[#EAE4D8] bg-white p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.14em] text-[#5F745B]">
                  Date & Time
                </dt>
                <dd className="mt-1 font-medium text-[#263B32]">
                  {formatDisplayDate(selected.appointmentDate)}
                  <br />
                  {formatTime12h(selected.startTime)} –{" "}
                  {formatTime12h(selected.endTime)}
                </dd>
              </div>
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.14em] text-[#5F745B]">
                  Amount & Method
                </dt>
                <dd className="mt-1 font-medium text-[#263B32]">
                  {formatInr(selected.amountInr)} · {selected.paymentMethod}
                </dd>
              </div>
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.14em] text-[#5F745B]">
                  Contact
                </dt>
                <dd className="mt-1 text-[#263B32]">
                  {selected.customerEmail}
                  <br />
                  {selected.customerPhone}
                </dd>
              </div>
              <div>
                <dt className="text-[10.5px] uppercase tracking-[0.14em] text-[#5F745B]">
                  Note
                </dt>
                <dd className="mt-1 text-xs text-[#43594F]">
                  {selected.bookingNote || "None"}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2 border-t border-[#EAE4D8] pt-4">
              {selected.status === "pending_payment" && (
                <button
                  type="button"
                  onClick={() => {
                    updateAppointmentStatus(
                      selected.id,
                      "confirmed",
                      "simulated_paid",
                      "Simulated Marked Paid"
                    );
                    pushToast("Marked paid & confirmed.", "success");
                    setSelected(null);
                  }}
                  className="rounded-full bg-[#263B32] px-4 py-2 text-xs font-medium text-[#FAF8F2]"
                >
                  Mark Paid & Confirm
                </button>
              )}
              {selected.status === "confirmed" && (
                <button
                  type="button"
                  onClick={() => {
                    updateAppointmentStatus(selected.id, "completed");
                    pushToast("Marked appointment completed.", "success");
                    setSelected(null);
                  }}
                  className="rounded-full bg-[#263B32] px-4 py-2 text-xs font-medium text-[#FAF8F2]"
                >
                  Mark Completed
                </button>
              )}
              {selected.status !== "cancelled" && (
                <button
                  type="button"
                  onClick={() => {
                    updateAppointmentStatus(selected.id, "cancelled");
                    pushToast("Appointment cancelled; slot reopened.", "info");
                    setSelected(null);
                  }}
                  className="rounded-full border border-[#E4C7C2] bg-[#FAF2F1] px-4 py-2 text-xs font-medium text-[#7A352E]"
                >
                  Cancel Booking
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  deleteAppointment(selected.id);
                  pushToast("Demo record removed.", "info");
                  setSelected(null);
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] px-4 py-2 text-xs font-medium text-[#43594F] hover:text-[#7A352E]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Manual Demo Booking Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Manual Demo Booking"
        subtitle="Creates a sample record directly on the calendar."
      >
        <form onSubmit={handleCreateManual} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Service
            </label>
            <select
              value={mServiceId}
              onChange={(e) => setMServiceId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            >
              {activeServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {formatInr(s.priceInr)} ({s.durationMinutes} min)
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Date
              </label>
              <input
                type="date"
                required
                value={mDate}
                onChange={(e) => setMDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2 text-sm text-[#263B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Start Time
              </label>
              <input
                type="time"
                required
                value={mTime}
                onChange={(e) => setMTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2 text-sm text-[#263B32]"
              />
            </div>
          </div>
          <input
            type="text"
            value={mName}
            onChange={(e) => setMName(e.target.value)}
            placeholder="Client full name (Demo)"
            className="w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="email"
              value={mEmail}
              onChange={(e) => setMEmail(e.target.value)}
              placeholder="client@example.com"
              className="w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            />
            <input
              type="tel"
              value={mPhone}
              onChange={(e) => setMPhone(e.target.value)}
              placeholder="+919820000000"
              className="w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="rounded-full border border-[#D8CFC0] px-5 py-2 text-xs font-medium text-[#263B32]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#263B32] px-6 py-2 text-xs font-medium text-[#FAF8F2]"
            >
              Save Booking
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
