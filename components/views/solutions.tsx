"use client"

import { motion } from "framer-motion"
import { Building2, Car, Check, ScanLine, ShieldCheck } from "lucide-react"
import { item, stagger } from "@/lib/motion"

export function SolutionsView() {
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
