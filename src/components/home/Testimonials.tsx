'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  quote: string
  rating: number
  initials: string
  color: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Fenil Patel',
    role: 'CEO',
    company: 'ZYDEN IT Solution',
    quote:
      'We needed two MERN stack developers quickly and DevBridge delivered. They understood exactly what our team required -- React and Node.js experience with the right attitude. Both candidates joined smoothly and have been a great fit from day one.',
    rating: 5,
    initials: 'FP',
    color: '#3B82F6',
  },
  {
    id: 2,
    name: 'Vidhi Mehta',
    role: 'HR Manager',
    company: 'Cryptonix Remote Tech Pvt. Ltd',
    quote:
      'DevBridge helped us find two skilled .NET full stack developers for our team. The screening process was thorough and the candidates presented were genuinely strong. The whole process was smooth and the placements have worked out very well for us.',
    rating: 5,
    initials: 'VM',
    color: '#10B981',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')

  const goNext = useCallback(() => {
    setDirection('next')
    setCurrent((c) => (c + 1) % testimonials.length)
  }, [])

  const goPrev = useCallback(() => {
    setDirection('prev')
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(goNext, 6000)
    return () => clearInterval(timer)
  }, [goNext])

  const variants = {
    enter: (dir: string) => ({
      x: dir === 'next' ? 100 : -100,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: string) => ({
      x: dir === 'next' ? -100 : 100,
      opacity: 0,
    }),
  }

  const t = testimonials[current]

  return (
    <section className="section-padding bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[180px] opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${t.color}, transparent)` }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Client Stories"
          title="What Our Clients Say"
          gradientWord="Clients"
          subtitle="Hear from the engineering managers and CTOs who hired through DevBridge -- and what made the difference."
          align="center"
        />

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="glass rounded-3xl p-8 md:p-12 relative"
            >
              {/* Large quote mark */}
              <Quote
                className="absolute top-8 right-8 w-16 h-16 opacity-10"
                style={{ color: t.color }}
              />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-current text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-white leading-relaxed font-light mb-8 max-w-3xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg font-display flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-slate-400 text-sm">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 'next' : 'prev')
                    setCurrent(i)
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 h-2 bg-blue-accent'
                      : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                className="p-3 rounded-xl glass hover:bg-white/10 text-slate-400 hover:text-white transition-all duration-200"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goNext}
                className="p-3 rounded-xl glass hover:bg-white/10 text-slate-400 hover:text-white transition-all duration-200"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
