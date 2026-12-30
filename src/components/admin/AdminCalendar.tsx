"use client";

import React, { useMemo, useState } from "react";
import { Ban, ChevronLeft, ChevronRight, Unlock } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDisplayDate, formatInr, formatTime12h, toDateKey } from "@/lib/format";
import { AppointmentStatusBadge } from "@/components/ui/Badge";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AdminCalendar() {
  const {
    appointments,
    blockedDates,
    addBlockedDate,
    removeBlockedDate,
    pushToast,
  } = useWellnessStore();

  const today = new Date();
  const [viewMonth, setViewMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(toDateKey(today));
  const [blockReason, setBlockReason] = useState("Unavailable — Admin Block");

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-IN", {
        month: "long",
        year: "numeric",
      }).format(viewMonth),
    [viewMonth]
  );

  const cells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();

    const list: Array<{
      key: string;
      day: number | null;
      count: number;
      blocked?: { id: string; reason: string };
    }> = [];

    for (let i = 0; i < first; i++) {
      list.push({ key: `pad-${i}`, day: null, count: 0 });
    }
    for (let d = 1; d <= days; d++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      const count = appointments.filter(
        (a) => a.appointmentDate === key && a.status !== "cancelled"
      ).length;
      const blk = blockedDates.find((b) => b.date === key);
      list.push({
        key,
        day: d,
        count,
        blocked: blk ? { id: blk.id, reason: blk.reason } : undefined,
      });
    }
    return list;
  }, [appointments, blockedDates, viewMonth]);

  const selectedAppointments = useMemo(
    () =>
      appointments
        .filter((a) => a.appointmentDate === selectedDate)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [appointments, selectedDate]
  );

  const selectedBlocked = blockedDates.find((b) => b.date === selectedDate);

  const handleToggleBlock = () => {
    if (selectedBlocked) {
      removeBlockedDate(selectedBlocked.id);
      pushToast(`Unblocked ${selectedDate}.`, "info");
    } else {
      const res = addBlockedDate(selectedDate, blockReason || "Clinic unavailable");
      if (res.error) {
        pushToast(res.error, "error");
      } else {
        pushToast(`Blocked ${selectedDate} in booking calendar.`, "success");
      }
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 animate-calm-in">
      <div className="rounded-2xl border border-[#EAE4D8] bg-white p-5 sm:p-6 lg:col-span-8">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-medium text-[#263B32]">
            {monthLabel}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setViewMonth(
                  (p) => new Date(p.getFullYear(), p.getMonth() - 1, 1)
                )
              }
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE4D8] bg-[#FAF8F2] text-[#263B32] hover:border-[#879B83]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setViewMonth(
                  (p) => new Date(p.getFullYear(), p.getMonth() + 1, 1)
                )
              }
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE4D8] bg-[#FAF8F2] text-[#263B32] hover:border-[#879B83]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((w) => (
            <div
              key={w}
              className="pb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5F745B]"
            >
              {w}
            </div>
          ))}

          {cells.map((cell) => {
            if (cell.day === null) {
              return <div key={cell.key} className="h-16 sm:h-20" />;
            }
            const active = selectedDate === cell.key;
            return (
              <button
                key={cell.key}
                type="button"
                onClick={() => setSelectedDate(cell.key)}
                className={`flex h-16 flex-col items-start justify-between rounded-xl border p-2 text-left transition-all sm:h-20 ${
                  active
                    ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                    : cell.blocked
                    ? "border-[#E4C7C2] bg-[#FAF2F1] text-[#7A352E]"
                    : "border-[#EAE4D8] bg-[#FAF8F2]/60 text-[#263B32] hover:border-[#879B83]"
                }`}
              >
                <span className="text-xs font-semibold">{cell.day}</span>
                <div className="w-full">
                  {cell.blocked ? (
                    <span className="block truncate rounded bg-[#E4C7C2]/70 px-1 py-0.5 text-[9.5px] font-semibold text-[#7A352E]">
                      Blocked
                    </span>
                  ) : cell.count > 0 ? (
                    <span
                      className={`block truncate rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        active
                          ? "bg-[#879B83]/45 text-[#FAF8F2]"
                          : "bg-[#E9EFE7] text-[#263B32]"
                      }`}
                    >
                      {cell.count} {cell.count === 1 ? "appt" : "appts"}
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Panel */}
      <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6 lg:col-span-4">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
          Selected Date
        </p>
        <h3 className="mt-1 font-serif text-2xl font-medium text-[#263B32]">
          {formatDisplayDate(selectedDate)}
        </h3>

        <div className="mt-4 rounded-xl border border-[#EAE4D8] bg-[#FAF8F2] p-4">
          {selectedBlocked ? (
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#7A352E]">
                Blocked: {selectedBlocked.reason}
              </p>
              <button
                type="button"
                onClick={handleToggleBlock}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
              >
                <Unlock className="h-3.5 w-3.5" />
                Unblock This Date
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <input
                type="text"
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
                placeholder="Reason to block date..."
                className="w-full rounded-lg border border-[#D8CFC0] bg-white px-3 py-1.5 text-xs text-[#263B32]"
              />
              <button
                type="button"
                onClick={handleToggleBlock}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#E4C7C2] bg-[#FAF2F1] px-4 py-2 text-xs font-medium text-[#7A352E] hover:bg-[#F5E4E1]"
              >
                <Ban className="h-3.5 w-3.5" />
                Block Date for Bookings
              </button>
            </div>
          )}
        </div>

        <div className="mt-6">
          <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
            Day Schedule ({selectedAppointments.length})
          </h4>
          {selectedAppointments.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-[#D8CFC0] px-4 py-8 text-center text-xs text-[#5F745B]">
              No appointments on this date.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {selectedAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="rounded-xl border border-[#EAE4D8] bg-[#FAF8F2]/65 p-3.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-[#263B32]">
                      {formatTime12h(apt.startTime)} – {formatTime12h(apt.endTime)}
                    </span>
                    <AppointmentStatusBadge status={apt.status} />
                  </div>
                  <p className="mt-1.5 font-medium text-[#263B32]">
                    {apt.customerName}
                  </p>
                  <p className="mt-0.5 text-[#43594F]">
                    {apt.serviceName} · {formatInr(apt.amountInr)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
