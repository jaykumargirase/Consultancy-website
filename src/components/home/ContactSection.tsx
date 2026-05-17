'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Linkedin,
  Twitter,
  Github,
  Send,
  CheckCircle2,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const services = [
  'Java Developers',
  '.NET Developers',
  'Python Developers',
  'React Developers',
  'Angular Developers',
  'QA / SDET Engineers',
  'DevOps Engineers',
  'Full-Stack Developers',
  'Mobile Developers',
  'Data Engineers',
  'Other IT Role',
]

const budgets = [
  'Contract (daily/hourly)',
  'Permanent placement',
  'Staff augmentation',
  'Team build-out',
  'Not sure yet',
]

interface FormState {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-[#080F1E] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Get In Touch"
          title="Submit a Hiring Brief"
          gradientWord="Hiring"
          subtitle="Tell us who you need and we will have a shortlist of pre-vetted candidates in front of you within 48 hours."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-7">
              <h3 className="font-display text-xl font-bold text-white mb-6">Contact Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-blue-accent/15 flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Email</div>
                    <a
                      href="mailto:devbridgeconsultancy@gmail.com"
                      className="text-white hover:text-blue-accent transition-colors duration-200"
                    >
                      devbridgeconsultancy@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-cyan-accent/15 flex-shrink-0">
                    <Phone className="w-5 h-5 text-cyan-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Phone</div>
                    <a
                      href="tel:+917620103647"
                      className="text-white hover:text-cyan-accent transition-colors duration-200"
                    >
                      +91 76201 03647
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-purple-accent/15 flex-shrink-0">
                    <MapPin className="w-5 h-5 text-purple-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Office</div>
                    <span className="text-white">ISCON, Ahmedabad, Gujarat, India</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-green-500/15 flex-shrink-0">
                    <Clock className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Response Time</div>
                    <span className="text-white">Within 24 hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="glass rounded-2xl p-7">
              <h3 className="font-display text-lg font-bold text-white mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, href: '#', color: '#0A66C2', label: 'LinkedIn' },
                  { icon: Twitter, href: '#', color: '#1DA1F2', label: 'Twitter' },
                  { icon: Github, href: '#', color: '#FFFFFF', label: 'GitHub' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all duration-200 group"
                  >
                    <s.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className="rounded-2xl p-7 bg-gradient-to-br from-blue-accent/20 via-transparent to-purple-accent/20 border border-blue-accent/20">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Ready to start today?
              </h3>
              <p className="text-slate-400 text-sm">
                Book a free 30-minute strategy call with one of our solutions architects.
              </p>
              <a
                href="https://calendly.com/devbridge"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-accent text-white text-sm font-semibold hover:bg-blue-500 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book Free Call
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16"
                >
                  <CheckCircle2 className="w-20 h-20 text-green-400 mb-6" />
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-slate-400 max-w-sm">
                    Thank you for reaching out. Our team will review your hiring brief and get back
                    to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="name">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 form-field text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="email">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 form-field text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-sm mb-2" htmlFor="company">
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Corporation"
                      className="w-full px-4 py-3 form-field text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="service">
                        Service Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 form-field text-sm appearance-none"
                      >
                        <option value="" className="bg-[#1E293B]">Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-[#1E293B]">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="budget">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 form-field text-sm appearance-none"
                      >
                        <option value="" className="bg-[#1E293B]">Select budget</option>
                        {budgets.map((b) => (
                          <option key={b} value={b} className="bg-[#1E293B]">
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-sm mb-2" htmlFor="message">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about the role, tech stack, seniority level, team size, and timeline..."
                      className="w-full px-4 py-3 form-field text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold text-base hover:shadow-glow-blue hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 transition-all duration-300"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-slate-500 text-xs text-center">
                    By submitting, you agree to our{' '}
                    <a href="/privacy" className="text-blue-accent hover:underline">
                      Privacy Policy
                    </a>
                    . We never spam.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
