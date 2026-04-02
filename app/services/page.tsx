import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { company, services } from "@/lib/site-data"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-4">
            WHAT WE DO
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-[-0.02em] text-on-surface mb-6">
            OUR SERVICES
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
            From surface preparation to final coat — ATC delivers precision finishes for commercial and institutional projects across Ontario.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-container-high">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative bg-surface overflow-hidden flex flex-col hover:bg-surface-container-lowest transition-colors duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-on-surface/20 group-hover:bg-on-surface/10 transition-colors duration-300" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-on-surface group-hover:text-primary transition-colors mb-2 leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-primary opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    LEARN MORE <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-on-surface mb-4">
            READY TO GET STARTED?
          </h2>
          <p className="text-on-surface-variant mb-8 leading-relaxed">
            Contact us to review your scope, tender, or site requirements. We serve commercial and institutional clients throughout Ontario.
          </p>
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            CALL {company.phoneDisplay} <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
