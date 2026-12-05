import { z } from "zod";

/** Shared field helpers. */
const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name")
  .max(80, "That name looks too long");

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Please enter a valid business email");

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(20, "That number looks too long")
  .regex(/^[+\d][\d\s()-]{6,19}$/, "Please enter a valid phone number");

const message = z
  .string()
  .trim()
  .min(10, "Please share at least a sentence (10+ characters)")
  .max(2000, "Please keep the message under 2000 characters");

/** Contact form schema. */
export const contactSchema = z.object({
  fullName: name,
  email,
  phone,
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  subject: z.string().trim().min(3, "Please add a subject").max(140),
  message,
  // Honeypot — must stay empty. Real users never fill this.
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/** Partnership enquiry schema. */
export const businessTypes = [
  "E-commerce",
  "Retail & Wholesale",
  "Education",
  "Healthcare",
  "Travel & Hospitality",
  "Startup",
  "Professional Services",
  "SME / Enterprise",
  "Technology Provider",
  "Other",
] as const;

export const partnershipInterests = [
  "Technology Collaboration",
  "Reseller / Channel Partner",
  "Referral Partner",
  "Integration Partner",
  "Investment / Strategic",
  "Other",
] as const;

export const partnerSchema = z.object({
  fullName: name,
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  email,
  phone,
  businessType: z.enum(businessTypes, {
    errorMap: () => ({ message: "Please select a business type" }),
  }),
  partnershipInterest: z.enum(partnershipInterests, {
    errorMap: () => ({ message: "Please select a partnership interest" }),
  }),
  message,
  website: z.string().max(0).optional(),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;
