import { Fragment } from "react"
import { Backdrop, SiteShell, type ShellVariant } from "@/components/site-shell"
import { CommunityView } from "@/components/views/community"
import { ContactView } from "@/components/views/contact"
import { FaqView } from "@/components/views/faq"
import { FeaturesView } from "@/components/views/features"
import { HomeView } from "@/components/views/home"
import { SolutionsView } from "@/components/views/solutions"

// The home page shows every section in one continuous scroll. Each section also
// has its own route (/features, /solutions, …) for direct linking and search,
// and carries the same backdrop it uses there, so scrolling the home page moves
// through the same sequence of backgrounds.
const SECTIONS: { id: ShellVariant; View: () => React.JSX.Element }[] = [
  { id: "home", View: HomeView },
  { id: "features", View: FeaturesView },
  { id: "solutions", View: SolutionsView },
  { id: "community", View: CommunityView },
  { id: "faq", View: FaqView },
  { id: "contact", View: ContactView },
]

/** Marks the boundary between two sections of the continuous home page scroll. */
function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative z-10 flex items-center gap-4">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-foreground/20" />
      <span className="h-1.5 w-1.5 rotate-45 bg-primary/70" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-foreground/20" />
    </div>
  )
}

export default function Landing() {
  return (
    // The shell draws no backdrop of its own here — each section brings its own.
    <SiteShell variant="none">
      <div className="flex flex-col gap-16 md:gap-24">
        {SECTIONS.map(({ id, View }, i) => (
          <Fragment key={id}>
            {i > 0 && <SectionDivider />}
            <section id={id} className="relative scroll-mt-24">
              <Backdrop variant={id} />
              <div className="relative">
                <View />
              </div>
            </section>
          </Fragment>
        ))}
      </div>
    </SiteShell>
  )
}
