"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  Building2,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ScanLine,
  ShieldCheck,
  Smartphone,
  X,
  Youtube,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { DeveloperCreditBottom } from "@/components/developer-credit"
import { FAQ_GROUPS } from "@/lib/faq-content"
import { AMBUGRID_URL, CONTACT_EMAIL, PLAY_STORE_URL, SOCIAL_URLS, WHATSAPP_URL } from "@/lib/site"

type View = "home" | "features" | "solutions" | "community" | "faq" | "contact"

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIALS = [
  { label: "X (Twitter)", href: SOCIAL_URLS.x, icon: <XLogo /> },
  { label: "LinkedIn", href: SOCIAL_URLS.linkedin, icon: <Linkedin className="h-4 w-4" /> },
  { label: "YouTube", href: SOCIAL_URLS.youtube, icon: <Youtube className="h-4 w-4" /> },
  { label: "Instagram", href: SOCIAL_URLS.instagram, icon: <Instagram className="h-4 w-4" /> },
  { label: "Facebook", href: SOCIAL_URLS.facebook, icon: <Facebook className="h-4 w-4" /> },
]

// Wheel events belonging to one flick arrive a frame or two apart; a gap this
// long means the user has started a new gesture.
const WHEEL_GESTURE_GAP_MS = 150

// A view overflowing by less than this counts as fully read, so a few stray
// pixels never block the next flick from moving on.
const EDGE_SLOP_PX = 48

const NAV: { key: View; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "features", label: "Features" },
  { key: "solutions", label: "Solutions" },
  { key: "community", label: "Community" },
  { key: "faq", label: "FAQ" },
  { key: "contact", label: "Contact" },
]

export default function Landing() {
  const [view, setView] = useState<View>("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const viewsRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef(view)
  viewRef.current = view
  const lastSwitchRef = useRef(0)

  const handleNavClick = (key: View) => {
    setView(key)
    setMenuOpen(false)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      const el = document.getElementById(key)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      viewsRef.current?.scrollTo({ top: 0 })
      window.scrollTo({ top: 0 })
    }
  }

  // Scrolling (wheel / touch swipe) moves to the next or previous tab on desktop only.
  useEffect(() => {
    const go = (dir: 1 | -1) => {
      if (window.innerWidth < 768) return
      const idx = NAV.findIndex((n) => n.key === viewRef.current)
      const next = idx + dir
      if (next < 0 || next >= NAV.length) return
      lastSwitchRef.current = Date.now()
      setView(NAV[next].key)
      viewsRef.current?.scrollTo({ top: 0 })
      window.scrollTo({ top: 0 })
    }

    // On desktop the shell is locked to one viewport and the views area is the
    // scroller, so edges are read from it rather than from the document.
    const edgeState = () => {
      const el = viewsRef.current ?? document.scrollingElement
      if (!el) return { atTop: true, atBottom: true }
      return {
        atTop: el.scrollTop <= EDGE_SLOP_PX,
        atBottom: el.scrollTop + el.clientHeight >= el.scrollHeight - EDGE_SLOP_PX,
      }
    }

    // A trackpad flick keeps emitting wheel events for a second or two after
    // the fingers lift, so one gesture is allowed to switch the view only once.
    // Momentum decays in a single direction and never reverses: a pause or a
    // change of direction therefore marks the start of a new gesture.
    let lastWheelAt = 0
    let lastWheelDir = 0
    let gestureUsed = false

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return
      const now = Date.now()
      const dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : lastWheelDir
      if (now - lastWheelAt > WHEEL_GESTURE_GAP_MS || dir !== lastWheelDir) gestureUsed = false
      lastWheelAt = now
      lastWheelDir = dir
      if (gestureUsed) return
      if (Math.abs(e.deltaY) < 24) return
      const { atTop, atBottom } = edgeState()
      if (e.deltaY > 0 && atBottom) {
        gestureUsed = true
        go(1)
      } else if (e.deltaY < 0 && atTop) {
        gestureUsed = true
        go(-1)
      }
    }

    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      if (window.innerWidth < 768) return
      touchStartY = e.touches[0].clientY
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (window.innerWidth < 768) return
      if (Date.now() - lastSwitchRef.current < 1200) return
      const dy = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(dy) < 70) return
      const { atTop, atBottom } = edgeState()
      if (dy > 0 && atBottom) go(1)
      else if (dy < 0 && atTop) go(-1)
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchend", onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchend", onTouchEnd)
    }
  }, [])

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-background p-0">
      <section className="relative flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-background md:h-screen">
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
        <div className="relative flex min-h-0 flex-1 flex-col px-4 pt-4 pb-2 md:px-8 md:pt-6 md:pb-3">
          {/* Nav Header */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            className="sticky top-0 z-50 mx-auto flex w-full max-w-[78rem] items-center gap-2 pt-2 pb-2 backdrop-blur-md sm:gap-3 md:relative md:pt-0 md:pb-0"
          >
            <nav className="flex h-12 min-w-0 flex-1 items-center justify-between gap-3 rounded-full border border-foreground/10 bg-background/80 px-4 backdrop-blur-md sm:px-5 md:h-14 md:px-6">
              <button onClick={() => handleNavClick("home")} className="flex shrink-0 items-center gap-2.5">
                <Image
                  src="/logo.png"
                  alt="ParkVahan logo"
                  width={32}
                  height={32}
                  className="h-7 w-7 rounded-lg object-cover md:h-8 md:w-8"
                />
                <span className="whitespace-nowrap text-base font-semibold tracking-tight">
                  <span className="text-foreground">Park</span>
                  <span className="text-primary">Vahan</span>
                </span>
              </button>
              <ul className="hidden flex-1 items-center justify-center gap-1 lg:flex">
                {NAV.map((item) => {
                  const active = view === item.key
                  return (
                    <li key={item.key} className="relative">
                      <button
                        onClick={() => handleNavClick(item.key)}
                        className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                          active
                            ? "font-semibold text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 -z-0 rounded-full bg-primary"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-foreground lg:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </nav>

            {/* Book Now - outside the nav pill, same height, arrow in a black circle */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick("home")
              }}
              className="group flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary p-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 min-[400px]:pl-4 sm:gap-2.5 sm:pl-5 sm:pr-2 sm:text-sm md:h-14 md:pl-6"
            >
              <span className="hidden whitespace-nowrap min-[500px]:inline">Book Now</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background md:h-9 md:w-9">
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>

            {/* Mobile nav dropdown */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-foreground/10 bg-background/95 p-2 backdrop-blur-xl lg:hidden"
                >
                  {NAV.map((navItem) => (
                    <button
                      key={navItem.key}
                      onClick={() => handleNavClick(navItem.key)}
                      className={`flex w-full items-center rounded-xl px-4 py-3 text-sm transition-colors ${
                        view === navItem.key
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                      }`}
                    >
                      {navItem.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Views layout: Tabbed on desktop, Continuous vertical scroll on mobile */}
          <div
            ref={viewsRef}
            className="pv-no-scrollbar mx-auto mt-8 hidden w-full max-w-7xl min-h-0 flex-1 flex-col justify-center-safe overflow-x-clip overflow-y-auto md:flex md:mt-10"
          >
            <AnimatePresence mode="wait">
              {view === "home" && <HomeView key="home" />}
              {view === "features" && <FeaturesView key="features" />}
              {view === "solutions" && <SolutionsView key="solutions" />}
              {view === "community" && <CommunityView key="community" />}
              {view === "faq" && <FaqView key="faq" />}
              {view === "contact" && <ContactView key="contact" />}
            </AnimatePresence>
          </div>

          <div className="mx-auto mt-6 flex w-full max-w-7xl flex-col gap-16 pb-12 md:hidden">
            <section id="home" className="scroll-mt-24">
              <HomeView />
            </section>
            <section id="features" className="scroll-mt-24">
              <FeaturesView />
            </section>
            <section id="solutions" className="scroll-mt-24">
              <SolutionsView />
            </section>
            <section id="community" className="scroll-mt-24">
              <CommunityView />
            </section>
            <section id="faq" className="scroll-mt-24">
              <FaqView />
            </section>
            <section id="contact" className="scroll-mt-24">
              <ContactView />
            </section>
          </div>

          {/* Footer strip - visible on every view */}
          <footer className="mx-auto mt-4 flex w-full max-w-7xl flex-col items-center gap-2.5 pb-1 md:pb-2 text-xs text-muted-foreground">
            {/* Main single line on desktop: copyright on left, links in center, socials on right */}
            <div className="flex w-full flex-col items-center justify-between gap-3 md:text-sm lg:flex-row">
              {/* Left: Brand & Copyright */}
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
                <span>© {new Date().getFullYear()} ParkVahan</span>
                <span aria-hidden="true">·</span>
                <span>
                  A product of{" "}
                  <a
                    href={AMBUGRID_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    AmbuGrid System
                  </a>
                </span>
              </div>

              {/* Center: Links */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
                <Link href="/about" className="transition-colors hover:text-foreground">
                  About ParkVahan
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/faq" className="transition-colors hover:text-foreground">
                  FAQ
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/privacy" className="transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" className="transition-colors hover:text-foreground">
                  Terms &amp; Conditions
                </Link>
              </div>

              {/* Right: Social Icons */}
              <div className="flex shrink-0 items-center gap-1.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/10 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Designed & developed credit stick to bottom with small padding */}
            <DeveloperCreditBottom />
          </footer>
        </div>

        {/* Section dots - shows position, click to jump (Desktop only) */}
        <div className="absolute right-1.5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:right-4 md:flex">
          {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => handleNavClick(n.key)}
              aria-label={`Go to ${n.label}`}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                view === n.key ? "scale-125 bg-primary" : "bg-foreground/25 hover:bg-foreground/50"
              }`}
            />
          ))}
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
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
}

/* ------------------------------- HOME ------------------------------- */
function HomeView() {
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
      setStatus("idle")
    }, 250)
    return () => clearTimeout(t)
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (WEB3FORMS_KEY) {
      setStatus("sending")
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: "ParkVahan waitlist signup",
            from_name: "ParkVahan Waitlist",
            email,
            phone: phone || "—",
          }),
        })
        const data = await res.json()
        setStatus(data.success ? "done" : "error")
      } catch {
        setStatus("error")
      }
      return
    }

    // No delivery key configured — hand off to the visitor's email app.
    const body = encodeURIComponent(`Please add me to the ParkVahan waitlist.\n\nEmail: ${email}\nPhone: ${phone || "—"}`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("ParkVahan waitlist signup")}&body=${body}`
    setStatus("done")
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

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full rounded-xl border border-foreground/15 bg-foreground/5 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary focus:bg-background"
                      />
                    </div>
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
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-foreground/15 bg-foreground/5 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary focus:bg-background"
                      />
                    </div>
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
// Drop your app screenshots into public/screens/ with these exact names
// (png or update the extensions below). Missing files show a placeholder.
const PERSONAS = [
  {
    key: "user",
    label: "User",
    tagline: "Search nearby parking, reserve a slot, navigate to the gate, and pay - all in one app.",
    screens: Array.from({ length: 6 }, (_, i) => `/screens/user-${i + 1}.png`),
  },
  {
    key: "owner",
    label: "Parking Owner",
    tagline: "Capacity, pricing, live occupancy, revenue, and staff - managed from one dashboard.",
    screens: Array.from({ length: 6 }, (_, i) => `/screens/owner-${i + 1}.png`),
  },
  {
    key: "guard",
    label: "Guard",
    tagline: "Scan bookings, verify entry and exit, and handle walk-ins in real time.",
    screens: Array.from({ length: 6 }, (_, i) => `/screens/guard-${i + 1}.png`),
  },
] as const

type PersonaKey = (typeof PERSONAS)[number]["key"]

function FeaturesView() {
  const [persona, setPersona] = useState<PersonaKey>("user")
  const active = PERSONAS.find((p) => p.key === persona)!

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <motion.div variants={item} className="text-center">
        <h2 className="mx-auto max-w-3xl text-balance font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl">
          One app. Three sides of parking.
        </h2>
      </motion.div>

      {/* Persona tabs */}
      <motion.div variants={item} className="mt-6 flex justify-center">
        <div className="inline-flex rounded-full border border-primary/30 bg-background/70 p-1 backdrop-blur-md">
          {PERSONAS.map((p) => {
            const isActive = persona === p.key
            return (
              <button
                key={p.key}
                onClick={() => setPersona(p.key)}
                className="relative rounded-full px-3 py-1.5 text-xs sm:px-4 sm:text-sm md:px-5"
              >
                {isActive && (
                  <motion.span
                    layoutId="persona-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? "font-semibold text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p.label}
                </span>
              </button>
            )
          })}
        </div>
      </motion.div>

      <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground md:text-base">
        {active.tagline}
      </motion.p>

      {/* Phone carousel - swaps when the tab changes */}
      <motion.div variants={item} className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={persona}
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -48 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <PhoneCarousel screens={active.screens} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

// The strip is rendered three times and the offset is wrapped by the width of
// one copy, so the seam is never visible. Three copies rather than two means a
// drag can never pull an empty edge into view before the offset is wrapped.
const MARQUEE_COPIES = 3
const MARQUEE_PX_PER_SECOND = 50
const ARROW_STEP_PX = 256

/** Keeps the offset inside the middle copy, which has a full copy either side. */
function wrapOffset(value: number, loopWidth: number) {
  if (loopWidth <= 0) return value
  const span = 2 * loopWidth
  return ((((value + span) % loopWidth) + loopWidth) % loopWidth) - span
}

function PhoneCarousel({ screens }: { screens: readonly string[] }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const [loopWidth, setLoopWidth] = useState(0)
  const loopWidthRef = useRef(0)
  loopWidthRef.current = loopWidth
  // Hover pauses the drift; `busy` means a drag or an arrow animation owns the
  // offset and the loop must not write to it in the same frame.
  const pausedRef = useRef(false)
  const busyRef = useRef(false)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)

  useEffect(() => {
    const measure = () => {
      const el = copyRef.current
      if (!el) return
      const width = el.offsetWidth
      setLoopWidth(width)
      x.set(wrapOffset(x.get(), width))
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [screens, x])

  useAnimationFrame((_, delta) => {
    const width = loopWidthRef.current
    if (width <= 0 || busyRef.current) return
    const advance = pausedRef.current || reduceMotion ? 0 : (delta / 1000) * MARQUEE_PX_PER_SECOND
    x.set(wrapOffset(x.get() - advance, width))
  })

  // Wheel over the phones scrolls the carousel horizontally instead of
  // switching views (stopPropagation keeps it from the window handler).
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      const width = loopWidthRef.current
      if (width <= 0) return
      e.preventDefault()
      e.stopPropagation()
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      x.set(wrapOffset(x.get() - delta, width))
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [x])

  const slide = (dir: 1 | -1) => {
    busyRef.current = true
    animate(x, x.get() - dir * ARROW_STEP_PX, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      onComplete: () => {
        x.set(wrapOffset(x.get(), loopWidthRef.current))
        busyRef.current = false
      },
    })
  }

  return (
    <div
      ref={wrapperRef}
      className="relative px-8 sm:px-12 md:px-14"
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
    >
      <div className="overflow-hidden py-2 [-webkit-mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <motion.div
          drag="x"
          dragConstraints={{ left: -2 * loopWidth, right: 0 }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragStart={() => {
            busyRef.current = true
          }}
          onDragEnd={() => {
            x.set(wrapOffset(x.get(), loopWidthRef.current))
            busyRef.current = false
          }}
          style={{ x }}
          className="flex w-max cursor-grab active:cursor-grabbing"
        >
          {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
            <div
              key={copy}
              ref={copy === 0 ? copyRef : undefined}
              aria-hidden={copy > 0}
              className="flex shrink-0 gap-5 pr-5 md:gap-6 md:pr-6"
            >
              {screens.map((src) => (
                <AndroidFrame key={src} src={src} />
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={() => slide(-1)}
        aria-label="Previous screenshots"
        className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/15 bg-background/80 text-foreground backdrop-blur-md transition hover:border-primary hover:bg-primary hover:text-primary-foreground md:h-11 md:w-11"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => slide(1)}
        aria-label="Next screenshots"
        className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/15 bg-background/80 text-foreground backdrop-blur-md transition hover:border-primary hover:bg-primary hover:text-primary-foreground md:h-11 md:w-11"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

// Android-style frame: punch-hole camera, thin bezels, side power button.
function AndroidFrame({ src }: { src: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative h-[26rem] w-[12.5rem] shrink-0 select-none rounded-[2.1rem] border border-primary/25 bg-black p-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)] md:h-[30rem] md:w-[14.5rem]">
      {/* punch-hole camera */}
      <span className="absolute left-1/2 top-3 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/30" />
      {/* power + volume buttons */}
      <span className="absolute -right-[3px] top-20 h-8 w-[3px] rounded-full bg-primary/40" />
      <span className="absolute -right-[3px] top-32 h-12 w-[3px] rounded-full bg-white/20" />

      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-muted">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
            <Image
              src="/logo.png"
              alt="ParkVahan logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover opacity-90"
            />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {/* Add screenshot at */}
              Comming Soon!

              <br />
              Stay tuned for the app release.
              {/* <code className="text-foreground">public{src}</code> */}
            </p>
          </div>
        ) : (
          <Image
            src={src}
            alt="ParkVahan app screenshot"
            fill
            draggable={false}
            className="pointer-events-none object-cover"
            sizes="232px"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  )
}

/* ----------------------------- SOLUTIONS ---------------------------- */
function SolutionsView() {
  const audiences = [
    {
      icon: Car,
      title: "For Drivers",
      points: [
        "Live availability on an interactive map",
        "Reserve by the hour or half hour",
        "Navigate to the gate & pay in-app",
      ],
    },
    {
      icon: Building2,
      title: "For Parking Owners",
      points: [
        "Set capacity, pricing & operating hours",
        "Real-time occupancy & revenue tracking",
        "Staff management, analytics & reports",
      ],
    },
    {
      icon: ScanLine,
      title: "For Guards",
      points: [
        "Scan & validate bookings in seconds",
        "Verify vehicle entry and exit",
        "Register walk-ins without breaking the count",
      ],
    },
  ]

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      exit="exit"
      className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14"
    >
      <div>
        <motion.span variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          The platform
        </motion.span>
        <motion.h2
          variants={item}
          className="mt-4 text-balance font-sans text-4xl font-medium leading-[1.08] tracking-tight text-foreground md:text-5xl"
        >
          One platform. Every side of parking.
        </motion.h2>
        <motion.p variants={item} className="mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground md:text-lg">
          Drivers get convenience, owners get revenue, guards get control - and live data keeps all three
          perfectly in sync.
        </motion.p>

        <motion.div variants={item} className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { k: "Instant", v: "Bookings" },
            { k: "Live", v: "Availability" },
            { k: "Verified", v: "Parkings" },
          ].map((s) => (
            <div key={s.k} className="min-w-0 rounded-2xl border border-foreground/10 bg-background/70 p-2.5 text-center sm:p-4 sm:text-left backdrop-blur-md">
              <div className="font-sans text-sm font-semibold tracking-tight text-foreground sm:text-2xl md:text-3xl">{s.k}</div>
              <div className="mt-0.5 text-[10px] text-muted-foreground sm:text-xs md:text-sm">{s.v}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={item}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-foreground/10 bg-background/70 px-4 py-3.5 backdrop-blur-md"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary">
            <ShieldCheck className="h-4.5 w-4.5 text-primary-foreground" />
          </span>
          <p className="text-sm leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">Verified vehicles.</span> Every registration is
            checked against official records - not taken on faith.
          </p>
        </motion.div>
      </div>

      <motion.div variants={stagger} className="grid gap-3">
        {audiences.map((a) => (
          <motion.div
            key={a.title}
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="group flex gap-4 rounded-2xl border border-foreground/10 bg-background/70 p-5 backdrop-blur-md transition-colors hover:border-primary/50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <a.icon className="h-5 w-5" />
            </span>
            <div>
              <div className="font-sans text-lg font-semibold text-foreground">{a.title}</div>
              <ul className="mt-2 space-y-1.5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm leading-snug text-muted-foreground">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={3} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ----------------------------- COMMUNITY ----------------------------- */
function CommunityView() {
  const testimonials = [
    {
      quote:
        "I used to circle MG Road for twenty minutes before every meeting. Now I book a slot over breakfast and walk straight in.",
      name: "Rohit S.",
      role: "Daily commuter · Pune",
      img: "/avatar-2.jpg",
    },
    {
      quote:
      "Occupancy went from a guess to a number on my phone. Weekend revenue is up, and I can finally see exactly why.",
      name: "Kavita M.",
      role: "Parking owner · 140-slot facility",
      img: "/avatar-1.jpg",
    },
    {
      quote:
        "Scanning a booking is faster than writing a token ever was. Walk-ins don't mess up the count anymore either.",
      name: "Suresh P.",
      role: "Gate supervisor",
      img: null,
    },
  ]

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <motion.div variants={item} className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Community</span>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl">
          People who stopped circling the block.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          Drivers, owners, and guards - here&apos;s what changed for them.
        </p>
      </motion.div>

      <motion.div variants={stagger} className="mt-10 grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <motion.figure
            key={t.name}
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="flex flex-col rounded-2xl border border-foreground/10 bg-background/70 p-6 backdrop-blur-md transition-colors hover:border-primary/50"
          >
            <span className="font-sans text-4xl leading-none text-primary">&ldquo;</span>
            <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-foreground md:text-[15px]">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-foreground/10 pt-4">
              {t.img ? (
                <Image
                  src={t.img}
                  alt={t.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-foreground/15 object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {t.name.charAt(0)}
                </span>
              )}
              <div>
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <motion.div variants={item} className="mt-8 flex justify-center">
        <a
          href={PLAY_STORE_URL}
          className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-primary/80"
        >
          Join them - get the app
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>
    </motion.div>
  )
}

/* -------------------------------- FAQ ------------------------------- */
function FaqView() {
  const [tab, setTab] = useState<(typeof FAQ_GROUPS)[number]["key"]>("customer")
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const active = FAQ_GROUPS.find((g) => g.key === tab)!

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <motion.div variants={item} className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">FAQ</span>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-sans text-4xl font-medium tracking-tight text-foreground md:text-5xl">
          Questions, answered.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
          The most common questions from drivers, parking owners, and guards.
        </p>
      </motion.div>

      {/* Audience tabs */}
      <motion.div variants={item} className="mt-6 flex justify-center">
        <div className="inline-flex rounded-full border border-foreground/10 bg-background/70 p-1 backdrop-blur-md">
          {FAQ_GROUPS.map((g) => {
            const isActive = tab === g.key
            return (
              <button
                key={g.key}
                onClick={() => {
                  setTab(g.key)
                  setOpenIndex(0)
                }}
                className="relative rounded-full px-3 py-1.5 text-xs sm:px-4 sm:text-sm md:px-5"
              >
                {isActive && (
                  <motion.span
                    layoutId="faq-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? "font-semibold text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {g.label}
                </span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Accordion */}
      <motion.div variants={item} className="mx-auto mt-8 w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="divide-y divide-foreground/10 rounded-2xl border border-foreground/10 bg-background/70 backdrop-blur-md"
          >
            {active.items.map((f, i) => {
              const open = openIndex === i
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-foreground md:text-base">{f.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>}
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------ CONTACT ----------------------------- */
// Optional: set NEXT_PUBLIC_WEB3FORMS_KEY (in .env.local or your host's env
// settings) to deliver messages via web3forms.com without opening an email
// app. The key is public-safe by design - it only lets people send TO you.
// Without it, the form falls back to a pre-filled mailto: link.

type FormStatus = "idle" | "sending" | "sent" | "mailto" | "error"

function ContactView() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" })
  const [status, setStatus] = useState<FormStatus>("idle")

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (WEB3FORMS_KEY) {
      setStatus("sending")
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `ParkVahan enquiry - ${form.name}`,
            name: form.name,
            email: form.email,
            phone: form.phone || "—",
            interest: form.interest,
            message: form.message,
          }),
        })
        const data = await res.json()
        if (data.success) {
          setStatus("sent")
          setForm({ name: "", email: "", phone: "", interest: "", message: "" })
        } else {
          setStatus("error")
        }
      } catch {
        setStatus("error")
      }
      return
    }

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
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-foreground/10 bg-background/70 p-6 backdrop-blur-md md:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" placeholder="Your name" required value={form.name} onChange={set("name")} />
          <Field
            label="Email"
            type="email"
            placeholder="you@email.com"
            required
            value={form.email}
            onChange={set("email")}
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
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={set("message")}
            placeholder="What would you like to know about ParkVahan?"
            className="w-full resize-none rounded-xl border border-foreground/15 bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary focus:bg-background"
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group flex h-12 w-full items-center justify-center gap-3 rounded-full bg-primary pl-4 pr-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70 md:text-base"
        >
          <span className="flex-1 text-center">{status === "sending" ? "Sending…" : "Send message"}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background md:h-9 md:w-9">
            <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </button>
        {status === "sent" && (
          <p className="text-center text-xs leading-relaxed text-primary">
            Thanks - your message is on its way. We&apos;ll get back to you soon.
          </p>
        )}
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
    </motion.div>
  )
}

function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}: {
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-foreground/15 bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary focus:bg-background"
      />
    </div>
  )
}
