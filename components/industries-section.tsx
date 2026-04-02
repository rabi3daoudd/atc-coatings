"use client"

import { useEffect, useRef, useState } from "react"
import { Building2, School, Hotel, Factory } from "lucide-react"

const industries = [
  {
    icon: Building2,
    title: "Commercial",
    description: "Office towers, retail spaces, and mixed-use developments across Ontario — interior and exterior coating systems built to last.",
  },
  {
    icon: School,
    title: "Institutional",
    description: "Schools, hospitals, government buildings, and public facilities requiring durable, low-VOC compliant finishes.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    description: "Hotels, restaurants, and entertainment venues where decorative finishes and faux effects elevate the guest experience.",
  },
  {
    icon: Factory,
    title: "Industrial",
    description: "Warehouses, manufacturing plants, and utility facilities demanding heavy-duty epoxy coatings and sandblasting.",
  },
]

export function IndustriesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sectors" ref={sectionRef} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-3">
            SECTORS WE SERVE
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-on-surface">
            BUILT FOR ONTARIO
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div
              key={industry.title}
              className={`group p-8 bg-surface-container-lowest hover:bg-surface-container transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <industry.icon
                className="w-12 h-12 text-primary mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                strokeWidth={1.5}
              />
              <h3 className="font-display text-xl font-bold text-on-surface mb-3">
                {industry.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
