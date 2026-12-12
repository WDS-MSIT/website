import type { Event, Media, Update } from '@/payload-types'
import { findSafeResourceUrl } from './urls'

export type HomeStory = {
  id: string
  href: string
  title: string
  summary: string
  category: string
  label: string
  date: string
  time: number
  upcoming: boolean
  image: string
  readTime: string
}

const categories = [
  ['event', 'events'],
  ['stor', 'stories'],
  ['academic', 'academics'],
  ['admission', 'admissions'],
  ['placement', 'placements'],
  ['notice', 'notices'],
  ['research', 'research'],
]
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

function bodyText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  if ('text' in node && typeof node.text === 'string') return node.text
  if ('children' in node && Array.isArray(node.children))
    return (
      node.children.map(bodyText).join('') +
      ('type' in node && (node.type === 'paragraph' || node.type === 'heading') ? ' ' : '')
    )
  return ''
}

export function buildHomeStories(
  updates: Update[],
  events: Event[],
  now = Date.now(),
): HomeStory[] {
  function story(
    href: string,
    title: string,
    summary: string,
    label: string,
    date: string | null | undefined,
    media: Media | number | null | undefined,
    legacy: string | null | undefined,
    text: string,
  ): HomeStory {
    const plainText = text.replace(/\s+/g, ' ').trim()
    const excerpt =
      plainText.length > 180 ? plainText.slice(0, 180).replace(/\s+\S*$/, '') + '�' : plainText
    const time = date ? Date.parse(date) : 0
    const src = media && typeof media === 'object' ? media.url : undefined
    return {
      id: href,
      href,
      title,
      summary: summary || excerpt || title,
      label,
      category:
        categories.find(([fragment]) => label.toLowerCase().includes(fragment))?.[1] || 'news',
      date: time ? dateFormat.format(time).toUpperCase() : '',
      time,
      upcoming: time > now,
      image:
        findSafeResourceUrl(src) ||
        findSafeResourceUrl(legacy) ||
        '/campus/main-academic-building.webp',
      readTime: Math.max(2, Math.round(plainText.split(' ').length / 200)) + ' MIN READ',
    }
  }
  const labels = { achievement: 'Story', news: 'News', notice: 'Notices' }
  const categoryOrder = [
    'news',
    'events',
    'stories',
    'academics',
    'admissions',
    'placements',
    'notices',
    'research',
  ]
  return [
    ...updates.map((u) =>
      story(
        '/updates/' + u.slug,
        u.title,
        u.excerpt || '',
        u.referenceLabel || labels[u.type],
        u.publicationDate,
        u.thumbnail,
        u.legacyThumbnailUrl,
        bodyText(u.body?.root),
      ),
    ),
    ...events.map((e) =>
      story(
        '/events/' + e.slug,
        e.title,
        e.summary || '',
        'Event',
        e.startsAt,
        e.gallery?.[0]?.image,
        e.legacyImages?.[0]?.url,
        bodyText(e.body?.root) || e.summary || '',
      ),
    ),
  ].sort(
    (a, b) =>
      b.time - a.time || categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
  )
}
