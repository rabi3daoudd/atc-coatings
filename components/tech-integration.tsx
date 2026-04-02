"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { siteImages } from "@/lib/site-data"

const steps = [
  {
    number: "01",
    title: "Surface Preparation",
    description: "Sandblasting, plaster and drywall repairs, and chemical cleaning to ensure a clean, stable substrate before any coating is applied.",
  },
  {
    number: "02",
    title: "Coating Application",
    description: "Interior and exterior paints, epoxy systems, stains, lacquers, varnishes, wallcoverings, and acrylic stucco — applied by skilled tradespeople with decades of experience.",
  },
  {
    number: "03",
    title: "Quality & Sign-Off",
    description: "Regular job status reports, on-site quality control, and extended warranties ensure every project meets ATC's standards before we hand over the keys.",
  },
]

export function TechIntegration() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section ref={sectionRef} className="py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Painting Image */}
          <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative aspect-[4/5] bg-on-surface rounded-sm overflow-hidden group">
              <Image
                src={siteImages.process}
                alt="ATC Coatings professional painter at work"
                fill
                className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Step badge */}
              <div className="absolute top-8 left-8 bg-primary/90 backdrop-blur-sm px-4 py-3 rounded-sm shadow-lg">
                <p className="text-xs uppercase tracking-[0.05em] text-primary-foreground/80">
                  Current Step
                </p>
                <p className="font-display text-2xl font-bold text-primary-foreground">
                  {String(activeStep + 1).padStart(2, "0")} / 03
                </p>
              </div>
              {/* Active step label */}
              <div className="absolute bottom-8 left-8 right-8 bg-on-surface/80 backdrop-blur-sm px-4 py-3 rounded-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-container mb-0.5">
                  {steps[activeStep].title}
                </p>
                <div className="flex gap-1.5 mt-2">
                  {steps.map((_, i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i === activeStep ? "bg-primary" : "bg-surface/30"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={`bg-surface-container p-10 lg:p-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-3">
              HOW WE WORK
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-surface mb-2">
              OUR <span className="italic font-normal">PROCESS</span>
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-on-surface mb-10">
              START TO FINISH.
            </h2>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left flex gap-6 p-4 rounded-sm transition-all duration-300 ${
                    activeStep === index
                      ? 'bg-surface-container-high'
                      : 'hover:bg-surface-container-low'
                  }`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    activeStep === index
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-outline-variant'
                  }`}>
                    <span className="font-display text-sm font-bold">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-on-surface mb-1">
                      {step.title}
                    </h4>
                    <p className={`text-on-surface-variant text-sm leading-relaxed transition-all duration-300 ${
                      activeStep === index ? 'opacity-100 max-h-24' : 'opacity-60 max-h-0 overflow-hidden md:max-h-24 md:opacity-100'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-8 flex gap-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    index === activeStep ? 'bg-primary' : 'bg-outline-variant'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
