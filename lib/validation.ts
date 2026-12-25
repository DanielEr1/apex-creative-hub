import { z } from "zod"
import { budgets, services } from "@/lib/site"

const serviceIds = services.map((service) => service.id)
const budgetIds: string[] = budgets.map((budget) => budget.id)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please keep your name under 120 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please enter your email address.")
    .max(254, "Please keep your email under 254 characters.")
    .regex(emailPattern, "Enter a valid email address, e.g. name@company.com."),
  company: z
    .string()
    .trim()
    .max(160, "Please keep the company name under 160 characters.")
    .default(""),
  service: z
    .string()
    .trim()
    .refine((value) => serviceIds.includes(value), "Please choose a service."),
  budget: z
    .string()
    .trim()
    .refine((value) => budgetIds.includes(value), "Please select an estimated budget."),
  description: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(3000, "Please keep your message under 3,000 characters."),
  website: z.string().max(200).optional(),
})

export type InquiryValues = z.infer<typeof inquirySchema>

export function collectFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const fieldErrors: Record<string, string> = {}
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form")
    if (!fieldErrors[key]) fieldErrors[key] = issue.message
  }
  return fieldErrors
}
