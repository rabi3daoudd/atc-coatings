"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { display: "2002", label: "FOUNDED IN OTTAWA", italic: false, isText: true },
  { display: "30+", label: "YEARS COMBINED EXPERIENCE", italic: false, isText: false },
  { display: "100%", label: "COMMERCIAL & INSTITUTIONAL", italic: false, isText: false },
  { display: "ON", label: "ACROSS ONTARIO", italic: true, isText: true },
]

export function Stats() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <p className={`font-display text-4xl md:text-5xl font-bold text-primary mb-2 ${stat.italic ? "italic" : ""} tabular-nums`}>
                {stat.display}
              </p>
              <p className="text-xs uppercase tracking-[0.05em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
