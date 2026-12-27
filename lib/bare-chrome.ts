/** Routes that render their own standalone header and footer. */
export function isBareChromePath(pathname: string | null | undefined): boolean {
  const path = (pathname || '/').split('?')[0]?.split('#')[0] || '/'
  if (path === '/') return true
  if (path === '/service-areas' || path.startsWith('/service-areas/')) return true
  if (path === '/es/service-areas' || path.startsWith('/es/service-areas/')) return true
  return false
}
