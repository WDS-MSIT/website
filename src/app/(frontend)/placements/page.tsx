import type { Metadata } from 'next'
import { findPeople } from '@/frontend/data/people'
import { placementMemberNameKey } from '@/frontend/data/placement-member-name'
import { findPlacementYears } from '@/frontend/data/placements'
import { findReferenceContent } from '@/frontend/data/reference-content'
import { PlacementIndexTemplate } from '@/frontend/templates/PlacementIndexTemplate'
export const metadata: Metadata = { alternates: { canonical: '/placements' }, title: 'Placements' }
export default async function PlacementsPage() {
  const [years, reference, people] = await Promise.all([
    findPlacementYears(),
    findReferenceContent(),
    findPeople(),
  ])
  const page = reference.placementsPage
  const names = new Set(
    [...(page.committeeMembers || []), ...(page.facultyCoordinators || [])].map((member) =>
      placementMemberNameKey(member.name),
    ),
  )
  const profiles = people.filter((person) => names.has(placementMemberNameKey(person.name)))
  return <PlacementIndexTemplate page={page} people={profiles} years={years} />
}
