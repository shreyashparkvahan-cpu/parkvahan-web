"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Clock, Loader2, Mail, MapPin, MessageCircle, Smartphone } from "lucide-react"
import { SentDialog } from "@/components/sent-dialog"
import { item, stagger } from "@/lib/motion"
import { emailSchema, fieldError, messageSchema, nameSchema, phoneSchema } from "@/lib/validation"
import { CONTACT_EMAIL, PLAY_STORE_URL, WHATSAPP_URL } from "@/lib/site"

type FormStatus = "idle" | "sending" | "sent" | "mailto" | "error"

const FIELD_SCHEMAS = {
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  message: messageSchema,
} as const

type ValidatedField = keyof typeof FIELD_SCHEMAS

export function ContactView() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "", company: "" })
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errors, setErrors] = useState<Partial<Record<ValidatedField, string>>>({})
  // A field starts validating only once it has been left (or a submit was
  // attempted). Checking from the first keystroke would flag "you@" as invalid
  // while the visitor is still typing it.
  const [touched, setTouched] = useState<Partial<Record<ValidatedField, boolean>>>({})

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [key]: value }))

    // Live re-check once the field has been touched, so the message clears the
    // moment the value becomes valid rather than waiting for another blur.
    if (key in FIELD_SCHEMAS && touched[key as ValidatedField]) {
      const field = key as ValidatedField
      setErrors((prev) => ({ ...prev, [field]: fieldError(FIELD_SCHEMAS[field], value) }))
    }
  }

  const handleBlur = (key: ValidatedField) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors((prev) => ({ ...prev, [key]: fieldError(FIELD_SCHEMAS[key], form[key]) }))
  }

  /** Same rules the server enforces; this only makes the feedback immediate. */
  const validate = () => {
    const next = {
      name: fieldError(nameSchema, form.name),
      email: fieldError(emailSchema, form.email),
      phone: fieldError(phoneSchema, form.phone),
      message: fieldError(messageSchema, form.message),
    }
    setErrors(next)
    setTouched({ name: true, email: true, phone: true, message: true })
    return !Object.values(next).some(Boolean)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "enquiry", ...form }),
      })
      const data = await res.json().catch(() => ({ ok: false }))

      if (data.ok) {
        setStatus("sent")
        setForm({ name: "", email: "", phone: "", interest: "", message: "", company: "" })
        setErrors({})
        setTouched({})
        return
      }

      // Mail is not set up on this deployment — hand off to the visitor's email
      // app rather than failing silently.
      if (res.status === 503) {
        openMailClient()
        return
      }
      setStatus("error")
    } catch {
      setStatus("error")
    }
  }

  const openMailClient = () => {
    const subject = encodeURIComponent(`ParkVahan enquiry - ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "—"}\nInterested in: ${form.interest}\n\n${form.message}`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setStatus("mailto")
  }

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      exit="exit"
      className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14"
    >
      <div>
        <motion.span variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          Contact
        </motion.span>
        <motion.h2
          variants={item}
          className="mt-4 text-balance font-sans text-4xl font-medium leading-[1.08] tracking-tight text-foreground md:text-5xl"
        >
          Talk to the team.
        </motion.h2>
        <motion.p variants={item} className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Booking questions, listing your facility, or a partnership - we read everything and reply fast.
        </motion.p>

        <motion.ul variants={stagger} className="mt-8 space-y-3">
          {[
            { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
            ...(WHATSAPP_URL ? [{ icon: MessageCircle, label: "Chat with us on WhatsApp", href: WHATSAPP_URL }] : []),
            { icon: Clock, label: "Mon-Sat, 9 AM – 7 PM", href: null },
            // { icon: MapPin, label: "Serving 12 cities across India", href: null },
            { icon: MapPin, label: "Expanding across India", href: null },

          ].map((c) => (
            <motion.li key={c.label} variants={item}>
              <a
                href={c.href ?? undefined}
                className={`flex items-center gap-3 rounded-2xl border border-foreground/10 bg-background/70 px-4 py-3 text-foreground backdrop-blur-md transition-colors ${
                  c.href ? "hover:border-primary/50" : "cursor-default"
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <c.icon className="h-4 w-4" />
                </span>
                <span className="text-sm md:text-base">{c.label}</span>
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.a
          variants={item}
          href={PLAY_STORE_URL}
          className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-primary/80"
        >
          <Smartphone className="h-4 w-4" />
          Prefer the app? Get it on Google Play
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      </div>

      <motion.form
        variants={item}
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-foreground/10 bg-background/70 p-6 backdrop-blur-md md:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Name"
            placeholder="Your name"
            required
            value={form.name}
            onChange={set("name")}
            onBlur={handleBlur("name")}
            error={errors.name}
          />
          <Field
            label="Email"
            type="email"
            placeholder="you@email.com"
            required
            value={form.email}
            onChange={set("email")}
            onBlur={handleBlur("email")}
            error={errors.email}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="I'm interested in"
            placeholder="Booking / Listing / Partnership"
            value={form.interest}
            onChange={set("interest")}
          />
          <Field
            label="Phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={set("phone")}
            onBlur={handleBlur("phone")}
            error={errors.phone}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={set("message")}
            onBlur={handleBlur("message")}
            placeholder="What would you like to know about ParkVahan?"
            aria-invalid={Boolean(errors.message)}
            className={`w-full resize-none rounded-xl border bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:bg-background ${
              errors.message ? "border-destructive focus:border-destructive" : "border-foreground/15 focus:border-primary"
            }`}
          />
          {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
        </div>
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>
            Company
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={set("company")}
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          // The arrow is positioned rather than laid out inline, so the label
          // sits at the true centre of the button instead of being pushed left
          // by the icon's width.
          className="group relative flex h-12 w-full items-center justify-center rounded-full bg-primary px-14 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 md:text-base"
        >
          <span>{status === "sending" ? "Sending…" : "Send message"}</span>
          <span className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-background md:h-9 md:w-9">
            {status === "sending" ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : (
              <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </span>
        </button>
        {status === "mailto" && (
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Your email app should have opened with the message ready to send. If it didn&apos;t, write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        )}
        {status === "error" && (
          <p className="text-center text-xs leading-relaxed text-destructive">
            Something went wrong sending your message. Please email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            directly.
          </p>
        )}
      </motion.form>

      <SentDialog
        open={status === "sent"}
        onClose={() => setStatus("idle")}
        title="Message sent"
        body="Thanks for getting in touch — we've received your message and will reply to your email shortly."
      />
    </motion.div>
  )
}

function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  required = false,
  error,
}: {
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: () => void
  required?: boolean
  error?: string
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:bg-background ${
          error ? "border-destructive focus:border-destructive" : "border-foreground/15 focus:border-primary"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  )
}
