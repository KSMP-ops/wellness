import { z } from "zod";

export const customerDetailsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, ""))
    .refine(
      (val) => /^(\+91)?[6-9]\d{9}$/.test(val),
      "Enter a valid 10-digit Indian mobile number (with or without +91)."
    ),
  bookingNote: z
    .string()
    .trim()
    .max(400, "Booking note must be 400 characters or fewer.")
    .optional()
    .default(""),
});

export type CustomerDetailsInput = z.input<typeof customerDetailsSchema>;
export type CustomerDetailsValidated = z.output<typeof customerDetailsSchema>;

export const serviceFormSchema = z.object({
  name: z.string().trim().min(2, "Service name is required.").max(80),
  category: z.enum(["Individual", "Couples & Family", "Assessments", "In-Home"]),
  tagline: z.string().trim().min(5, "Short tagline is required.").max(140),
  description: z.string().trim().min(15, "Description is required.").max(600),
  priceInr: z.coerce
    .number()
    .int("Price must be a whole number.")
    .min(0, "Price cannot be negative.")
    .max(200000, "Please enter a realistic INR amount."),
  durationMinutes: z.coerce
    .number()
    .int("Duration must be a whole number.")
    .min(15, "Minimum duration is 15 minutes.")
    .max(480, "Maximum duration is 480 minutes."),
  deliveryModes: z
    .array(z.enum(["In-Person", "Online", "Home Visit"]))
    .min(1, "Select at least one delivery format."),
  includesText: z.string().trim().optional().default(""),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const blockedDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid date."),
  reason: z.string().trim().min(3, "Add a brief reason.").max(120),
});
