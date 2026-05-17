'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Search, ClipboardCheck, Users, CalendarCheck, Handshake } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Understand Your Needs',
    description:
      'We start with a detailed brief -- your tech stack, team culture, seniority level, engagement type (contract or permanent), and timeline. The clearer the picture, the better the match.',
    color: '#3B82F6',
    duration: 'Day 1',
  },
  {
    number: '02',
    icon: Search,
    title: 'Source Candidates',
    description:
      'We tap our pre-built talent pool and actively headhunt from our network. We do not just post job boards -- we go and find the right people for your specific requirement.',
    color: '#06B6D4',
    duration: 'Day 1–2',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'Technical Screening',
    description:
      'Every candidate is assessed through technical interviews, live coding challenges, or domain-specific tests. We verify skills, communication, and cultural fit before you see a single profile.',
    color: '#8B5CF6',
    duration: 'Day 2–3',
  },
  {
    number: '04',
    icon: Users,
    title: 'Shortlist Presentation',
    description:
      'You receive a curated shortlist of the top 3–5 candidates within 48 hours -- each with a detailed profile, tech assessment summary, availability, and rate.',
    color: '#10B981',
    duration: 'Day 2–3',
  },
  {
    number: '05',
    icon: CalendarCheck,
    title: 'Client Interviews',
    description:
      'We coordinate all interview scheduling and logistics. You focus purely on evaluating the candidates. We handle follow-ups, feedback loops, and offer management.',
    color: '#F59E0B',
    duration: 'Day 4–7',
  },
  {
    number: '06',
    icon: Handshake,
    title: 'Placement & Onboarding',
    description:
      'Once you select your candidate, we handle contracts, notice-period coordination, and onboarding support. We stay in touch post-placement to ensure everything runs smoothly.',
    color: '#EF4444',
    duration: 'Week 2',
  },
]

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section id="process" className="section-padding bg-[#080F1E] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="How We Work"
          title="Our Hiring Process"
          gradientWord="Process"
          subtitle="From brief to placement in as little as 7 days. A structured, transparent approach refined across 500+ successful placements."
          align="center"
        />

        <div ref={ref} className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-accent/50 via-purple-accent/50 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 items-center ${
                    isLeft ? '' : 'lg:[&>*:first-child]:order-last'
                  }`}
                >
                  <div className={`glass rounded-2xl p-7 ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="inline-flex p-2.5 rounded-xl" style={{ background: `${step.color}20` }}>
                        <step.icon className="w-5 h-5" style={{ color: step.color }} />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: step.color }}>
                          {step.duration}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-10">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-white text-sm shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}, ${step.color}80)`,
                        boxShadow: `0 0 20px ${step.color}50`,
                      }}
                    >
                      {step.number}
                    </div>
                  </div>

                  <div className="lg:hidden flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0"
                      style={{ background: step.color }}
                    >
                      {step.number}
                    </div>
                    <div className="h-px flex-1" style={{ background: step.color + '40' }} />
                  </div>

                  <div className="hidden lg:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
