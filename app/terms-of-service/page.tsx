import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { company } from "@/lib/site-data"

const terms = [
  {
    title: "General Use",
    body:
      "Website information is provided for general business reference only and does not constitute a binding offer, tender, or scope commitment.",
  },
  {
    title: "Project Pricing",
    body:
      "Quotations, bids, and pricing are subject to review of drawings, specifications, site conditions, exclusions, schedule requirements, and any written clarifications issued by ATC.",
  },
  {
    title: "Scope and Changes",
    body:
      "Work scopes are governed by the final written agreement, including approved drawings, specifications, alternates, exclusions, and any authorized change directives.",
  },
  {
    title: "Scheduling",
    body:
      "Production timelines depend on site readiness, access, weather, material availability, coordination with other trades, and prompt resolution of site constraints outside ATC control.",
  },
  {
    title: "Liability",
    body:
      "To the maximum extent permitted by law, ATC is not responsible for indirect or consequential losses arising from reliance on website content or incomplete third-party information supplied during early pricing discussions.",
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="border-b border-surface-container-high bg-on-surface pt-36 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary-container">
            Terms of Service
          </p>
          <h1 className="font-display mb-6 text-5xl font-bold tracking-[-0.03em] text-surface md:text-6xl">
            General terms for website and preconstruction use.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-surface-container-high">
            These terms apply to general use of the site and business information made available by{" "}
            {company.name}.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-px bg-surface-container-high">
            {terms.map((term) => (
              <article key={term.title} className="bg-surface p-8">
                <h2 className="font-display mb-3 text-2xl font-bold text-on-surface">
                  {term.title}
                </h2>
                <p className="text-sm leading-relaxed text-on-surface-variant">{term.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
