'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Target, Eye, Heart, Award } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Precision Matching',
    description:
      'We take time to understand your exact requirements — tech stack, team culture, seniority, and engagement type — before presenting a single candidate.',
    color: '#3B82F6',
  },
  {
    icon: Heart,
    title: 'Client-First',
    description:
      'Your success is our measure. We are transparent, communicative, and genuinely invested in getting the right hire, not just filling a vacancy.',
    color: '#EF4444',
  },
  {
    icon: Award,
    title: 'Quality Screening',
    description:
      'Every candidate is technically assessed and communication-screened before you see their profile. You only meet people worth interviewing.',
    color: '#8B5CF6',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description:
      'No hidden fees, no surprises. We agree on terms upfront and keep you informed at every step of the recruitment process.',
    color: '#10B981',
  },
]

const milestones = [
  {
    label: 'Founded',
    value: 'Mar 2026',
    description: 'Started with a clear mission: match companies with the right IT talent, precisely and fast.',
  },
  {
    label: 'First Placement',
    value: 'Week 1',
    description: 'Placed 2 MERN stack developers for a product startup within days of our first brief.',
  },
  {
    label: 'Second Client',
    value: 'Month 1',
    description: 'Placed 2 .NET full stack developers for a software company within 48 hours of brief.',
  },
  {
    label: 'Total Placed',
    value: '4',
    description: 'Pre-vetted IT professionals placed across 2 companies — 100% placement rate so far.',
  },
]

const team = [
  {
    name: 'Jaykumar Girase',
    role: 'CEO & Co-Founder',
    bio: 'Leads DevBridge with a focus on client relationships, business strategy, and ensuring every placement meets the highest bar.',
    initials: 'JG',
    color: '#3B82F6',
  },
  {
    name: 'Harshu Girase',
    role: 'CTO & Co-Founder',
    bio: 'Drives the technical direction at DevBridge — overseeing candidate assessments, technology coverage, and screening quality.',
    initials: 'HG',
    color: '#8B5CF6',
  },
  {
    name: 'Vidhi Mehta',
    role: 'Senior HR',
    bio: 'Heads talent sourcing and candidate experience — ensuring every professional we place is the right fit technically and culturally.',
    initials: 'VM',
    color: '#10B981',
  },
]

const techCoverage = [
  'Java', '.NET / C#', 'Python', 'React', 'Angular', 'Node.js',
  'Full Stack', 'QA / SDET', 'DevOps', 'Flutter / Mobile',
  'Data Engineering', 'Cloud (AWS / Azure)', 'TypeScript', 'Vue.js', 'SQL / NoSQL',
]

export default function AboutPageContent() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-accent/10 border border-blue-accent/30 mb-6">
              <span className="text-blue-accent text-sm font-medium">Our Story</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Built to Bridge{' '}
              <span className="gradient-text">Companies & Talent</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto">
              DevBridge Consultancy was founded in March 2026 with one clear mission: connect companies with the right IT talent, faster and more precisely than anyone else. In our first two months, we successfully placed 4 IT professionals across 2 companies — and we are just getting started.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <div className="p-3 rounded-xl bg-blue-accent/15 inline-flex mb-5">
              <Target className="w-6 h-6 text-blue-accent" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-slate-400 leading-relaxed">
              To make IT hiring faster, more precise, and more transparent for companies of every size. We believe the right candidate changes everything — and we exist to make finding that person straightforward rather than painful.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass rounded-2xl p-8"
          >
            <div className="p-3 rounded-xl bg-purple-accent/15 inline-flex mb-5">
              <Eye className="w-6 h-6 text-purple-accent" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-slate-400 leading-relaxed">
              To become the go-to IT staffing partner for companies that value quality over quantity. We want every client to feel that DevBridge understands their engineering culture as well as they do — and consistently delivers candidates who genuinely fit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-blue-accent" />
            <span className="text-blue-accent text-sm font-semibold uppercase tracking-widest">
              Early Days
            </span>
            <div className="w-8 h-px bg-blue-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="gradient-text">Journey So Far</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We are a young company and proud of it. Every placement matters and every client relationship is built with care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 text-center group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl font-bold gradient-text font-display mb-2">{milestone.value}</div>
              <div className="text-white font-semibold mb-3">{milestone.label}</div>
              <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-blue-accent" />
            <span className="text-blue-accent text-sm font-semibold uppercase tracking-widest">
              The People Behind DevBridge
            </span>
            <div className="w-8 h-px bg-blue-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A small, focused team that cares deeply about every placement we make.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl p-7 group hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl font-display mb-5"
                style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}80)` }}
              >
                {member.initials}
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-1">{member.name}</h3>
              <p className="text-sm font-medium mb-3" style={{ color: member.color }}>
                {member.role}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-slate-400 text-lg">The principles that guide every decision we make.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 text-center group hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="p-3 rounded-xl inline-flex mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${value.color}20` }}
              >
                <value.icon className="w-7 h-7" style={{ color: value.color }} />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-3">{value.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technologies We Cover */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-10">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Technologies We <span className="gradient-text">Staff</span>
            </h2>
            <p className="text-slate-400">
              We cover the full spectrum of IT roles — from engineers to architects, contractors to permanent hires.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {techCoverage.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="text-center p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200"
              >
                <div className="text-slate-300 text-sm font-medium">{tech}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Ready to build your team?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Tell us what you need. We will have a curated shortlist of pre-vetted candidates to you within 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold hover:shadow-glow-blue hover:-translate-y-0.5 transition-all duration-300"
            >
              Submit a Hiring Brief
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              Browse Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
