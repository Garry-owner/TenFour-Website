'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CtaButton } from '@/components/cta-button'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Inter } from 'next/font/google'
import { SystemsPageShell } from '@/components/home-systems/systems-chrome'
import { useLocale } from '@/components/use-locale'
import { getCopy } from '@/lib/copy'
import { lp } from '@/lib/locale'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-t4',
  display: 'swap',
})

function isServiceAreasPath(pathname: string) {
  return (
    pathname === '/service-areas' ||
    pathname.startsWith('/service-areas/') ||
    pathname === '/es/service-areas' ||
    pathname.startsWith('/es/service-areas/')
  )
}

export default function NotFound() {
  const locale = useLocale()
  const pathname = usePathname() || '/'
  const t = getCopy(locale).notFound
  const areas = getCopy(locale).serviceArea

  useEffect(() => {
    if (locale === 'es') document.title = 'Página no encontrada. TenFour Systems'
  }, [locale])

  if (isServiceAreasPath(pathname)) {
    return (
      <div className={inter.variable}>
        <SystemsPageShell locale={locale}>
          <main>
            <div className="wrap hero">
              <div className="herocard">
                <div className="herocopy">
                  <div className="heropill">
                    <span className="dot" />
                    404
                  </div>
                  <h1 className="h1">{t.title}</h1>
                  <p className="lead">{t.body}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                    <Link className="btn btn-or" href={lp(locale, '/service-areas')}>
                      {areas.allAreas}
                    </Link>
                    <Link className="btn btn-ghost" href={lp(locale, '/')}>
                      {t.home}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </SystemsPageShell>
      </div>
    )
  }

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 h-20 w-20 overflow-hidden rounded-full border border-border">
        <Image src="/roger-avatar.png" alt="Roger" width={80} height={80} />
      </div>
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">404</p>
      <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mb-8 max-w-md text-pretty text-muted-foreground">{t.body}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <CtaButton href={lp(locale, '/')} size="lg">
          {t.home}
        </CtaButton>
        <CtaButton href={lp(locale, '/contact')} variant="outline" size="lg">
          {t.demo}
        </CtaButton>
      </div>
    </main>
  )
}
