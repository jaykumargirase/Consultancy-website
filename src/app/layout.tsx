import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/common/WhatsAppButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://devbridge.io'),
  title: {
    template: 'DevBridge Consultancy | %s',
    default: 'DevBridge Consultancy | IT Staffing & Technical Talent Solutions',
  },
  description:
    'DevBridge Consultancy places pre-vetted IT professionals -- Java, .NET, Python, React, Angular, QA, DevOps, and more -- with companies that need the right talent, fast.',
  keywords: [
    'IT consultancy',
    'digital transformation',
    'AI solutions',
    'cloud services',
    'software development',
    'enterprise software',
    'cybersecurity',
    'DevOps',
    'mobile app development',
    'web development',
  ],
  authors: [{ name: 'DevBridge Consultancy' }],
  creator: 'DevBridge Consultancy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://devbridge.io',
    siteName: 'DevBridge Consultancy',
    title: 'DevBridge Consultancy | Enterprise IT Consultancy',
    description:
      'Enterprise-grade AI, Cloud, and Software solutions. Bridging the gap between vision and execution.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DevBridge Consultancy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevBridge Consultancy | Enterprise IT Consultancy',
    description:
      'Enterprise-grade AI, Cloud, and Software solutions. Bridging the gap between vision and execution.',
    images: ['/og-image.png'],
    creator: '@devbridgehq',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0F172A" />
      </head>
      <body
        className="bg-primary text-off-white antialiased"
        style={{ backgroundColor: '#0F172A' }}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
