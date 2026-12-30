"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { generateReferenceCode, minutesToTime, slugify, timeToMinutes } from "../format";
import {
  buildInitialDemoState,
  DEFAULT_CLINIC_SETTINGS,
  INITIAL_SERVICES,
} from "../seed-data";
import type {
  Appointment,
  AppointmentStatus,
  BlockedDate,
  ClinicSettings,
  DeliveryMode,
  DemoStoreState,
  PaymentStatus,
  WellnessService,
} from "../types";

const STORAGE_KEY = "psychkeys_wellness_demo_v1";

interface CreateAppointmentInput {
  service: WellnessService;
  appointmentDate: string;
  startTime: string;
  deliveryMode: DeliveryMode;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingNote: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentReference?: string;
}

interface WellnessContextValue {
  hydrated: boolean;
  services: WellnessService[];
  activeServices: WellnessService[];
  appointments: Appointment[];
  blockedDates: BlockedDate[];
  settings: ClinicSettings;
  createAppointment: (input: CreateAppointmentInput) => {
    appointment?: Appointment;
    error?: string;
  };
  updateAppointmentStatus: (
    id: string,
    status: AppointmentStatus,
    paymentStatus?: PaymentStatus,
    paymentMethod?: string
  ) => void;
  deleteAppointment: (id: string) => void;
  findAppointmentByRef: (ref: string) => Appointment | undefined;
  upsertService: (
    service: Omit<WellnessService, "id" | "slug" | "sortOrder"> & {
      id?: string;
    }
  ) => WellnessService;
  toggleServiceActive: (id: string) => void;
  toggleServiceFeatured: (id: string) => void;
  deleteService: (id: string) => void;
  addBlockedDate: (date: string, reason: string) => { error?: string };
  removeBlockedDate: (id: string) => void;
  updateSettings: (next: ClinicSettings) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  pushToast: (message: string, tone?: "success" | "info" | "error") => void;
  dismissToast: (id: string) => void;
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: "success" | "info" | "error";
}

const WellnessContext = createContext<WellnessContextValue | null>(null);

function loadPersistedState(): DemoStoreState {
  if (typeof window === "undefined") {
    return buildInitialDemoState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = buildInitialDemoState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as DemoStoreState;
    if (
      parsed &&
      Array.isArray(parsed.services) &&
      Array.isArray(parsed.appointments) &&
      Array.isArray(parsed.blockedDates) &&
      parsed.settings
    ) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors and fall back to fresh seed
  }
  return buildInitialDemoState();
}

export function WellnessProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStoreState>(() => ({
    version: 1,
    services: INITIAL_SERVICES,
    appointments: [],
    blockedDates: [],
    settings: DEFAULT_CLINIC_SETTINGS,
  }));
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (message: string, tone: "success" | "info" | "error" = "success") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3800);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Hydrate client state after mount to guarantee zero SSR hydration mismatch
  useEffect(() => {
    const persisted = loadPersistedState();
    setState(persisted);
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          setState(JSON.parse(event.newValue) as DemoStoreState);
        } catch {
          // ignore invalid cross-tab JSON
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persist = useCallback((updater: (prev: DemoStoreState) => DemoStoreState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  }, []);

  const createAppointment = useCallback(
    (input: CreateAppointmentInput) => {
      const startMin = timeToMinutes(input.startTime);
      const endMin = startMin + input.service.durationMinutes;
      const endTime = minutesToTime(endMin);

      // Guard against double-booking & blocked dates
      const isBlocked = state.blockedDates.some(
        (b) => b.date === input.appointmentDate
      );
      if (isBlocked) {
        return {
          error: "This date is currently blocked and unavailable for booking.",
        };
      }

      const buffer = state.settings.bufferMinutes;
      const conflict = state.appointments.some((apt) => {
        if (apt.status === "cancelled") return false;
        if (apt.appointmentDate !== input.appointmentDate) return false;
        const bStart = timeToMinutes(apt.startTime);
        const bEnd = timeToMinutes(apt.endTime);
        return startMin < bEnd + buffer && endMin + buffer > bStart;
      });
      if (conflict) {
        return {
          error:
            "That time slot was just reserved. Please choose another available time.",
        };
      }

      const appointment: Appointment = {
        id: `apt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        referenceCode: generateReferenceCode(),
        serviceId: input.service.id,
        serviceName: input.service.name,
        durationMinutes: input.service.durationMinutes,
        amountInr: input.service.priceInr,
        appointmentDate: input.appointmentDate,
        startTime: input.startTime,
        endTime,
        deliveryMode: input.deliveryMode,
        customerName: input.customerName.trim(),
        customerEmail: input.customerEmail.trim(),
        customerPhone: input.customerPhone.trim(),
        bookingNote: input.bookingNote.trim(),
        status: input.status,
        paymentStatus: input.paymentStatus,
        paymentMethod: input.paymentMethod,
        paymentReference: input.paymentReference,
        isDemoRecord: true,
        createdAt: new Date().toISOString(),
      };

      persist((prev) => ({
        ...prev,
        appointments: [appointment, ...prev.appointments],
      }));

      return { appointment };
    },
    [persist, state.appointments, state.blockedDates, state.settings.bufferMinutes]
  );

  const updateAppointmentStatus = useCallback(
    (
      id: string,
      status: AppointmentStatus,
      paymentStatus?: PaymentStatus,
      paymentMethod?: string
    ) => {
      persist((prev) => ({
        ...prev,
        appointments: prev.appointments.map((apt) =>
          apt.id === id
            ? {
                ...apt,
                status,
                paymentStatus: paymentStatus ?? apt.paymentStatus,
                paymentMethod: paymentMethod ?? apt.paymentMethod,
              }
            : apt
        ),
      }));
    },
    [persist]
  );

  const deleteAppointment = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        appointments: prev.appointments.filter((apt) => apt.id !== id),
      }));
    },
    [persist]
  );

  const findAppointmentByRef = useCallback(
    (ref: string) => {
      const normalized = ref.trim().toUpperCase();
      return state.appointments.find(
        (apt) => apt.referenceCode.toUpperCase() === normalized
      );
    },
    [state.appointments]
  );

  const upsertService = useCallback(
    (
      payload: Omit<WellnessService, "id" | "slug" | "sortOrder"> & {
        id?: string;
      }
    ): WellnessService => {
      let saved!: WellnessService;
      persist((prev) => {
        if (payload.id) {
          const existing = prev.services.find((s) => s.id === payload.id);
          if (existing) {
            saved = {
              ...existing,
              ...payload,
              slug: slugify(payload.name) || existing.slug,
            };
            return {
              ...prev,
              services: prev.services.map((s) =>
                s.id === payload.id ? saved : s
              ),
            };
          }
        }
        saved = {
          ...payload,
          id: `srv-${Date.now()}`,
          slug: slugify(payload.name) || `service-${Date.now()}`,
          sortOrder: prev.services.length + 1,
        };
        return {
          ...prev,
          services: [...prev.services, saved],
        };
      });
      return saved;
    },
    [persist]
  );

  const toggleServiceActive = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        services: prev.services.map((s) =>
          s.id === id ? { ...s, isActive: !s.isActive } : s
        ),
      }));
    },
    [persist]
  );

  const toggleServiceFeatured = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        services: prev.services.map((s) =>
          s.id === id ? { ...s, isFeatured: !s.isFeatured } : s
        ),
      }));
    },
    [persist]
  );

  const deleteService = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s.id !== id),
      }));
    },
    [persist]
  );

  const addBlockedDate = useCallback(
    (date: string, reason: string) => {
      if (state.blockedDates.some((b) => b.date === date)) {
        return { error: "That date is already blocked." };
      }
      const next: BlockedDate = {
        id: `blk-${Date.now()}`,
        date,
        reason: reason.trim(),
        createdAt: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        blockedDates: [...prev.blockedDates, next].sort((a, b) =>
          a.date.localeCompare(b.date)
        ),
      }));
      return {};
    },
    [persist, state.blockedDates]
  );

  const removeBlockedDate = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        blockedDates: prev.blockedDates.filter((b) => b.id !== id),
      }));
    },
    [persist]
  );

  const updateSettings = useCallback(
    (next: ClinicSettings) => {
      persist((prev) => ({
        ...prev,
        settings: next,
      }));
    },
    [persist]
  );

  const resetDemoData = useCallback(() => {
    const fresh = buildInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
    pushToast("Demo data restored to default PsychKeys sample records.", "info");
  }, [pushToast]);

  const activeServices = useMemo(
    () =>
      state.services
        .filter((s) => s.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [state.services]
  );

  const value = useMemo<WellnessContextValue>(
    () => ({
      hydrated,
      services: state.services.slice().sort((a, b) => a.sortOrder - b.sortOrder),
      activeServices,
      appointments: state.appointments,
      blockedDates: state.blockedDates,
      settings: state.settings,
      createAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      findAppointmentByRef,
      upsertService,
      toggleServiceActive,
      toggleServiceFeatured,
      deleteService,
      addBlockedDate,
      removeBlockedDate,
      updateSettings,
      resetDemoData,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      hydrated,
      state.services,
      state.appointments,
      state.blockedDates,
      state.settings,
      activeServices,
      createAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      findAppointmentByRef,
      upsertService,
      toggleServiceActive,
      toggleServiceFeatured,
      deleteService,
      addBlockedDate,
      removeBlockedDate,
      updateSettings,
      resetDemoData,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return (
    <WellnessContext.Provider value={value}>{children}</WellnessContext.Provider>
  );
}

export function useWellnessStore() {
  const ctx = useContext(WellnessContext);
  if (!ctx) {
    throw new Error("useWellnessStore must be used inside <WellnessProvider>.");
  }
  return ctx;
}
