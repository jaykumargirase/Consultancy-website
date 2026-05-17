'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ShieldCheck, Zap, BookOpen, Headphones, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const features = [
  {
    icon: ShieldCheck,
    title: 'Pre-Vetted Talent',
    stat: '100%',
    statLabel: 'Screened',
    description:
      'Every candidate passes our technical assessment and communication screening before being presented to you.',
    color: '#3B82F6',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    stat: '48hr',
    statLabel: 'Shortlist',
    description:
      'Receive a curated shortlist of qualified candidates within 48 hours of your brief. No long waiting periods.',
    color: '#06B6D4',
  },
  {
    icon: BookOpen,
    title: 'Deep Tech Expertise',
    stat: '20+',
    statLabel: 'Tech Stacks',
    description:
      'Our recruiters are technically fluent. We understand the difference between a Java dev and a Spring Boot architect.',
    color: '#8B5CF6',
  },
  {
    icon: Headphones,
    title: 'Post-Placement Support',
    stat: '90-day',
    statLabel: 'Guarantee',
    description:
      'We stay engaged after placement. If a hire does not work out within 90 days, we replace at no extra charge.',
    color: '#10B981',
  },
]

function AnimatedStat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold font-display" style={{ color }}>{value}</div>
      <div className="text-xs text-slate-500 uppercase tracking-wide mt-0.5">{label}</div>
    </div>
  )
}

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section className="section-padding bg-[#080F1E] relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-px bg-blue-accent" />
              <span className="text-blue-accent text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
              <div className="w-8 h-px bg-blue-accent" />
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Why Our Clients{' '}
              <span className="gradient-text">Trust DevBridge</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              We are not a generic job board. We are a specialist IT staffing partner who takes the time
              to understand your business, your team, and the exact skills you need -- then finds the right person.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8 p-6 glass rounded-2xl">
              {[
                { value: '100%', label: 'Placement Rate' },
                { value: '2', label: 'Clients Served' },
                { value: '90-day', label: 'Guarantee' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text font-display">{stat.value}</div>
                  <div className="text-slate-500 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold hover:shadow-glow-blue hover:-translate-y-0.5 transition-all duration-300"
            >
              Start Hiring
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>

          {/* Right: 2x2 feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 group"
                style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.06)' }}
              >
                <div
                  className="p-2.5 rounded-xl inline-flex mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${feature.color}20` }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>

                <AnimatedStat value={feature.stat} label={feature.statLabel} color={feature.color} />

                <h3 className="font-display font-bold text-white text-base mt-3 mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
