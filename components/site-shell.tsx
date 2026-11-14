"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Facebook, Instagram, Linkedin, Menu, X, Youtube } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { NAV } from "@/lib/nav"
import { AMBUGRID_URL, SOCIAL_URLS } from "@/lib/site"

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

export type ShellVariant =
  | "home"
  | "about"
  | "features"
  | "solutions"
  | "earnings"
  | "community"
  | "faq"
  | "contact"
  | "legal"
  | "none"

const GLOW = "pointer-events-none absolute rounded-full blur-[120px]"

// A faint amber grid, faded out towards the edges so it never competes with text.
const GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(254,174,6,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(254,174,6,0.05) 1px, transparent 1px)",
  backgroundSize: "72px 72px",
}

/**
 * Every route shares one backdrop treatment — the same amber glow on the same
 * dark surface — but arranges it differently, so pages read as distinct places
 * within one site rather than five different designs.
 */
export function Backdrop({ variant }: { variant: ShellVariant }) {
  switch (variant) {
    case "none":
      return null
    case "about":
      return (
        <>
          <div className={`${GLOW} -top-32 left-1/4 h-[32rem] w-[32rem] bg-primary/13`} />
          <div className={`${GLOW} bottom-0 -right-24 h-[26rem] w-[26rem] bg-primary/8`} />
        </>
      )
    case "legal":
      return (
        <>
          <div className={`${GLOW} -top-40 right-1/4 h-[30rem] w-[30rem] bg-primary/10`} />
          <div className={`${GLOW} bottom-1/3 -left-32 h-[24rem] w-[24rem] bg-primary/7`} />
        </>
      )
    case "faq":
      return (
        <>
          <div className={`${GLOW} -top-24 right-0 h-[30rem] w-[30rem] bg-primary/12`} />
          <div className={`${GLOW} bottom-0 left-1/4 h-[22rem] w-[22rem] bg-primary/7`} />
        </>
      )
    case "features":
      return (
        <>
          <div className={`${GLOW} -left-32 -top-32 h-[34rem] w-[34rem] bg-primary/15`} />
          <div className={`${GLOW} bottom-1/4 right-0 h-[24rem] w-[24rem] bg-primary/8`} />
          <div
            aria-hidden="true"
            style={GRID_STYLE}
            className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]"
          />
        </>
      )
    case "solutions":
      return (
        <>
          <div className={`${GLOW} -left-40 top-1/4 h-[30rem] w-[30rem] bg-primary/12`} />
          <div className={`${GLOW} -right-40 bottom-1/4 h-[30rem] w-[30rem] bg-primary/12`} />
        </>
      )
    case "earnings":
      return (
        <>
          <div className={`${GLOW} -top-32 -right-32 h-[34rem] w-[34rem] bg-primary/14`} />
          <div className={`${GLOW} bottom-1/4 -left-32 h-[26rem] w-[26rem] bg-primary/9`} />
          <div
            aria-hidden="true"
            style={GRID_STYLE}
            className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
          />
        </>
      )
    case "community":
      return (
        <div
          className={`${GLOW} -bottom-48 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 bg-primary/12`}
        />
      )
    case "contact":
      return (
        <>
          <div className={`${GLOW} -bottom-32 -right-24 h-[38rem] w-[38rem] bg-primary/14`} />
          <div className={`${GLOW} -top-24 left-0 h-[22rem] w-[22rem] bg-primary/7`} />
        </>
      )
    case "home":
    default:
      return (
        <>
          {/* Hero photograph. It breaks out past the content column to the full
              viewport width and overshoots top and bottom, then a radial mask
              fades it on every side — so it has no visible edges and dissolves
              into the next section. Only the home variant carries it. */}
          <div
            aria-hidden="true"
            className="pv-hero-mask pointer-events-none absolute left-1/2 top-[-7rem] h-[calc(100%+13rem)] w-screen -translate-x-1/2 overflow-hidden"
          >
            <Image src="/hero-field.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
            {/* Readability overlay — the copy sits directly on top of this. */}
            <div className="absolute inset-0 bg-background/70" />
          </div>
          <div className={`${GLOW} -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 bg-primary/15`} />
          <div className={`${GLOW} bottom-0 right-0 h-[30rem] w-[30rem] bg-primary/10`} />
        </>
      )
  }
}

/** Background, navigation and footer shared by the home page and every section route. */
export function SiteShell({
  children,
  variant = "home",
}: {
  children: React.ReactNode
  variant?: ShellVariant
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-background">
      <section className="relative flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-background">
        <Backdrop variant={variant} />

        {/* Content */}
        <div className="relative flex flex-1 flex-col px-4 pt-4 pb-2 md:px-8 md:pt-6 md:pb-3">
          {/* Nav header */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            className="sticky top-0 z-50 mx-auto flex w-full max-w-[78rem] items-center gap-2 pt-2 pb-2 backdrop-blur-md sm:gap-3 md:pt-0 md:pb-0"
          >
            <nav className="flex h-12 min-w-0 flex-1 items-center justify-between gap-3 rounded-full border border-foreground/10 bg-background/80 px-4 backdrop-blur-md sm:px-5 md:h-14 md:px-6">
              <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setMenuOpen(false)}>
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
              </Link>
              <ul className="hidden flex-1 items-center justify-center gap-0 lg:flex xl:gap-1">
                {NAV.map((navItem) => {
                  const active = pathname === navItem.href
                  return (
                    <li key={navItem.href} className="relative">
                      <Link
                        href={navItem.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative block whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm transition-colors xl:px-4 ${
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
                        <span className="relative z-10">{navItem.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-foreground lg:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </nav>

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="group flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary p-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 min-[400px]:pl-4 sm:gap-2.5 sm:pl-5 sm:pr-2 sm:text-sm md:h-14 md:pl-6"
            >
              <span className="hidden whitespace-nowrap min-[500px]:inline">Book Now</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background md:h-9 md:w-9">
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>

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
                    <Link
                      key={navItem.href}
                      href={navItem.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={pathname === navItem.href ? "page" : undefined}
                      className={`flex w-full items-center rounded-xl px-4 py-3 text-sm transition-colors ${
                        pathname === navItem.href
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                      }`}
                    >
                      {navItem.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Page content. Centred vertically so short pages sit in the middle of
              the viewport instead of hugging the nav with dead space beneath.
              `-safe` falls back to top alignment once content is taller than the
              space available, which is what long pages need. */}
          <div className="mx-auto mt-8 flex w-full max-w-7xl flex-1 flex-col justify-center-safe md:mt-10">
            {children}
          </div>

          {/* Footer strip */}
          <footer className="mx-auto mt-24 flex w-full max-w-7xl flex-col items-center gap-2.5 pb-6 md:mt-32 md:pb-8 text-xs text-muted-foreground">
            <div className="flex w-full flex-col items-center justify-between gap-3 md:text-sm lg:flex-row">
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

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
                <Link href="/privacy" className="transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" className="transition-colors hover:text-foreground">
                  Terms &amp; Conditions
                </Link>
              </div>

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
          </footer>
        </div>
      </section>
    </main>
  )
}
