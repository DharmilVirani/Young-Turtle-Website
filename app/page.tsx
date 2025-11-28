"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const quotes = [
    "Surface-level data is noise.",
    "True opportunity lives in silence.",
    "Discipline uncovers value.",
    "Patience is a strategy.",
    "Depth brings clarity.",
  ]

  const services = [
    {
      title: "Market Depth Analysis",
      description: "Understanding the true structure beneath price movements.",
    },
    {
      title: "Price Action Behavior",
      description: "Decoding patterns and meanings in market microstructure.",
    },
    {
      title: "Model Research & Backtesting",
      description: "Scientific rigor in hypothesis validation and refinement.",
    },
    {
      title: "Risk and Volatility Studies",
      description: "Precision measurement of uncertainty and exposure.",
    },
  ]

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/5">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><defs><pattern id="ocean" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M0,50 Q25,40 50,50 T100,50" fill="none" stroke="%238FD7D2" strokeWidth="1" opacity="0.3"/><path d="M0,70 Q25,60 50,70 T100,70" fill="none" stroke="%238FD7D2" strokeWidth="1" opacity="0.2"/></pattern></defs><rect width="1200" height="600" fill="url(%23ocean)"/></svg>')`,
            backgroundSize: "200px 200px",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 leading-tight">
            <span className="text-accent">Depth</span> Reveals Value.
          </h1>
          <p className="text-xl md:text-2xl font-light text-muted-foreground mb-12 tracking-wide">
            Young Turtle — Quantitative Research for Indian Markets.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/research"
              className="px-8 py-3 bg-primary text-primary-foreground font-light tracking-wide hover:bg-secondary transition-colors"
            >
              Our Research
            </Link>
            <Link
              href="/philosophy"
              className="px-8 py-3 border border-primary text-primary font-light tracking-wide hover:bg-primary/5 transition-colors"
            >
              Firm Philosophy
            </Link>
          </div>
        </div>
      </section>

      {/* Symbolic Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6 tracking-tight leading-tight">We don't chase the obvious.</h2>
              <p className="text-lg font-light text-muted-foreground leading-relaxed mb-4">
                We explore what others cannot see.
              </p>
              <p className="text-sm font-light text-muted-foreground/70 leading-relaxed">
                While most market participants focus on surface-level signals, Young Turtle descends into the depths of
                market microstructure, liquidity patterns, and behavioral anomalies. Our research uncovers the silent
                mechanisms that drive returns.
              </p>
            </div>

            <div className="relative h-96">
              <svg viewBox="0 0 300 400" className="w-full h-full">
                {/* Water waves */}
                <defs>
                  <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "#8FD7D2", stopOpacity: 0.1 }} />
                    <stop offset="100%" style={{ stopColor: "#0A1A2F", stopOpacity: 0.3 }} />
                  </linearGradient>
                </defs>

                {/* Simplified turtle diving */}
                <ellipse cx="150" cy="80" rx="25" ry="30" fill="#0A1A2F" opacity="0.3" />
                <circle cx="140" cy="70" r="6" fill="#0A1A2F" opacity="0.4" />

                {/* Descending path */}
                <path
                  d="M 150 110 Q 180 150, 150 200 Q 120 250, 150 320"
                  stroke="#8FD7D2"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.4"
                  strokeDasharray="5,5"
                />

                {/* Depth gradient */}
                <rect x="0" y="0" width="300" height="400" fill="url(#oceanGrad)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center text-sm font-light tracking-widest uppercase mb-12 opacity-70">
            Guiding Principles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {quotes.map((quote, index) => (
              <div key={index} className="border-l border-accent pl-6">
                <p className="text-lg font-light italic leading-relaxed">"{quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-center">What We Do</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-8 border border-border hover:border-accent/50 transition-colors group">
                <h3 className="text-xl font-light mb-3 tracking-wide group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
