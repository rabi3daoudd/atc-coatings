import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { company, services } from "@/lib/site-data"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Phone } from "lucide-react"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  const others = services.filter((s) => s.slug !== slug).slice(0, 3)
  const serviceFacts = [
    {
      label: "Project type",
      value: "Commercial and institutional work",
    },
    {
      label: "Coverage",
      value: company.coverage,
    },
    {
      label: "Service line",
      value: service.tag,
    },
    {
      label: "Support",
      value: "Pricing, product coordination, and clean closeout",
    },
  ]

  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden bg-on-surface">
        <div className="relative h-[27rem] md:h-[33rem]">
          <Image src={service.image} alt={service.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-on-surface/55 via-on-surface/45 to-on-surface/78" />
          <div className="absolute inset-0">
            <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pb-10 pt-28 md:pb-12 md:pt-32">
              <Link
                href="/services"
                className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wide text-surface-container-high hover:text-surface transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All Services
              </Link>

              <div className="max-w-3xl">
                <span className="mb-3 inline-flex text-xs font-semibold uppercase tracking-[0.08em] text-primary-container">
                  {service.tag}
                </span>
                <h1 className="font-display text-4xl font-bold leading-tight text-surface text-balance md:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface-container-high md:text-lg">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[minmax(0,1fr)_320px] md:items-start">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
              SERVICE OVERVIEW
            </p>
            <p className="max-w-3xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
              {service.body}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {serviceFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-md border border-surface-container-high bg-surface-container-low p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-md border border-surface-container-high bg-surface-container-low p-8 shadow-sm">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
              CONTACT ATC
            </p>
            <h3 className="font-display text-xl font-bold text-on-surface">
              Ready to discuss your project?
            </h3>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-on-surface-variant">
              ATC serves commercial and institutional clients throughout Ontario. Send your scope, drawings, or tender details and our team will coordinate next steps.
            </p>

            <div className="space-y-3">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                CONTACT US <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={company.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-outline-variant px-6 py-3 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" /> {company.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Other Services */}
      <section className="border-t border-surface-container-high bg-surface-container-low py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                MORE SERVICES
              </p>
              <h2 className="font-display text-2xl font-bold text-on-surface">
                Related service lines
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-container"
            >
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group overflow-hidden rounded-md border border-surface-container-high bg-surface transition-colors hover:border-outline-variant hover:bg-surface-container-lowest"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-on-surface/15 transition-colors group-hover:bg-on-surface/10" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary">
                    {s.tag}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-tight text-on-surface transition-colors group-hover:text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                    {s.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
