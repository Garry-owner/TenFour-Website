'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getCopy } from '@/lib/copy'
import { lp, switchLocalePath, type Locale } from '@/lib/locale'
import './systems-page.css'

export const PUBLIC_PHONE = '(469) 837-5820'
export const PUBLIC_TEL = 'tel:+14698375820'

const SUN =
  "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' aria-hidden='true'><circle cx='12' cy='12' r='4.5'></circle><path d='M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8'></path></svg>"
const MOON =
  "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'></path></svg>"

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="670 434 1662 1266" className={className} aria-hidden="true" focusable="false">
      <polygon fill="currentColor" points="680.46,444.50 1727.62,444.50 1511.43,716.81 1276.54,716.81 1276.54,1446.97 1119.33,1641.85 962.13,1446.97 962.13,716.81 680.46,716.81" />
      <polygon fill="#ff6b1a" points="1836.76,446.06 2166.24,446.06 1687.61,1049.41 1853.39,1049.41 2162.60,690.83 2162.60,1026.02 2308.11,1026.02 1792.06,1689.66 1582.11,1689.66 1823.24,1292.62 1373.20,1292.62 1373.20,1029.66" />
      <polygon fill="#ff9a4d" points="2162.60,589.49 2162.60,690.83 1853.39,1049.41 1845.59,979.25" />
      <polygon fill="#ff9a4d" points="2308.11,1026.02 2321.10,1026.02 2321.10,1093.58 1849.23,1689.66 1792.06,1689.66" />
    </svg>
  )
}

function Word({ className }: { className?: string }) {
  return (
    <svg viewBox="520 1822 1950 422" className={className} role="img" aria-label="TenFour">
      <g fill="currentColor">
        <path d="M597.2775 2230.455V1922.8125H671.5275V2230.455ZM528.72 1899.7949999999998V1834.455H739.59V1899.7949999999998Z" />
        <path d="M802.5675000000001 2230.455V1834.455H876.8175000000001V2230.455ZM909.24 2230.455V2165.115H982.9950000000001V2230.455ZM909.24 2061.66V1996.32H978.0450000000001V2061.66ZM909.24 1899.7949999999998V1834.455H982.9950000000001V1899.7949999999998Z" />
        <path d="M1184.8200000000002 2230.455 1155.1200000000001 2100.765 1134.825 1899.3H1057.1100000000001V1834.455H1178.385L1208.085 1960.6799999999998L1235.31 2165.115H1312.035V2230.455ZM1057.1100000000001 2230.455V1924.5449999999998H1113.7875000000001L1124.6775 2079.975L1131.1125000000002 2230.455ZM1255.1100000000001 2139.87 1243.4775 2001.5175 1237.5375000000001 1834.455H1312.035V2139.87Z" />
        <path d="M1397.0400000000002 2230.455V1834.455H1471.2900000000002V2230.455ZM1503.4650000000001 2061.66V1996.32H1572.5175000000002V2061.66ZM1503.4650000000001 1899.7949999999998V1834.455H1577.4675000000002V1899.7949999999998Z" />
        <path d="M1737.96 2234.91Q1688.7075 2232.1875 1666.9275 2208.9224999999997Q1645.1475 2185.6575 1643.91 2135.91Q1643.415 2108.19 1643.1675 2082.6975Q1642.92 2057.205 1642.92 2032.2075Q1642.92 2007.21 1643.1675 1981.59375Q1643.415 1955.9775 1643.91 1928.5049999999999Q1645.1475 1879.0049999999999 1666.9275 1855.86375Q1688.7075 1832.7224999999999 1737.96 1830.0V1892.1225Q1728.555 1895.0925 1723.9762500000002 1902.7649999999999Q1719.3975 1910.4375 1719.15 1923.8025Q1717.9125000000001 1950.78 1717.2937500000003 1978.005Q1716.6750000000002 2005.23 1716.6750000000002 2032.2075Q1716.6750000000002 2059.185 1717.2937500000003 2086.28625Q1717.9125000000001 2113.3875 1719.15 2140.6124999999997Q1719.3975 2153.9775 1723.9762500000002 2161.8975Q1728.555 2169.8175 1737.96 2172.7875ZM1769.64 2234.91V2173.035Q1779.2925 2170.065 1783.7475 2162.145Q1788.2025 2154.225 1788.45 2140.6124999999997Q1789.6875 2113.3875 1790.43 2086.28625Q1791.1725000000001 2059.185 1791.1725000000001 2032.2075Q1791.1725000000001 2005.23 1790.43 1978.005Q1789.6875 1950.78 1788.45 1923.8025Q1788.2025 1910.4375 1783.7475 1902.64125Q1779.2925 1894.8449999999998 1769.64 1891.875V1830.0Q1816.9125000000001 1833.2175 1838.4450000000002 1856.3587499999999Q1859.9775 1879.5 1861.71 1928.5049999999999Q1862.9475 1956.225 1863.4425 1981.84125Q1863.9375 2007.4575 1863.9375 2032.57875Q1863.9375 2057.7 1863.4425 2083.06875Q1862.9475 2108.4375 1861.71 2135.91Q1859.9775 2185.1625 1838.4450000000002 2208.4275Q1816.9125000000001 2231.6925 1769.64 2234.91Z" />
        <path d="M1940.5275 2135.91Q1939.5375 2061.165 1939.5375 1985.05875Q1939.5375 1908.9524999999999 1940.5275 1834.455H2014.7775Q2013.7875 1884.2024999999999 2013.66375 1937.0437499999998Q2013.54 1989.885 2013.91125 2042.6025Q2014.2825 2095.3199999999997 2014.7775 2145.0675Q2014.7775 2155.71 2019.60375 2162.5162499999997Q2024.43 2169.3224999999998 2033.34 2172.54V2234.91Q1984.5825 2231.94 1962.92625 2208.675Q1941.27 2185.41 1940.5275 2135.91ZM2065.515 2234.91V2172.54Q2074.425 2169.3224999999998 2079.1275 2162.3925Q2083.83 2155.4625 2083.83 2145.0675Q2084.325 2095.3199999999997 2084.69625 2042.6025Q2085.0675 1989.885 2084.9437500000004 1937.0437499999998Q2084.82 1884.2024999999999 2083.83 1834.455H2158.08Q2159.3175 1908.9524999999999 2159.3175 1985.05875Q2159.3175 2061.165 2158.08 2135.91Q2157.3375 2185.41 2135.8050000000003 2208.675Q2114.2725 2231.94 2065.515 2234.91Z" />
        <path d="M2383.17 2230.455 2346.045 2096.805H2345.5499999999997V2031.465H2346.045Q2361.6375 2031.465 2369.5575 2024.2875Q2377.4775 2017.11 2378.22 2004.24Q2378.9624999999996 1992.1125 2379.21 1978.87125Q2379.4575 1965.6299999999999 2379.21 1952.38875Q2378.9624999999996 1939.1475 2378.22 1927.02Q2377.4775 1913.9025 2369.5575 1906.8487499999999Q2361.6375 1899.7949999999998 2346.045 1899.7949999999998H2345.5499999999997V1834.455H2346.045Q2401.4849999999997 1834.455 2426.11125 1856.85375Q2450.7374999999997 1879.2525 2452.47 1930.98Q2452.9649999999997 1944.84 2453.08875 1955.235Q2453.2124999999996 1965.6299999999999 2453.08875 1976.0249999999999Q2452.9649999999997 1986.4199999999998 2452.47 2000.28Q2450.2425 2062.1549999999997 2413.8599999999997 2082.9449999999997L2460.39 2230.455ZM2239.62 2230.455V1834.455H2313.87V2230.455Z" />
      </g>
    </svg>
  )
}

function Lockup({
  locale,
  footer = false,
}: {
  locale: Locale
  footer?: boolean
}) {
  const t = getCopy(locale).serviceArea
  return (
    <Link className={footer ? 'logo flogo' : 'logo'} href={lp(locale, '/')} aria-label={t.homeLabel}>
      <Mark className="mark" />
      <span className="stack">
        <Word className="word" />
        <span className="sysblock">SYSTEMS</span>
      </span>
      <span className="tagline">
        <svg viewBox="0 0 40 6" aria-hidden="true">
          <polygon fill="#FF6B1A" points="0,5 40,1 37,6" />
        </svg>
        <span>{t.tagline}</span>
        <svg viewBox="0 0 40 6" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
          <polygon fill="#FF6B1A" points="0,5 40,1 37,6" />
        </svg>
      </span>
    </Link>
  )
}

function ThemeButton({ locale }: { locale: Locale }) {
  const t = getCopy(locale).serviceArea
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle() {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Private mode can block storage. The toggle still works for this visit.
    }
    setDark(next)
  }

  const label = dark ? t.themeLight : t.themeDark
  return (
    <button
      className="iconbtn"
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      dangerouslySetInnerHTML={{ __html: dark ? SUN : MOON }}
    />
  )
}

function LanguagePills({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/'
  const t = getCopy(locale).serviceArea
  return (
    <nav className="lang" aria-label={t.language}>
      {locale === 'en' ? (
        <span aria-current="page" lang="en">
          English
        </span>
      ) : (
        <Link href={switchLocalePath(pathname, 'en')} hrefLang="en" lang="en">
          English
        </Link>
      )}
      <span aria-hidden="true">/</span>
      {locale === 'es' ? (
        <span aria-current="page" lang="es">
          Español
        </span>
      ) : (
        <Link href={switchLocalePath(pathname, 'es')} hrefLang="es" lang="es">
          Español
        </Link>
      )}
    </nav>
  )
}

function navItems(locale: Locale) {
  const t = getCopy(locale).serviceArea
  return [
    { path: '/how-it-works', label: t.navHow },
    { path: '/pricing', label: t.navPricing },
    { path: '/service-areas', label: t.navAreas },
    { path: '/faq', label: t.navFaq },
  ]
}

export function SystemsPageShell({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  const t = getCopy(locale).serviceArea
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const items = navItems(locale)

  return (
    <div className="t4page" data-locale={locale}>
      <a
        href="#main-content"
        className="btn btn-or"
        style={{ position: 'absolute', left: -9999, top: 8 }}
        onFocus={(e) => {
          e.currentTarget.style.left = '16px'
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = '-9999px'
        }}
      >
        {t.skip}
      </a>
      <header className="site">
        <div className="wrap hdr">
          <Lockup locale={locale} />
          <nav className="main" aria-label={t.navLabel}>
            {items.map((item) => {
              const href = lp(locale, item.path)
              const active = pathname === href || pathname.startsWith(`${href}/`)
              return (
                <Link key={item.path} href={href} aria-current={active ? 'page' : undefined}>
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <LanguagePills locale={locale} />
          <a className="iconbtn hide-sm" href={PUBLIC_TEL} aria-label={t.callLabel} title={PUBLIC_PHONE}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
          </a>
          <ThemeButton locale={locale} />
          <Link className="btn btn-or" href={lp(locale, '/contact')}>
            {t.ctaBookShort}
          </Link>
          <button
            className="iconbtn menubtn"
            type="button"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
        <div className={open ? 'drawer open' : 'drawer'}>
          <div className="wrap">
            <nav className="mainmenu" aria-label={t.navLabel}>
              {items.map((item) => (
                <Link key={item.path} href={lp(locale, item.path)} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div style={{ marginTop: 12 }}>
              <LanguagePills locale={locale} />
            </div>
            <Link className="btn btn-or" href={lp(locale, '/contact')} onClick={() => setOpen(false)}>
              {t.ctaBook}
            </Link>
          </div>
        </div>
      </header>
      <div className="page">{children}</div>
      <footer className="site">
        <div className="wrap">
          <div className="fgrid">
            <div className="fbrand flogo">
              <Lockup locale={locale} footer />
              <p>{t.footerBlurb}</p>
            </div>
            <div>
              <h5>{t.footerSite}</h5>
              <div className="flinks">
                {items.map((item) => (
                  <Link key={item.path} href={lp(locale, item.path)}>
                    {item.label}
                  </Link>
                ))}
                <Link href={lp(locale, '/about')}>{t.navAbout}</Link>
                <Link href={lp(locale, '/roger')}>{t.navRoger}</Link>
                <Link href={lp(locale, '/contact')}>{t.ctaBook}</Link>
              </div>
            </div>
            <div>
              <h5>{t.footerTalk}</h5>
              <div className="flinks">
                <a href={PUBLIC_TEL}>{PUBLIC_PHONE}</a>
                <a href="mailto:garry@tenfoursystems.com">garry@tenfoursystems.com</a>
                <Link href={lp(locale, '/contact')}>{t.footerContact}</Link>
                <span>{t.footerPlace}</span>
              </div>
            </div>
          </div>
          <div className="fbar">
            <span>
              © {new Date().getFullYear()} TenFour Systems. {t.rights}
            </span>
            <nav aria-label={t.legalLabel}>
              <Link href={lp(locale, '/privacy')}>{t.privacy}</Link>
              <Link href={lp(locale, '/terms')}>{t.terms}</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}

export function SystemsCta({
  locale,
  title,
  subtitle,
}: {
  locale: Locale
  title?: string
  subtitle?: string
}) {
  const t = getCopy(locale).serviceArea
  return (
    <section className="block">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2 className="h2">{title ?? t.ctaTitle}</h2>
            <p>{subtitle ?? t.ctaLead}</p>
          </div>
          <div className="actions">
            <Link className="btn btn-or" href={lp(locale, '/contact')}>
              {t.ctaBook}
            </Link>
            <a className="btn btn-ghost" href={PUBLIC_TEL}>
              {t.ctaCall}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
