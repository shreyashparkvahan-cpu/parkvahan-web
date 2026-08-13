import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

// Keep 404 responses out of the index — they should never compete with real pages.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <Image src="/logo.png" alt="ParkVahan logo" width={72} height={72} className="h-18 w-18 rounded-2xl object-cover" />
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-primary">Error 404</p>
      <h1 className="mt-3 text-balance font-sans text-3xl font-semibold tracking-tight md:text-5xl">
        This spot is empty.
      </h1>
      <p className="mt-4 max-w-md text-pretty text-muted-foreground md:text-lg">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to a reserved one.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-primary pl-5 pr-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </Link>
    </main>
  )
}
