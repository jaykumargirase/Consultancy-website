'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Coffee,
  Cpu,
  Terminal,
  Layers,
  Boxes,
  Bug,
  GitMerge,
  Code2,
  Smartphone,
  Database,
  Server,
  Triangle,
  Cloud,
  BarChart2,
  Globe2,
  Link2,
  ArrowRight,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

interface Service {
  icon: React.ElementType
  title: string
  description: string
  gradient: string
  glow: string
  tags: string[]
}

const services: Service[] = [
  {
    icon: Coffee,
    title: 'Java Developers',
    description:
      'Spring Boot, microservices, enterprise Java, Hibernate, and REST APIs. Junior to architect level.',
    gradient: 'from-orange-500 to-amber-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]',
    tags: ['Spring Boot', 'Microservices', 'Hibernate'],
  },
  {
    icon: Cpu,
    title: '.NET Developers',
    description:
      'C#, ASP.NET Core, WPF, Blazor, and Entity Framework engineers for enterprise and web platforms.',
    gradient: 'from-purple-500 to-indigo-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]',
    tags: ['C#', 'ASP.NET Core', 'Blazor'],
  },
  {
    icon: Terminal,
    title: 'Python Developers',
    description:
      'Backend services, data engineering, automation, Django/FastAPI, and machine learning integration.',
    gradient: 'from-blue-500 to-cyan-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]',
    tags: ['Django', 'FastAPI', 'Data Science'],
  },
  {
    icon: Layers,
    title: 'React Developers',
    description:
      'Modern frontend engineers skilled in React, Next.js, TypeScript, Redux, and component systems.',
    gradient: 'from-cyan-500 to-teal-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: Boxes,
    title: 'Angular Developers',
    description:
      'Enterprise-grade frontend specialists with Angular, RxJS, NgRx, Material, and PrimeNG expertise.',
    gradient: 'from-red-500 to-pink-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]',
    tags: ['Angular', 'RxJS', 'NgRx'],
  },
  {
    icon: Bug,
    title: 'QA / SDET Engineers',
    description:
      'Manual testers, automation QA, Selenium/Playwright/Cypress engineers, and performance testers.',
    gradient: 'from-green-500 to-emerald-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]',
    tags: ['Playwright', 'Selenium', 'Cypress'],
  },
  {
    icon: GitMerge,
    title: 'DevOps Engineers',
    description:
      'CI/CD, Kubernetes, Docker, Terraform, AWS/Azure/GCP, and site reliability engineers.',
    gradient: 'from-yellow-500 to-orange-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]',
    tags: ['Kubernetes', 'Terraform', 'AWS'],
  },
  {
    icon: Code2,
    title: 'Full-Stack Developers',
    description:
      'End-to-end engineers combining frontend and backend skills to own complete product features.',
    gradient: 'from-indigo-500 to-purple-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]',
    tags: ['MERN', 'MEAN', '.NET + React'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Developers',
    description:
      'iOS (Swift), Android (Kotlin), React Native, and Flutter engineers for cross-platform apps.',
    gradient: 'from-pink-500 to-rose-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.4)]',
    tags: ['React Native', 'Flutter', 'Swift'],
  },
  {
    icon: Database,
    title: 'Data Engineers',
    description:
      'Data pipeline architects, BI developers, SQL/NoSQL specialists, and cloud data warehouse experts.',
    gradient: 'from-teal-500 to-green-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(20,184,166,0.4)]',
    tags: ['SQL', 'Spark', 'Power BI'],
  },
  {
    icon: Server,
    title: 'Node.js Developers',
    description:
      'Backend and API engineers skilled in Node.js, Express, NestJS, REST, GraphQL, and real-time systems.',
    gradient: 'from-lime-500 to-green-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(132,204,22,0.4)]',
    tags: ['Node.js', 'Express', 'NestJS'],
  },
  {
    icon: Triangle,
    title: 'Vue.js Developers',
    description:
      'Frontend engineers with Vue 3, Nuxt.js, Pinia, Vuex, and component-driven UI development expertise.',
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]',
    tags: ['Vue 3', 'Nuxt.js', 'Pinia'],
  },
  {
    icon: Cloud,
    title: 'Cloud Engineers',
    description:
      'AWS, Azure, and GCP specialists — cloud architecture, migrations, serverless, and cost optimisation.',
    gradient: 'from-sky-500 to-blue-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(14,165,233,0.4)]',
    tags: ['AWS', 'Azure', 'GCP'],
  },
  {
    icon: BarChart2,
    title: 'Salesforce Developers',
    description:
      'Salesforce CRM developers and admins — Apex, Lightning Web Components, Sales Cloud, and Service Cloud.',
    gradient: 'from-blue-600 to-indigo-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]',
    tags: ['Apex', 'LWC', 'Sales Cloud'],
  },
  {
    icon: Globe2,
    title: 'WordPress / CMS Developers',
    description:
      'WordPress theme and plugin developers, Webflow designers, and headless CMS integration specialists.',
    gradient: 'from-slate-500 to-gray-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(100,116,139,0.4)]',
    tags: ['WordPress', 'Webflow', 'Headless CMS'],
  },
  {
    icon: Link2,
    title: 'Blockchain / Web3 Developers',
    description:
      'Smart contract developers, Solidity engineers, DeFi protocol builders, and Web3 frontend specialists.',
    gradient: 'from-violet-500 to-purple-700',
    glow: 'group-hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]',
    tags: ['Solidity', 'Ethereum', 'Web3.js'],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
}

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Provide"
          title="IT Talent We Place"
          gradientWord="Talent"
          subtitle="We source and place pre-vetted IT professionals across all major technology stacks. Tell us what you need -- we will find the right fit."
          align="center"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={`group relative glass rounded-2xl p-6 hover:-translate-y-2 transition-all duration-400 cursor-pointer ${service.glow}`}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-accent/20 via-transparent to-purple-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient} mb-5 shadow-lg`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{service.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-blue-accent text-sm font-medium hover:gap-2.5 transition-all duration-200 group/link"
              >
                Request this talent
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
