import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { localeFromPathname } from '@/lib/locale'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const locale = localeFromPathname(pathname)
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-locale', locale)
  requestHeaders.set('x-pathname', pathname)
  const adminPage = pathname === '/admin' || pathname.startsWith('/admin/')
  const portalPage = pathname === '/portal' || pathname.startsWith('/portal/')
  const previewPage = pathname === '/preview' || pathname.startsWith('/preview/')
  const archivePage = pathname === '/archive' || pathname.startsWith('/archive/')
  requestHeaders.set('x-admin', adminPage || portalPage ? '1' : '0')
  requestHeaders.set('x-preview', previewPage ? '1' : '0')
  const serviceAreasPage =
    pathname === '/service-areas' ||
    pathname.startsWith('/service-areas/') ||
    pathname === '/es/service-areas' ||
    pathname.startsWith('/es/service-areas/')
  requestHeaders.set('x-bare', pathname === '/' || serviceAreasPage ? '1' : '0')

  if (pathname === '/preview/mercury-stripe' || pathname === '/preview/mercury-stripe/') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return NextResponse.redirect(url, 301)
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  })
  response.headers.set('Content-Language', locale)
  if (previewPage || archivePage) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  if (adminPage || portalPage || pathname.startsWith('/api/admin') || pathname.startsWith('/api/portal')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    response.headers.set('Cache-Control', 'private, no-store')
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'],
}
