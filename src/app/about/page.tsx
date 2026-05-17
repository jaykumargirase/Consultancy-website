import type { Metadata } from 'next'
import AboutPageContent from './AboutPageContent'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet the team behind DevBridge Consultancy. Learn about our mission, values, and the experts bridging vision to execution for companies worldwide.',
}

export default function AboutPage() {
  return <AboutPageContent />
}
