import type { Metadata } from 'next'
import ServicesPageContent from './ServicesPageContent'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore DevBridge Consultancy\'s IT staffing services: Java, .NET, Python, React, Angular, QA, DevOps, mobile, full-stack, and data engineering talent placement.',
}

export default function ServicesPage() {
  return <ServicesPageContent />
}
