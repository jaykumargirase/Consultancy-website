'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Globe,
} from 'lucide-react'

const services = [
  'AI Solutions', 'Web Development', 'Mobile Apps', 'Cloud Solutions',
  'Cybersecurity', 'DevOps', 'IT Consulting', 'UI/UX Design',
  'Enterprise Software', 'Automation', 'Other',
]

const budgets = [
  'Under $25K', '$25K - $50K', '$50K - $100K',
  '$100K - $250K', '$250K+', "Let's discuss",
]

const offices = [
  {
    city: 'Ahmedabad',
    address: 'ISCON\nAhmedabad, Gujarat, India',
    phone: '+91 76201 03647',
    email: 'devbridgeconsultancy@gmail.com',
    hours: 'Mon-Fri 9am-6pm IST',
    flag: '🇮🇳',
  },
]

interface FormState {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
}

export default function ContactPageContent() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', company: '', service: '', budget: '', message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[150px] opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-accent/10 border border-blue-accent/30 mb-6">
              <span className="text-blue-accent text-sm font-medium">Get In Touch</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Let&apos;s Build{' '}
              <span className="gradient-text">Together</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Whether you have a project in mind or just want to explore possibilities -- we're here to help. Our team responds within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-8">
              <h2 className="font-display text-xl font-bold text-white mb-6">Contact Info</h2>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'devbridgeconsultancy@gmail.com', href: 'mailto:devbridgeconsultancy@gmail.com', color: '#3B82F6' },
                  { icon: Phone, label: 'Phone', value: '+91 76201 03647', href: 'tel:+917620103647', color: '#06B6D4' },
                  { icon: MapPin, label: 'Location', value: 'ISCON, Ahmedabad, India', href: '#', color: '#8B5CF6' },
                  { icon: Clock, label: 'Response', value: 'Within 24 hours', href: '#', color: '#10B981' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: `${item.color}20` }}>
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wide mb-0.5">{item.label}</div>
                      {item.href !== '#' ? (
                        <a href={item.href} className="text-white hover:text-blue-accent transition-colors duration-200 text-sm">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-white text-sm">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Book a call */}
            <div className="rounded-2xl p-8 bg-gradient-to-br from-blue-accent/20 via-transparent to-purple-accent/20 border border-blue-accent/20">
              <div className="text-3xl mb-3">📅</div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Book a Strategy Call
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Speak directly with one of our solutions architects. No sales pitch -- just a genuine conversation about your goals.
              </p>
              <a
                href="https://calendly.com/devbridge"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-accent text-white text-sm font-semibold hover:bg-blue-500 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book Free 30-min Call
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <CheckCircle2 className="w-20 h-20 text-green-400 mb-6" />
                  <h3 className="font-display text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-slate-400 max-w-sm">
                    Thank you! We&apos;ve received your inquiry and will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-bold text-white mb-6">Send Us a Message</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="name">Full Name *</label>
                      <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                        placeholder="John Smith" className="w-full px-4 py-3 form-field text-sm" />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="email">Work Email *</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                        placeholder="john@company.com" className="w-full px-4 py-3 form-field text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-sm mb-2" htmlFor="company">Company Name</label>
                    <input id="company" name="company" type="text" value={form.company} onChange={handleChange}
                      placeholder="Acme Corporation" className="w-full px-4 py-3 form-field text-sm" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="service">Service Needed</label>
                      <select id="service" name="service" value={form.service} onChange={handleChange}
                        className="w-full px-4 py-3 form-field text-sm appearance-none">
                        <option value="" className="bg-[#1E293B]">Select a service</option>
                        {services.map((s) => <option key={s} value={s} className="bg-[#1E293B]">{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-sm mb-2" htmlFor="budget">Budget Range</label>
                      <select id="budget" name="budget" value={form.budget} onChange={handleChange}
                        className="w-full px-4 py-3 form-field text-sm appearance-none">
                        <option value="" className="bg-[#1E293B]">Select budget</option>
                        {budgets.map((b) => <option key={b} value={b} className="bg-[#1E293B]">{b}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-sm mb-2" htmlFor="message">Project Details *</label>
                    <textarea id="message" name="message" required rows={6} value={form.message} onChange={handleChange}
                      placeholder="Describe the role, tech stack, seniority, team context, and timeline..."
                      className="w-full px-4 py-3 form-field text-sm resize-none" />
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold hover:shadow-glow-blue hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 transition-all duration-300">
                    {loading ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                    ) : (
                      <>Send Message <Send className="w-5 h-5" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-4 overflow-hidden">
          <div
            className="w-full h-64 rounded-2xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #1E293B, #0F172A)',
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 60%),
                radial-gradient(circle at 80% 50%, rgba(139,92,246,0.1) 0%, transparent 60%)`,
            }}
          >
            <div className="text-center">
              <Globe className="w-12 h-12 text-blue-accent/50 mx-auto mb-3" />
              <p className="text-slate-500">Based in Ahmedabad, India — working remotely across all time zones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Office locations */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <h2 className="font-display text-3xl font-bold text-white text-center mb-10">
          Our <span className="gradient-text">Location</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 max-w-md mx-auto">
          {offices.map((office, i) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{office.flag}</div>
              <h3 className="font-display text-xl font-bold text-white mb-4">{office.city}</h3>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-accent flex-shrink-0 mt-0.5" />
                  <span className="whitespace-pre-line">{office.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-cyan-accent flex-shrink-0" />
                  <a href={`tel:${office.phone}`} className="hover:text-white transition-colors">{office.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-purple-accent flex-shrink-0" />
                  <a href={`mailto:${office.email}`} className="hover:text-white transition-colors">{office.email}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{office.hours}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
