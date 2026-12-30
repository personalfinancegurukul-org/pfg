import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/share'

export const dynamic = 'force-static'

// Every page people should find in a search. Add new ones here. /sign-up and /health-check are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/finance-check', '/road', '/our-story', '/privacy'].map((p) => ({ url: SITE + p }))
}
