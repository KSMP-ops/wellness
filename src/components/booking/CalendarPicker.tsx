"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  countAvailableSlots,
  isDateBeyondWindow,
  isDateBlocked,
  isDatePast,
  isDateWorkingDay,
} from "@/lib/availability";
import { parseDateKey, toDateKey } from "@/lib/format";
import type { Appointment, BlockedDate, ClinicSettings } from "@/lib/types";

interface CalendarPickerProps {
  selectedDate: string;
  onSelectDate: (dateKey: string) => void;
  durationMinutes: number;
  settings: ClinicSettings;
  appointments: Appointment[];
  blockedDates: BlockedDate[];
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarPicker({
  selectedDate,
  onSelectDate,
  durationMinutes,
  settings,
  appointments,
  blockedDates,
}: CalendarPickerProps) {
  const initialDate = selectedDate ? parseDateKey(selectedDate) : new Date();
  const [viewMonth, setViewMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );

  const today = new Date();
  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoPrev =
    viewMonth.getFullYear() > currentMonthStart.getFullYear() ||
    (viewMonth.getFullYear() === currentMonthStart.getFullYear() &&
      viewMonth.getMonth() > currentMonthStart.getMonth());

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
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const list: Array<{
      key: string;
      day: number | null;
      availableCount: number;
      disabled: boolean;
      blockedReason?: string;
      isNonWorking?: boolean;
      isToday?: boolean;
    }> = [];

    for (let i = 0; i < firstWeekday; i++) {
      list.push({
        key: `pad-${i}`,
        day: null,
        availableCount: 0,
        disabled: true,
      });
    }

    const todayKey = toDateKey(new Date());

    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      const past = isDatePast(dateKey);
      const beyond = isDateBeyondWindow(dateKey, settings);
      const blocked = isDateBlocked(dateKey, blockedDates);
      const working = isDateWorkingDay(dateKey, settings);

      const availableCount =
        past || beyond || blocked || !working
          ? 0
          : countAvailableSlots({
              dateKey,
              durationMinutes,
              settings,
              appointments,
              blockedDates,
            });

      list.push({
        key: dateKey,
        day: d,
        availableCount,
        disabled: past || beyond || Boolean(blocked) || !working || availableCount === 0,
        blockedReason: blocked?.reason,
        isNonWorking: !working,
        isToday: dateKey === todayKey,
      });
    }

    return list;
  }, [appointments, blockedDates, durationMinutes, settings, viewMonth]);

  return (
    <div className="rounded-2xl border border-[#EAE4D8] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-2xl font-medium text-[#263B32]">
          {monthLabel}
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() =>
              setViewMonth(
                (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
              )
            }
            aria-label="Previous month"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE4D8] bg-[#FAF8F2] text-[#263B32] transition-colors hover:border-[#879B83] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setViewMonth(
                (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
              )
            }
            aria-label="Next month"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE4D8] bg-[#FAF8F2] text-[#263B32] transition-colors hover:border-[#879B83]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F745B]"
          >
            {day}
          </div>
        ))}

        {cells.map((cell) => {
          if (cell.day === null) {
            return <div key={cell.key} className="h-12 sm:h-14" />;
          }

          const isSelected = selectedDate === cell.key;
          const title = cell.blockedReason
            ? `Unavailable: ${cell.blockedReason}`
            : cell.isNonWorking
            ? "Clinic closed"
            : cell.availableCount > 0
            ? `${cell.availableCount} slots open`
            : "Unavailable";

          return (
            <button
              key={cell.key}
              type="button"
              disabled={cell.disabled}
              onClick={() => onSelectDate(cell.key)}
              title={title}
              aria-label={`${cell.key}, ${title}`}
              className={`relative flex h-12 flex-col items-center justify-center rounded-xl border text-sm transition-all sm:h-14 ${
                isSelected
                  ? "border-[#263B32] bg-[#263B32] font-semibold text-[#FAF8F2] shadow-sm"
                  : cell.disabled
                  ? cell.blockedReason
                    ? "cursor-not-allowed border-[#E4C7C2]/70 bg-[#FAF2F1] text-[#9E6B64] line-through"
                    : "cursor-not-allowed border-transparent bg-transparent text-[#263B32]/28"
                  : "border-[#EAE4D8] bg-[#FAF8F2]/65 font-medium text-[#263B32] hover:border-[#879B83] hover:bg-[#E9EFE7]/70"
              }`}
            >
              <span>{cell.day}</span>
              {!cell.disabled && !isSelected && (
                <span
                  className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#879B83]"
                  aria-hidden
                />
              )}
              {cell.isToday && !isSelected && (
                <span
                  className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#263B32]/50"
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EAE4D8] pt-4 text-xs text-[#43594F]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#879B83]" aria-hidden />
          Slots Available
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#263B32]" aria-hidden />
          Selected Date
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-sm border border-[#E4C7C2] bg-[#FAF2F1]"
            aria-hidden
          />
          Blocked / Unavailable
        </span>
      </div>
    </div>
  );
}
