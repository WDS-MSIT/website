import { NextResponse } from 'next/server'

import { searchAnswers, searchSite } from '@/frontend/data/site-search'

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q')?.trim().slice(0, 120) || ''
  if (query.length < 2) return NextResponse.json({ answers: [], results: [] })
  const [results, answers] = await Promise.all([searchSite(query), searchAnswers(query)])
  return NextResponse.json({ answers, results })
}
