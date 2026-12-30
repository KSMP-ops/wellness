import {
  formatTime12h,
  minutesToTime,
  parseDateKey,
  timeToMinutes,
  toDateKey,
} from "./format";
import type {
  Appointment,
  BlockedDate,
  ClinicSettings,
  TimeSlotOption,
} from "./types";

export function isDateBlocked(
  dateKey: string,
  blockedDates: BlockedDate[]
): BlockedDate | undefined {
  return blockedDates.find((b) => b.date === dateKey);
}

export function isDateWorkingDay(
  dateKey: string,
  settings: ClinicSettings
): boolean {
  const date = parseDateKey(dateKey);
  return settings.workingDays.includes(date.getDay());
}

export function isDatePast(dateKey: string): boolean {
  const todayKey = toDateKey(new Date());
  return dateKey < todayKey;
}

export function isDateBeyondWindow(
  dateKey: string,
  settings: ClinicSettings
): boolean {
  const target = parseDateKey(dateKey);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.floor(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diffDays > settings.maxAdvanceDays;
}

export function generateTimeSlotsForDate(params: {
  dateKey: string;
  durationMinutes: number;
  settings: ClinicSettings;
  appointments: Appointment[];
  blockedDates: BlockedDate[];
}): TimeSlotOption[] {
  const { dateKey, durationMinutes, settings, appointments, blockedDates } =
    params;

  if (
    isDatePast(dateKey) ||
    !isDateWorkingDay(dateKey, settings) ||
    isDateBlocked(dateKey, blockedDates) ||
    isDateBeyondWindow(dateKey, settings)
  ) {
    return [];
  }

  const openMin = timeToMinutes(settings.openingTime);
  const closeMin = timeToMinutes(settings.closingTime);
  const interval = settings.slotIntervalMinutes;
  const buffer = settings.bufferMinutes;

  const activeBookings = appointments.filter(
    (apt) =>
      apt.appointmentDate === dateKey && apt.status !== "cancelled"
  );

  const now = new Date();
  const isToday = dateKey === toDateKey(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + 30; // 30-min lead time

  const slots: TimeSlotOption[] = [];

  for (let start = openMin; start + durationMinutes <= closeMin; start += interval) {
    const end = start + durationMinutes;
    const startTime = minutesToTime(start);
    const endTime = minutesToTime(end);

    let available = true;
    let reason: TimeSlotOption["reason"];

    if (isToday && start < nowMinutes) {
      available = false;
      reason = "past";
    }

    if (available) {
      const overlaps = activeBookings.some((booking) => {
        const bStart = timeToMinutes(booking.startTime);
        const bEnd = timeToMinutes(booking.endTime);
        // Check overlap including clinic turnaround buffer
        return start < bEnd + buffer && end + buffer > bStart;
      });
      if (overlaps) {
        available = false;
        reason = "booked";
      }
    }

    slots.push({
      startTime,
      endTime,
      label: formatTime12h(startTime),
      endLabel: formatTime12h(endTime),
      available,
      reason,
    });
  }

  return slots;
}

export function countAvailableSlots(params: {
  dateKey: string;
  durationMinutes: number;
  settings: ClinicSettings;
  appointments: Appointment[];
  blockedDates: BlockedDate[];
}): number {
  return generateTimeSlotsForDate(params).filter((s) => s.available).length;
}
