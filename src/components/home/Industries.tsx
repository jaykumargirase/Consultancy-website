'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Landmark,
  HeartPulse,
  ShoppingCart,
  GraduationCap,
  Factory,
  Truck,
  Home,
  Shield,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

interface Industry {
  id: string
  label: string
  icon: React.ElementType
  color: string
  description: string
  stats: { label: string; value: string }[]
  roles: string[]
}

const industries: Industry[] = [
  {
    id: 'finance',
    label: 'Finance',
    icon: Landmark,
    color: '#3B82F6',
    description:
      'Financial services companies trust us to source Java architects, .NET developers, QA engineers, and DevOps specialists who understand compliance, low-latency systems, and secure transaction processing.',
    stats: [
      { label: 'Candidates Placed', value: '80+' },
      { label: 'Avg. Fill Time', value: '5 days' },
      { label: 'Retention Rate', value: '94%' },
    ],
    roles: ['Java Backend Engineers', '.NET Core Developers', 'DevOps / Cloud Engineers', 'QA / Automation SDET', 'Data Engineers'],
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    icon: HeartPulse,
    color: '#EF4444',
    description:
      'We place IT professionals in healthcare companies who need engineers with HIPAA awareness, HL7/FHIR integration experience, and a track record in high-availability, patient-safety-critical systems.',
    stats: [
      { label: 'Candidates Placed', value: '45+' },
      { label: 'Avg. Fill Time', value: '6 days' },
      { label: 'Retention Rate', value: '96%' },
    ],
    roles: ['Python / Django Developers', 'React / Angular Frontend', 'QA Engineers', 'Java Spring Developers', 'Data / BI Engineers'],
  },
  {
    id: 'retail',
    label: 'Retail & E-commerce',
    icon: ShoppingCart,
    color: '#F59E0B',
    description:
      'Retailers and e-commerce platforms need engineers who can handle high-traffic, real-time inventory, and seamless UX. We place React, Node.js, and full-stack developers who thrive in fast-paced product teams.',
    stats: [
      { label: 'Candidates Placed', value: '70+' },
      { label: 'Avg. Fill Time', value: '4 days' },
      { label: 'Retention Rate', value: '92%' },
    ],
    roles: ['React / Next.js Developers', 'Node.js Backend', 'Mobile (React Native)', 'Full-Stack Engineers', 'QA / Performance Testers'],
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCap,
    color: '#8B5CF6',
    description:
      'EdTech companies and educational institutions need engineers to build LMS platforms, adaptive learning tools, and student portals. We place Angular, React, and Python developers with product-minded mindsets.',
    stats: [
      { label: 'Candidates Placed', value: '35+' },
      { label: 'Avg. Fill Time', value: '5 days' },
      { label: 'Retention Rate', value: '95%' },
    ],
    roles: ['Angular Developers', 'Python / Django', 'React Frontend', 'Full-Stack Engineers', 'QA Automation'],
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    icon: Factory,
    color: '#06B6D4',
    description:
      'We source engineers for manufacturing companies building IoT systems, ERP integrations, and real-time monitoring dashboards. Our candidates bring .NET, Java, and Python expertise for industrial applications.',
    stats: [
      { label: 'Candidates Placed', value: '30+' },
      { label: 'Avg. Fill Time', value: '7 days' },
      { label: 'Retention Rate', value: '93%' },
    ],
    roles: ['.NET / C# Developers', 'Java Backend Engineers', 'Python Developers', 'DevOps Engineers', 'Data Engineers'],
  },
  {
    id: 'logistics',
    label: 'Logistics',
    icon: Truck,
    color: '#10B981',
    description:
      'Logistics and supply chain companies need engineers who can work on route optimization, fleet tracking, and warehouse systems. We place Java, Python, and mobile developers with domain awareness.',
    stats: [
      { label: 'Candidates Placed', value: '40+' },
      { label: 'Avg. Fill Time', value: '5 days' },
      { label: 'Retention Rate', value: '91%' },
    ],
    roles: ['Java Microservices', 'Python / FastAPI', 'React / Angular', 'Mobile (Flutter)', 'QA Engineers'],
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    icon: Home,
    color: '#F97316',
    description:
      'PropTech companies use our service to hire full-stack and mobile engineers for property management platforms, virtual tours, and smart building systems.',
    stats: [
      { label: 'Candidates Placed', value: '25+' },
      { label: 'Avg. Fill Time', value: '6 days' },
      { label: 'Retention Rate', value: '90%' },
    ],
    roles: ['React / Next.js', 'Node.js Backend', 'Mobile Developers', '.NET Developers', 'QA Engineers'],
  },
  {
    id: 'government',
    label: 'Government',
    icon: Shield,
    color: '#6366F1',
    description:
      'Government and public sector organisations trust us to supply security-cleared IT contractors and permanent hires for digital transformation programmes, citizen portals, and data platforms.',
    stats: [
      { label: 'Candidates Placed', value: '20+' },
      { label: 'Avg. Fill Time', value: '8 days' },
      { label: 'Retention Rate', value: '97%' },
    ],
    roles: ['Java / .NET Developers', 'Python Engineers', 'DevOps / Cloud', 'QA / Test Engineers', 'Data Analysts'],
  },
]

export default function Industries() {
  const [activeId, setActiveId] = useState<string>('finance')
  const active = industries.find((i) => i.id === activeId)!

  return (
    <section id="industries" className="section-padding bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full blur-[150px] opacity-15 pointer-events-none -translate-y-1/2"
        style={{ background: `radial-gradient(circle, ${active.color}, transparent)` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Industries"
          title="Industries We Staff"
          gradientWord="Staff"
          subtitle="We place IT professionals across every major sector. Our candidates understand the domain context your business operates in."
          align="center"
        />

        {/* Tab pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map((industry) => (
            <button
              key={industry.id}
              onClick={() => setActiveId(industry.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeId === industry.id
                  ? 'text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
              style={
                activeId === industry.id
                  ? { background: industry.color, boxShadow: `0 0 20px ${industry.color}50`, border: 'none' }
                  : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }
              }
            >
              <industry.icon className="w-4 h-4" />
              {industry.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="rounded-3xl p-8 md:p-12"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* Left */}
              <div>
                <div
                  className="inline-flex p-3 rounded-2xl mb-6"
                  style={{ background: `${active.color}20` }}
                >
                  <active.icon className="w-8 h-8" style={{ color: active.color }} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                  {active.label}
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6">{active.description}</p>

                <p className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Roles We Fill</p>
                <div className="space-y-2">
                  {active.roles.map((role) => (
                    <div key={role} className="flex items-center gap-3">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: active.color }}
                      />
                      <span className="text-slate-300 text-sm">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: stats */}
              <div className="grid grid-cols-1 gap-4">
                {active.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between rounded-2xl px-7 py-5"
                    style={{ background: `${active.color}10`, border: `1px solid ${active.color}25` }}
                  >
                    <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
                    <div
                      className="text-3xl font-bold font-display"
                      style={{ color: active.color }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
