"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { item, stagger } from "@/lib/motion"
import { AMBUGRID_URL, COMPANY_NAME } from "@/lib/site"

const CAPABILITIES = [
  { lead: "Live map", rest: " of nearby parking with real-time availability, not stale listings" },
  { lead: "Reserve a parking slot", rest: " by the hour or half hour before you leave home" },
  { lead: "Pay in the app", rest: " via UPI, cards, net banking, or wallets through Razorpay" },
  { lead: "Enter and exit with a QR code", rest: " that the parking guard scans and verifies" },
  { lead: "Extend a running booking", rest: " when a meeting overruns, subject to availability" },
]

const AUDIENCES = [
  {
    who: "Drivers",
    body: "stop circling the block. They see availability before setting off, reserve a slot, navigate to the gate, and pay without handling cash or paper tokens.",
  },
  {
    who: "Parking owners",
    body: "set capacity, pricing, and operating hours, then track live occupancy, revenue, and staff activity from an owner dashboard instead of guessing at end-of-day totals.",
  },
  {
    who: "Guards",
    body: "scan and validate bookings in seconds, verify vehicle entry and exit, and register walk-ins without breaking the occupancy count.",
  },
]

const SPELLINGS = ["Park Vahan", "ParkVaahan", "Park Vahaan"]

/** Card heading: italic serif title with a roman numeral in the opposite corner. */
function CardHeading({ title, numeral }: { title: string; numeral: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="font-serif text-xl italic text-foreground md:text-2xl">{title}</h2>
      <span className="font-serif text-sm italic text-muted-foreground/70">{numeral}</span>
    </div>
  )
}

const CARD = "rounded-3xl border border-foreground/10 bg-card/60 p-6 backdrop-blur-md md:p-7"

export function AboutView() {
  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="border-x border-foreground/10 px-4 md:px-8"
    >
      {/* Eyebrow */}
      <motion.div variants={item} className="flex items-center gap-4 pt-10 md:pt-12">
        <span className="font-serif text-sm italic text-primary">07</span>
        <span className="h-px w-8 bg-foreground/25" />
        <span className="text-sm text-muted-foreground">About</span>
      </motion.div>

      {/* Headline + lead */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <motion.h1
          variants={item}
          className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          Parking you can count on before you{" "}
          <span className="font-serif font-normal italic text-primary">leave home.</span>
        </motion.h1>
        <motion.div variants={item} className="lg:pt-3">
          <span className="block h-px w-16 bg-primary" />
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            ParkVahan is a smart parking app built for Indian cities. It shows drivers where parking is actually
            available, lets them reserve a slot before they set off, takes payment in the app, and verifies entry
            and exit with a QR code — while giving parking owners and their guards the tools to run the site.
          </p>
        </motion.div>
      </div>

      {/* Three cards */}
      <motion.div variants={stagger} className="mt-14 grid gap-4 lg:grid-cols-3">
        {/* i — what it does */}
        <motion.div variants={item} className={CARD}>
          <CardHeading title="What ParkVahan does" numeral="i" />
          <ol className="mt-5">
            {CAPABILITIES.map((c, i) => (
              <li
                key={c.lead}
                className="flex gap-4 border-t border-foreground/10 py-4 first:border-t-0 first:pt-0"
              >
                <span className="font-serif text-sm italic text-primary">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">{c.lead}</strong>
                  {c.rest}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* ii — who it is for */}
        <motion.div variants={item} className={CARD}>
          <CardHeading title="Who it is built for" numeral="ii" />
          <div className="mt-5">
            {AUDIENCES.map((a) => (
              <p
                key={a.who}
                className="border-t border-foreground/10 py-4 text-sm leading-relaxed text-muted-foreground first:border-t-0 first:pt-0"
              >
                <strong className="font-semibold text-primary">{a.who}</strong> {a.body}
              </p>
            ))}
          </div>
        </motion.div>

        {/* iii — the name. This copy is deliberate: Google spell-corrects
            "parkvahan" to "parivahan", so the distinction is stated outright. */}
        <motion.div variants={item} className={CARD}>
          <CardHeading title="How the name is spelled" numeral="iii" />
          <div className="mt-5 flex items-center gap-3">
            <span className="font-sans text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Park
            </span>
            <span className="text-lg text-primary">+</span>
            <span className="font-sans text-3xl font-semibold tracking-tight text-primary md:text-4xl">
              वाहन
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Written as one word, ParkVahan joins the English word “park” with{" "}
            <em className="font-serif not-italic italic">vahan</em> (वाहन), the Hindi word for vehicle. People
            also search for it as Park Vahan, ParkVaahan, or Park Vahaan — all the same app.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SPELLINGS.map((s) => (
              <li
                key={s}
                className="rounded-full border border-foreground/15 px-3 py-1 text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-foreground/5 p-4 text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">Not affiliated with Parivahan.</strong> ParkVahan
            is an independent commercial product and is not affiliated with, endorsed by, or connected to
            Parivahan or the Ministry of Road Transport and Highways. Parivahan is the Government of India portal
            for vehicle registration, driving licences, and RTO services. ParkVahan does not offer RTO, licence,
            registration, or challan services — it is a parking booking platform only.
          </p>
        </motion.div>
      </motion.div>

      {/* iv — who builds it */}
      <motion.div
        variants={item}
        className="mt-4 flex flex-col gap-6 rounded-3xl border border-foreground/10 bg-card/60 p-6 backdrop-blur-md md:flex-row md:items-center md:gap-10 md:p-8"
      >
        <Image
          src="/logo.png"
          alt="ParkVahan logo"
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-2xl object-cover"
        />
        <div className="flex-1">
          <CardHeading title="Who builds ParkVahan" numeral="iv" />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A product of{" "}
            <a
              href={AMBUGRID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              {COMPANY_NAME}
            </a>
            . The Android app covers all three sides of a parking operation — the driver booking a slot, the
            owner running the facility, and the guard at the gate.
          </p>
        </div>
        <div className="shrink-0 text-right md:border-l md:border-foreground/10 md:pl-10">
          <span className="text-xs text-muted-foreground">Being rolled out</span>
          <p className="font-serif text-2xl italic text-primary md:text-3xl">across India.</p>
        </div>
      </motion.div>

      <div className="pb-12" />
    </motion.div>
  )
}
