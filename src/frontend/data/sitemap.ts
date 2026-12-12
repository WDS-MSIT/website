import { cache } from 'react'

import { getPublicPayload } from '@/frontend/data/payload'

export type SitemapEntry = { href: string; label: string; updatedAt?: string }
export type SitemapGroup = { entries: SitemapEntry[]; label: string }

export const findSitemapGroups = cache(async (): Promise<SitemapGroup[]> => {
  const payload = await getPublicPayload()
  const options = {
    depth: 0,
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false as const,
    where: { _status: { equals: 'published' as const } },
  }
  const [
    pages,
    departments,
    people,
    programmes,
    societies,
    events,
    placements,
    facilities,
    committees,
    updates,
  ] = await Promise.all([
    payload.find({ collection: 'pages', ...options, sort: 'title' }),
    payload.find({ collection: 'departments', ...options, sort: 'name' }),
    payload.find({ collection: 'people', ...options, sort: 'name' }),
    payload.find({ collection: 'programmes', ...options, sort: 'name' }),
    payload.find({ collection: 'societies', ...options, sort: 'name' }),
    payload.find({ collection: 'events', ...options, sort: '-startsAt' }),
    payload.find({ collection: 'placement-years', ...options, sort: '-year' }),
    payload.find({ collection: 'facilities', ...options, sort: 'name' }),
    payload.find({ collection: 'committees', ...options, sort: 'name' }),
    payload.find({ collection: 'updates', ...options, sort: '-publicationDate' }),
  ])
  return [
    {
      label: 'Editorial pages',
      entries: pages.docs.map((item) => ({
        href: `/${item.slug}`,
        label: item.title,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Departments',
      entries: departments.docs.map((item) => ({
        href: `/departments/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'People',
      entries: people.docs.map((item) => ({
        href: `/people/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Programmes',
      entries: programmes.docs.map((item) => ({
        href: `/programmes/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Societies',
      entries: societies.docs.map((item) => ({
        href: `/societies/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Events',
      entries: events.docs.map((item) => ({
        href: `/events/${item.slug}`,
        label: item.title,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Placements',
      entries: placements.docs.map((item) => ({
        href: `/placements/${item.year}`,
        label: `Placement year ${item.year}`,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Facilities',
      entries: facilities.docs.map((item) => ({
        href: `/facilities/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Committees',
      entries: committees.docs.map((item) => ({
        href: `/committees/${item.slug}`,
        label: item.name,
        updatedAt: item.updatedAt,
      })),
    },
    {
      label: 'Newsroom',
      entries: updates.docs.map((item) => ({
        href: `/updates/${item.slug}`,
        label: item.title,
        updatedAt: item.updatedAt,
      })),
    },
  ].filter((group) => group.entries.length)
})
