import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Capabilities } from "@/components/capabilities"
import { ServicesGrid } from "@/components/services-grid"
import { TechIntegration } from "@/components/tech-integration"
import { IndustriesSection as Industries } from "@/components/industries-section"
import { Certifications } from "@/components/certifications"
import { Stats } from "@/components/stats"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <Hero />
      <Capabilities />
      <ServicesGrid />
      <TechIntegration />
      <Industries />
      <Certifications />
      <Stats />
      <CTASection />
      <Footer />
    </main>
  )
}
