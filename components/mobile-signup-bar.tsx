'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getCopy } from '@/lib/copy'
import { localeFromPathname, lp } from '@/lib/locale'

export function MobileSignupBar() {
  const pathname = usePathname() || '/'
  const locale = localeFromPathname(pathname)
  const onForm = pathname === '/contact' || pathname === '/es/contact'
  if (onForm) return null

  const t = getCopy(locale).chrome

  return (
    <>
      <div className="h-[calc(76px+env(safe-area-inset-bottom,0px))] lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] lg:hidden">
        <Link
          href={lp(locale, '/contact')}
          className="flex h-12 w-full items-center justify-center rounded-full bg-[#ff6b1a] px-4 text-sm font-semibold text-[#111111]"
        >
          {t.claimSpot}
        </Link>
      </div>
    </>
  )
}
