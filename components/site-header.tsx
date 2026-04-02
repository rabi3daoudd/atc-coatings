"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-on-surface/95 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? "shadow-sm" : "border-b border-surface/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/atc-logo-white.svg"
              alt="ATC Advanced Technology Coatings Ltd"
              width={160}
              height={52}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Services", href: "/services" },
              { label: "Sectors", href: "/#sectors" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-surface hover:text-primary-container transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 h-px bg-primary-container w-0 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:6135234170"
            className="hidden md:block text-sm font-medium text-surface/70 hover:text-primary-container transition-colors"
          >
            613-523-4170
          </a>
          <Link
            href="/contact"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-br from-primary to-primary-container text-primary-foreground text-sm font-semibold rounded-sm hover:shadow-lg hover:scale-105 transition-all duration-300 group"
          >
            CONTACT US
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button
            className="md:hidden text-surface"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-on-surface/95 backdrop-blur-xl transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-72 border-b border-surface/10" : "max-h-0"
        }`}
      >
        <nav className="px-6 py-4 flex flex-col gap-4">
          {[
            { label: "Services", href: "/services" },
            { label: "Sectors", href: "/#sectors" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-surface hover:text-primary-container transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a href="tel:6135234170" className="text-sm font-medium text-surface/60">
            613-523-4170
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-br from-primary to-primary-container text-primary-foreground text-sm font-semibold rounded-sm w-fit"
          >
            CONTACT US
            <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
