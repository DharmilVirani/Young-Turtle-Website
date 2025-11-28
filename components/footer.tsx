import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-medium mb-2 tracking-tight">Young Turtle</h3>
            <p className="text-sm font-light text-secondary-foreground/70 leading-relaxed">
              Quantitative research for Indian markets. Depth reveals value.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4 tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-accent transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/philosophy" className="hover:text-accent transition-colors">
                  Philosophy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4 tracking-wider uppercase">Connect</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <a href="mailto:research@youngturtle.fund" className="hover:text-accent transition-colors">
                  research@youngturtle.fund
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light text-secondary-foreground/60">
          <p>&copy; 2025 Young Turtle. All rights reserved.</p>
          <p>Deep research. Patient discipline. Precision execution.</p>
        </div>
      </div>
    </footer>
  )
}
