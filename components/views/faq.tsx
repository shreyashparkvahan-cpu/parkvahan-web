"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { FAQ_GROUPS } from "@/lib/faq-content"
import { item, stagger } from "@/lib/motion"

export function FaqView() {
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
                    aria-controls={`faq-${tab}-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-foreground md:text-base">{f.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {/* Collapsed with CSS rather than unmounted: every answer stays
                      in the HTML, which is what the FAQPage structured data and
                      search engines read. */}
                  <div
                    id={`faq-${tab}-${i}`}
                    role="region"
                    aria-hidden={!open}
                    className={`grid overflow-hidden transition-all duration-300 ease-out ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
