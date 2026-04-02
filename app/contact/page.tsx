import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { company } from "@/lib/site-data"

const inquiries = [
  "Commercial painting tenders",
  "Institutional repainting and occupied work",
  "Epoxy and specialty coating systems",
  "Wallcovering and decorative finish scopes",
]

const workflow = [
  "Send drawings, specifications, or a scope summary.",
  "ATC reviews substrate conditions, access, and sequencing requirements.",
  "You receive a clear response for pricing, site review, or next-step coordination.",
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="bg-surface-container-low pt-36 pb-18">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
            Contact
          </p>
          <h1 className="font-display mb-6 max-w-4xl text-5xl font-bold tracking-[-0.03em] text-on-surface md:text-7xl">
            Start with a scope, site condition, or tender package.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            ATC works with owners, consultants, construction managers, and general contractors on
            commercial and institutional work across Ontario.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-px bg-surface-container-high">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: company.phoneDisplay,
                href: company.phoneHref,
              },
              {
                icon: Mail,
                label: "Email",
                value: company.email,
                href: company.emailHref,
              },
              {
                icon: MapPin,
                label: "Mailing Address",
                value: company.addressLines.join(", "),
              },
              {
                icon: Clock3,
                label: "Typical Response",
                value: "Within 1 business day for estimating inquiries",
              },
            ].map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-surface-container-low text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-[0.08em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="text-base font-medium text-on-surface">{item.value}</p>
                  </div>
                </>
              )

              return (
                <div key={item.label} className="bg-surface p-6">
                  {item.href ? (
                    <a href={item.href} className="flex gap-4 transition-colors hover:text-primary">
                      {content}
                    </a>
                  ) : (
                    <div className="flex gap-4">{content}</div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="rounded-sm border border-surface-container-high bg-surface-container-low p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
              Project Form
            </p>
            <h2 className="font-display mb-4 text-3xl font-bold text-on-surface">
              Send the core project details in one pass.
            </h2>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
              Use the form for estimating requests, site reviews, or early scope discussions. It is
              structured around the information ATC typically needs to route the inquiry quickly.
            </p>

            <ContactForm />
          </div>
        </div>
      </section>

      <section className="border-y border-surface-container-high bg-surface-container-low py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
              Best For
            </p>
            <h2 className="font-display mb-6 text-3xl font-bold text-on-surface">
              The fastest way to reach the right estimator.
            </h2>
            <div className="grid gap-px bg-surface-container-high">
              {inquiries.map((item) => (
                <div key={item} className="bg-surface px-5 py-4 text-sm text-on-surface-variant">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
              Estimating Workflow
            </p>
            <div className="grid gap-4">
              {workflow.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <div className="font-display text-xl font-bold text-primary">0{index + 1}</div>
                  <p className="text-sm leading-relaxed text-on-surface-variant">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={company.emailHref}
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-on-surface"
              >
                Email info@ <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-surface-container-high px-6 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                Call {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
