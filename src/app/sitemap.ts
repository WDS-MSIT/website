import type { MetadataRoute } from 'next'

import { findSitemapGroups } from '@/frontend/data/sitemap'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')
  const groups = await findSitemapGroups()
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    ...groups.flatMap((group) =>
      group.entries.map((entry) => ({
        url: `${base}${entry.href}`,
        lastModified: entry.updatedAt ? new Date(entry.updatedAt) : undefined,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    ),
  ]
}
