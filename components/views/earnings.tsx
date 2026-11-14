"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, CalendarDays, CalendarRange, CalendarClock, IndianRupee, SquareParking } from "lucide-react"
import Link from "next/link"
import { Slider } from "@/components/ui/slider"
import { item, stagger } from "@/lib/motion"

// Everything on this page runs in the browser — no request leaves the device.
// The figures are an estimate from the owner's own inputs, not a guarantee.

const WEEKS_PER_YEAR = 52
const WEEKS_PER_MONTH = WEEKS_PER_YEAR / 12

const LIMITS = {
  slots: { min: 1, max: 5000 },
  rate: { min: 1, max: 2000 },
} as const

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

/** Keeps a typed value inside its allowed range; empty or invalid input counts as zero. */
function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return 0
  return Math.min(Math.max(value, min), max)
}

export function EarningsView() {
  // Inputs are held as strings so the field can be cleared while typing.
  const [slots, setSlots] = useState("50")
  const [rate, setRate] = useState("30")
  const [hours, setHours] = useState(12)
  const [occupancy, setOccupancy] = useState(60)
  const [days, setDays] = useState(7)

  const slotCount = clamp(Math.floor(Number(slots)), 0, LIMITS.slots.max)
  const hourlyRate = clamp(Number(rate), 0, LIMITS.rate.max)

  const slotsError =
    slots !== "" && (Number(slots) < LIMITS.slots.min || Number(slots) > LIMITS.slots.max)
      ? `Enter between ${LIMITS.slots.min} and ${LIMITS.slots.max.toLocaleString("en-IN")} slots`
      : undefined
  const rateError =
    rate !== "" && (Number(rate) < LIMITS.rate.min || Number(rate) > LIMITS.rate.max)
      ? `Enter a rate between ₹${LIMITS.rate.min} and ₹${LIMITS.rate.max.toLocaleString("en-IN")}`
      : undefined

  const estimate = useMemo(() => {
    const daily = slotCount * hourlyRate * hours * (occupancy / 100)
    const weekly = daily * days
    return {
      daily,
      weekly,
      monthly: weekly * WEEKS_PER_MONTH,
      yearly: weekly * WEEKS_PER_YEAR,
      // What the site would earn if every slot were booked every open hour.
      potentialYearly: slotCount * hourlyRate * hours * days * WEEKS_PER_YEAR,
    }
  }, [slotCount, hourlyRate, hours, occupancy, days])

  const periods = [
    { key: "weekly", label: "Weekly", icon: CalendarDays, value: estimate.weekly, note: `${days} open day${days === 1 ? "" : "s"}` },
    { key: "monthly", label: "Monthly", icon: CalendarRange, value: estimate.monthly, note: "Average month" },
    { key: "yearly", label: "Yearly", icon: CalendarClock, value: estimate.yearly, note: "52 weeks" },
  ] as const

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" exit="exit">
      <div className="text-center">
        <motion.span variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          For parking owners
        </motion.span>
        <motion.h1
          variants={item}
          className="mx-auto mt-4 max-w-3xl text-balance font-sans text-4xl font-medium leading-[1.08] tracking-tight text-foreground md:text-5xl"
        >
          See what your parking could{" "}
          <span className="font-serif font-normal italic text-primary">earn.</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg"
        >
          Enter your slots and hourly rate, adjust how busy you expect to be, and get an instant weekly, monthly and
          yearly estimate.
        </motion.p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        {/* Inputs */}
        <motion.form
          variants={item}
          noValidate
          onSubmit={(e) => e.preventDefault()}
          className="space-y-6 rounded-2xl border border-foreground/10 bg-background/70 p-6 backdrop-blur-md md:p-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField
              id="slots"
              label="Parking slots"
              icon={SquareParking}
              placeholder="e.g. 50"
              value={slots}
              onChange={setSlots}
              min={LIMITS.slots.min}
              max={LIMITS.slots.max}
              step={1}
              error={slotsError}
            />
            <NumberField
              id="rate"
              label="Rate per hour (₹)"
              icon={IndianRupee}
              placeholder="e.g. 30"
              value={rate}
              onChange={setRate}
              min={LIMITS.rate.min}
              max={LIMITS.rate.max}
              step={1}
              error={rateError}
            />
          </div>

          <SliderField
            label="Operating hours per day"
            value={hours}
            display={`${hours} hr${hours === 1 ? "" : "s"}`}
            min={1}
            max={24}
            onChange={setHours}
          />
          <SliderField
            label="Average occupancy"
            value={occupancy}
            display={`${occupancy}%`}
            min={5}
            max={100}
            step={5}
            onChange={setOccupancy}
          />
          <SliderField
            label="Days open per week"
            value={days}
            display={`${days} day${days === 1 ? "" : "s"}`}
            min={1}
            max={7}
            onChange={setDays}
          />

          <p className="rounded-xl bg-foreground/5 p-4 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">How it&apos;s worked out:</span>{" "}slots × rate × hours open ×
            occupancy gives a day&apos;s takings; that is multiplied by days open for the week, by 52 for the year, and
            the year is split across 12 months.
          </p>
        </motion.form>

        {/* Results */}
        <motion.div variants={stagger} className="grid gap-3">
          {periods.map((p) => {
            const share = estimate.yearly > 0 ? (p.value / estimate.yearly) * 100 : 0
            return (
              <motion.div
                key={p.key}
                variants={item}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="rounded-2xl border border-foreground/10 bg-background/70 p-5 backdrop-blur-md transition-colors hover:border-primary/50"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-sans text-lg font-semibold text-foreground">{p.label} earnings</span>
                      <span className="text-xs text-muted-foreground">{p.note}</span>
                    </div>
                    <output
                      aria-live="polite"
                      className="mt-1 block truncate font-sans text-3xl font-semibold tracking-tight text-primary md:text-4xl"
                    >
                      {INR.format(p.value)}
                    </output>
                  </div>
                </div>
                {/* Each period shown as a share of the yearly total. */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={false}
                    animate={{ width: `${Math.max(share, p.value > 0 ? 2 : 0)}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 30 }}
                  />
                </div>
              </motion.div>
            )
          })}

          <motion.div
            variants={item}
            className="grid grid-cols-2 gap-3 rounded-2xl border border-foreground/10 bg-background/70 p-5 backdrop-blur-md"
          >
            <div>
              <div className="text-xs text-muted-foreground">Per day</div>
              <div className="mt-0.5 font-sans text-lg font-semibold text-foreground md:text-xl">
                {INR.format(estimate.daily)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Yearly at 100% occupancy</div>
              <div className="mt-0.5 font-sans text-lg font-semibold text-foreground md:text-xl">
                {INR.format(estimate.potentialYearly)}
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Estimate only, before taxes, fees and running costs. Actual earnings depend on demand at your location.
            </p>
            <Link
              href="/contact"
              className="group inline-flex h-11 shrink-0 items-center gap-3 rounded-full bg-primary pl-5 pr-1.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              <span>List your parking</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background">
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function NumberField({
  id,
  label,
  icon: Icon,
  placeholder,
  value,
  onChange,
  min,
  max,
  step,
  error,
}: {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  placeholder?: string
  value: string
  onChange: (value: string) => void
  min: number
  max: number
  step: number
  error?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-foreground/5 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:bg-background [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
            error ? "border-destructive focus:border-destructive" : "border-foreground/15 focus:border-primary"
          }`}
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function SliderField({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string
  value: number
  display: string
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <span className="rounded-full border border-primary/30 px-2.5 py-0.5 text-xs font-semibold text-primary">
          {display}
        </span>
      </div>
      <Slider
        aria-label={label}
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        className="[&_[data-slot=slider-thumb]]:size-5 [&_[data-slot=slider-track]]:h-2"
      />
    </div>
  )
}
