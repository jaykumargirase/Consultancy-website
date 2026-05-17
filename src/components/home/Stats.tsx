'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Building2, Layers, Clock } from 'lucide-react'

interface Stat {
  icon: React.ElementType
  value: number
  suffix: string
  label: string
  color: string
}

const stats: Stat[] = [
  {
    icon: Users,
    value: 4,
    suffix: '+',
    label: 'Candidates Placed',
    color: '#3B82F6',
  },
  {
    icon: Building2,
    value: 2,
    suffix: '+',
    label: 'Companies Served',
    color: '#06B6D4',
  },
  {
    icon: Layers,
    value: 20,
    suffix: '+',
    label: 'Technologies Covered',
    color: '#8B5CF6',
  },
  {
    icon: Clock,
    value: 48,
    suffix: 'hr',
    label: 'Avg. Shortlist Time',
    color: '#10B981',
  },
]

function CountUp({ target, suffix, color, isVisible }: {
  target: number
  suffix: string
  color: string
  isVisible: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    const duration = 2000
    const startTime = performance.now()
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    const frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [isVisible, target])

  return (
    <span className="font-display font-bold" style={{ color }}>
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-accent/20 via-[#0F172A] to-purple-accent/20" />
      <div className="absolute inset-0 bg-[#0F172A]/70" />

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
        style={{ background: '#3B82F6' }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
        style={{ background: '#8B5CF6' }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Our Numbers{' '}
            <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A proven track record of connecting great companies with great IT talent.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-center group"
            >
              <div
                className="inline-flex p-4 rounded-2xl mb-6 mx-auto transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}
              >
                <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
              </div>

              <div className="text-5xl md:text-6xl mb-2 leading-none">
                <CountUp target={stat.value} suffix={stat.suffix} color={stat.color} isVisible={isInView} />
              </div>

              <div className="text-slate-400 font-medium">{stat.label}</div>

              <div
                className="h-0.5 w-16 mx-auto mt-4 rounded-full opacity-50"
                style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
