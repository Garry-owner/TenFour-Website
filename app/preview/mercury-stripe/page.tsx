import type { Metadata } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { PreviewHome } from '@/components/preview/mercury-stripe/preview'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-preview',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Preview. TenFour Systems',
  description:
    'Design preview. Missed call text back for home service businesses. When you miss a call, Roger texts the caller back, asks a few questions, and sends the lead to you.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: {
    canonical: '/preview/mercury-stripe',
    languages: {
      en: '/preview/mercury-stripe',
      es: '/preview/mercury-stripe',
      'x-default': '/preview/mercury-stripe',
    },
  },
  openGraph: {
    title: 'Preview. TenFour Systems',
    description:
      'Design preview. When you miss a call, Roger texts the caller back and sends the lead to you.',
    url: '/preview/mercury-stripe',
  },
}

export default function MercuryStripePreviewPage() {
  return (
    <div className={instrument.variable}>
      <PreviewHome />
    </div>
  )
}
