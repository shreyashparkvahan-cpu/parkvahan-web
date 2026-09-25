"use client"

import { motion } from "framer-motion"
import type { LegalDoc } from "@/lib/legal-content"
import { item, stagger } from "@/lib/motion"
import { CONTACT_EMAIL } from "@/lib/site"

/** Headings arrive as "4. Booking Policy" — split so the number can be set
 *  as a marker and the title can carry the heading styling on its own. */
function parseHeading(heading: string) {
  const match = heading.match(/^(\d+)\.\s*(.+)$/)
  const num = match ? match[1].padStart(2, "0") : ""
  const title = match ? match[2] : heading
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
  return { num, title, slug }
}

export function LegalView({ doc, eyebrow, index }: { doc: LegalDoc; eyebrow: string; index: string }) {
  const sections = doc.sections.map((s) => ({ ...s, ...parseHeading(s.heading) }))
  const words = doc.title.split(" ")
  const lead = words.slice(0, -1).join(" ")
  const accent = words[words.length - 1]

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="border-x border-foreground/10 px-4 md:px-8"
    >
      {/* Header */}
      <motion.div variants={item} className="flex items-center gap-4 pt-10 md:pt-12">
        <span className="font-serif text-sm italic text-primary">{index}</span>
        <span className="h-px w-8 bg-foreground/25" />
        <span className="text-sm text-muted-foreground">{eyebrow}</span>
      </motion.div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <motion.h1
          variants={item}
          className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          {lead} <span className="font-serif font-normal italic text-primary">{accent}</span>
        </motion.h1>
        <motion.div variants={item} className="lg:pt-3">
          <span className="block h-px w-16 bg-primary" />
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{doc.intro}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1 text-xs text-muted-foreground">
            Effective {doc.effectiveDate}
          </p>
        </motion.div>
      </div>

      {/* Contents + sections */}
      <div className="mt-14 grid gap-10 lg:grid-cols-[210px_1fr] lg:gap-12">
        {/* A 22-section document is hard to navigate by scrolling alone. */}
        <motion.nav variants={item} aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="font-serif text-sm italic text-muted-foreground">Contents</p>
            <ol className="mt-4 space-y-2 border-l border-foreground/10 pl-4">
              {sections.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="flex gap-2 text-xs leading-relaxed text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="font-serif italic text-primary/70">{s.num}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </motion.nav>

        <motion.div variants={stagger} className="min-w-0 space-y-3">
          {sections.map((s) => (
            <motion.section
              key={s.slug}
              id={s.slug}
              variants={item}
              className="scroll-mt-24 rounded-3xl border border-foreground/10 bg-card/60 p-6 backdrop-blur-md md:p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-sm italic text-primary">{s.num}</span>
                <h2 className="font-serif text-xl italic text-foreground md:text-2xl">{s.title}</h2>
              </div>

              {s.blocks.map((block, i) =>
                block.type === "p" ? (
                  <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                    {block.text}
                  </p>
                ) : (
                  <ul key={i} className="mt-3 space-y-2">
                    {block.items.map((li) => (
                      <li
                        key={li}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground md:text-[15px]"
                      >
                        <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {li}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </motion.section>
          ))}

          <motion.div
            variants={item}
            className="rounded-3xl border border-primary/30 bg-primary/5 p-6 backdrop-blur-md md:p-7"
          >
            <h2 className="font-serif text-xl italic text-foreground md:text-2xl">Questions about this page?</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Write to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              and we will come back to you.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="pb-12" />
    </motion.div>
  )
}
