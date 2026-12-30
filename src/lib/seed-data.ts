import { addDays, toDateKey } from "./format";
import type {
  Appointment,
  BlockedDate,
  ClinicSettings,
  ClinicianPlaceholder,
  DemoStoreState,
  FaqItem,
  TestimonialDemo,
  WellnessService,
} from "./types";

export const INITIAL_SERVICES: WellnessService[] = [
  {
    id: "srv-brainstorming",
    slug: "brainstorming-sessions",
    name: "Brainstorming Sessions",
    category: "Individual",
    tagline: "Focused clarity when navigating a decision or transition.",
    description:
      "A structured 30-minute reflective session designed to untangle immediate challenges, organize thoughts, and outline practical next steps in a calm, non-judgmental space.",
    includes: [
      "Focused problem framing",
      "Guided reflection prompts",
      "Short-term actionable takeaways",
    ],
    priceInr: 1200,
    durationMinutes: 30,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: false,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "srv-professional-pathway",
    slug: "professional-pathway",
    name: "Professional Pathway",
    category: "Individual",
    tagline: "Navigate workplace stress, direction, and sustainable growth.",
    description:
      "An unhurried 60-minute conversation addressing burnout, work-life boundaries, leadership fatigue, and purposeful career alignment with grounded resilience strategies.",
    includes: [
      "Work-life clarity review",
      "Stress & boundary strategies",
      "Personalized pathway summary",
    ],
    priceInr: 2000,
    durationMinutes: 60,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: true,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "srv-deep-focus-therapy",
    slug: "deep-focus-therapy",
    name: "Deep Focus Therapy",
    category: "Individual",
    tagline: "Extended one-on-one space for deeper emotional exploration.",
    description:
      "A restorative 90-minute individual session offering spacious room to explore recurring patterns, emotional overwhelm, and long-term wellbeing without feeling rushed.",
    includes: [
      "Extended uninterrupted session",
      "Collaborative goal setting",
      "Reflective follow-up guidance",
    ],
    priceInr: 3000,
    durationMinutes: 90,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: true,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: "srv-couples-session",
    slug: "couples-session",
    name: "Couples' Session",
    category: "Couples & Family",
    tagline: "Strengthen communication, trust, and shared understanding.",
    description:
      "A balanced 120-minute facilitated space for partners to express needs openly, navigate recurring conflict, and cultivate healthier, more compassionate relational patterns.",
    includes: [
      "Neutral facilitated dialogue",
      "Communication pattern mapping",
      "Shared reflection exercises",
    ],
    priceInr: 4000,
    durationMinutes: 120,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: true,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: "srv-hypnotherapy",
    slug: "hypnotherapy",
    name: "Hypnotherapy",
    category: "Individual",
    tagline: "Guided relaxation supporting mindset and habit shifts.",
    description:
      "A gentle 90-minute guided session combining deep relaxation techniques with supportive suggestion work tailored to calm stress responses, sleep routines, and personal goals.",
    includes: [
      "Pre-session comfort briefing",
      "Guided relaxation protocol",
      "Post-session grounding check-in",
    ],
    priceInr: 4000,
    durationMinutes: 90,
    deliveryModes: ["In-Person"],
    isFeatured: false,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: "srv-family-therapy",
    slug: "family-therapy",
    name: "Family Therapy",
    category: "Couples & Family",
    tagline: "Compassionate support for family dynamics and transitions.",
    description:
      "A welcoming 120-minute group session helping family members listen deeply, resolve tension respectfully, and strengthen supportive everyday routines together.",
    includes: [
      "Inclusive family facilitation",
      "Shared boundary agreements",
      "Practical home communication cues",
    ],
    priceInr: 4000,
    durationMinutes: 120,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: false,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: "srv-home-visit",
    slug: "home-visit",
    name: "Home Visit",
    category: "In-Home",
    tagline: "Discreet wellness support in the comfort of home.",
    description:
      "A dedicated 60-minute in-home consultation crafted for individuals or families who prefer privacy, mobility convenience, or the familiarity of their own environment.",
    includes: [
      "Private in-home session",
      "Calm, familiar setting",
      "Service-area confirmation prior to visit",
    ],
    priceInr: 5000,
    durationMinutes: 60,
    deliveryModes: ["Home Visit"],
    isFeatured: false,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: "srv-career-assessment",
    slug: "career-assessment",
    name: "Career Assessment",
    category: "Assessments",
    tagline: "Structured evaluation of strengths, interests, and direction.",
    description:
      "A comprehensive 120-minute assessment combining structured aptitude and interest exploration with a one-on-one interpretive debrief for confident academic or career choices.",
    includes: [
      "Structured assessment battery",
      "1-on-1 interpretive debrief",
      "Written roadmap summary (sample format)",
    ],
    priceInr: 12500,
    durationMinutes: 120,
    deliveryModes: ["In-Person", "Online"],
    isFeatured: true,
    isActive: true,
    sortOrder: 8,
  },
  {
    id: "srv-psychometric-assessment",
    slug: "psychometric-assessment",
    name: "Psychometric Assessment",
    category: "Assessments",
    tagline: "In-depth standardized evaluation and private feedback.",
    description:
      "A thorough 120-minute standardized psychometric evaluation paired with careful scoring, clinical interpretation, and a private feedback consultation.",
    includes: [
      "Standardized evaluation administration",
      "Structured scoring & profile review",
      "Confidential feedback consultation",
    ],
    priceInr: 18000,
    durationMinutes: 120,
    deliveryModes: ["In-Person"],
    isFeatured: false,
    isActive: true,
    sortOrder: 9,
  },
];

export const DEFAULT_CLINIC_SETTINGS: ClinicSettings = {
  clinicName: "PsychKeys Wellness Center",
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5, 6], // Mon-Sat
  openingTime: "09:30",
  closingTime: "19:00",
  slotIntervalMinutes: 30,
  bufferMinutes: 15,
  maxAdvanceDays: 60,
};

export const CLINICIAN_PLACEHOLDERS: ClinicianPlaceholder[] = [
  {
    id: "clin-1",
    displayName: "Clinician Profile 01",
    roleTitle: "[Approved Title & Qualification Pending]",
    registrationPlaceholder: "[Council / RCI Registration Placeholder]",
    specialization: "Individual Therapy & Emotional Wellbeing",
    languages: ["English", "Hindi"],
    bio: "Reserved space for approved clinician biography, verified academic credentials, therapeutic orientation, and studio portrait prior to launch.",
    isPlaceholder: true,
  },
  {
    id: "clin-2",
    displayName: "Clinician Profile 02",
    roleTitle: "[Approved Title & Qualification Pending]",
    registrationPlaceholder: "[Council / RCI Registration Placeholder]",
    specialization: "Couples, Family & Relational Systems",
    languages: ["English", "Regional Language"],
    bio: "Reserved space for approved clinician biography, verified relational practice experience, and clinic-approved profile imagery prior to launch.",
    isPlaceholder: true,
  },
  {
    id: "clin-3",
    displayName: "Clinician Profile 03",
    roleTitle: "[Approved Title & Qualification Pending]",
    registrationPlaceholder: "[Council / RCI Registration Placeholder]",
    specialization: "Career & Psychometric Assessments",
    languages: ["English"],
    bio: "Reserved space for approved clinician biography, standardized assessment credentials, and official clinic photograph prior to launch.",
    isPlaceholder: true,
  },
];

export const DEMO_TESTIMONIALS: TestimonialDemo[] = [
  {
    id: "test-1",
    label: "Illustrative Sample 01",
    serviceTag: "Professional Pathway",
    quote:
      "Placeholder reflection showing how an approved client testimonial will read here once verified consent is gathered from PsychKeys Wellness Center.",
    context: "Sample entry — replace with verified client feedback before launch",
  },
  {
    id: "test-2",
    label: "Illustrative Sample 02",
    serviceTag: "Couples' Session",
    quote:
      "Illustrative copy demonstrating typography balance and calm layout rhythm for relational care reflections. Not a real patient review.",
    context: "Sample entry — replace with verified client feedback before launch",
  },
  {
    id: "test-3",
    label: "Illustrative Sample 03",
    serviceTag: "Career Assessment",
    quote:
      "Demo placeholder card highlighting the clear visual structure reserved for client-approved feedback across assessments and individual sessions.",
    context: "Sample entry — replace with verified client feedback before launch",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does the online booking experience work?",
    answer:
      "Choose your preferred service, select an open date from the calendar, pick an available time slot, enter your details, and review your summary before completing the simulated payment step. Your confirmation and downloadable demo receipt appear immediately.",
  },
  {
    id: "faq-2",
    question: "Are payments in this demo real?",
    answer:
      "No. This is an interactive client presentation demo. Unless Razorpay TEST MODE credentials are explicitly configured, payments use a clearly labelled simulated checkout flow and never charge a real card, UPI handle, or bank account.",
  },
  {
    id: "faq-3",
    question: "Can sessions be held online as well as in person?",
    answer:
      "Most individual, couples', family, and career assessment sessions indicate whether In-Person, Online, or Home Visit formats are available. Final studio directions or secure session links are configured during production onboarding.",
  },
  {
    id: "faq-4",
    question: "How is privacy and confidentiality handled?",
    answer:
      "The production architecture is built for Supabase with Row Level Security (RLS), non-PII slot availability queries, and strict role-based admin policies. In this standalone demo, entries are stored only in your browser's local storage so you can safely test every step.",
  },
  {
    id: "faq-5",
    question: "What is the rescheduling and cancellation policy?",
    answer:
      "Placeholder policy: Replace with PsychKeys Wellness Center's approved notice window (for example, 24 hours prior to a session) and refund terms prior to going live.",
  },
  {
    id: "faq-6",
    question: "Can service prices and clinic hours be updated later?",
    answer:
      "Yes. Open the demo Admin Dashboard to edit service names, descriptions, durations, INR pricing, clinic working hours, and blocked dates. Changes update across the Services page and booking calendar right away.",
  },
];

/**
 * Generates realistic demo records anchored dynamically to the viewer's current date
 * so "Today's Appointments" and occupied booking slots always appear realistic.
 */
export function buildInitialDemoState(): DemoStoreState {
  const today = new Date();
  const findNextWorkingDay = (offset: number): string => {
    let cursor = addDays(today, offset);
    while (cursor.getDay() === 0) {
      cursor = addDays(cursor, 1);
    }
    return toDateKey(cursor);
  };

  const todayKey = toDateKey(today);
  const d1 = findNextWorkingDay(1);
  const d2 = findNextWorkingDay(2);
  const d3 = findNextWorkingDay(3);
  const dPrev = toDateKey(addDays(today, -1));
  const dPrev2 = toDateKey(addDays(today, -2));
  const blocked1 = findNextWorkingDay(6);
  const blocked2 = findNextWorkingDay(12);

  const sampleAppointments: Appointment[] = [
    {
      id: "apt-demo-101",
      referenceCode: "PK-2026-A41K82",
      serviceId: "srv-professional-pathway",
      serviceName: "Professional Pathway",
      durationMinutes: 60,
      amountInr: 2000,
      appointmentDate: todayKey,
      startTime: "10:00",
      endTime: "11:00",
      deliveryMode: "In-Person",
      customerName: "Ananya Sharma (Demo)",
      customerEmail: "ananya.demo@example.com",
      customerPhone: "+919820001001",
      bookingNote: "Sample note: exploring burnout and role transition.",
      status: "confirmed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated UPI",
      paymentReference: "DEMO-UPI-84019",
      isDemoRecord: true,
      createdAt: addDays(today, -2).toISOString(),
    },
    {
      id: "apt-demo-102",
      referenceCode: "PK-2026-B72M49",
      serviceId: "srv-deep-focus-therapy",
      serviceName: "Deep Focus Therapy",
      durationMinutes: 90,
      amountInr: 3000,
      appointmentDate: todayKey,
      startTime: "14:00",
      endTime: "15:30",
      deliveryMode: "Online",
      customerName: "Rohan Mehta (Demo)",
      customerEmail: "rohan.demo@example.com",
      customerPhone: "+919820001002",
      bookingNote: "Sample note: prefers quiet afternoon slot.",
      status: "pending_payment",
      paymentStatus: "pending",
      paymentMethod: "Pending",
      isDemoRecord: true,
      createdAt: addDays(today, -1).toISOString(),
    },
    {
      id: "apt-demo-103",
      referenceCode: "PK-2026-C19P63",
      serviceId: "srv-couples-session",
      serviceName: "Couples' Session",
      durationMinutes: 120,
      amountInr: 4000,
      appointmentDate: d1,
      startTime: "11:00",
      endTime: "13:00",
      deliveryMode: "In-Person",
      customerName: "Kavya & Arjun Nair (Demo)",
      customerEmail: "kavya.demo@example.com",
      customerPhone: "+919820001003",
      bookingNote: "Sample note: first consultation together.",
      status: "confirmed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated Card",
      paymentReference: "DEMO-CARD-39210",
      isDemoRecord: true,
      createdAt: addDays(today, -3).toISOString(),
    },
    {
      id: "apt-demo-104",
      referenceCode: "PK-2026-D53Q17",
      serviceId: "srv-career-assessment",
      serviceName: "Career Assessment",
      durationMinutes: 120,
      amountInr: 12500,
      appointmentDate: d1,
      startTime: "15:30",
      endTime: "17:30",
      deliveryMode: "In-Person",
      customerName: "Vikram Rao (Demo)",
      customerEmail: "vikram.demo@example.com",
      customerPhone: "+919820001004",
      bookingNote: "Sample note: mid-career clarity review.",
      status: "confirmed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated Net Banking",
      paymentReference: "DEMO-NB-55104",
      isDemoRecord: true,
      createdAt: addDays(today, -2).toISOString(),
    },
    {
      id: "apt-demo-105",
      referenceCode: "PK-2026-E88R24",
      serviceId: "srv-brainstorming",
      serviceName: "Brainstorming Sessions",
      durationMinutes: 30,
      amountInr: 1200,
      appointmentDate: d2,
      startTime: "10:30",
      endTime: "11:00",
      deliveryMode: "Online",
      customerName: "Meera Iyer (Demo)",
      customerEmail: "meera.demo@example.com",
      customerPhone: "+919820001005",
      bookingNote: "Sample note: quick check-in before relocation.",
      status: "pending_payment",
      paymentStatus: "pending",
      paymentMethod: "Pending",
      isDemoRecord: true,
      createdAt: today.toISOString(),
    },
    {
      id: "apt-demo-106",
      referenceCode: "PK-2026-F64T91",
      serviceId: "srv-psychometric-assessment",
      serviceName: "Psychometric Assessment",
      durationMinutes: 120,
      amountInr: 18000,
      appointmentDate: d3,
      startTime: "10:00",
      endTime: "12:00",
      deliveryMode: "In-Person",
      customerName: "Siddharth Kulkarni (Demo)",
      customerEmail: "siddharth.demo@example.com",
      customerPhone: "+919820001006",
      bookingNote: "Sample note: requested morning evaluation window.",
      status: "confirmed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated Card",
      paymentReference: "DEMO-CARD-77412",
      isDemoRecord: true,
      createdAt: addDays(today, -4).toISOString(),
    },
    {
      id: "apt-demo-107",
      referenceCode: "PK-2026-G21V38",
      serviceId: "srv-home-visit",
      serviceName: "Home Visit",
      durationMinutes: 60,
      amountInr: 5000,
      appointmentDate: dPrev,
      startTime: "16:00",
      endTime: "17:00",
      deliveryMode: "Home Visit",
      customerName: "Neha Desai (Demo)",
      customerEmail: "neha.demo@example.com",
      customerPhone: "+919820001007",
      bookingNote: "Sample note: completed home consultation.",
      status: "completed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated UPI",
      paymentReference: "DEMO-UPI-19402",
      isDemoRecord: true,
      createdAt: addDays(today, -5).toISOString(),
    },
    {
      id: "apt-demo-108",
      referenceCode: "PK-2026-H90W55",
      serviceId: "srv-family-therapy",
      serviceName: "Family Therapy",
      durationMinutes: 120,
      amountInr: 4000,
      appointmentDate: dPrev2,
      startTime: "11:30",
      endTime: "13:30",
      deliveryMode: "In-Person",
      customerName: "Verma Family (Demo)",
      customerEmail: "verma.demo@example.com",
      customerPhone: "+919820001008",
      bookingNote: "Sample note: completed family consultation.",
      status: "completed",
      paymentStatus: "simulated_paid",
      paymentMethod: "Simulated Net Banking",
      paymentReference: "DEMO-NB-66320",
      isDemoRecord: true,
      createdAt: addDays(today, -6).toISOString(),
    },
  ];

  const sampleBlockedDates: BlockedDate[] = [
    {
      id: "blk-demo-1",
      date: blocked1,
      reason: "Team Reflection & Training Day (Demo Block)",
      createdAt: today.toISOString(),
    },
    {
      id: "blk-demo-2",
      date: blocked2,
      reason: "Studio Maintenance (Demo Block)",
      createdAt: today.toISOString(),
    },
  ];

  return {
    version: 1,
    services: INITIAL_SERVICES,
    appointments: sampleAppointments,
    blockedDates: sampleBlockedDates,
    settings: DEFAULT_CLINIC_SETTINGS,
  };
}
