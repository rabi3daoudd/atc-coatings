import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { company, services, siteImages } from "@/lib/site-data"

const pillars = [
  "Commercial and institutional bid work",
  "Surface preparation and specialty finishes",
  "Province-wide mobilization for large projects",
  "Quality reporting with warranty-backed execution",
]

const process = [
  {
    title: "Review",
    description:
      "We assess substrates, access requirements, occupied conditions, and schedule constraints before pricing.",
  },
  {
    title: "Coordinate",
    description:
      "ATC works with consultants, general contractors, and site teams to sequence work cleanly and safely.",
  },
  {
    title: "Deliver",
    description:
      "Every project is completed with disciplined prep, manufacturer-compliant application, and documented closeout.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="bg-on-surface pt-36 pb-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary-container">
              About ATC
            </p>
            <h1 className="font-display mb-6 max-w-3xl text-5xl font-bold tracking-[-0.03em] text-surface md:text-7xl">
              Built for demanding commercial coatings work.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-surface-container-high">
              {company.name} has delivered painting, wallcovering, epoxy, surface preparation, and
              specialty finishing work since {company.founded}. The business is structured around
              disciplined estimating, dependable site execution, and long-term finish performance.
            </p>
          </div>

          <div className="grid gap-px bg-surface/10">
            {[
              { label: "Founded", value: "2002" },
              { label: "Core Focus", value: "Commercial + Institutional" },
              { label: "Coverage", value: "Ontario" },
            ].map((item) => (
              <div key={item.label} className="bg-surface/5 p-6 backdrop-blur-sm">
                <p className="mb-2 text-xs uppercase tracking-[0.08em] text-surface-container-high">
                  {item.label}
                </p>
                <p className="font-display text-2xl font-bold text-surface">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-sm bg-surface-container-low">
            <Image
              src={siteImages.aboutFacility}
              alt="ATC coating facility"
              fill
              className="object-cover"
            />
          </div>

          <div className="grid gap-8 content-start">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                Company Profile
              </p>
              <h2 className="font-display mb-4 text-4xl font-bold tracking-[-0.02em] text-on-surface">
                Straightforward execution, specified correctly.
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant">
                ATC focuses on work where finish quality, substrate conditions, access planning, and
                coordination matter. That includes occupied buildings, phased rollouts, institutional
                spaces, and projects with strict preparation or shutdown requirements.
              </p>
            </div>

            <div className="grid gap-px bg-surface-container-high md:grid-cols-2">
              {pillars.map((item) => (
                <div key={item} className="flex gap-3 bg-surface p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-on-surface-variant">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-surface-container-high bg-surface-container-low py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                Working Method
              </p>
              <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-on-surface">
                How projects move through ATC.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-on-surface-variant">
              The process is built to reduce surprises on site and keep finish systems aligned with
              the specification, schedule, and building conditions.
            </p>
          </div>

          <div className="grid gap-px bg-surface-container-high md:grid-cols-3">
            {process.map((step, index) => (
              <div key={step.title} className="bg-surface p-8">
                <p className="mb-4 text-xs uppercase tracking-[0.08em] text-primary">
                  0{index + 1}
                </p>
                <h3 className="font-display mb-3 text-2xl font-bold text-on-surface">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                Service Coverage
              </p>
              <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-on-surface">
                Core scopes delivered by one contractor.
              </h2>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-on-surface"
            >
              Discuss a project <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-px bg-surface-container-high md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.slug} className="bg-surface p-6">
                <p className="mb-3 text-xs uppercase tracking-[0.08em] text-primary">{service.tag}</p>
                <h3 className="font-display mb-3 text-xl font-bold text-on-surface">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
