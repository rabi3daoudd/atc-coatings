"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { ArrowRight, Shield, Bot, FlaskConical, Activity, Check } from "lucide-react"

export default function DesignSystemPage() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedColor(text)
    setTimeout(() => setCopiedColor(null), 2000)
  }

  const colors = [
    { name: "Primary", var: "--color-primary", hex: "#B8860B", class: "bg-primary" },
    { name: "Primary Container", var: "--color-primary-container", hex: "#D4AF37", class: "bg-primary-container" },
    { name: "Surface", var: "--color-surface", hex: "#F5F5F0", class: "bg-surface" },
    { name: "Surface Container Low", var: "--color-surface-container-low", hex: "#E8E8E0", class: "bg-surface-container-low" },
    { name: "Surface Container Lowest", var: "--color-surface-container-lowest", hex: "#F8F8F5", class: "bg-surface-container-lowest" },
    { name: "On Surface", var: "--color-on-surface", hex: "#1A1A1A", class: "bg-on-surface" },
    { name: "Accent", var: "--color-accent", hex: "#E0E0D8", class: "bg-accent" },
  ]

  const fontSizes = [
    { name: "Display XL", class: "text-7xl", size: "72px" },
    { name: "Display L", class: "text-6xl", size: "60px" },
    { name: "Display M", class: "text-5xl", size: "48px" },
    { name: "Heading L", class: "text-4xl", size: "36px" },
    { name: "Heading M", class: "text-3xl", size: "30px" },
    { name: "Heading S", class: "text-2xl", size: "24px" },
    { name: "Body L", class: "text-xl", size: "20px" },
    { name: "Body M", class: "text-lg", size: "18px" },
    { name: "Body S", class: "text-base", size: "16px" },
    { name: "Label", class: "text-sm", size: "14px" },
    { name: "Caption", class: "text-xs", size: "12px" },
  ]

  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />
      
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-16">
            <h1 className="font-display text-6xl font-bold tracking-[-0.02em] text-on-surface mb-4">
              Design System
            </h1>
            <p className="text-xl text-on-surface-variant max-w-2xl">
              Precision Industrialism design language for ATC Coating
            </p>
          </div>

          {/* Typography Section */}
          <section className="mb-20">
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Typography</h2>
            
            <div className="bg-surface-container-lowest p-8 rounded-sm mb-8">
              <h3 className="text-2xl font-bold mb-6 text-on-surface">Fonts</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.05em] text-primary mb-4">
                    Display / Headings
                  </p>
                  <p className="font-display text-5xl font-bold text-on-surface mb-2">
                    Space Grotesk
                  </p>
                  <p className="text-on-surface-variant">
                    Used for headlines, titles, and display text
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.05em] text-primary mb-4">
                    Body Text
                  </p>
                  <p className="text-5xl font-normal text-on-surface mb-2">
                    Manrope
                  </p>
                  <p className="text-on-surface-variant">
                    Used for body copy, labels, and UI text
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-sm">
              <h3 className="text-2xl font-bold mb-6 text-on-surface">Type Scale</h3>
              <div className="space-y-6">
                {fontSizes.map((font) => (
                  <div key={font.name} className="border-b border-outline-variant pb-4 last:border-0">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-sm text-on-surface-variant">{font.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{font.size}</span>
                    </div>
                    <p className={`${font.class} font-display font-bold text-on-surface`}>
                      Precision Finishing Evolved
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Color Palette */}
          <section className="mb-20">
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Color Palette</h2>
            <p className="text-on-surface-variant mb-8">
              Industrial Gold palette with neutral tones for technical precision
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => copyToClipboard(color.hex)}
                  className="group relative bg-surface-container-lowest p-6 rounded-sm hover:shadow-lg transition-all duration-300 text-left"
                >
                  <div className={`${color.class} w-full h-32 rounded-sm mb-4 shadow-sm`} />
                  <h4 className="font-display font-bold text-lg text-on-surface mb-1">
                    {color.name}
                  </h4>
                  <p className="text-sm text-on-surface-variant font-mono mb-1">{color.hex}</p>
                  <p className="text-xs text-muted-foreground font-mono">{color.var}</p>
                  
                  {copiedColor === color.hex && (
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded text-xs flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Copied
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Buttons */}
          <section className="mb-20">
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Buttons</h2>
            
            <div className="bg-surface-container-lowest p-8 rounded-sm space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-on-surface">Primary Buttons</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                    PRIMARY BUTTON
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-primary to-primary-container text-primary-foreground font-semibold rounded-md opacity-50 cursor-not-allowed">
                    DISABLED
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 text-on-surface">Secondary Buttons</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="px-6 py-3 text-on-surface font-semibold hover:text-primary transition-colors relative after:absolute after:bottom-2 after:left-6 after:right-6 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300">
                    SECONDARY BUTTON
                  </button>
                  <button className="px-6 py-3 border-2 border-outline text-on-surface font-semibold rounded-md hover:border-primary hover:text-primary transition-colors">
                    OUTLINED
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 text-on-surface">Small Buttons</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="px-4 py-2 bg-gradient-to-br from-primary to-primary-container text-primary-foreground text-sm font-semibold rounded-md hover:shadow-lg transition-all">
                    SMALL BUTTON
                  </button>
                  <button className="px-4 py-2 text-on-surface text-sm font-semibold hover:text-primary transition-colors">
                    TEXT SMALL
                  </button>
                </div>
              </div>

              <div className="bg-on-surface p-6 rounded-sm">
                <h3 className="text-xl font-bold mb-4 text-surface">On Dark Background</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="px-6 py-3 bg-gradient-to-br from-primary-container to-primary text-on-surface font-semibold rounded-md hover:shadow-lg transition-all">
                    PRIMARY INVERSE
                  </button>
                  <button className="px-6 py-3 text-surface font-semibold hover:text-primary-container transition-colors">
                    TEXT INVERSE
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Icons */}
          <section className="mb-20">
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Icons</h2>
            
            <div className="bg-surface-container-lowest p-8 rounded-sm">
              <p className="text-on-surface-variant mb-6">
                Using Lucide React icons with 1.5px stroke weight for technical precision
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
                {[Shield, Bot, FlaskConical, Activity, ArrowRight, Check].map((Icon, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-4 hover:bg-surface-container-low rounded-sm transition-colors">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    <span className="text-xs text-on-surface-variant">{Icon.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Spacing */}
          <section className="mb-20">
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Spacing Scale</h2>
            
            <div className="bg-surface-container-lowest p-8 rounded-sm">
              <div className="space-y-4">
                {[1, 2, 3, 4, 6, 8, 12, 16, 20, 24].map((space) => (
                  <div key={space} className="flex items-center gap-4">
                    <span className="text-sm text-on-surface-variant w-16 font-mono">
                      {space * 4}px
                    </span>
                    <div 
                      className="bg-primary h-8" 
                      style={{ width: `${space * 4}px` }}
                    />
                    <span className="text-xs text-muted-foreground font-mono">
                      {space > 1 ? `gap-${space}` : 'gap-1'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Design Principles */}
          <section>
            <h2 className="font-display text-4xl font-bold mb-8 text-on-surface">Design Principles</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-sm">
                <h3 className="font-display text-xl font-bold mb-3 text-on-surface">
                  No-Line Rule
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Use background color shifts instead of borders for tonal layering and depth
                </p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-sm">
                <h3 className="font-display text-xl font-bold mb-3 text-on-surface">
                  Industrial Gold
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Limited palette emphasizing industrial gold with neutral tones for technical precision
                </p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-sm">
                <h3 className="font-display text-xl font-bold mb-3 text-on-surface">
                  Typography Contrast
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Bold geometric headings paired with clean body text for maximum legibility
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
