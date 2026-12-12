import type { Metadata } from 'next'

import { searchAnswers, searchSite } from '@/frontend/data/site-search'
import { SearchTemplate } from '@/frontend/templates/SearchTemplate'

export const metadata: Metadata = { alternates: { canonical: '/search' }, title: 'Search' }

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const value = (await searchParams).q
  const query = (Array.isArray(value) ? value[0] : value || '').trim().slice(0, 120)
  const [results, answers] = await Promise.all([searchSite(query), searchAnswers(query)])
  return <SearchTemplate query={query} results={results} answers={answers} />
}
