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
  ArrowRight,
  Check,
} from 'lucide-react'

const services = [
  {
    icon: Coffee,
    title: 'Java Developers',
    tagline: 'Enterprise backend engineers with deep Java expertise',
    description:
      'We place Spring Boot engineers, Java EE architects, and microservices specialists who have delivered production systems at scale. Whether you need a mid-level developer or a principal architect, we source from our pre-vetted Java talent pool.',
    features: [
      'Spring Boot & Spring Framework',
      'Microservices & RESTful APIs',
      'Hibernate & JPA (SQL / NoSQL)',
      'Kafka, RabbitMQ, ActiveMQ',
      'Java EE / Jakarta EE enterprise apps',
      'AWS / Azure cloud-deployed Java services',
    ],
    gradient: 'from-orange-500 to-amber-500',
    color: '#F59E0B',
  },
  {
    icon: Cpu,
    title: '.NET Developers',
    tagline: 'C# and ASP.NET Core specialists for any platform',
    description:
      'From ASP.NET Core web APIs to WPF desktop applications and Blazor frontends, our .NET developers bring deep Microsoft stack experience. We cover everything from greenfield builds to legacy migration projects.',
    features: [
      'C# / ASP.NET Core Web APIs',
      'Blazor (Server & WebAssembly)',
      'WPF, WinForms desktop applications',
      'Entity Framework Core & LINQ',
      'Azure cloud services & deployment',
      'Microservices with .NET & Docker',
    ],
    gradient: 'from-purple-500 to-indigo-500',
    color: '#8B5CF6',
  },
  {
    icon: Terminal,
    title: 'Python Developers',
    tagline: 'Backend, data, and automation engineers',
    description:
      'Our Python engineers cover Django and FastAPI web backends, data engineering pipelines, automation scripting, and ML integration. We source developers who write clean, tested, production-quality Python code.',
    features: [
      'Django, FastAPI, Flask backend services',
      'Data pipelines with Pandas, Spark, Airflow',
      'Automation & scripting at scale',
      'REST API design and integration',
      'Machine learning model integration',
      'PostgreSQL, MongoDB, Redis data layers',
    ],
    gradient: 'from-blue-500 to-cyan-500',
    color: '#3B82F6',
  },
  {
    icon: Layers,
    title: 'React Developers',
    tagline: 'Modern frontend engineers who ship great UIs',
    description:
      'We place React engineers ranging from component developers to frontend architects. Our candidates are fluent in TypeScript, state management, performance optimisation, and testing -- not just JSX.',
    features: [
      'React 18 & Next.js App Router',
      'TypeScript & JavaScript (ES2022+)',
      'Redux Toolkit, Zustand, React Query',
      'Unit testing with Jest & React Testing Library',
      'Storybook & design system integration',
      'Performance optimisation & Core Web Vitals',
    ],
    gradient: 'from-cyan-500 to-teal-500',
    color: '#06B6D4',
  },
  {
    icon: Boxes,
    title: 'Angular Developers',
    tagline: 'Enterprise-grade frontend specialists',
    description:
      'Angular is the framework of choice for large enterprise frontends. Our placed Angular developers bring NgRx, RxJS, Material, and PrimeNG experience -- and they understand the architecture patterns that keep large Angular apps maintainable.',
    features: [
      'Angular 15+ with standalone components',
      'RxJS reactive programming patterns',
      'NgRx / Akita state management',
      'Angular Material & PrimeNG UI libraries',
      'Lazy loading & performance tuning',
      'Jasmine, Karma, Cypress testing',
    ],
    gradient: 'from-red-500 to-pink-500',
    color: '#EF4444',
  },
  {
    icon: Bug,
    title: 'QA / SDET Engineers',
    tagline: 'Manual testers, automation QA, and performance engineers',
    description:
      'Quality engineers are hard to hire well. Our QA candidates are assessed for both technical breadth (automation frameworks, CI integration) and domain understanding. We place manual testers, SDETs, and performance specialists.',
    features: [
      'Playwright, Selenium, Cypress automation',
      'API testing with Postman & Rest Assured',
      'Performance testing with JMeter / k6',
      'BDD with Cucumber / SpecFlow',
      'CI/CD pipeline integration for tests',
      'ISTQB certified testers available',
    ],
    gradient: 'from-green-500 to-emerald-500',
    color: '#10B981',
  },
  {
    icon: GitMerge,
    title: 'DevOps Engineers',
    tagline: 'Cloud infrastructure and CI/CD specialists',
    description:
      'We place DevOps engineers who can design, build, and run cloud infrastructure. From CI/CD pipeline setup to Kubernetes cluster management and IaC, our DevOps candidates bring hands-on cloud platform experience.',
    features: [
      'AWS, Azure, and GCP architecture',
      'Kubernetes & Docker containerisation',
      'Terraform, Pulumi infrastructure-as-code',
      'GitHub Actions, Jenkins, GitLab CI',
      'Monitoring with Prometheus & Grafana',
      'Site Reliability Engineering (SRE)',
    ],
    gradient: 'from-yellow-500 to-orange-500',
    color: '#F59E0B',
  },
  {
    icon: Code2,
    title: 'Full-Stack Developers',
    tagline: 'Engineers who own features end-to-end',
    description:
      'Full-stack developers reduce handoff friction and are ideal for product teams that need engineers who can work across the whole feature. We place MERN, MEAN, and .NET + React full-stackers at all seniority levels.',
    features: [
      'MERN stack (MongoDB, Express, React, Node)',
      'MEAN stack (Angular + Node.js backend)',
      '.NET Core backend + React/Angular frontend',
      'REST and GraphQL API design',
      'Database design (SQL & NoSQL)',
      'Deployment on AWS / Azure / Vercel',
    ],
    gradient: 'from-indigo-500 to-purple-500',
    color: '#6366F1',
  },
  {
    icon: Smartphone,
    title: 'Mobile Developers',
    tagline: 'iOS, Android, and cross-platform engineers',
    description:
      'Whether you need native iOS Swift, Kotlin Android, or cross-platform Flutter and React Native engineers, we have a pre-vetted talent pool ready. We assess mobile candidates on architecture, performance, and App Store submission experience.',
    features: [
      'iOS development with Swift & SwiftUI',
      'Android development with Kotlin',
      'React Native cross-platform apps',
      'Flutter & Dart for iOS & Android',
      'REST API & Firebase integration',
      'App Store & Play Store deployment',
    ],
    gradient: 'from-pink-500 to-rose-500',
    color: '#EC4899',
  },
  {
    icon: Database,
    title: 'Data Engineers',
    tagline: 'Pipeline architects, BI developers, and SQL specialists',
    description:
      'Data engineering is one of the fastest-growing IT roles and hardest to hire for. Our placed data engineers bring experience across cloud data warehouses, ETL pipelines, real-time streaming, and BI tooling.',
    features: [
      'SQL (PostgreSQL, SQL Server, MySQL)',
      'Apache Spark & PySpark pipelines',
      'AWS Glue, Redshift, S3 data lakes',
      'Azure Data Factory & Synapse',
      'Power BI & Tableau dashboards',
      'dbt, Airflow, Kafka data orchestration',
    ],
    gradient: 'from-teal-500 to-green-500',
    color: '#14B8A6',
  },
]

export default function ServicesPageContent() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[150px] opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-accent/10 border border-blue-accent/30 mb-6">
              <span className="text-blue-accent text-sm font-medium">IT Staffing Services</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              IT Talent We{' '}
              <span className="gradient-text">Place</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
              Pre-vetted candidates across every major technology domain. Contract, permanent, or staff augmentation -- we match the right person to your role.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold text-lg hover:shadow-glow-blue hover:-translate-y-0.5 transition-all duration-300"
            >
              Submit a Hiring Brief
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-last' : ''
              }`}
            >
              <div>
                <div
                  className="inline-flex p-3.5 rounded-2xl mb-6"
                  style={{ background: `${service.color}20` }}
                >
                  <service.icon className="w-7 h-7" style={{ color: service.color }} />
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                  {service.title}
                </h2>
                <p className="text-lg font-medium mb-4" style={{ color: service.color }}>
                  {service.tagline}
                </p>
                <p className="text-slate-400 leading-relaxed mb-7">{service.description}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:-translate-y-0.5 transition-all duration-300"
                  style={{ background: `linear-gradient(135deg, ${service.color}, ${service.color}99)` }}
                >
                  Request This Talent
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="glass rounded-2xl p-8" style={{ borderColor: `${service.color}20` }}>
                <h3 className="font-display font-bold text-white mb-5 text-lg">Skills & Technologies</h3>
                <ul className="space-y-3">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: service.color }} />
                      <span className="text-slate-300 text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Need a role we have not listed?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            If it is an IT role, we can source it. Tell us what you need and we will have candidates in front of you within 48 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-accent to-cyan-accent text-white font-semibold text-lg hover:shadow-glow-blue hover:-translate-y-0.5 transition-all duration-300"
          >
            Submit a Hiring Brief
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
