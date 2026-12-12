import type { Metadata } from 'next'

import { findVirtualTourPage } from '@/frontend/data/virtual-tour'
import { VirtualTourTemplate } from '@/frontend/templates/VirtualTourTemplate'

export const metadata: Metadata = {
  alternates: { canonical: '/virtual-tour' },
  title: 'Virtual tour',
}
export default async function VirtualTourPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>
}) {
  const [page, params] = await Promise.all([findVirtualTourPage(), searchParams])
  const tab = Array.isArray(params.tab) ? params.tab[0] : params.tab
  return <VirtualTourTemplate page={page} initialArchive={tab === 'archive' || tab === 'gallery'} />
}
