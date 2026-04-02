import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { company } from "@/lib/site-data"

const sections = [
  {
    title: "Information We Receive",
    body:
      "ATC may receive contact details, company names, project locations, specification documents, and other information submitted through email, phone calls, or estimating conversations.",
  },
  {
    title: "How Information Is Used",
    body:
      "Information is used to respond to inquiries, review scopes, prepare estimates, coordinate projects, and maintain reasonable business records related to customer relationships and active work.",
  },
  {
    title: "Disclosure",
    body:
      "ATC does not sell customer information. Project information may be shared with employees, subcontractors, suppliers, consultants, or service providers only when required to price, deliver, or support the requested work.",
  },
  {
    title: "Retention",
    body:
      "Records are retained for as long as reasonably necessary for estimating, project administration, warranty support, legal compliance, and internal business operations.",
  },
  {
    title: "Requests",
    body:
      "Questions about privacy practices or record updates can be directed to ATC using the contact details below.",
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="border-b border-surface-container-high bg-surface-container-low pt-36 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
            Privacy Policy
          </p>
          <h1 className="font-display mb-6 text-5xl font-bold tracking-[-0.03em] text-on-surface md:text-6xl">
            Privacy and information handling.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-on-surface-variant">
            This page summarizes how {company.shortName} handles business contact information and
            project-related communications.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-px bg-surface-container-high">
            {sections.map((section) => (
              <article key={section.title} className="bg-surface p-8">
                <h2 className="font-display mb-3 text-2xl font-bold text-on-surface">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-on-surface-variant">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-sm border border-surface-container-high bg-surface-container-low p-8 text-sm leading-relaxed text-on-surface-variant">
            Contact: <a href={company.emailHref} className="text-primary">{company.email}</a> or{" "}
            <a href={company.phoneHref} className="text-primary">{company.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
