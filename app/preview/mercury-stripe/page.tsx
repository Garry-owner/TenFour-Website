import type { Metadata } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { PreviewHome } from '@/components/preview/mercury-stripe/preview'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-preview',
  display: 'swap',
})

const title = 'Missed Call Text Back for Texas Contractors. TenFour Systems'
const description =
  'Roger texts missed callers back for Texas roofers, HVAC companies, plumbers, and electricians, and can send your booking link. TenFour Systems, Terrell, TX.'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      name: 'TenFour Systems',
      url: 'https://www.tenfoursystems.com/',
      telephone: '+1-972-349-5808',
      email: 'garry@tenfoursystems.com',
      image: 'https://www.tenfoursystems.com/roger-avatar.png',
      description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Terrell',
        addressRegion: 'TX',
        addressCountry: 'US',
      },
      areaServed: {
        '@type': 'State',
        name: 'Texas',
      },
    },
    {
      '@type': 'Service',
      name: 'Roger missed call text back',
      serviceType: 'Missed call text back',
      description:
        'When a Texas contractor misses a call, Roger texts that caller back, asks a few questions, and can send the contractor’s booking link so the caller can pick a time.',
      provider: {
        '@type': 'LocalBusiness',
        name: 'TenFour Systems',
      },
      areaServed: {
        '@type': 'State',
        name: 'Texas',
      },
    },
  ],
}

export const metadata: Metadata = {
  title,
  description,
  // Remove noindex when this preview is promoted to the homepage.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: {
    canonical: 'https://www.tenfoursystems.com/',
  },
  openGraph: {
    title,
    description,
    url: 'https://www.tenfoursystems.com/',
    siteName: 'TenFour Systems',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TenFour Systems logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

export default function MercuryStripePreviewPage() {
  return (
    <div className={instrument.variable}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PreviewHome />
    </div>
  )
}
