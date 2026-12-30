export type ServiceCategory =
  | "Individual"
  | "Couples & Family"
  | "Assessments"
  | "In-Home";

export type DeliveryMode = "In-Person" | "Online" | "Home Visit";

export interface WellnessService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  includes: string[];
  priceInr: number;
  durationMinutes: number;
  deliveryModes: DeliveryMode[];
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface ClinicianPlaceholder {
  id: string;
  displayName: string;
  roleTitle: string;
  registrationPlaceholder: string;
  specialization: string;
  languages: string[];
  bio: string;
  isPlaceholder: true;
}

export interface TestimonialDemo {
  id: string;
  label: string;
  serviceTag: string;
  quote: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type AppointmentStatus =
  | "pending_payment"
  | "confirmed"
  | "completed"
  | "cancelled";

export type PaymentStatus =
  | "pending"
  | "simulated_paid"
  | "razorpay_test_paid"
  | "failed"
  | "refunded";

export interface Appointment {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceName: string;
  durationMinutes: number;
  amountInr: number;
  appointmentDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm (24h)
  endTime: string; // HH:mm (24h)
  deliveryMode: DeliveryMode;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingNote: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentReference?: string;
  isDemoRecord: boolean;
  createdAt: string; // ISO
}

export interface BlockedDate {
  id: string;
  date: string; // YYYY-MM-DD
  reason: string;
  createdAt: string;
}

export interface ClinicSettings {
  clinicName: string;
  timezone: string;
  workingDays: number[]; // 0 = Sun ... 6 = Sat
  openingTime: string; // HH:mm
  closingTime: string; // HH:mm
  slotIntervalMinutes: 15 | 30 | 45 | 60;
  bufferMinutes: number;
  maxAdvanceDays: number;
}

export interface TimeSlotOption {
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  label: string; // e.g., "10:00 AM"
  endLabel: string;
  available: boolean;
  reason?: "booked" | "past" | "buffer" | "closing";
}

export interface DemoStoreState {
  version: number;
  services: WellnessService[];
  appointments: Appointment[];
  blockedDates: BlockedDate[];
  settings: ClinicSettings;
}
