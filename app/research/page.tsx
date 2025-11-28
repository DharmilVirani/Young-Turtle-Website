"use client"

import { useState } from "react"

export default function Research() {
  const [expandedModule, setExpandedModule] = useState<number | null>(null)

  const modules = [
    {
      title: "Probability Models",
      description:
        "Quantifying the likelihood of market outcomes based on historical regime analysis and current microstructure.",
      details:
        "Our probability framework integrates Bayesian inference with regime-detection algorithms to provide real-time assessment of event probabilities.",
    },
    {
      title: "Market Microstructure",
      description:
        "Understanding order flow, bid-ask dynamics, and hidden liquidity that drives intraday price movements.",
      details:
        "We analyze order book imbalances, trade intensity patterns, and execution costs to identify microstructure-driven trading opportunities.",
    },
    {
      title: "Pattern Recognition",
      description: "Identifying repeatable price and volume sequences that precede significant market moves.",
      details:
        "Our machine learning models detect non-obvious patterns in intraday and multi-day price action specific to Indian market participants.",
    },
    {
      title: "Signal Extraction",
      description: "Filtering noise from raw market data to isolate true signals that have predictive power.",
      details:
        "We use spectral analysis and entropy measures to distinguish signal from noise in momentum, mean-reversion, and structural breaks.",
    },
    {
      title: "Liquidity Mapping",
      description: "Measuring available liquidity at various price levels and forecasting liquidity provision.",
      details:
        "Our liquidity analysis helps us understand execution impact and identify liquidity-driven trading opportunities.",
    },
    {
      title: "Backtest Framework",
      description: "Rigorous historical validation of strategies across market cycles with realistic assumptions.",
      details:
        "Our backtesting infrastructure accounts for slippage, fees, market impact, and regime changes to ensure robust strategy validation.",
    },
  ]

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="1200" height="600" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-7xl font-light tracking-tight mb-6 leading-tight">Scientific Rigor</h1>
          <p className="text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Our research framework combines quantitative precision with deep market insight to uncover statistically
            significant trading edges.
          </p>
        </div>
      </section>

      {/* Research Modules */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-center">Research Modules</h2>

          <div className="space-y-6">
            {modules.map((module, index) => (
              <div
                key={index}
                className="border border-border hover:border-accent/50 transition-all cursor-pointer overflow-hidden"
                onClick={() => setExpandedModule(expandedModule === index ? null : index)}
              >
                <div className="p-8 flex items-center justify-between group">
                  <div className="flex-1">
                    <h3 className="text-xl font-light tracking-wide mb-2 group-hover:text-accent transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-sm font-light text-muted-foreground">{module.description}</p>
                  </div>
                  <div className="ml-6 text-accent font-light text-2xl flex-shrink-0">
                    {expandedModule === index ? "−" : "+"}
                  </div>
                </div>

                {expandedModule === index && (
                  <div className="px-8 pb-8 border-t border-border/50 bg-muted/20">
                    <p className="text-sm font-light text-muted-foreground leading-relaxed">{module.details}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Quote */}
      <section className="py-16 px-6 bg-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl font-light italic leading-relaxed text-foreground">
            "Depth is not a place — it is a mindset."
          </p>
          <p className="text-xs font-light text-muted-foreground mt-4 tracking-widest uppercase">
            Young Turtle Research Philosophy
          </p>
        </div>
      </section>

      {/* Visual Framework */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-12 tracking-tight text-center">The Research Workflow</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {["Hypothesis", "Testing", "Validation", "Deployment"].map((step, index) => (
              <div key={index} className="relative">
                <div className="aspect-square border-2 border-accent/30 rounded-lg flex items-center justify-center group hover:border-accent transition-colors">
                  <div className="text-center">
                    <div className="text-3xl font-light text-accent mb-2">{index + 1}</div>
                    <p className="text-sm font-light text-muted-foreground">{step}</p>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-accent/50">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-sm font-light text-muted-foreground mt-12 leading-relaxed max-w-2xl mx-auto">
            Every strategy follows our four-phase research framework: from initial hypothesis formation, through
            rigorous backtesting and forward testing, to validation in live market conditions, and finally to systematic
            deployment with continuous monitoring.
          </p>
        </div>
      </section>
    </main>
  )
}
