'use client'

import Link from 'next/link'
import { Inter } from 'next/font/google'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { BrandLogo } from '@/components/brand-logo'
import { LanguageSwitch } from '@/components/language-switch'
import { ThemeToggle } from '@/components/theme-toggle'
import { useLocale } from '@/components/use-locale'
import { isBareChromePath } from '@/lib/bare-chrome'
import { getCopy } from '@/lib/copy'
import { lp } from '@/lib/locale'
import './site-header.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-t4-header',
  display: 'swap',
})

const PUBLIC_TEL = 'tel:+14698375820'

function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const locale = useLocale()
  const t = getCopy(locale).chrome
  const [open, setOpen] = useState(false)

  if (isBareChromePath(pathname)) return null

  return (
    <header className={`t4sitehdr ${inter.variable}`} data-locale={locale}>
      <div className="t4sitehdr-wrap">
        <BrandLogo variant="systems" />

        <nav className="t4sitehdr-nav" aria-label={locale === 'es' ? 'Principal' : 'Main'}>
          {t.nav.map((item) => {
            const href = lp(locale, item.path)
            const active = pathname === href
            return (
              <Link key={item.path} href={href} aria-current={active ? 'page' : undefined}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="t4sitehdr-desktop-tools">
          <LanguageSwitch className="t4sitehdr-desktop-lang" />
          <a
            className="t4sitehdr-icon t4sitehdr-phone"
            href={PUBLIC_TEL}
            aria-label={t.callLabel}
            title={t.callTitle}
          >
            <PhoneIcon />
          </a>
          <ThemeToggle className="t4sitehdr-icon" />
          <Link className="t4sitehdr-cta t4sitehdr-cta-desktop" href={lp(locale, '/contact')}>
            {t.bookDemo}
          </Link>
        </div>

        <div className="t4sitehdr-compact">
          <LanguageSwitch />
          <a
            className="t4sitehdr-icon t4sitehdr-phone"
            href={PUBLIC_TEL}
            aria-label={t.callLabel}
            title={t.callTitle}
          >
            <PhoneIcon />
          </a>
          <ThemeToggle className="t4sitehdr-icon" />
          <button
            type="button"
            className="t4sitehdr-icon t4sitehdr-menu"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className={open ? 't4sitehdr-drawer open' : 't4sitehdr-drawer'}>
        <div className="t4sitehdr-drawer-inner">
          <nav className="t4sitehdr-drawer-nav" aria-label={locale === 'es' ? 'Principal' : 'Main'}>
            {t.nav.map((item) => {
              const href = lp(locale, item.path)
              return (
                <Link key={item.path} href={href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <Link className="t4sitehdr-cta" href={lp(locale, '/contact')} onClick={() => setOpen(false)}>
            {t.bookDemo}
          </Link>
        </div>
      </div>
    </header>
  )
}
