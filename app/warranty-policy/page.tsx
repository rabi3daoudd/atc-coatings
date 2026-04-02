import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"

const items = [
  {
    title: "Warranty Basis",
    body:
      "Warranty coverage is defined by the written contract, manufacturer requirements, approved substrate conditions, and the specific coating system selected for the project.",
  },
  {
    title: "Coverage Expectations",
    body:
      "ATC supports workmanship issues directly related to completed scope when the substrate, environment, and maintenance conditions remain consistent with the agreed application requirements.",
  },
  {
    title: "Exclusions",
    body:
      "Normal wear, abuse, structural movement, moisture intrusion, chemical exposure outside the design basis, deferred maintenance, or unauthorized alterations are generally excluded unless expressly covered in writing.",
  },
  {
    title: "Notice",
    body:
      "Potential warranty concerns should be reported promptly with the project location, affected area, photographs if available, and the approximate date the issue was first observed.",
  },
]

export default function WarrantyPolicyPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="border-b border-surface-container-high bg-surface-container-low pt-36 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
            Warranty Policy
          </p>
          <h1 className="font-display mb-6 text-5xl font-bold tracking-[-0.03em] text-on-surface md:text-6xl">
            Warranty guidance for completed coating work.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-on-surface-variant">
            Warranty terms vary by project, specification, and system. This page outlines the usual
            framework used to evaluate coverage.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-px bg-surface-container-high">
            {items.map((item) => (
              <article key={item.title} className="bg-surface p-8">
                <h2 className="font-display mb-3 text-2xl font-bold text-on-surface">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-on-surface-variant">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
