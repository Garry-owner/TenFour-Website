import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-t4',
  display: 'swap',
})

export default function SpanishServiceAreasLayout({ children }: { children: React.ReactNode }) {
  return <div className={inter.variable}>{children}</div>
}
