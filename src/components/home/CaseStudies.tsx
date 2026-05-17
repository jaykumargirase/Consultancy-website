'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight, Users } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

interface CaseStudy {
  id: string
  tag: string
  tagColor: string
  title: string
  metric: string
  metricLabel: string
  description: string
  gradient: string
  roles: string[]
}

const caseStudies: CaseStudy[] = [
  {
    id: 'mern-placement',
    tag: 'MERN Stack',
    tagColor: '#3B82F6',
    title: '2 MERN Stack Developers for ZYDEN IT Solution',
    metric: '2',
    metricLabel: 'developers placed in under a week',
    description:
      'ZYDEN IT Solution needed two experienced MERN stack developers to accelerate their product delivery. We sourced, screened, and presented candidates with hands-on React and Node.js experience. Both developers joined the team and were contributing from day one.',
    gradient: 'from-blue-600/60 via-cyan-600/40 to-green-600/60',
    roles: ['React', 'Node.js', 'MongoDB', 'Express'],
  },
  {
    id: 'dotnet-placement',
    tag: '.NET Full Stack',
    tagColor: '#8B5CF6',
    title: '2 .NET Full Stack Developers for Cryptonix Remote Tech',
    metric: '2',
    metricLabel: 'developers placed within 48 hours of brief',
    description:
      'Cryptonix Remote Tech Pvt. Ltd required two .NET full stack developers with strong backend experience and solid communication skills. DevBridge identified the right candidates from our network, verified their skills through technical assessment, and facilitated smooth onboarding.',
    gradient: 'from-purple-600/60 via-violet-600/40 to-indigo-600/60',
    roles: ['ASP.NET Core', 'C#', 'Entity Framework', 'SQL Server'],
  },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-padding bg-[#080F1E] relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Success Stories"
          title="Recent Placements"
          gradientWord="Placements"
          subtitle="Real hiring briefs, real results. See how we have helped companies build their engineering teams."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="group relative rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
              }}
            >
              {/* Top gradient banner */}
              <div className={`h-48 bg-gradient-to-br ${cs.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Users className="w-10 h-10 text-white/40" />
                  </div>
                </div>
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '30px 30px',
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: cs.tagColor }}
                  >
                    {cs.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                {/* Metric */}
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-4"
                  style={{ background: `${cs.tagColor}15`, border: `1px solid ${cs.tagColor}30` }}
                >
                  <Users className="w-3.5 h-3.5" style={{ color: cs.tagColor }} />
                  <span className="font-bold text-sm" style={{ color: cs.tagColor }}>{cs.metric}</span>
                  <span className="text-slate-400 text-xs">{cs.metricLabel}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight">{cs.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{cs.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cs.roles.map((r) => (
                    <span
                      key={r}
                      className="px-2 py-0.5 rounded-md text-slate-400 text-xs"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      {r}
                    </span>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group/link"
                  style={{ color: cs.tagColor }}
                >
                  Get similar talent
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 hover:border-white/40 transition-all duration-300"
          >
            Submit a Hiring Brief
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
