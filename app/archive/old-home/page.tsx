import type { Metadata } from 'next'
import { HomeView } from '@/components/views/home-view'

export const metadata: Metadata = {
  title: 'Previous TenFour Systems homepage',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: {
    canonical: 'https://www.tenfoursystems.com/',
  },
}

export default function ArchivedHomePage() {
  return <HomeView locale="en" />
}
