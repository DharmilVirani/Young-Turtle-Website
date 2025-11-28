import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
})

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Young Turtle - Quantitative Research for Indian Markets",
  description:
    "Deep research. Patient discipline. Precision execution. Young Turtle is a quantitative hedge fund focused on uncovering hidden opportunities through rigorous analysis.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexSans.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <Navigation />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
