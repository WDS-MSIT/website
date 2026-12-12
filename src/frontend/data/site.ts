import { buildHomeStories } from './home-stories'
import { cache } from 'react'

import type { Homepage, Programme, Update } from '@/payload-types'
import { getPublicPayload } from '@/frontend/data/payload'
import { findProgrammes } from '@/frontend/data/programmes'
import { buildAnnouncements } from '@/frontend/data/site-navigation'
import type { HomepageUpdateSection } from '@/frontend/types'

const isUpdate = (value: number | Update): value is Update => typeof value === 'object'

const findSelectedUpdates = async (values: (number | Update)[]): Promise<Update[]> => {
  const payload = await getPublicPayload()
  const populated = values.filter(isUpdate)
  const ids = values.filter((value): value is number => typeof value === 'number')

  if (!ids.length) {
    return populated.filter((update) => update._status === 'published')
  }

  const result = await payload.find({
    collection: 'updates',
    depth: 1,
    draft: false,
    limit: ids.length,
    overrideAccess: false,
    pagination: false,
    where: {
      id: {
        in: ids,
      },
    },
  })
  const updatesById = new Map(result.docs.map((update) => [update.id, update]))

  return values
    .map((value) => (typeof value === 'number' ? updatesById.get(value) : value))
    .filter((update): update is Update => Boolean(update && update._status === 'published'))
}

const findLatestUpdates = async (
  type: 'achievement' | 'news' | 'notice',
  limit: number,
): Promise<Update[]> => {
  const payload = await getPublicPayload()
  const now = new Date().toISOString()
  const result = await payload.find({
    collection: 'updates',
    depth: 1,
    draft: false,
    limit,
    overrideAccess: false,
    sort: '-publicationDate',
    where: {
      and: [
        {
          type: {
            equals: type,
          },
        },
        {
          or: [
            {
              expiryDate: {
                exists: false,
              },
            },
            {
              expiryDate: {
                greater_than: now,
              },
            },
          ],
        },
      ],
    },
  })

  return result.docs
}

const buildUpdateSections = async (homepage: Homepage): Promise<HomepageUpdateSection[]> =>
  Promise.all(
    (homepage.updateSections || []).map(async (section) => {
      const limit = Math.max(1, Math.min(section.itemLimit || 5, 20))
      const updates =
        section.selectionMode === 'manual'
          ? await findSelectedUpdates(section.selectedUpdates || [])
          : await findLatestUpdates(section.updateType, limit)

      return {
        heading: section.heading,
        updateType: section.updateType,
        updates: updates.slice(0, limit),
        viewAllPath: section.viewAllPath,
      }
    }),
  )

const isProgramme = (value: number | Programme): value is Programme => typeof value === 'object'

const findHomepageProgrammes = async (homepage: Homepage): Promise<Programme[]> => {
  const section = homepage.programmesSection
  if (!section || section.selectionMode === 'all') return findProgrammes()

  const selected = section.selectedProgrammes || []
  const populated = selected.filter(isProgramme)
  const ids = selected.filter((value): value is number => typeof value === 'number')
  if (!ids.length) return populated.filter((programme) => programme._status === 'published')

  const payload = await getPublicPayload()
  const result = await payload.find({
    collection: 'programmes',
    depth: 1,
    draft: false,
    limit: ids.length,
    overrideAccess: false,
    pagination: false,
    where: {
      id: {
        in: ids,
      },
    },
  })
  const programmesById = new Map(result.docs.map((programme) => [programme.id, programme]))

  return selected
    .map((value) => (typeof value === 'number' ? programmesById.get(value) : value))
    .filter((programme): programme is Programme =>
      Boolean(programme && programme._status === 'published'),
    )
}

export const findSiteSettings = cache(async () => {
  const payload = await getPublicPayload()

  return payload.findGlobal({
    slug: 'site-settings',
    depth: 2,
    draft: false,
    overrideAccess: false,
  })
})

export const findHomepage = cache(async () => {
  const payload = await getPublicPayload()
  const [homepage, site] = await Promise.all([
    payload.findGlobal({
      slug: 'homepage',
      depth: 2,
      draft: false,
      overrideAccess: false,
    }),
    findSiteSettings(),
  ])

  const [programmes, sections, events] = await Promise.all([
    findHomepageProgrammes(homepage),
    buildUpdateSections(homepage),
    payload.find({
      collection: 'events',
      draft: false,
      overrideAccess: false,
      depth: 1,
      limit: 100,
      sort: '-startsAt',
      where: { _status: { equals: 'published' } },
    }),
  ])
  const updates = new Map(
    sections.flatMap((section) => section.updates.map((update) => [update.id, update] as const)),
  )
  return {
    announcements: buildAnnouncements(site),
    homepage,
    programmes,
    stories: buildHomeStories([...updates.values()], events.docs),
  }
})
