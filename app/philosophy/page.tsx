"use client"

export default function Philosophy() {
  const pillars = [
    {
      title: "Patience",
      description: "Rushing is noise. Patience is clarity.",
      details:
        "In markets where speed is often celebrated, we believe that patience is our competitive advantage. True edge requires time—time to observe market cycles, time to validate hypotheses, and time to compound returns across multiple regimes.",
    },
    {
      title: "Accuracy",
      description: "Every number matters.",
      details:
        "Precision in measurement and calculation is non-negotiable. A 1% difference in volatility estimation, a 0.1% error in execution cost—these compound into material performance differences. We obsess over accuracy at every level of our research.",
    },
    {
      title: "Precision",
      description: "We refine until nothing remains to refine.",
      details:
        "Excellence is iterative. We begin with a hypothesis, test it rigorously, identify weaknesses, and refine. This cycle continues until our model is as robust as possible. Precision is our commitment to continuous improvement.",
    },
  ]

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/5 overflow-hidden">
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-7xl font-light tracking-tight mb-8 leading-tight">Philosophy</h1>
          <p className="text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Our approach to markets is rooted in discipline, rigor, and a deep respect for uncertainty.
          </p>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-center">Three Pillars</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {pillars.map((pillar, index) => (
              <div key={index} className="flex flex-col">
                <div className="mb-8">
                  <h3 className="text-2xl font-light tracking-tight mb-3 text-accent">{pillar.title}</h3>
                  <p className="text-lg font-light text-muted-foreground italic mb-6">"{pillar.description}"</p>
                </div>

                <p className="text-sm font-light text-muted-foreground leading-relaxed flex-1">{pillar.details}</p>

                {/* Symbolic representation */}
                <div className="mt-8 h-32 flex items-center justify-center">
                  {index === 0 && (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 opacity-30">
                      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
                      <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      <circle cx="50" cy="50" r="3" fill="currentColor" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 opacity-30">
                      <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="1" />
                      <line x1="50" y1="20" x2="50" y2="80" stroke="currentColor" strokeWidth="1" />
                      <circle cx="50" cy="50" r="3" fill="currentColor" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 opacity-30">
                      <line x1="30" y1="30" x2="70" y2="70" stroke="currentColor" strokeWidth="1" />
                      <line x1="70" y1="30" x2="30" y2="70" stroke="currentColor" strokeWidth="1" />
                      <circle cx="50" cy="50" r="3" fill="currentColor" />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depth vs Surface Section */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-center">Depth vs Surface</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-12 border border-primary-foreground/30">
              <h3 className="text-2xl font-light mb-6 text-accent">Surface Trading</h3>
              <ul className="space-y-3 text-sm font-light">
                <li>• React to headlines</li>
                <li>• Follow consensus</li>
                <li>• Chase momentum</li>
                <li>• Optimize for short-term</li>
                <li>• High frequency noise</li>
              </ul>
            </div>

            <div className="p-12 border border-accent/50 bg-accent/10">
              <h3 className="text-2xl font-light mb-6">Deep Research</h3>
              <ul className="space-y-3 text-sm font-light">
                <li>• Analyze structure</li>
                <li>• Question consensus</li>
                <li>• Identify edges</li>
                <li>• Optimize for compounds</li>
                <li>• Signal in silence</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 p-8 border border-accent/50 bg-accent/5 text-center">
            <p className="text-lg font-light italic leading-relaxed">
              "Most people trade the surface. We trade the depth."
            </p>
          </div>
        </div>
      </section>

      {/* Long-Form Story */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-12 tracking-tight">The Journey Downward</h2>

          <div className="space-y-8 text-sm font-light leading-relaxed text-muted-foreground">
            <p>
              Markets are complex systems. On the surface, they appear chaotic—driven by headline news, sentiment
              shifts, and algorithmic reactions. But beneath this apparent randomness lies structure. It lives in the
              patterns of order flow, in the geometry of liquidity, in the behavioral footprints of market participants.
            </p>

            <p>
              The journey to discover these patterns is a journey downward, into increasing complexity. It requires
              moving beyond simple correlations and into the microstructure of price formation. It requires patience to
              observe across multiple market cycles. It requires precision to measure what matters and ignore what
              doesn't.
            </p>

            <p>
              At Young Turtle, we've made this journey a core part of our identity. We don't claim to predict markets.
              Instead, we seek to understand them with greater depth than our peers. We measure, we test, we validate.
              We fail, we learn, we refine. Each cycle brings us closer to truth—never certain, always humble.
            </p>

            <p>
              This philosophy extends to our commitment to the Indian markets specifically. We've dedicated years to
              understanding the unique characteristics of Indian market participants, their behavioral biases, their
              liquidity patterns, and their information processing speeds. This localized depth is our edge.
            </p>

            <p>
              For our investors, this means consistency. Not flashy returns, but steady, compounding gains built on deep
              research and disciplined execution. It means transparency in our process and humility about our
              limitations. It means a commitment to preserving capital in uncertain times and deploying it methodically
              in opportunities we truly understand.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
