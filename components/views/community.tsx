"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { item, stagger } from "@/lib/motion"
import { PLAY_STORE_URL } from "@/lib/site"

export function CommunityView() {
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
