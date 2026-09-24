"use client"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check } from "lucide-react"

/** Confirmation shown after a form is submitted successfully. */
export function SentDialog({
  open,
  onClose,
  title,
  body,
}: {
  open: boolean
  onClose: () => void
  title: string
  body: string
}) {
  // Held in a ref so callers can pass an inline arrow without this effect
  // tearing down and re-running — and re-applying the scroll lock — on every
  // render of the parent.
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Close on Escape and lock background scroll while open, matching the
  // waitlist modal's behaviour.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current()
    }
    window.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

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
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sent-dialog-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative w-full max-w-sm rounded-3xl border border-foreground/10 bg-card p-8 text-center shadow-2xl"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
              <Check className="h-8 w-8 text-primary" strokeWidth={3} />
            </span>
            <h3
              id="sent-dialog-title"
              className="mt-5 font-sans text-2xl font-semibold tracking-tight text-foreground"
            >
              {title}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{body}</p>
            <button
              autoFocus
              onClick={onClose}
              className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
