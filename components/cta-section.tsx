"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { company, siteImages } from "@/lib/site-data"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={siteImages.ctaBackground}
          alt="ATC Coating Facility"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-on-surface/85" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className={`text-center max-w-3xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary-container mb-4">
              GET IN TOUCH
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.02em] text-surface mb-6 text-balance">
              READY TO START YOUR PROJECT?
            </h2>
            <p className="text-surface-container-high text-lg leading-relaxed mb-10">
              Whether you&apos;re pricing a tender, planning a site review, or preparing an upcoming project, ATC brings the expertise and integrity you need. Call us or send a message to discuss your scope with our team.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
                CONTACT US
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href={company.phoneHref} className="group flex items-center gap-2 px-8 py-4 border-2 border-surface text-surface font-semibold rounded-sm hover:bg-surface hover:text-on-surface transition-all duration-300">
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                {company.phoneDisplay}
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-surface-container">
              <div className="grid grid-cols-3 gap-8 text-surface">
                <div>
                  <p className="font-display text-3xl font-bold text-primary-container mb-1">2002</p>
                  <p className="text-xs uppercase tracking-wide text-surface-container-high">Founded in Ottawa</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-primary-container mb-1">30+</p>
                  <p className="text-xs uppercase tracking-wide text-surface-container-high">Years Experience</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-primary-container mb-1">ON</p>
                  <p className="text-xs uppercase tracking-wide text-surface-container-high">Province-Wide</p>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
