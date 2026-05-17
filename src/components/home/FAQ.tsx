'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

interface FAQItem {
  q: string
  a: string
}

const faqs: FAQItem[] = [
  {
    q: "What types of IT roles does DevBridge fill?",
    a: "We place candidates across the full IT spectrum: Java, .NET, Python, React, Angular, Node.js, DevOps, QA/SDET, mobile (iOS/Android/Flutter), full-stack, data engineers, architects, and more. If it is a technology role, we can source it.",
  },
  {
    q: "How quickly can you provide candidates?",
    a: "We present a curated shortlist of pre-vetted candidates within 48 hours of receiving your brief. For more specialised roles, it may take up to 72 hours. We do not sacrifice quality for speed -- every profile is screened before you see it.",
  },
  {
    q: "Do you offer contract, permanent, or both types of placement?",
    a: "Both. We handle contract staffing (daily/hourly rates with fixed terms), permanent placement (one-off recruitment fee), and staff augmentation (embedding our professionals directly into your team long-term). We tailor the engagement to your needs.",
  },
  {
    q: "How do you screen candidates technically?",
    a: "Our recruitment team is technically trained. Every candidate goes through a structured technical interview, a live coding or domain assessment relevant to their stack, and a communication/culture-fit evaluation. We only present candidates who genuinely meet your requirements.",
  },
  {
    q: "What is your replacement guarantee?",
    a: "We offer a 90-day replacement guarantee on permanent placements. If a hire does not work out within the first 90 days for any technical or cultural reason, we will find a replacement at no additional charge.",
  },
  {
    q: "Do you work with startups or only enterprises?",
    a: "We work with both. Startups benefit from our fast sourcing and flexible contract options. Enterprises benefit from our pre-vetted talent pool, compliance-ready contracts, and volume hiring capabilities. We adapt our service to your scale.",
  },
  {
    q: "Can DevBridge build an entire team, not just place one person?",
    a: "Yes. We regularly build out entire engineering teams -- frontend, backend, QA, DevOps -- for companies launching new products or scaling existing ones. Tell us the team shape you need and we will fill it.",
  },
  {
    q: "How does your pricing work?",
    a: "For permanent placements, we charge a one-time recruitment fee as a percentage of the annual salary. For contract and staff augmentation, we work on a margin over the candidate rate. All fees are agreed upfront -- no hidden charges.",
  },
]

function FAQAccordion({ item, index }: { item: FAQItem; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'ring-1 ring-blue-500/30' : ''}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-6 text-left"
        aria-expanded={open}
      >
        <span className="text-white font-semibold leading-snug">{item.q}</span>
        <span
          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ${
            open ? 'bg-blue-500' : 'bg-white/10'
          }`}
        >
          {open ? <Minus className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-slate-400" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="h-px w-full bg-white/5 mb-5" />
              <p className="text-slate-400 leading-relaxed text-sm">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const half = Math.ceil(faqs.length / 2)
  const leftFaqs = faqs.slice(0, half)
  const rightFaqs = faqs.slice(half)

  return (
    <section id="faq" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Got Questions?"
          title="Frequently Asked Questions"
          gradientWord="Questions"
          subtitle="Everything you need to know about hiring IT talent through DevBridge. Still have questions? Our team is happy to talk."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-4">
            {leftFaqs.map((item, i) => (
              <FAQAccordion key={item.q} item={item} index={i} />
            ))}
          </div>
          <div className="space-y-4">
            {rightFaqs.map((item, i) => (
              <FAQAccordion key={item.q} item={item} index={i + half} />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12 p-8 glass rounded-2xl"
        >
          <p className="text-slate-300 mb-4">
            Still have questions? We would love to talk.
          </p>
          <a
            href="mailto:devbridgeconsultancy@gmail.com"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:-translate-y-0.5 transition-all duration-300"
          >
            Contact Our Team
          </a>
        </motion.div>
      </div>
    </section>
  )
}
