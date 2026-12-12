import type { Metadata } from 'next'
import { findEvents } from '@/frontend/data/events'
import { findReferenceContent } from '@/frontend/data/reference-content'
import { parsePage } from '@/frontend/data/pagination'
import { EventIndexTemplate } from '@/frontend/templates/EventIndexTemplate'
export const metadata: Metadata = { alternates: { canonical: '/events' }, title: 'Events' }
type Props = { searchParams: Promise<{ page?: string | string[] }> }
export default async function EventsPage({ searchParams }: Props) {
  const page = parsePage((await searchParams).page)
  const [result, reference] = await Promise.all([findEvents(page), findReferenceContent()])
  return <EventIndexTemplate page={reference.eventsPage} result={result} />
}
