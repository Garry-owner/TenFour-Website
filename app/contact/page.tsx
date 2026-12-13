import type { Metadata } from 'next'
import { ContactView } from '@/components/views/contact-view'
import { languageAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Claim 1 of 5 founding spots. TenFour Systems',
  description:
    'Claim 1 of 5 founding spots. Roger texts back your missed calls, asks a few questions, and sends the lead to you.',
  ...languageAlternates('/contact'),
}

export default function ContactPage() {
  return <ContactView locale="en" />
}
