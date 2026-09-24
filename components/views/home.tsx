"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Check, Mail, Phone, X } from "lucide-react"
import Image from "next/image"
import { item, stagger } from "@/lib/motion"
import { emailSchema, fieldError, phoneSchema } from "@/lib/validation"
import { CONTACT_EMAIL, PLAY_STORE_URL } from "@/lib/site"

export function HomeView() {
  const [waitlistOpen, setWaitlistOpen] = useState(false)
  return (
    <>
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6 }}
      className="grid items-center gap-12 md:grid-cols-[1.1fr_auto] md:gap-8 lg:gap-12"
    >
      <div className="text-center md:text-left">
        {/* Deliberately NOT a motion element: framer-motion renders its initial
            state as inline opacity:0, which means the page's single most
            important heading ships invisible in the server HTML and only
            appears once JS hydrates. The CSS reveal below has no JS dependency. */}
        <h1 className="pv-reveal mx-auto max-w-4xl text-balance font-sans text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl md:mx-0">
          <span className="mb-3 block font-sans text-sm font-semibold uppercase tracking-[0.22em] text-primary md:text-base">
            ParkVahan
          </span>
          Find Parking Before You Arrive
        </h1>
        <p className="pv-reveal pv-reveal-1 mx-auto mt-6 max-w-xl text-pretty text-base font-medium leading-relaxed text-muted-foreground md:text-lg md:mx-0">
          ParkVahan makes smart parking simple. Reserve your parking spot in seconds and skip the hassle of
          circling the block.
        </p>

        <motion.div variants={item} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row md:justify-start">
          <button
            onClick={() => setWaitlistOpen(true)}
            className="group inline-flex h-11 items-center gap-3 rounded-full bg-primary pl-6 pr-1.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-12px_rgba(254,174,6,0.6)] transition hover:bg-primary/90 md:h-12 md:pl-7 md:text-base"
          >
            <span>Join to Waitlist</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background md:h-9 md:w-9">
              <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </button>
          <a
            href={PLAY_STORE_URL}
            className="inline-flex h-11 items-center gap-2.5 rounded-full border border-foreground/25 bg-foreground/10 px-5 backdrop-blur-sm transition hover:bg-foreground/20 md:h-12 md:px-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-foreground md:h-6 md:w-6" aria-hidden="true">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <span className="text-left leading-tight">
              <span className="block text-[9px] font-medium uppercase tracking-widest text-muted-foreground">
                Get it on
              </span>
              <span className="block text-sm font-semibold text-foreground">Google Play</span>
            </span>
          </a>
        </motion.div>

        {/* Bottom row */}
        <motion.div variants={item} className="relative mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row md:mt-16 md:items-end md:justify-start md:text-left">
          <div className="flex items-center justify-center gap-3 rounded-2xl bg-background/80 px-4 py-2 text-foreground backdrop-blur-md">
            <div className="flex -space-x-3 shrink-0">
              <Image
                src="/avatar-1.jpg"
                alt="ParkVahan driver"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border-2 border-background object-cover"
              />
              <Image
                src="/avatar-2.jpg"
                alt="ParkVahan driver"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border-2 border-background object-cover"
              />
            </div>
            <p className="text-center text-xs leading-tight sm:text-left md:text-sm">
              Join 500+ users
              <br />
              on the waitlist
            </p>
          </div>

          <ul className="flex flex-row items-center justify-center gap-3">
            {["Fast", "Reliable"].map((label) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-background/80 px-4 py-2 text-sm text-foreground backdrop-blur-md"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Phone mockup - shows the first user screenshot from public/screens/ */}
      <motion.div variants={item} className="relative mx-auto hidden md:block">
        <div className="absolute -inset-8 rounded-[3rem] bg-primary/20 blur-3xl" />
        <div className="relative h-[min(36rem,62vh)] w-[min(17.5rem,30.2vh)] rounded-[2.75rem] border border-primary/25 bg-black p-2 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] lg:h-[min(40rem,62vh)] lg:w-[min(19.5rem,30.2vh)]">
          {/* Punch-hole camera */}
          <span className="absolute left-1/2 top-4 z-20 h-2 w-2 -translate-x-1/2 rounded-full bg-white/30" />
          {/* Side buttons */}
          <span className="absolute -right-[3px] top-28 h-10 w-[3px] rounded-full bg-primary/40" />
          <span className="absolute -right-[3px] top-44 h-16 w-[3px] rounded-full bg-white/20" />
          <HeroScreen />
        </div>
      </motion.div>
    </motion.div>
    <WaitlistModal open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </>
  )
}

function HeroScreen() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-muted">
      {failed ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <Image
            src="/logo.png"
            alt="ParkVahan logo"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl object-cover opacity-90"
          />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Add screenshot at
            <br />
            <code className="text-foreground">public/screens/home.png</code>
          </p>
        </div>
      ) : (
        <Image
          src="/screens/home.png"
          alt="ParkVahan app home screen"
          fill
          priority
          draggable={false}
          className="object-cover"
          sizes="312px"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

/* ------------------------------ WAITLIST ------------------------------- */

function WaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({})
  const [touched, setTouched] = useState<{ email?: boolean; phone?: boolean }>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle")

  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  // Reset a moment after closing so it reopens fresh.
  useEffect(() => {
    if (open) return
    const t = setTimeout(() => {
      setEmail("")
      setPhone("")
      setCompany("")
      setErrors({})
      setTouched({})
      setStatus("idle")
    }, 250)
    return () => clearTimeout(t)
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const next = { email: fieldError(emailSchema, email), phone: fieldError(phoneSchema, phone) }
    setErrors(next)
    setTouched({ email: true, phone: true })
    if (next.email || next.phone) return

    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "waitlist", email, phone, company }),
      })
      const data = await res.json().catch(() => ({ ok: false }))

      if (data.ok) {
        setStatus("done")
        return
      }

      // Mail is not set up on this deployment — hand off to the email app.
      if (res.status === 503) {
        const body = encodeURIComponent(
          `Please add me to the ParkVahan waitlist.\n\nEmail: ${email}\nPhone: ${phone || "—"}`,
        )
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("ParkVahan waitlist signup")}&body=${body}`
        setStatus("done")
        return
      }
      setStatus("error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Get early access to ParkVahan"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative w-full max-w-md rounded-3xl border border-foreground/10 bg-background p-6 shadow-2xl md:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "done" ? (
              <div className="flex flex-col items-center py-6 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-4xl">
                  🎉
                </span>
                <h3 className="mt-5 font-sans text-2xl font-semibold tracking-tight text-foreground">
                  You&apos;re on the list!
                </h3>
                <p className="mt-3 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
                  Thanks for joining. We&apos;ll email you the moment ParkVahan is ready for early access.
                </p>
                <button
                  onClick={onClose}
                  className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Image src="/logo.png" alt="" width={48} height={48} className="h-12 w-12 rounded-2xl object-cover" />
                </span>
                <h3 className="mt-5 font-sans text-2xl font-semibold tracking-tight text-foreground">
                  Get Early Access to ParkVahan
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Join the waitlist and be first to find, reserve, and pay for parking when we launch.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Email <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          const v = e.target.value
                          setEmail(v)
                          if (touched.email) setErrors((p) => ({ ...p, email: fieldError(emailSchema, v) }))
                        }}
                        onBlur={() => {
                          setTouched((t) => ({ ...t, email: true }))
                          setErrors((p) => ({ ...p, email: fieldError(emailSchema, email) }))
                        }}
                        placeholder="you@email.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl border bg-foreground/5 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:bg-background ${
                          errors.email
                            ? "border-destructive focus:border-destructive"
                            : "border-foreground/15 focus:border-primary"
                        }`}
                      />
                    </div>
                    {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Mobile number <span className="text-muted-foreground/70">(optional)</span>
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          const v = e.target.value
                          setPhone(v)
                          if (touched.phone) setErrors((p) => ({ ...p, phone: fieldError(phoneSchema, v) }))
                        }}
                        onBlur={() => {
                          setTouched((t) => ({ ...t, phone: true }))
                          setErrors((p) => ({ ...p, phone: fieldError(phoneSchema, phone) }))
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-xl border bg-foreground/5 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:bg-background ${
                          errors.phone
                            ? "border-destructive focus:border-destructive"
                            : "border-foreground/15 focus:border-primary"
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
                  </div>

                  <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Company
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70 md:text-base"
                  >
                    {status === "sending" ? "Joining…" : "Join the waitlist"}
                    {status !== "sending" && <ArrowUpRight className="h-4 w-4" />}
                  </button>

                  {status === "error" && (
                    <p className="text-center text-xs leading-relaxed text-destructive">
                      Something went wrong. Please email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
                        {CONTACT_EMAIL}
                      </a>{" "}
                      to join.
                    </p>
                  )}
                  <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                    No spam. We&apos;ll only email you about early access.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------- FEATURES ------------------------------ */
