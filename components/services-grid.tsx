"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { services } from "@/lib/site-data"

export function ServicesGrid() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">

        <div className={`flex items-end justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-3">WHAT WE DO</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-on-surface">OUR SERVICES</h2>
          </div>
          <Link href="/services" className="hidden md:flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300">
            VIEW ALL <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`group relative overflow-hidden rounded-sm aspect-[4/3] transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              } ${index === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : ''}`}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent group-hover:from-on-surface/90 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <h3 className={`font-display font-bold text-surface leading-tight text-balance ${index === 0 ? 'text-xl md:text-2xl' : 'text-sm md:text-base'}`}>
                  {service.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs text-primary-container mt-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  Learn more <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link href="/services" className="flex items-center gap-2 text-sm font-semibold text-primary">
            VIEW ALL SERVICES <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  )
}
