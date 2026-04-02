"use client"

import { Shield, Bot, FlaskConical, Activity } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const capabilities = [
  {
    icon: Shield,
    title: "Aerospace Defense",
    description: "Extreme heat resistance and chemical shielding for mission-critical components.",
    features: ["MIL-SPEC COMPLIANCE", "THERMAL BARRIERS", "RADAR ABSORBENT"],
    featured: true,
  },
  {
    icon: Bot,
    title: "ROBOTIC APPLICATION",
    description: "Micron-level consistency across high-volume production lines.",
    features: [],
  },
  {
    icon: FlaskConical,
    title: "R&D LAB",
    description: "Custom chemical engineering for unique substrate challenges.",
    features: [],
  },
]

export function Capabilities() {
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
    <section ref={sectionRef} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`flex items-end justify-between mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-3">
              OUR CORE CAPABILITIES
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-on-surface">
              BUILT ON EXPERIENCE
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="w-32 h-px bg-outline-variant" />
            <span className="font-display text-4xl text-outline-variant">
              01 <span className="text-muted-foreground">/ 04</span>
            </span>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-0">

          {/* Left — Aerospace Defense spans full height */}
          <div
            className={`p-10 flex flex-col justify-between bg-surface-container-lowest group transition-all duration-500 border-r border-surface-container-high ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <Shield className="w-10 h-10 text-primary mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" strokeWidth={1.5} />
              <h3 className="font-display text-2xl font-bold text-on-surface mb-4 uppercase tracking-wide">
                Commercial Painting
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                Interior and exterior paint coatings for commercial and institutional projects throughout Ontario. From hospitals and schools to office towers and industrial facilities — applied with precision and care.
              </p>
              <ul className="space-y-3">
                {["INTERIOR & EXTERIOR COATINGS", "EPOXY FLOOR SYSTEMS", "INSTITUTIONAL PROJECTS", "COMPETITIVE BIDDING"].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <span className="text-primary font-bold">+</span>
                    <span className="font-semibold text-on-surface tracking-wide">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10 pt-8 border-t border-surface-container-high">
              <p className="text-xs uppercase tracking-[0.1em] text-on-surface-variant mb-1">Est. in Ottawa</p>
              <p className="font-display text-lg font-bold text-primary">February 2002</p>
            </div>
          </div>

          {/* Right — stacked cards */}
          <div className="flex flex-col">
            {/* Robotic Application */}
            <div
              className={`p-8 bg-surface-container-low group transition-all duration-500 border-b border-surface-container-high flex-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              <Bot className="w-8 h-8 text-primary mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" strokeWidth={1.5} />
              <h3 className="font-display text-lg font-bold text-on-surface mb-2 uppercase tracking-wide">
                Specialty Finishes
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Decorative and faux finishes, staining, lacquering, varnishing, and wallcovering installation for premium interiors.
              </p>
            </div>

            {/* R&D Lab */}
            <div
              className={`p-8 bg-surface-container-low group transition-all duration-500 border-b border-surface-container-high flex-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <FlaskConical className="w-8 h-8 text-primary mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" strokeWidth={1.5} />
              <h3 className="font-display text-lg font-bold text-on-surface mb-2 uppercase tracking-wide">
                Surface Preparation
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Sandblasting, chemical cleaning, plaster and drywall repairs - the foundation of a lasting finish.
              </p>
            </div>

            {/* Process Analytics */}
            <div
              className={`p-8 bg-on-surface flex items-center justify-between group transition-all duration-500 hover:bg-on-surface/90 flex-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '450ms' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-primary-container group-hover:animate-pulse" strokeWidth={1.5} />
                  <h4 className="font-display text-lg font-bold text-surface uppercase">
                    Quality Control
                  </h4>
                </div>
                <p className="text-surface-container-high text-sm max-w-[200px]">
                  Regular job status reports, extended warranties, and on-site quality monitoring on every project.
                </p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="font-display text-4xl font-bold text-primary-container tabular-nums">30+</p>
                <p className="text-xs uppercase tracking-[0.05em] text-surface-container-high">
                  Years Combined Experience
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
