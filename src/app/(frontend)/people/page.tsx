import type { Metadata } from 'next'

import { findPeople, findPeopleDirectoryPage } from '@/frontend/data/people'
import { PeopleIndexTemplate } from '@/frontend/templates/PeopleIndexTemplate'

export const metadata: Metadata = {
  alternates: { canonical: '/people' },
  title: 'People',
}

export default async function PeoplePage() {
  const [people, page] = await Promise.all([findPeople(), findPeopleDirectoryPage()])
  return <PeopleIndexTemplate page={page} people={people} />
}
