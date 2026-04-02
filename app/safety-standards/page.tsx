import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"

const standards = [
  {
    title: "Site Safety Planning",
    body:
      "ATC plans work around access controls, occupied conditions, isolation requirements, and trade sequencing before mobilization.",
  },
  {
    title: "Surface Preparation Controls",
    body:
      "Containment, dust control, ventilation, and appropriate handling of cleaning agents or preparation materials are coordinated to suit the site and specification.",
  },
  {
    title: "Worker Protection",
    body:
      "Crew members are expected to use task-appropriate personal protective equipment and follow site-specific health and safety procedures.",
  },
  {
    title: "Documentation",
    body:
      "Safety documentation, site orientation compliance, and coordination records are maintained in line with project requirements and applicable regulations.",
  },
]

export default function SafetyStandardsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="border-b border-surface-container-high bg-on-surface pt-36 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary-container">
            Safety Standards
          </p>
          <h1 className="font-display mb-6 text-5xl font-bold tracking-[-0.03em] text-surface md:text-6xl">
            Safety is built into planning, prep, and site coordination.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-surface-container-high">
            ATC’s project approach is designed for controlled work areas, occupied facilities, and
            specification-driven environments where finish quality and jobsite discipline both matter.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-px bg-surface-container-high">
            {standards.map((item) => (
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
