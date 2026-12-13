import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/preview/', '/archive/'],
    },
    sitemap: 'https://www.tenfoursystems.com/sitemap.xml',
  }
}
