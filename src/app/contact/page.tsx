import type { Metadata } from 'next'
import ContactPageContent from './ContactPageContent'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with DevBridge Consultancy. Submit a hiring brief or reach us at devbridgeconsultancy@gmail.com — based in Ahmedabad, India.',
}

export default function ContactPage() {
  return <ContactPageContent />
}
