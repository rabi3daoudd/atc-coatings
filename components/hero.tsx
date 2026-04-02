"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Phone } from "lucide-react"
import { siteImages } from "@/lib/site-data"

export function Hero() {
  return (
    <section className="relative min-h-screen bg-on-surface flex flex-col overflow-hidden">

      {/* Split layout */}
      <div className="relative flex-1 grid lg:grid-cols-2 min-h-screen">

        {/* LEFT — dark content panel */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-36 pb-20 animate-in fade-in slide-in-from-left-8 duration-700">

          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/20 border border-primary/30 text-primary-container text-xs font-semibold uppercase tracking-[0.08em] rounded-sm mb-8">
            Celebrating 25 Years in Business
          </span>

          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.9] tracking-[-0.03em] text-surface mb-8">
            PRECISION
            <br />
            <span className="text-primary-container italic">FINISHING</span>
            <br />
            EVOLVED.
          </h1>

          <p className="text-surface-container-high text-lg leading-relaxed max-w-md mb-10 animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
            Commercial and institutional painting, epoxy coatings, wallcoverings, and sandblasting across Ontario. Over 30 years of combined expertise — delivered with integrity on every project.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-left-8 duration-700 delay-300">
            <Link
              href="/services"
              className="group flex items-center gap-2 px-7 py-3.5 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-sm hover:shadow-[0_0_30px_rgba(122,88,42,0.4)] hover:scale-105 transition-all duration-300"
            >
              EXPLORE SERVICES
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:6135234170"
              className="group flex items-center gap-2 px-7 py-3.5 border border-surface/20 text-surface font-semibold rounded-sm hover:border-primary-container hover:text-primary-container transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              613-523-4170
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-16 pt-8 border-t border-surface/10 grid grid-cols-3 gap-6 animate-in fade-in duration-700 delay-500">
            {[
              { value: "2002", label: "Founded" },
              { value: "30+", label: "Yrs Experience" },
              { value: "ON", label: "Province-Wide" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-primary-container">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.08em] text-surface-container-high mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — painters image panel */}
        <div className="relative hidden lg:flex animate-in fade-in slide-in-from-right-8 duration-700 delay-150">
          <Image
            src={siteImages.hero}
            alt="ATC Coatings painters at work"
            fill
            className="object-cover object-top"
            priority
          />
          {/* Blend left edge into dark panel */}
          <div className="absolute inset-0 bg-gradient-to-r from-on-surface via-on-surface/10 to-transparent" />
        </div>

      </div>

    </section>
  )
}
