"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Check, Zap, MapPin, TrendingUp, Users, Lock, Clock, Navigation2 } from "lucide-react"
import Image from "next/image"

type View = "home" | "features" | "solutions" | "community" | "contact"

const NAV: { key: View; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "features", label: "Features" },
  { key: "solutions", label: "Solutions" },
  { key: "community", label: "Community" },
  { key: "contact", label: "Contact" },
]

export default function Page() {
  const [view, setView] = useState<View>("home")

  return (
    <main className="min-h-screen bg-foreground p-3 md:p-5">
      <section className="relative flex min-h-[calc(100vh-1.5rem)] flex-col overflow-hidden rounded-[28px] bg-background md:min-h-[calc(100vh-2.5rem)]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-field.jpg"
            alt="Smart parking solutions with IoT technology"
            fill
            priority
            className="object-cover"
          />
          {/* Readability overlay */}
          <div className="absolute inset-0 bg-background/70" />
        </div>

        {/* Amber glow backdrop */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-[120px]" />

        {/* Content */}
        <div className="relative flex flex-1 flex-col px-4 pt-5 pb-6 md:px-8 md:pt-6 md:pb-10">
          {/* Nav */}
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex w-full max-w-[78rem] items-center justify-between gap-3 rounded-full bg-primary px-5 py-2 shadow-[0_8px_30px_-12px_rgba(254,174,6,0.5)] md:px-7 md:py-2.5"
          >
            <button onClick={() => setView("home")} className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center">
                <Navigation2 className="h-5 w-5 text-background" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                <span className="text-background">Park</span>
                <span className="text-primary-foreground/90">Vahan</span>
              </span>
            </button>
            <ul className="hidden flex-1 items-center justify-center gap-1 md:flex">
              {NAV.map((item) => {
                const active = view === item.key
                return (
                  <li key={item.key} className="relative">
                    <button
                      onClick={() => setView(item.key)}
                      className={`relative rounded-full px-4 py-1 text-sm transition-colors ${
                        active ? "text-background font-semibold" : "text-primary-foreground/80 hover:text-background"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-0 rounded-full bg-primary-foreground/15"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <a
              href="#"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background shadow-sm transition hover:bg-foreground/90 md:h-10 md:px-6"
            >
              <span>Book Now</span>
              <ArrowUpRight className="h-4 w-4 text-primary" />
            </a>
          </motion.nav>

          {/* Animated views */}
          <div className="mx-auto mt-12 flex w-full max-w-7xl flex-1 flex-col justify-center md:mt-16">
            <AnimatePresence mode="wait">
              {view === "home" && <HomeView key="home" />}
              {view === "features" && <FeaturesView key="features" />}
              {view === "solutions" && <SolutionsView key="solutions" />}
              {view === "community" && <CommunityView key="community" />}
              {view === "contact" && <ContactView key="contact" />}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  )
}

// Shared motion variants
const fadeUp = {
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, filter: "blur(8px)" },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
}

/* ------------------------------- HOME ------------------------------- */
function HomeView() {
  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6 }}
      className="grid items-center gap-12 md:grid-cols-[1.1fr_auto] md:gap-8 lg:gap-12"
    >
      <div className="text-center md:text-left">
        <motion.h1
          variants={item}
          className="mx-auto max-w-4xl text-balance font-sans text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl md:mx-0"
        >
          Find Parking Before You Arrive
        </motion.h1>
        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-pretty text-base font-medium leading-relaxed text-muted-foreground md:text-lg md:mx-0"
        >
          Smart parking made simple. Reserve your spot in seconds and skip the hassle of searching.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row md:justify-start">
          <a
            href="#"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_8px_30px_-12px_rgba(254,174,6,0.6)] transition hover:bg-primary/90 md:h-12 md:px-7 md:text-base"
          >
            <span>Start Booking</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex h-11 items-center rounded-full bg-foreground/10 px-7 text-sm font-medium text-foreground backdrop-blur-sm transition hover:bg-foreground/20 md:h-12 md:text-base"
          >
            Watch Demo
          </a>
        </motion.div>

        {/* Bottom row */}
        <motion.div variants={item} className="relative mt-12 flex flex-wrap items-end gap-4 md:mt-16">
          <div className="flex items-center gap-3 rounded-2xl bg-background/80 px-3 py-2 pr-5 text-foreground backdrop-blur-md">
            <div className="flex -space-x-3">
              <div className="h-9 w-9 rounded-full bg-primary/40" />
              <div className="h-9 w-9 rounded-full bg-foreground/80" />
            </div>
            <p className="text-left text-xs leading-tight md:text-sm">
              Already helping
              <br />
              50K+ drivers daily
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-3">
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

      {/* Phone mockup — drop your screenshot at /public/app-screen-1.jpg */}
      <motion.div variants={item} className="relative mx-auto hidden md:block">
        <div className="absolute -inset-8 rounded-[3rem] bg-primary/20 blur-3xl" />
        <div className="relative h-[34rem] w-[17rem] overflow-hidden rounded-[2.75rem] bg-background p-2 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-b-2xl bg-foreground/80" />
          {/* Screen — real screenshot */}
          <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-background">
            <Image
              src="/app-screen-1.jpg"
              alt="ParkVahan app home screen"
              fill
              className="object-cover"
              sizes="272px"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------- FEATURES ------------------------------ */
function FeaturesView() {
  const features = [
    { icon: Zap, title: "Instant Booking", desc: "Reserve parking in under 10 seconds via app or web" },
    { icon: MapPin, title: "Real-Time Availability", desc: "See live availability across 500+ parking spots" },
    { icon: TrendingUp, title: "Smart Pricing", desc: "Dynamic pricing ensures best rates during low-demand hours" },
    { icon: Lock, title: "Secure Payment", desc: "End-to-end encrypted transactions with multiple payment options" },
  ]

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <motion.div variants={item} className="text-center">
        <h2 className="mx-auto max-w-3xl text-balance font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Parking simplified.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          Everything you need for effortless parking in one platform.
        </p>
      </motion.div>
      <motion.div variants={stagger} className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={item}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="group rounded-2xl bg-background/60 p-6 backdrop-blur-md transition-colors hover:bg-primary/5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <f.icon className="h-5 w-5" />
            </span>
            <div className="mt-5 font-sans text-lg font-semibold text-foreground">{f.title}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-primary transition-transform group-hover:translate-x-0.5">
              Learn more <ArrowUpRight className="h-4 w-4" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ----------------------------- SOLUTIONS ---------------------------- */
function SolutionsView() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="grid gap-10 md:grid-cols-2 md:items-center">
      <div>
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-xs text-foreground backdrop-blur-md"
        >
          <Zap className="h-3.5 w-3.5 text-primary" /> For Everyone
        </motion.span>
        <motion.h2
          variants={item}
          className="mt-5 text-balance font-sans text-4xl font-medium leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl"
        >
          Works for drivers and operators.
        </motion.h2>
        <motion.p variants={item} className="mt-5 max-w-lg text-pretty text-muted-foreground md:text-lg">
          ParkVahan powers both sides of parking. Drivers get convenience, operators get revenue. Everyone wins.
        </motion.p>
        <motion.div variants={item} className="mt-8 grid grid-cols-3 gap-4">
          {[
            { k: "50K+", v: "Active users" },
            { k: "500+", v: "Parking spots" },
            { k: "12", v: "Cities covered" },
          ].map((s) => (
            <div key={s.k} className="rounded-2xl border border-primary/30 bg-background/60 p-4 backdrop-blur-md">
              <div className="font-sans text-2xl font-semibold text-primary md:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs text-muted-foreground md:text-sm">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
      <motion.div variants={item} className="space-y-3">
        {[
          { t: "For Drivers", d: "Book parking on-demand, manage reservations, and never overpay." },
          { t: "For Operators", d: "Maximize occupancy, increase revenue, reduce manual work." },
          { t: "For Cities", d: "Real-time parking data to improve traffic flow and planning." },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-primary/30 bg-background/60 p-5 backdrop-blur-md">
            <div className="font-sans text-lg font-semibold text-foreground">{c.t}</div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ----------------------------- COMMUNITY ----------------------------- */
function CommunityView() {
  const stories = [
    { tag: "User Story", title: "How Maria saves 30 mins daily on parking", date: "May 15, 2026", read: "5 min read" },
    { tag: "Business", title: "Parking operator doubles revenue with ParkVahan", date: "May 08, 2026", read: "7 min read" },
    { tag: "Urban", title: "Smart parking reduces city traffic by 15%", date: "Apr 28, 2026", read: "6 min read" },
  ]
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <motion.div variants={item} className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Community Stories
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Real stories from drivers, operators, and cities transforming their parking experience.
          </p>
        </div>
        <a href="#" className="text-sm text-primary underline-offset-4 hover:underline">
          View all stories →
        </a>
      </motion.div>
      <motion.div variants={stagger} className="mt-8 grid gap-4 md:grid-cols-3">
        {stories.map((s) => (
          <motion.article
            key={s.title}
            variants={item}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="flex flex-col rounded-2xl border border-primary/30 bg-background/60 p-6 backdrop-blur-md"
          >
            <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
              {s.tag}
            </span>
            <h3 className="mt-5 font-sans text-xl font-semibold leading-snug text-foreground">{s.title}</h3>
            <div className="mt-auto flex items-center justify-between pt-6 text-xs text-muted-foreground">
              <span>{s.date}</span>
              <span>{s.read}</span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------ CONTACT ----------------------------- */
function ContactView() {
  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit" className="grid gap-8 md:grid-cols-2">
      <div>
        <motion.h2
          variants={item}
          className="font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl lg:text-6xl"
        >
          Get in touch with us.
        </motion.h2>
        <motion.p variants={item} className="mt-4 max-w-md text-muted-foreground md:text-lg">
          Have questions? Our team is ready to help you find the perfect parking solution.
        </motion.p>
        <motion.ul variants={stagger} className="mt-8 space-y-3">
          {[
            { icon: MapPin, label: "San Francisco, California" },
            { icon: Clock, label: "Mon-Fri, 9AM-6PM PST" },
            { icon: Users, label: "support@parkvahan.com" },
          ].map((c) => (
            <motion.li
              key={c.label}
              variants={item}
              className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-background/60 px-4 py-3 text-foreground backdrop-blur-md"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <c.icon className="h-4 w-4" />
              </span>
              <span className="text-sm md:text-base">{c.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <motion.form
        variants={item}
        onSubmit={(e) => e.preventDefault()}
        className="space-y-3 rounded-2xl border border-primary/30 bg-background/60 p-6 backdrop-blur-md"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Name" placeholder="John Driver" />
          <Field label="Email" type="email" placeholder="john@email.com" />
        </div>
        <Field label="Interest" placeholder="Booking / Operating / Partnership" />
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Tell us more</label>
          <textarea
            rows={4}
            placeholder="What would you like to know about ParkVahan?"
            className="w-full resize-none rounded-xl border border-primary/30 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary"
          />
        </div>
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 md:text-base"
        >
          Send message
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </motion.form>
    </motion.div>
  )
}

function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-primary/30 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary"
      />
    </div>
  )
}
