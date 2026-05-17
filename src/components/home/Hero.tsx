'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

const techBadges = [
  'Java', '.NET', 'Python', 'React', 'Angular',
  'QA / SDET', 'DevOps', 'Node.js', 'Flutter', 'Data Engineering',
]

const nodes = [
  { x: 80,  y: 55,  r: 4, color: '#3B82F6', delay: 0.0 },
  { x: 230, y: 35,  r: 3, color: '#06B6D4', delay: 0.4 },
  { x: 390, y: 70,  r: 5, color: '#8B5CF6', delay: 0.8 },
  { x: 500, y: 40,  r: 3, color: '#3B82F6', delay: 0.2 },
  { x: 40,  y: 165, r: 3, color: '#06B6D4', delay: 1.0 },
  { x: 170, y: 185, r: 6, color: '#3B82F6', delay: 0.6 },
  { x: 310, y: 150, r: 4, color: '#06B6D4', delay: 1.2 },
  { x: 455, y: 175, r: 5, color: '#8B5CF6', delay: 0.3 },
  { x: 110, y: 285, r: 4, color: '#8B5CF6', delay: 0.9 },
  { x: 260, y: 295, r: 7, color: '#3B82F6', delay: 0.5 },
  { x: 410, y: 265, r: 3, color: '#06B6D4', delay: 1.1 },
  { x: 505, y: 305, r: 4, color: '#3B82F6', delay: 0.7 },
  { x: 65,  y: 390, r: 3, color: '#06B6D4', delay: 1.3 },
  { x: 200, y: 410, r: 5, color: '#8B5CF6', delay: 0.4 },
  { x: 355, y: 375, r: 4, color: '#3B82F6', delay: 0.8 },
  { x: 480, y: 415, r: 3, color: '#06B6D4', delay: 0.2 },
]

const connections = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7],
  [4, 5], [5, 6], [6, 7], [5, 8], [6, 9], [7, 10], [7, 11],
  [8, 9], [9, 10], [10, 11], [8, 12], [9, 13], [10, 14], [11, 15],
  [12, 13], [13, 14], [14, 15], [2, 9], [6, 10], [1, 6],
]

function NetworkVisual() {
  return (
    <svg viewBox="0 0 540 460" className="w-full h-full" aria-hidden>
      <defs>
        <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connection lines */}
      {connections.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="rgba(59,130,246,0.28)"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{
            duration: 3 + (i % 6) * 0.6,
            repeat: Infinity,
            delay: i * 0.12,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <g key={i} filter="url(#node-glow)">
          {/* Outer pulse ring */}
          <motion.circle
            cx={node.x} cy={node.y} r={node.r + 5}
            fill="none"
            stroke={node.color}
            strokeWidth="0.8"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: node.delay + 0.5,
              ease: 'easeInOut',
            }}
          />
          {/* Core dot */}
          <motion.circle
            cx={node.x} cy={node.y} r={node.r}
            fill={node.color}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 2 + (i % 4) * 0.4,
              repeat: Infinity,
              delay: node.delay,
              ease: 'easeInOut',
            }}
          />
        </g>
      ))}
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#04091A] via-[#080F1E] to-[#0D0A1F]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)`,
          backgroundSize: '65px 65px',
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute -bottom-20 -left-20 w-[700px] h-[500px] rounded-full blur-[200px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
      />
      <div
        className="absolute -top-20 right-1/4 w-[500px] h-[500px] rounded-full blur-[180px] opacity-12 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 w-full pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-8 items-center">

          {/* LEFT — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/12 border border-blue-500/35 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <span className="text-blue-400 text-sm font-semibold tracking-wide">
                IT Staffing & Recruitment Specialists
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-white leading-[1.08] mb-6 tracking-tight"
            >
              We Bridge{' '}
              <span className="gradient-text">Companies</span>
              <br />
              with World&#8209;Class
              <br />
              <span className="gradient-text">IT Talent</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-xl md:text-2xl text-slate-400 max-w-xl mb-10 leading-relaxed"
            >
              The right Java, .NET, React, Angular, Python, or QA engineer —
              sourced, screened, and ready to join your team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-start gap-4 mb-12"
            >
              <Link
                href="/contact"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg shadow-[0_0_30px_rgba(59,130,246,0.35)] hover:shadow-[0_0_55px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Hire a Developer
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-bold text-lg hover:bg-white/5 hover:border-white/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                Browse Talent
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-wrap gap-2"
            >
              {techBadges.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-slate-400 text-xs font-medium border border-white/10 hover:border-blue-400/40 hover:text-slate-200 transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — network visual */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.4 }}
            className="hidden lg:flex items-center justify-center h-[540px]"
          >
            <NetworkVisual />
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 mt-20 border border-white/10 rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.03)' }}
        >
          {[
            { value: '4',   label: 'Candidates Placed' },
            { value: '2',   label: 'Companies Served' },
            { value: '20+', label: 'Technologies' },
            { value: '48hr',label: 'Avg. Shortlist Time' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-8 px-6
                ${i < 3 ? 'md:border-r border-white/10' : ''}
                ${i >= 2 ? 'border-t border-white/10 md:border-t-0' : ''}`}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text font-display mb-2">
                {stat.value}
              </div>
              <div className="text-slate-500 text-sm font-medium tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-500 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-slate-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
