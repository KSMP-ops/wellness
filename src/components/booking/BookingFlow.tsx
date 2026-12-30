"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  CreditCard,
  FileCheck2,
  Home,
  MapPin,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import {
  generateTimeSlotsForDate,
  isDateBlocked,
} from "@/lib/availability";
import {
  formatDisplayDate,
  formatDurationLong,
  formatInr,
  formatTime12h,
  minutesToTime,
  timeToMinutes,
} from "@/lib/format";
import { customerDetailsSchema } from "@/lib/validation";
import type { DeliveryMode, PaymentStatus } from "@/lib/types";
import { CalendarPicker } from "./CalendarPicker";
import { PaymentPanel } from "./PaymentPanel";

const STEPS = [
  { id: 1, title: "Service", icon: Sparkles },
  { id: 2, title: "Date", icon: Calendar },
  { id: 3, title: "Time Slot", icon: Clock },
  { id: 4, title: "Details", icon: User },
  { id: 5, title: "Review", icon: FileCheck2 },
  { id: 6, title: "Payment", icon: CreditCard },
] as const;

type StepNumber = 1 | 2 | 3 | 4 | 5 | 6;

export function BookingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    hydrated,
    activeServices,
    appointments,
    blockedDates,
    settings,
    createAppointment,
    pushToast,
  } = useWellnessStore();

  const [step, setStep] = useState<StepNumber>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [selectedMode, setSelectedMode] = useState<DeliveryMode>("In-Person");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Customer form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingNote, setBookingNote] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [agreedDemo, setAgreedDemo] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [initializedFromQuery, setInitializedFromQuery] = useState(false);

  // Support deep linking: /book?service=couples-session
  useEffect(() => {
    if (!hydrated || initializedFromQuery) return;
    const slug = searchParams.get("service");
    if (slug) {
      const matched = activeServices.find((s) => s.slug === slug);
      if (matched) {
        setSelectedServiceId(matched.id);
        setSelectedMode(matched.deliveryModes[0] || "In-Person");
        setStep(2);
      }
    }
    setInitializedFromQuery(true);
  }, [hydrated, initializedFromQuery, searchParams, activeServices]);

  const selectedService = useMemo(
    () => activeServices.find((s) => s.id === selectedServiceId) || null,
    [activeServices, selectedServiceId]
  );

  const timeSlots = useMemo(() => {
    if (!selectedService || !selectedDate) return [];
    return generateTimeSlotsForDate({
      dateKey: selectedDate,
      durationMinutes: selectedService.durationMinutes,
      settings,
      appointments,
      blockedDates,
    });
  }, [selectedService, selectedDate, settings, appointments, blockedDates]);

  const groupedSlots = useMemo(() => {
    const morning = timeSlots.filter((s) => timeToMinutes(s.startTime) < 12 * 60);
    const afternoon = timeSlots.filter(
      (s) =>
        timeToMinutes(s.startTime) >= 12 * 60 &&
        timeToMinutes(s.startTime) < 16 * 60
    );
    const evening = timeSlots.filter((s) => timeToMinutes(s.startTime) >= 16 * 60);
    return { morning, afternoon, evening };
  }, [timeSlots]);

  const handleSelectService = (id: string) => {
    const srv = activeServices.find((s) => s.id === id);
    if (!srv) return;
    setSelectedServiceId(id);
    setSelectedMode(srv.deliveryModes[0] || "In-Person");
    setSelectedSlot(""); // reset slot because duration may have changed
  };

  const handleValidateDetailsAndContinue = () => {
    const result = customerDetailsSchema.safeParse({
      fullName,
      email,
      phone,
      bookingNote,
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }
    setFieldErrors({});
    setFullName(result.data.fullName);
    setEmail(result.data.email);
    setPhone(result.data.phone);
    setBookingNote(result.data.bookingNote);
    setStep(5);
  };

  const handlePaymentComplete = (payload: {
    paymentStatus: PaymentStatus;
    paymentMethod: string;
    paymentReference: string;
    status: "confirmed" | "pending_payment";
  }) => {
    if (!selectedService || !selectedDate || !selectedSlot) return;
    setSubmitError("");

    const result = createAppointment({
      service: selectedService,
      appointmentDate: selectedDate,
      startTime: selectedSlot,
      deliveryMode: selectedMode,
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      bookingNote,
      status: payload.status,
      paymentStatus: payload.paymentStatus,
      paymentMethod: payload.paymentMethod,
      paymentReference: payload.paymentReference,
    });

    if (result.error || !result.appointment) {
      setSubmitError(result.error || "Unable to complete booking.");
      pushToast(result.error || "Slot unavailable. Please select another time.", "error");
      return;
    }

    pushToast(
      payload.status === "confirmed"
        ? "Demo booking confirmed! Opening receipt..."
        : "Booking saved as Pending Payment.",
      "success"
    );

    router.push(`/confirmation/${encodeURIComponent(result.appointment.referenceCode)}`);
  };

  const canJumpTo = (target: number) => {
    if (target === 1) return true;
    if (target === 2) return Boolean(selectedService);
    if (target === 3) return Boolean(selectedService && selectedDate);
    if (target === 4)
      return Boolean(selectedService && selectedDate && selectedSlot);
    if (target === 5)
      return Boolean(
        selectedService &&
          selectedDate &&
          selectedSlot &&
          fullName.trim().length >= 2 &&
          email.includes("@") &&
          phone.length >= 10
      );
    return false;
  };

  const endTimePreview =
    selectedService && selectedSlot
      ? minutesToTime(
          timeToMinutes(selectedSlot) + selectedService.durationMinutes
        )
      : "";

  const blockedInfo = selectedDate
    ? isDateBlocked(selectedDate, blockedDates)
    : undefined;

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse rounded-2xl border border-[#EAE4D8] bg-[#F3EFE7]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Step Progress Indicator */}
      <div className="mb-10">
        <div className="overflow-x-auto pb-2">
          <ol className="flex min-w-[600px] items-center justify-between gap-2">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              const active = step === item.id;
              const done = step > item.id;
              const clickable = canJumpTo(item.id);
              return (
                <li
                  key={item.id}
                  className="flex flex-1 items-center last:flex-none"
                >
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => clickable && setStep(item.id as StepNumber)}
                    className={`flex items-center gap-2.5 rounded-full px-2 py-1.5 text-left transition-colors ${
                      clickable ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all ${
                        done
                          ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                          : active
                          ? "border-[#263B32] bg-[#E9EFE7] text-[#263B32] ring-4 ring-[#879B83]/20"
                          : "border-[#D8CFC0] bg-white text-[#5F745B]"
                      }`}
                    >
                      {done ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#5F745B]">
                        Step {item.id}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          active || done ? "text-[#263B32]" : "text-[#5F745B]/80"
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <div
                      className={`mx-2 h-[1px] flex-1 ${
                        done ? "bg-[#263B32]" : "bg-[#D8CFC0]"
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Main Layout: Active Step + Sticky Summary */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8 animate-calm-in">
          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 1 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Select a Wellness Service
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  Choose the session or assessment that best fits what you need
                  right now.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {activeServices.map((srv) => {
                  const isSelected = selectedServiceId === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => handleSelectService(srv.id)}
                      className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                        isSelected
                          ? "border-[#263B32] bg-[#E9EFE7]/55 shadow-sm"
                          : "border-[#EAE4D8] bg-white hover:border-[#879B83]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#F3EFE7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5F745B]">
                            {srv.category}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-[#263B32] bg-[#263B32] text-white"
                                : "border-[#D8CFC0] bg-white"
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <h3 className="mt-3 font-serif text-[23px] font-medium text-[#263B32]">
                          {srv.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#43594F]">
                          {srv.tagline}
                        </p>
                      </div>

                      <div className="mt-5 flex items-baseline justify-between border-t border-[#EAE4D8] pt-3.5">
                        <span className="font-serif text-2xl font-semibold text-[#263B32]">
                          {formatInr(srv.priceInr)}
                        </span>
                        <span className="text-xs font-medium text-[#5F745B]">
                          {formatDurationLong(srv.durationMinutes)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedService && selectedService.deliveryModes.length > 1 && (
                <div className="rounded-2xl border border-[#EAE4D8] bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F745B]">
                    Preferred Session Format
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {selectedService.deliveryModes.map((mode) => {
                      const active = selectedMode === mode;
                      const ModeIcon =
                        mode === "Online"
                          ? Video
                          : mode === "Home Visit"
                          ? Home
                          : MapPin;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSelectedMode(mode)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                              : "border-[#D8CFC0] bg-[#FAF8F2] text-[#263B32] hover:border-[#879B83]"
                          }`}
                        >
                          <ModeIcon className="h-3.5 w-3.5" />
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!selectedService}
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-7 py-3 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#1B2B24] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Continue to Date
                  <ArrowRight className="h-4 w-4 text-[#A6B9A2]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: SELECT DATE */}
          {step === 2 && selectedService && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 2 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Choose an Available Date
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  Dates reflect clinic working hours and blocked days managed in
                  the Admin Dashboard.
                </p>
              </div>

              <CalendarPicker
                selectedDate={selectedDate}
                onSelectDate={(key) => {
                  setSelectedDate(key);
                  setSelectedSlot("");
                }}
                durationMinutes={selectedService.durationMinutes}
                settings={settings}
                appointments={appointments}
                blockedDates={blockedDates}
              />

              {blockedInfo && (
                <p className="rounded-xl border border-[#E4C7C2] bg-[#FAF2F1] px-4 py-3 text-sm text-[#7A352E]">
                  This date is blocked: {blockedInfo.reason}.
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={!selectedDate}
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-7 py-3 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Continue to Time Slot
                  <ArrowRight className="h-4 w-4 text-[#A6B9A2]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SELECT TIME SLOT */}
          {step === 3 && selectedService && selectedDate && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 3 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Select an Available Time Slot
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  {formatDisplayDate(selectedDate)} ·{" "}
                  {formatDurationLong(selectedService.durationMinutes)} session (
                  {settings.timezone})
                </p>
              </div>

              <div className="space-y-6 rounded-2xl border border-[#EAE4D8] bg-white p-6">
                {timeSlots.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-serif text-2xl text-[#263B32]">
                      No open slots remain on this date
                    </p>
                    <p className="mt-2 text-sm text-[#43594F]">
                      Please choose another day from the calendar.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="mt-5 rounded-full border border-[#D8CFC0] px-5 py-2 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                    >
                      Choose Another Date
                    </button>
                  </div>
                ) : (
                  <>
                    {(
                      [
                        { label: "Morning", items: groupedSlots.morning },
                        { label: "Afternoon", items: groupedSlots.afternoon },
                        { label: "Evening", items: groupedSlots.evening },
                      ] as const
                    ).map(
                      (group) =>
                        group.items.length > 0 && (
                          <div key={group.label}>
                            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                              {group.label}
                            </h3>
                            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                              {group.items.map((slot) => {
                                const isSelected = selectedSlot === slot.startTime;
                                return (
                                  <button
                                    key={slot.startTime}
                                    type="button"
                                    disabled={!slot.available}
                                    onClick={() => setSelectedSlot(slot.startTime)}
                                    className={`flex flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all ${
                                      isSelected
                                        ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2] shadow-sm"
                                        : !slot.available
                                        ? "cursor-not-allowed border-[#EAE4D8] bg-[#F3EFE7]/75 text-[#263B32]/35"
                                        : "border-[#D8CFC0] bg-[#FAF8F2]/60 text-[#263B32] hover:border-[#879B83] hover:bg-[#E9EFE7]/70"
                                    }`}
                                  >
                                    <span
                                      className={`text-sm font-semibold ${
                                        !slot.available ? "line-through" : ""
                                      }`}
                                    >
                                      {slot.label}
                                    </span>
                                    <span
                                      className={`mt-0.5 text-[10.5px] ${
                                        isSelected
                                          ? "text-[#C9D6C6]"
                                          : !slot.available
                                          ? "text-[#9E6B64]"
                                          : "text-[#5F745B]"
                                      }`}
                                    >
                                      {slot.available
                                        ? `to ${slot.endLabel}`
                                        : slot.reason === "booked"
                                        ? "Booked"
                                        : "Passed"}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )
                    )}
                    <p className="border-t border-[#EAE4D8] pt-4 text-xs text-[#5F745B]">
                      Crossed-out slots are already reserved in the sample
                      schedule (or include a {settings.bufferMinutes}-minute
                      turnaround buffer) and cannot be selected.
                    </p>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={!selectedSlot}
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-7 py-3 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Continue to Details
                  <ArrowRight className="h-4 w-4 text-[#A6B9A2]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CUSTOMER DETAILS */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 4 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Enter Your Details
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  Please provide sample or personal details to generate your
                  demo appointment confirmation. Stored locally in your browser
                  only.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleValidateDetailsAndContinue();
                }}
                noValidate
                className="space-y-5 rounded-2xl border border-[#EAE4D8] bg-white p-6 sm:p-8"
              >
                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
                  >
                    Full Name <span className="text-[#8F6327]">*</span>
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (fieldErrors.fullName)
                        setFieldErrors((p) => ({ ...p, fullName: "" }));
                    }}
                    placeholder="e.g. Aarav Patel"
                    className={`mt-2 w-full rounded-xl border bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#263B32] placeholder:text-[#5F745B]/55 ${
                      fieldErrors.fullName
                        ? "border-[#B85A4E]"
                        : "border-[#D8CFC0]"
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-[#7A352E]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cust-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
                    >
                      Email Address <span className="text-[#8F6327]">*</span>
                    </label>
                    <input
                      id="cust-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email)
                          setFieldErrors((p) => ({ ...p, email: "" }));
                      }}
                      placeholder="name@example.com"
                      className={`mt-2 w-full rounded-xl border bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#263B32] placeholder:text-[#5F745B]/55 ${
                        fieldErrors.email
                          ? "border-[#B85A4E]"
                          : "border-[#D8CFC0]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-[#7A352E]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cust-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
                    >
                      Mobile Number <span className="text-[#8F6327]">*</span>
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (fieldErrors.phone)
                          setFieldErrors((p) => ({ ...p, phone: "" }));
                      }}
                      placeholder="+91 98765 43210"
                      className={`mt-2 w-full rounded-xl border bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#263B32] placeholder:text-[#5F745B]/55 ${
                        fieldErrors.phone
                          ? "border-[#B85A4E]"
                          : "border-[#D8CFC0]"
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-[#7A352E]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-note"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]"
                  >
                    Optional Booking Note
                  </label>
                  <textarea
                    id="cust-note"
                    rows={3}
                    maxLength={400}
                    value={bookingNote}
                    onChange={(e) => setBookingNote(e.target.value)}
                    placeholder="Share any context, accessibility requests, or preferred language (avoid sensitive medical records in this demo)."
                    className="mt-2 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#263B32] placeholder:text-[#5F745B]/55"
                  />
                  <p className="mt-1 text-right text-[11px] text-[#5F745B]">
                    {bookingNote.length}/400
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#EAE4D8] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-7 py-3 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
                  >
                    Review Booking
                    <ArrowRight className="h-4 w-4 text-[#A6B9A2]" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 5: REVIEW BOOKING */}
          {step === 5 && selectedService && selectedDate && selectedSlot && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 5 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Review Your Appointment
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  Please confirm everything looks right before continuing to the
                  demo checkout.
                </p>
              </div>

              <div className="divide-y divide-[#EAE4D8] rounded-2xl border border-[#EAE4D8] bg-white">
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                      Selected Service
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#263B32]">
                      {selectedService.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#43594F]">
                      {formatDurationLong(selectedService.durationMinutes)} ·{" "}
                      {selectedMode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                      Date & Time
                    </p>
                    <p className="mt-1 text-base font-medium text-[#263B32]">
                      {formatDisplayDate(selectedDate)}
                    </p>
                    <p className="mt-0.5 text-sm text-[#43594F]">
                      {formatTime12h(selectedSlot)} –{" "}
                      {formatTime12h(endTimePreview)} ({settings.timezone})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F745B]">
                      Customer Information
                    </p>
                    <p className="mt-1 text-base font-medium text-[#263B32]">
                      {fullName}
                    </p>
                    <p className="mt-0.5 text-sm text-[#43594F]">
                      {email} · {phone}
                    </p>
                    {bookingNote && (
                      <p className="mt-2 rounded-lg bg-[#FAF8F2] px-3 py-2 text-xs text-[#43594F]">
                        Note: {bookingNote}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="text-xs font-medium text-[#263B32] underline decoration-[#879B83] underline-offset-4"
                  >
                    Edit
                  </button>
                </div>

                <div className="bg-[#FAF8F2]/60 p-6">
                  <div className="flex items-center justify-between text-sm text-[#43594F]">
                    <span>Session Fee</span>
                    <span>{formatInr(selectedService.priceInr)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-[#43594F]">
                    <span>Booking & Platform Fee</span>
                    <span className="text-[#5F745B]">Waived</span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t border-[#EAE4D8] pt-4">
                    <span className="text-sm font-semibold text-[#263B32]">
                      Total Payable (Demo)
                    </span>
                    <span className="font-serif text-3xl font-semibold text-[#263B32]">
                      {formatInr(selectedService.priceInr)}
                    </span>
                  </div>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#EAE4D8] bg-white p-4 text-xs leading-relaxed text-[#43594F]">
                <input
                  type="checkbox"
                  checked={agreedDemo}
                  onChange={(e) => setAgreedDemo(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#879B83] accent-[#263B32]"
                />
                <span>
                  I understand this is a{" "}
                  <strong className="text-[#263B32]">
                    PsychKeys Wellness Center interactive demo
                  </strong>
                  . No real payment will be processed and the confirmation
                  generated is a simulated booking receipt.
                </span>
              </label>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={!agreedDemo}
                  onClick={() => setStep(6)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-7 py-3 text-sm font-medium text-[#FAF8F2] hover:bg-[#1B2B24] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Continue to Payment
                  <ArrowRight className="h-4 w-4 text-[#A6B9A2]" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: PAYMENT */}
          {step === 6 && selectedService && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
                  Step 6 of 6
                </p>
                <h1 className="mt-2 font-serif text-3xl font-medium text-[#263B32] sm:text-4xl">
                  Checkout & Test Payment
                </h1>
                <p className="mt-2 text-sm text-[#43594F]">
                  Complete your simulated payment to confirm your demo slot and
                  unlock your downloadable PDF receipt.
                </p>
              </div>

              <PaymentPanel
                service={selectedService}
                customerName={fullName}
                customerEmail={email}
                customerPhone={phone}
                onComplete={handlePaymentComplete}
                onBack={() => setStep(5)}
                submittingError={submitError}
              />
            </div>
          )}
        </div>

        {/* Sticky Booking Summary Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:col-span-4">
          <div className="rounded-2xl border border-[#EAE4D8] bg-white p-6">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#5F745B]">
              Booking Summary
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#263B32]">
              Your Appointment
            </h2>

            <div className="mt-5 space-y-4 border-t border-[#EAE4D8] pt-5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5F745B]">Service</span>
                <span className="text-right font-medium text-[#263B32]">
                  {selectedService ? selectedService.name : "Not selected yet"}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5F745B]">Duration</span>
                <span className="text-right font-medium text-[#263B32]">
                  {selectedService
                    ? formatDurationLong(selectedService.durationMinutes)
                    : "—"}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5F745B]">Format</span>
                <span className="text-right font-medium text-[#263B32]">
                  {selectedService ? selectedMode : "—"}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5F745B]">Date</span>
                <span className="text-right font-medium text-[#263B32]">
                  {selectedDate ? formatDisplayDate(selectedDate) : "—"}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5F745B]">Time</span>
                <span className="text-right font-medium text-[#263B32]">
                  {selectedSlot
                    ? `${formatTime12h(selectedSlot)} – ${formatTime12h(
                        endTimePreview
                      )}`
                    : "—"}
                </span>
              </div>
              {fullName && (
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#5F745B]">Client</span>
                  <span className="text-right font-medium text-[#263B32]">
                    {fullName}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-[#EAE4D8] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5F745B]">
                  Total Amount
                </span>
                <span className="font-serif text-3xl font-semibold text-[#263B32]">
                  {selectedService ? formatInr(selectedService.priceInr) : "₹0"}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#5F745B]">
                Simulated / test mode only — no live payment gateway charges.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
