"use client";

import React, { useMemo } from "react";
import {
  CalendarCheck2,
  CalendarClock,
  CheckCircle2,
  Clock,
  IndianRupee,
  ArrowRight,
} from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import {
  addDays,
  formatInr,
  formatShortDate,
  formatTime12h,
  toDateKey,
} from "@/lib/format";
import {
  AppointmentStatusBadge,
  PaymentStatusBadge,
} from "@/components/ui/Badge";

export function AdminOverview({
  onNavigate,
}: {
  onNavigate: (tab: "bookings" | "calendar" | "services" | "availability") => void;
}) {
  const { appointments, services, blockedDates } = useWellnessStore();
  const todayKey = toDateKey(new Date());

  const metrics = useMemo(() => {
    const total = appointments.length;
    const todays = appointments.filter(
      (a) => a.appointmentDate === todayKey && a.status !== "cancelled"
    ).length;
    const confirmed = appointments.filter((a) => a.status === "confirmed").length;
    const pendingPayments = appointments.filter(
      (a) => a.paymentStatus === "pending" && a.status !== "cancelled"
    ).length;
    const demoRevenue = appointments
      .filter(
        (a) =>
          (a.paymentStatus === "simulated_paid" ||
            a.paymentStatus === "razorpay_test_paid") &&
          a.status !== "cancelled"
      )
      .reduce((acc, a) => acc + a.amountInr, 0);

    return { total, todays, confirmed, pendingPayments, demoRevenue };
  }, [appointments, todayKey]);

  // 7-day rolling schedule bar data
  const weekSeries = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(today, i - 1);
      const key = toDateKey(date);
      const count = appointments.filter(
        (a) => a.appointmentDate === key && a.status !== "cancelled"
      ).length;
      const dayLabel = new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
      }).format(date);
      return {
        key,
        label: i === 1 ? "Today" : dayLabel,
        count,
        isToday: i === 1,
      };
    });
  }, [appointments]);

  const maxCount = Math.max(2, ...weekSeries.map((d) => d.count));

  const upcoming = useMemo(
    () =>
      appointments
        .filter((a) => a.appointmentDate >= todayKey && a.status !== "cancelled")
        .sort((a, b) =>
          `${a.appointmentDate} ${a.startTime}`.localeCompare(
            `${b.appointmentDate} ${b.startTime}`
          )
        )
        .slice(0, 5),
    [appointments, todayKey]
  );

  const kpis = [
    {
      label: "Total Appointments",
      value: String(metrics.total),
      icon: CalendarCheck2,
      hint: `${services.filter((s) => s.isActive).length} active services`,
    },
    {
      label: "Today's Appointments",
      value: String(metrics.todays),
      icon: CalendarClock,
      hint: formatShortDate(todayKey),
    },
    {
      label: "Confirmed Bookings",
      value: String(metrics.confirmed),
      icon: CheckCircle2,
      hint: "Ready for session",
    },
    {
      label: "Pending Payments",
      value: String(metrics.pendingPayments),
      icon: Clock,
      hint: "Awaiting confirmation",
      warn: metrics.pendingPayments > 0,
    },
  ];

  return (
    <div className="space-y-6 animate-calm-in">
      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#EAE4D8] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                  {kpi.label}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                    kpi.warn
                      ? "border-[#E6D3B3] bg-[#F6EFE2] text-[#8F6327]"
                      : "border-[#EAE4D8] bg-[#FAF8F2] text-[#263B32]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-4 font-serif text-4xl font-semibold text-[#263B32]">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#43594F]">{kpi.hint}</p>
            </div>
          );
        })}
      </div>

      {/* Revenue Highlight + 7-day SVG Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#263B32]">
                7-Day Appointment Load
              </h2>
              <p className="text-xs text-[#43594F]">
                Rolling sample schedule centered around today
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("calendar")}
              className="text-xs font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4"
            >
              Open Calendar
            </button>
          </div>

          <div className="mt-8 grid grid-cols-7 items-end gap-3 h-44">
            {weekSeries.map((day) => {
              const heightPct = Math.max(8, Math.round((day.count / maxCount) * 100));
              return (
                <div
                  key={day.key}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-semibold text-[#263B32]">
                    {day.count}
                  </span>
                  <div className="relative flex h-32 w-full max-w-[44px] items-end rounded-xl bg-[#F3EFE7] p-1">
                    <div
                      style={{ height: `${day.count === 0 ? 6 : heightPct}%` }}
                      className={`w-full rounded-lg transition-all duration-300 ${
                        day.isToday
                          ? "bg-[#263B32]"
                          : day.count > 0
                          ? "bg-[#879B83]"
                          : "bg-[#EAE4D8]"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      day.isToday ? "font-semibold text-[#263B32]" : "text-[#5F745B]"
                    }`}
                  >
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#EAE4D8] bg-[#263B32] p-6 text-[#FAF8F2] lg:col-span-5">
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#879B83]/45 bg-[#1B2B24] text-[#A6B9A2]">
              <IndianRupee className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A6B9A2]">
              Demo Collected Value (Simulated)
            </p>
            <p className="mt-2 font-serif text-5xl font-semibold text-[#FAF8F2]">
              {formatInr(metrics.demoRevenue)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#EAE4D8]/75">
              Totals simulated/test paid bookings only. No real funds are
              collected in this demo environment.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#879B83]/30 pt-5 text-xs">
            <div>
              <span className="block text-[#A6B9A2]">Blocked Dates</span>
              <span className="mt-0.5 block font-serif text-2xl font-medium">
                {blockedDates.length}
              </span>
            </div>
            <div>
              <span className="block text-[#A6B9A2]">Active Services</span>
              <span className="mt-0.5 block font-serif text-2xl font-medium">
                {services.filter((s) => s.isActive).length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE4D8] pb-4">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#263B32]">
              Upcoming Appointments
            </h2>
            <p className="text-xs text-[#43594F]">
              Next scheduled demo sessions across all services
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("bookings")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] px-4 py-1.5 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {upcoming.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#5F745B]">
            No upcoming appointments scheduled.
          </p>
        ) : (
          <div className="divide-y divide-[#EAE4D8]">
            {upcoming.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#263B32]">
                      {apt.customerName}
                    </span>
                    <span className="text-xs text-[#5F745B]">·</span>
                    <span className="text-xs font-medium text-[#43594F]">
                      {apt.serviceName}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5F745B]">
                    {formatShortDate(apt.appointmentDate)} ·{" "}
                    {formatTime12h(apt.startTime)} – {formatTime12h(apt.endTime)} ·{" "}
                    {apt.deliveryMode} · Ref {apt.referenceCode}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-serif text-lg font-semibold text-[#263B32]">
                    {formatInr(apt.amountInr)}
                  </span>
                  <AppointmentStatusBadge status={apt.status} />
                  <PaymentStatusBadge status={apt.paymentStatus} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
