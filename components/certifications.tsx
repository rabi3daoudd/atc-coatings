"use client"

import { Award, CheckCircle2, FileCheck, Shield } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const certifications = [
  {
    icon: Award,
    code: "25 Years",
    title: "In Business"
  },
  {
    icon: Shield,
    code: "30+ Years",
    title: "Combined Experience"
  },
  {
    icon: FileCheck,
    code: "Extended",
    title: "Warranties Offered"
  },
  {
    icon: CheckCircle2,
    code: "Competitive",
    title: "Bidding & Pricing"
  }
]

export function Certifications() {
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
    <section ref={sectionRef} className="py-20 bg-on-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary-container mb-3">
              WHY CHOOSE ATC
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-surface mb-6">
              EXPERTISE &amp; INTEGRITY
            </h2>
            <p className="text-surface-container-high text-lg leading-relaxed mb-8">
              Founded in February 2002 by Teodoro Oliviero and Ryan O&apos;Grady, ATC brings over 30 years of combined experience to every project. Our goal is simple: competitive pricing, honest communication, and quality you can see.
            </p>
            <button className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
              CONTACT US TODAY
              <CheckCircle2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={cert.code}
                className={`group p-6 bg-surface-container-low hover:bg-surface transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <cert.icon 
                  className="w-10 h-10 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" 
                  strokeWidth={1.5} 
                />
                <p className="font-display text-lg font-bold text-on-surface mb-1">
                  {cert.code}
                </p>
                <p className="text-xs text-on-surface-variant uppercase tracking-wide">
                  {cert.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
