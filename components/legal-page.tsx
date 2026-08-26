import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { DeveloperCreditBottom } from "@/components/developer-credit"
import type { LegalDoc } from "@/lib/legal-content"
import { CONTACT_EMAIL } from "@/lib/site"

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-foreground/10">
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="ParkVahan logo" width={32} height={32} className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-base font-semibold tracking-tight">
              <span className="text-foreground">Park</span>
              <span className="text-primary">Vahan</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </header>

      <article className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <h1 className="text-balance font-sans text-3xl font-semibold tracking-tight md:text-4xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Effective date: {doc.effectiveDate}</p>
        <p className="mt-6 leading-relaxed text-muted-foreground">{doc.intro}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-lg font-semibold md:text-xl">{section.heading}</h2>
            {section.blocks.map((block, i) =>
              block.type === "p" ? (
                <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {block.text}
                </p>
              ) : (
                <ul key={i} className="mt-3 space-y-2">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                      <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 pt-4 text-xs text-muted-foreground sm:text-sm">
          <div>
            Questions? Write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </div>
          <DeveloperCreditBottom />
        </footer>
      </article>
    </main>
  )
}
