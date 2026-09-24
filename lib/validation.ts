import { z } from "zod"

// Shared by the client forms and the /api/contact route so both enforce exactly
// the same rules. Client-side checks are for fast feedback only — the server
// re-validates, since anything sent from a browser can be forged.

/** Strips formatting characters so a number can be checked consistently. */
export function normalizePhone(value: string) {
  return value.replace(/[\s()\-.]/g, "")
}

// Indian mobile numbers are 10 digits starting 6-9, optionally prefixed with
// +91, 91 or a leading 0. E.164 is also accepted so the form is not a dead end
// for visitors abroad.
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/
const E164 = /^\+[1-9]\d{7,14}$/

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(254, "That email is too long") // RFC 5321 limit
  .email("Enter a valid email address, e.g. you@email.com")
  .transform((v) => v.toLowerCase())

/** Optional: an empty string is valid, anything present must be a real number. */
export const phoneSchema = z
  .string()
  .trim()
  .max(30, "That phone number is too long")
  .transform(normalizePhone)
  .refine((v) => v === "" || INDIAN_MOBILE.test(v) || E164.test(v), {
    message: "Enter a valid phone number, e.g. +91 98765 43210",
  })

export const nameSchema = z.string().trim().min(2, "Please enter your name").max(100, "That name is too long")

export const messageSchema = z
  .string()
  .trim()
  .min(10, "Please write a little more so we can help")
  .max(5000, "That message is too long")

export const contactPayloadSchema = z.object({
  kind: z.enum(["enquiry", "waitlist"]).default("enquiry"),
  name: z.string().trim().max(100).optional(),
  email: emailSchema,
  phone: phoneSchema.optional(),
  interest: z.string().trim().max(120).optional(),
  message: z.string().trim().max(5000).optional(),
  // Honeypot: accepted by the schema so a filled value is absorbed silently by
  // the route rather than answered with an error a bot could learn from.
  company: z.string().max(200).optional(),
})

/** First error message for a value, or undefined when it passes. */
export function fieldError(schema: z.ZodTypeAny, value: unknown) {
  const res = schema.safeParse(value)
  return res.success ? undefined : res.error.issues[0]?.message
}
