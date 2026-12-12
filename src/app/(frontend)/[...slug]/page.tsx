import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { findPageBySlug } from '@/frontend/data/pages'
import { findRedirectByPath } from '@/frontend/data/redirects'
import { AcademicCalendarTemplate } from '@/frontend/templates/AcademicCalendarTemplate'
import { BrochureTemplate } from '@/frontend/templates/BrochureTemplate'
import { GenericPageTemplate } from '@/frontend/templates/GenericPageTemplate'
import { PrivacyTemplate } from '@/frontend/templates/PrivacyTemplate'
import { SyllabusTemplate } from '@/frontend/templates/SyllabusTemplate'
import { TeamTemplate } from '@/frontend/templates/TeamTemplate'
import { TermsTemplate } from '@/frontend/templates/TermsTemplate'
import { TimetableTemplate } from '@/frontend/templates/TimetableTemplate'

type GenericPageProps = {
  params: Promise<{
    slug: string[]
  }>
}

const findPage = async (params: GenericPageProps['params']) => {
  const { slug } = await params
  return findPageBySlug(slug.join('/'))
}

export async function generateMetadata({ params }: GenericPageProps): Promise<Metadata> {
  const page = await findPage(params)

  if (!page) return {}

  return {
    alternates: {
      canonical: `/${page.slug}`,
    },
    description:
      page.referencePresentation?.seoDescription ||
      page.summary ||
      page.referencePresentation?.subtitle ||
      undefined,
    title: page.title,
  }
}

export default async function GenericPage({ params }: GenericPageProps) {
  const resolvedParams = await params
  const page = await findPageBySlug(resolvedParams.slug.join('/'))

  if (!page) {
    const legacyRedirect = await findRedirectByPath(`/${resolvedParams.slug.join('/')}`)
    if (!legacyRedirect) notFound()

    if (legacyRedirect.permanent) permanentRedirect(legacyRedirect.destinationPath)
    redirect(legacyRedirect.destinationPath)
  }

  switch (page.slug) {
    case 'academics/academic-calendar':
      return <AcademicCalendarTemplate page={page} />
    case 'academics/timetable':
      return <TimetableTemplate page={page} />
    case 'academics/syllabus':
      return <SyllabusTemplate page={page} />
    case 'admissions/information-brochure':
      return <BrochureTemplate page={page} />
    case 'privacy':
      return <PrivacyTemplate page={page} />
    case 'terms':
      return <TermsTemplate page={page} />
    case 'team':
      return <TeamTemplate page={page} />
  }
  return <GenericPageTemplate page={page} />
}
