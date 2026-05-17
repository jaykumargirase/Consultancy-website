'use client'

import { motion } from 'framer-motion'

const companies = [
  { name: 'Microsoft', color: '#00a4ef' },
  { name: 'Google', color: '#4285f4' },
  { name: 'Amazon', color: '#ff9900' },
  { name: 'Salesforce', color: '#00a1e0' },
  { name: 'Oracle', color: '#f80000' },
  { name: 'IBM', color: '#006699' },
  { name: 'Deloitte', color: '#86bc25' },
  { name: 'SAP', color: '#0070f2' },
]

// Duplicate for seamless marquee
const allCompanies = [...companies, ...companies]

export default function TrustedBy() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#080F1E]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-slate-500 text-sm uppercase tracking-widest font-medium"
        >
          Trusted by leading companies worldwide
        </motion.p>
      </div>

      {/* Marquee wrapper */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#080F1E]/80 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#080F1E]/80 to-transparent pointer-events-none" />

        {/* Marquee track */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee" style={{ width: 'max-content' }}>
            {allCompanies.map((company, i) => (
              <div
                key={`${company.name}-${i}`}
                className="flex items-center mx-10 group cursor-default"
              >
                <span
                  className="text-2xl font-bold font-display transition-all duration-300 text-slate-600 group-hover:text-white group-hover:drop-shadow-lg"
                  style={{
                    filter: 'grayscale(100%)',
                    transition: 'filter 0.3s ease, color 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLSpanElement
                    el.style.filter = 'grayscale(0%)'
                    el.style.color = company.color
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLSpanElement
                    el.style.filter = 'grayscale(100%)'
                    el.style.color = ''
                  }}
                >
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
