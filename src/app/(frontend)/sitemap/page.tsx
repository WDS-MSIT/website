import type { Metadata } from 'next'

import { findSitemapGroups } from '@/frontend/data/sitemap'
import { SitemapTemplate } from '@/frontend/templates/SitemapTemplate'

export const metadata: Metadata = { alternates: { canonical: '/sitemap' }, title: 'Sitemap' }
export default async function SitemapPage() {
  return <SitemapTemplate groups={await findSitemapGroups()} />
}
