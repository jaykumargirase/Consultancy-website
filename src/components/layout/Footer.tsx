'use client'

import Link from 'next/link'
import {
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Mail,
  ArrowRight,
  MapPin,
  Phone,
} from 'lucide-react'

const services = [
  'Java Developers',
  '.NET Developers',
  'React Developers',
  'Node.js Developers',
  'Python Developers',
  'QA / SDET Engineers',
  'DevOps Engineers',
  'Full-Stack Developers',
]

const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact Us', href: '/contact' },
]

const socials = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter / X', color: 'hover:text-sky-400' },
  { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-slate-300' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram', color: 'hover:text-pink-400' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#080F1E' }}>
      {/* Gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-accent to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Logo + tagline + socials */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-1 mb-4">
              <span className="font-display text-2xl font-bold gradient-text">Dev</span>
              <span className="font-display text-2xl font-bold text-off-white ml-1">Bridge</span>
              <div className="w-2 h-2 rounded-full bg-blue-accent ml-1" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Specialist IT staffing and recruitment — connecting companies with pre-vetted Java, .NET, React, Angular, Python, QA, and DevOps professionals.
            </p>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-blue-accent flex-shrink-0" />
                <a href="mailto:devbridgeconsultancy@gmail.com" className="hover:text-white transition-colors">
                  devbridgeconsultancy@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-blue-accent flex-shrink-0" />
                <a href="tel:+917620103647" className="hover:text-white transition-colors">
                  +91 76201 03647
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-blue-accent flex-shrink-0 mt-0.5" />
                <span>ISCON, Ahmedabad, Gujarat, India</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`p-2 rounded-lg bg-white/5 text-slate-400 ${s.color} transition-all duration-200 hover:bg-white/10`}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-white font-semibold mb-5 font-display">Services</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-slate-400 text-sm hover:text-blue-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-1 transition-all duration-200" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-white font-semibold mb-5 font-display">Company</h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 text-sm hover:text-blue-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-1 transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: CTA */}
          <div>
            <h3 className="text-white font-semibold mb-5 font-display">Hire IT Talent</h3>
            <p className="text-slate-400 text-sm mb-4">
              Submit a hiring brief and we will get back to you with pre-vetted candidates within 48 hours.
            </p>
            <Link
              href="/contact"
              className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white text-sm font-semibold hover:shadow-glow-blue hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Submit a Hiring Brief
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-slate-500 mb-1">We Place Talent For</p>
              <div className="flex flex-wrap gap-2">
                {['Startups', 'SMEs', 'Enterprises', 'Remote Teams'].map((type) => (
                  <span
                    key={type}
                    className="px-2 py-1 rounded-md bg-blue-accent/10 text-blue-accent text-xs font-medium"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gradient divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} DevBridge Consultancy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-slate-500 text-sm hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-500 text-sm hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-slate-500 text-sm hover:text-slate-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
