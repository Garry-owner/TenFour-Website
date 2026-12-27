'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localeFromPathname, switchLocalePath } from '@/lib/locale'
import { getCopy } from '@/lib/copy'
import { cn } from '@/lib/utils'

export function LanguageSwitch({
  onNavigate,
  className,
}: {
  onNavigate?: () => void
  className?: string
}) {
  const pathname = usePathname() || '/'
  const locale = localeFromPathname(pathname)
  const t = getCopy(locale).chrome
  const enHref = switchLocalePath(pathname, 'en')
  const esHref = switchLocalePath(pathname, 'es')

  return (
    <nav aria-label={t.language} className={cn('t4sitehdr-lang', className)}>
      {locale === 'en' ? (
        <span aria-current="page" lang="en">
          English
        </span>
      ) : (
        <Link href={enHref} hrefLang="en" lang="en" onClick={onNavigate}>
          English
        </Link>
      )}
      <span aria-hidden="true">/</span>
      {locale === 'es' ? (
        <span aria-current="page" lang="es">
          Español
        </span>
      ) : (
        <Link href={esHref} hrefLang="es" lang="es" onClick={onNavigate}>
          Español
        </Link>
      )}
    </nav>
  )
}
