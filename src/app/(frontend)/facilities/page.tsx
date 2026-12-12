import type { Metadata } from 'next'

import { findFacilities, findFacilitiesPage } from '@/frontend/data/facilities'
import { FacilityIndexTemplate } from '@/frontend/templates/FacilityIndexTemplate'

export const metadata: Metadata = {
  alternates: { canonical: '/facilities' },
  title: 'Facilities',
}

export default async function FacilitiesPage() {
  const [facilities, page] = await Promise.all([findFacilities(), findFacilitiesPage()])
  return <FacilityIndexTemplate facilities={facilities} page={page} />
}
