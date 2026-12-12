import { findSafeResourceUrl } from './urls'
import { cache } from 'react'

import { getPublicPayload } from '@/frontend/data/payload'

export type SiteSearchResult = {
  description?: null | string
  href: string
  image?: string
  department?: string
  date?: string | null
  kind: string
  title: string
}

export type SiteSearchAnswer = {
  answer: string
  question: string
}

export const searchAnswers = cache(async (query: string): Promise<SiteSearchAnswer[]> => {
  const term = query.trim().toLowerCase()
  if (term.length < 2) return []
  const payload = await getPublicPayload()
  const answers: SiteSearchAnswer[] = []
  let page = 1
  let hasNextPage = true

  while (hasNextPage) {
    const result = await payload.find({
      collection: 'pages',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      page,
      select: { referencePresentation: { faqs: true } },
      where: {
        and: [
          { _status: { equals: 'published' } },
          {
            or: [
              { 'referencePresentation.faqs.question': { contains: term } },
              { 'referencePresentation.faqs.answer': { contains: term } },
            ],
          },
        ],
      },
    })
    for (const doc of result.docs) {
      for (const faq of doc.referencePresentation?.faqs || []) {
        if (`${faq.question} ${faq.answer}`.toLowerCase().includes(term)) {
          answers.push({ answer: faq.answer, question: faq.question })
          if (answers.length === 2) return answers
        }
      }
    }
    hasNextPage = result.hasNextPage
    page += 1
  }

  return answers
})

export const searchSite = cache(async (query: string): Promise<SiteSearchResult[]> => {
  const term = query.trim()
  if (term.length < 2) return []
  const payload = await getPublicPayload()
  const published = { _status: { equals: 'published' as const } }
  const [pages, people, departments, programmes, societies, updates, events, facilities] =
    await Promise.all([
      payload.find({
        collection: 'pages',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ title: { contains: term } }, { summary: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'people',
        depth: 1,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ name: { contains: term } }, { primaryDesignation: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'departments',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [published, { or: [{ name: { contains: term } }, { code: { contains: term } }] }],
        },
      }),
      payload.find({
        collection: 'programmes',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ name: { contains: term } }, { cardDescription: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'societies',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ name: { contains: term } }, { overview: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'updates',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ title: { contains: term } }, { excerpt: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'events',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ title: { contains: term } }, { summary: { contains: term } }] },
          ],
        },
      }),
      payload.find({
        collection: 'facilities',
        depth: 0,
        draft: false,
        limit: 8,
        overrideAccess: false,
        where: {
          and: [
            published,
            { or: [{ name: { contains: term } }, { location: { contains: term } }] },
          ],
        },
      }),
    ])
  return [
    ...pages.docs.map((page) => ({
      description: page.summary,
      href: `/${page.slug}`,
      kind: 'Page',
      title: page.title,
    })),
    ...people.docs.map((person) => ({
      description: person.primaryDesignation,
      image:
        findSafeResourceUrl(typeof person.photo === 'object' ? person.photo?.url : undefined) ||
        findSafeResourceUrl(person.legacyPhotoUrl),
      department: person.departments
        ?.flatMap((dept) => (typeof dept === 'object' ? [dept.code || dept.name] : []))
        .join(', '),
      href: `/people/${person.slug}`,
      kind: 'Person',
      title: person.name,
    })),
    ...departments.docs.map((department) => ({
      description: department.overview,
      href: `/departments/${department.slug}`,
      kind: 'Department',
      title: department.name,
    })),
    ...programmes.docs.map((programme) => ({
      description: programme.cardDescription,
      href: `/programmes/${programme.slug}`,
      kind: 'Programme',
      title: programme.name,
    })),
    ...societies.docs.map((society) => ({
      description: society.overview,
      href: `/societies/${society.slug}`,
      kind: 'Society',
      title: society.name,
    })),
    ...updates.docs.map((update) => ({
      description: update.excerpt,
      date: update.publicationDate,
      href: `/updates/${update.slug}`,
      kind: update.type,
      title: update.title,
    })),
    ...events.docs.map((event) => ({
      description: event.summary,
      date: event.startsAt,
      href: `/events/${event.slug}`,
      kind: 'Event',
      title: event.title,
    })),
    ...facilities.docs.map((facility) => ({
      description: facility.location,
      href: `/facilities/${facility.slug}`,
      kind: 'Facility',
      title: facility.name,
    })),
  ]
})
