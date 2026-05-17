'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'

interface Tech {
  name: string
  color: string
}

type CategoryKey = 'Frontend' | 'Backend' | 'Cloud' | 'Mobile' | 'AI/ML' | 'DevOps'

const techCategories: Record<CategoryKey, Tech[]> = {
  Frontend: [
    { name: 'React', color: '#61DAFB' },
    { name: 'Next.js', color: '#FFFFFF' },
    { name: 'Vue.js', color: '#42B883' },
    { name: 'Angular', color: '#DD0031' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'Tailwind CSS', color: '#06B6D4' },
    { name: 'Svelte', color: '#FF3E00' },
    { name: 'Astro', color: '#FF5D01' },
    { name: 'GraphQL', color: '#E10098' },
    { name: 'Three.js', color: '#FFFFFF' },
  ],
  Backend: [
    { name: 'Node.js', color: '#339933' },
    { name: 'Python', color: '#3776AB' },
    { name: 'Go', color: '#00ADD8' },
    { name: 'Rust', color: '#FF4647' },
    { name: 'Java', color: '#ED8B00' },
    { name: '.NET Core', color: '#512BD4' },
    { name: 'FastAPI', color: '#009688' },
    { name: 'PostgreSQL', color: '#336791' },
    { name: 'MongoDB', color: '#47A248' },
    { name: 'Redis', color: '#DC382D' },
  ],
  Cloud: [
    { name: 'AWS', color: '#FF9900' },
    { name: 'Google Cloud', color: '#4285F4' },
    { name: 'Microsoft Azure', color: '#0089D6' },
    { name: 'Cloudflare', color: '#F38020' },
    { name: 'Vercel', color: '#FFFFFF' },
    { name: 'Terraform', color: '#7B42BC' },
    { name: 'Pulumi', color: '#8A3391' },
    { name: 'Kubernetes', color: '#326CE5' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Serverless', color: '#FD5750' },
  ],
  Mobile: [
    { name: 'React Native', color: '#61DAFB' },
    { name: 'Flutter', color: '#02569B' },
    { name: 'Swift', color: '#F05138' },
    { name: 'Kotlin', color: '#7F52FF' },
    { name: 'Expo', color: '#FFFFFF' },
    { name: 'Capacitor', color: '#119EFF' },
    { name: 'Ionic', color: '#3880FF' },
    { name: 'Firebase', color: '#FFCA28' },
    { name: 'App Store', color: '#0D96F6' },
    { name: 'Play Store', color: '#34A853' },
  ],
  'AI/ML': [
    { name: 'TensorFlow', color: '#FF6F00' },
    { name: 'PyTorch', color: '#EE4C2C' },
    { name: 'OpenAI', color: '#74AA9C' },
    { name: 'LangChain', color: '#1C3C3C' },
    { name: 'Hugging Face', color: '#FFD21E' },
    { name: 'scikit-learn', color: '#F7931E' },
    { name: 'Pandas', color: '#150458' },
    { name: 'Apache Spark', color: '#E25A1C' },
    { name: 'Vertex AI', color: '#4285F4' },
    { name: 'Bedrock', color: '#FF9900' },
  ],
  DevOps: [
    { name: 'GitHub Actions', color: '#2088FF' },
    { name: 'GitLab CI', color: '#FC6D26' },
    { name: 'Jenkins', color: '#D33834' },
    { name: 'ArgoCD', color: '#EF7B4D' },
    { name: 'Prometheus', color: '#E6522C' },
    { name: 'Grafana', color: '#F46800' },
    { name: 'Datadog', color: '#632CA6' },
    { name: 'Helm', color: '#0F1689' },
    { name: 'Ansible', color: '#EE0000' },
    { name: 'Vault', color: '#000000' },
  ],
}

const categories = Object.keys(techCategories) as CategoryKey[]

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('Frontend')

  return (
    <section id="tech-stack" className="section-padding bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[150px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Coverage"
          title="Technologies We Staff"
          gradientWord="Staff"
          subtitle="We source and place IT professionals across every major technology domain. Browse by category to find the talent you need."
          align="center"
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-accent to-cyan-accent text-white shadow-glow-blue'
                  : 'glass text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech badges grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {techCategories[activeCategory].map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group glass rounded-xl px-4 py-3 flex items-center gap-3 hover:-translate-y-1 hover:bg-white/10 transition-all duration-300 cursor-default"
              >
                {/* Color dot */}
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-300"
                  style={{ background: tech.color === '#FFFFFF' ? '#94A3B8' : tech.color }}
                />
                <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors duration-200 truncate">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-12 pt-10 border-t border-white/5"
        >
          {['Contract Staffing', 'Permanent Placement', 'Staff Augmentation', 'Team Build-Out', '90-Day Guarantee'].map(
            (badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-slate-400"
              >
                <div className="w-2 h-2 rounded-full bg-green-400" />
                {badge}
              </div>
            )
          )}
        </motion.div>
      </div>
    </section>
  )
}
