"use client"

import type React from "react"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const insights = [
    {
      title: "Why Depth Matters in Indian Price Action",
      description:
        "Understanding the unique characteristics of Indian market participant behavior and their impact on price formation.",
    },
    {
      title: "Noise vs Signal in Intraday Flows",
      description:
        "How we differentiate structural trading flows from temporary noise in high-frequency intraday data.",
    },
    {
      title: "Patience-Based Model Construction",
      description:
        "Building trading models optimized for long-term compound returns rather than short-term performance spikes.",
    },
  ]

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-primary to-secondary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="heroGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "currentColor", stopOpacity: 0.3 }} />
                <stop offset="100%" style={{ stopColor: "currentColor", stopOpacity: 0.1 }} />
              </linearGradient>
            </defs>
            <rect width="1200" height="600" fill="url(#heroGrad)" />
          </svg>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-7xl font-light tracking-tight mb-6 leading-tight">Connect With Us</h1>
          <p className="text-lg font-light leading-relaxed max-w-2xl mx-auto opacity-90">
            Good conversations begin with clarity.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div>
              <h3 className="text-sm font-light tracking-widest uppercase mb-3 text-accent">Email</h3>
              <a
                href="mailto:research@youngturtle.fund"
                className="text-lg font-light hover:text-accent transition-colors"
              >
                research@youngturtle.fund
              </a>
            </div>
            <div>
              <h3 className="text-sm font-light tracking-widest uppercase mb-3 text-accent">Partnerships</h3>
              <a
                href="mailto:partnerships@youngturtle.fund"
                className="text-lg font-light hover:text-accent transition-colors"
              >
                partnerships@youngturtle.fund
              </a>
            </div>
            <div>
              <h3 className="text-sm font-light tracking-widest uppercase mb-3 text-accent">Inquiries</h3>
              <p className="text-lg font-light">Available upon request</p>
            </div>
          </div>

          <div className="border border-border rounded-lg p-8 md:p-12 bg-muted/2">
            <h2 className="text-3xl font-light mb-8 tracking-tight">Send us a message</h2>

            {submitted && (
              <div className="mb-6 p-4 bg-accent/10 border border-accent/50 rounded-lg">
                <p className="text-sm font-light text-foreground">
                  Thank you for your message. We'll get back to you shortly.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-light mb-2 text-muted-foreground">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm font-light focus:outline-none focus:border-accent/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-light mb-2 text-muted-foreground">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm font-light focus:outline-none focus:border-accent/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-light mb-2 text-muted-foreground">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm font-light focus:outline-none focus:border-accent/50 transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="research_partnership">Research Partnership</option>
                  <option value="investor_inquiry">Investor Inquiry</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-light mb-2 text-muted-foreground">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm font-light focus:outline-none focus:border-accent/50 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-primary text-primary-foreground font-light tracking-wide hover:bg-secondary transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-24 px-6 bg-muted/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-center">Latest Notes</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="p-8 bg-background border border-border hover:border-accent/50 transition-colors group"
              >
                <h3 className="text-lg font-light mb-3 tracking-wide group-hover:text-accent transition-colors leading-tight">
                  {insight.title}
                </h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
