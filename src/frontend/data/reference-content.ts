import { cache } from 'react'

import { getPublicPayload } from '@/frontend/data/payload'
import type { ReferenceContent } from '@/payload-types'

export const findReferenceContent = cache(async (): Promise<ReferenceContent> => {
  const payload = await getPublicPayload()
  return payload.findGlobal({
    slug: 'reference-content',
    depth: 1,
    draft: false,
    overrideAccess: false,
  })
})
