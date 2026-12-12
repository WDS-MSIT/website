import type { Metadata } from 'next'
import { findSocieties } from '@/frontend/data/societies'
import { findReferenceContent } from '@/frontend/data/reference-content'
import { SocietyIndexTemplate } from '@/frontend/templates/SocietyIndexTemplate'
export const metadata: Metadata = {
  alternates: { canonical: '/societies' },
  title: 'Student societies',
}
export default async function SocietiesPage() {
  const [societies, reference] = await Promise.all([findSocieties(), findReferenceContent()])
  return <SocietyIndexTemplate page={reference.societiesPage} societies={societies} />
}
