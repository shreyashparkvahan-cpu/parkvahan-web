"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { item, stagger } from "@/lib/motion"

// Drop your app screenshots into public/screens/ with these exact names
// (png or update the extensions below). Missing files show a placeholder.
// Only screenshots that actually exist in public/screens are listed. The
// carousel pads the row out to FRAMES_PER_PERSONA with empty frames, so a
// missing file never becomes a 404 — add a path here when the image lands.
const FRAMES_PER_PERSONA = 6

const PERSONAS = [
  {
    key: "user",
    label: "User",
    tagline: "Search nearby parking, reserve a slot, navigate to the gate, and pay - all in one app.",
    screens: ["/screens/user-3.png"],
  },
  {
    key: "owner",
    label: "Parking Owner",
    tagline: "Capacity, pricing, live occupancy, revenue, and staff - managed from one dashboard.",
    screens: ["/screens/owner-3.png"],
  },
  {
    key: "guard",
    label: "Guard",
    tagline: "Scan bookings, verify entry and exit, and handle walk-ins in real time.",
    screens: ["/screens/guard-3.png"],
  },
] as const

type PersonaKey = (typeof PERSONAS)[number]["key"]

export function FeaturesView() {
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
  // Empty slots render a "coming soon" frame rather than requesting a file
  // that is not there yet.
  const frames: (string | null)[] = Array.from(
    { length: Math.max(FRAMES_PER_PERSONA, screens.length) },
    (_, i) => screens[i] ?? null,
  )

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
              {frames.map((src, i) => (
                <AndroidFrame key={`${src ?? "soon"}-${i}`} src={src} />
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
function AndroidFrame({ src }: { src: string | null }) {
  const [failed, setFailed] = useState(false)
  const showPlaceholder = src === null || failed

  return (
    <div className="relative h-[26rem] w-[12.5rem] shrink-0 select-none rounded-[2.1rem] border border-primary/25 bg-black p-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)] md:h-[30rem] md:w-[14.5rem]">
      {/* punch-hole camera */}
      <span className="absolute left-1/2 top-3 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/30" />
      {/* power + volume buttons */}
      <span className="absolute -right-[3px] top-20 h-8 w-[3px] rounded-full bg-primary/40" />
      <span className="absolute -right-[3px] top-32 h-12 w-[3px] rounded-full bg-white/20" />

      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-muted">
        {showPlaceholder ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
            <Image
              src="/logo.png"
              alt="ParkVahan logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl object-cover opacity-90"
            />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Coming soon
              <br />
              Stay tuned for the app release.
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
