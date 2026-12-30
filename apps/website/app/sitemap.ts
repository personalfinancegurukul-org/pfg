import type { MetadataRoute } from 'next'
import { GUIDES } from '@/lib/guides'
import { SITE } from '@/lib/share'

export const dynamic = 'force-static'

// Every page people should find in a search. Guides come from lib/guides.ts; add other new pages here. /sign-up and /health-check are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/welcome', '/finance-check', '/road', '/our-story', '/privacy', '/guides', ...Object.keys(GUIDES).map((g) => `/guides/${g}`)].map((p) => ({ url: SITE + p }))
}
