"use client"

export default function About() {
  const values = [
    { title: "Accuracy", description: "Every number carries meaning" },
    { title: "Patience", description: "Time compounds advantage" },
    { title: "Precision", description: "Excellence in execution" },
    { title: "Persistence", description: "Discipline through cycles" },
    { title: "Discovery", description: "Seeking hidden patterns" },
  ]

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/5 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><text x="50" y="300" fontSize="200" fontWeight="bold" fill="%238FD7D2" opacity="0.1" textAnchor="middle">≈</text></svg>')`,
            backgroundSize: "100% 100%",
          }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-7xl font-light tracking-tight mb-6 leading-tight text-foreground">
            Deep Research
          </h1>
          <p className="text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Young Turtle is built on a foundation of rigorous discipline, patient capital, and scientific precision in
            the pursuit of edge.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <h2 className="text-3xl font-light mb-6 tracking-tight">The Philosophy</h2>
            <p className="text-lg font-light text-muted-foreground leading-relaxed mb-6">
              We believe that markets reward patience and precision. Surface-level analysis and reactive trading are
              inherently flawed. True alpha lives in the spaces between obvious signals—in the market microstructure, in
              liquidity patterns, in the behavioral edges that compound over time.
            </p>
            <p className="text-lg font-light text-muted-foreground leading-relaxed mb-6">
              Young Turtle descends into these depths methodically. We don't chase. We don't react. We observe, measure,
              test, and refine. Every hypothesis is validated against historical data. Every model is stress-tested
              across regimes. Every trade is a culmination of disciplined research.
            </p>
            <p className="text-lg font-light text-muted-foreground leading-relaxed">
              This approach has shaped our research agenda—one focused on Indian markets, on discovering the unique
              patterns and behaviors specific to our operating environment. In a market where information asymmetry
              remains high and behavioral anomalies persist, depth and discipline are our competitive advantage.
            </p>
          </div>

          <div className="border-t border-border pt-12">
            <h2 className="text-3xl font-light mb-8 tracking-tight">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="space-y-3 p-6 border border-border/50 hover:border-accent/50 transition-colors"
                >
                  <h3 className="text-lg font-light tracking-wide text-accent">{value.title}</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-12">
            <h2 className="text-3xl font-light mb-8 tracking-tight">How We Operate</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-light mb-4 text-accent tracking-wide">Research First</h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  Every position begins with rigorous backtesting across multiple market regimes. We validate
                  statistical significance before deploying capital.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-light mb-4 text-accent tracking-wide">Risk Discipline</h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  Position sizing is determined by volatility measurement and drawdown tolerance. We respect that
                  uncertainty is constant.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-light mb-4 text-accent tracking-wide">Continuous Refinement</h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  Models are monitored daily. Hypotheses are updated quarterly. We adapt as market structure evolves.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-light mb-4 text-accent tracking-wide">Long-Term Focus</h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  We optimize for compound returns over multiple market cycles, not short-term performance spikes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
