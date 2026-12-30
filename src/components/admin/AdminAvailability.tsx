"use client";

import React, { useState } from "react";
import { Ban, Check, Trash2 } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDisplayDate, toDateKey } from "@/lib/format";
import { blockedDateSchema } from "@/lib/validation";
import type { ClinicSettings } from "@/lib/types";

const DAY_LABELS = [
  { id: 0, short: "Sun" },
  { id: 1, short: "Mon" },
  { id: 2, short: "Tue" },
  { id: 3, short: "Wed" },
  { id: 4, short: "Thu" },
  { id: 5, short: "Fri" },
  { id: 6, short: "Sat" },
];

export function AdminAvailability() {
  const {
    settings,
    updateSettings,
    blockedDates,
    addBlockedDate,
    removeBlockedDate,
    pushToast,
  } = useWellnessStore();

  const [draft, setDraft] = useState<ClinicSettings>(settings);
  const [blockDate, setBlockDate] = useState(toDateKey(new Date()));
  const [blockReason, setBlockReason] = useState("");
  const [blockError, setBlockError] = useState("");

  const toggleDay = (dayId: number) => {
    setDraft((prev) => {
      const exists = prev.workingDays.includes(dayId);
      const next = exists
        ? prev.workingDays.filter((d) => d !== dayId)
        : [...prev.workingDays, dayId].sort((a, b) => a - b);
      return { ...prev, workingDays: next };
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.workingDays.length === 0) {
      pushToast("Select at least one working day.", "error");
      return;
    }
    if (draft.openingTime >= draft.closingTime) {
      pushToast("Closing time must be later than opening time.", "error");
      return;
    }
    updateSettings(draft);
    pushToast("Clinic availability settings updated live.", "success");
  };

  const handleBlockDate = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = blockedDateSchema.safeParse({
      date: blockDate,
      reason: blockReason,
    });
    if (!parsed.success) {
      setBlockError(parsed.error.issues[0]?.message || "Enter valid date and reason.");
      return;
    }
    const res = addBlockedDate(parsed.data.date, parsed.data.reason);
    if (res.error) {
      setBlockError(res.error);
      return;
    }
    setBlockError("");
    setBlockReason("");
    pushToast(`Blocked ${parsed.data.date} from online bookings.`, "success");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 animate-calm-in">
      {/* Working Hours & Slot Rules */}
      <form
        onSubmit={handleSaveSettings}
        className="space-y-6 rounded-2xl border border-[#EAE4D8] bg-white p-6 lg:col-span-7"
      >
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#263B32]">
            Clinic Hours & Slot Rules
          </h2>
          <p className="mt-1 text-xs text-[#43594F]">
            Controls which days and time intervals appear in the customer
            booking calendar.
          </p>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
            Working Days
          </span>
          <div className="mt-3 flex flex-wrap gap-2">
            {DAY_LABELS.map((day) => {
              const active = draft.workingDays.includes(day.id);
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => toggleDay(day.id)}
                  className={`flex h-10 w-12 items-center justify-center rounded-xl border text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                      : "border-[#D8CFC0] bg-[#FAF8F2] text-[#5F745B]"
                  }`}
                >
                  {day.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Opening Time
            </label>
            <input
              type="time"
              value={draft.openingTime}
              onChange={(e) =>
                setDraft((p) => ({ ...p, openingTime: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-4 py-2.5 text-sm text-[#263B32]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Closing Time
            </label>
            <input
              type="time"
              value={draft.closingTime}
              onChange={(e) =>
                setDraft((p) => ({ ...p, closingTime: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-4 py-2.5 text-sm text-[#263B32]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Slot Interval
            </label>
            <select
              value={draft.slotIntervalMinutes}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  slotIntervalMinutes: Number(e.target.value) as 15 | 30 | 45 | 60,
                }))
              }
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-3 py-2.5 text-sm text-[#263B32]"
            >
              <option value={15}>15 min</option>
              <option value={30}>30 min</option>
              <option value={45}>45 min</option>
              <option value={60}>60 min</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Buffer (Min)
            </label>
            <input
              type="number"
              min={0}
              max={60}
              step={5}
              value={draft.bufferMinutes}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  bufferMinutes: Number(e.target.value),
                }))
              }
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-3 py-2.5 text-sm text-[#263B32]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Advance Window
            </label>
            <input
              type="number"
              min={7}
              max={180}
              value={draft.maxAdvanceDays}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  maxAdvanceDays: Number(e.target.value),
                }))
              }
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-3 py-2.5 text-sm text-[#263B32]"
            />
            <span className="mt-1 block text-[10.5px] text-[#5F745B]">
              Days ahead
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-6 py-3 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
        >
          <Check className="h-4 w-4 text-[#A6B9A2]" />
          Save Availability Settings
        </button>
      </form>

      {/* Block Unavailable Dates */}
      <div className="space-y-5 rounded-2xl border border-[#EAE4D8] bg-white p-6 lg:col-span-5">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#263B32]">
            Block Unavailable Dates
          </h2>
          <p className="mt-1 text-xs text-[#43594F]">
            Prevent bookings on holidays, team retreats, or studio maintenance
            days.
          </p>
        </div>

        <form onSubmit={handleBlockDate} className="space-y-3 rounded-xl border border-[#EAE4D8] bg-[#FAF8F2] p-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Select Date
            </label>
            <input
              type="date"
              required
              value={blockDate}
              onChange={(e) => setBlockDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D8CFC0] bg-white px-3 py-2 text-sm text-[#263B32]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Reason
            </label>
            <input
              type="text"
              required
              value={blockReason}
              onChange={(e) => setBlockReason(e.target.value)}
              placeholder="e.g. Public Holiday"
              className="mt-1 w-full rounded-lg border border-[#D8CFC0] bg-white px-3 py-2 text-sm text-[#263B32]"
            />
          </div>
          {blockError && (
            <p className="text-xs text-[#7A352E]">{blockError}</p>
          )}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#263B32] px-4 py-2.5 text-xs font-medium text-[#FAF8F2]"
          >
            <Ban className="h-3.5 w-3.5 text-[#A6B9A2]" />
            Block Date
          </button>
        </form>

        <div className="space-y-2.5">
          {blockedDates.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#D8CFC0] px-4 py-6 text-center text-xs text-[#5F745B]">
              No dates are currently blocked.
            </p>
          ) : (
            blockedDates.map((blk) => (
              <div
                key={blk.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E4C7C2]/80 bg-[#FAF2F1]/70 px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-[#7A352E]">
                    {formatDisplayDate(blk.date)}
                  </p>
                  <p className="mt-0.5 text-[#7A352E]/85">{blk.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeBlockedDate(blk.id);
                    pushToast(`Removed block for ${blk.date}.`, "info");
                  }}
                  aria-label={`Unblock ${blk.date}`}
                  className="rounded-full p-1.5 text-[#7A352E] hover:bg-[#E4C7C2]/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
