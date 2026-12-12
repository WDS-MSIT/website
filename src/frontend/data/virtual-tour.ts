import { cache } from 'react'

import { getPublicPayload } from '@/frontend/data/payload'
import type { VirtualTourPage } from '@/payload-types'

export const findVirtualTourPage = cache(async (): Promise<VirtualTourPage> => {
  const payload = await getPublicPayload()
  return payload.findGlobal({
    slug: 'virtual-tour-page',
    depth: 1,
    draft: false,
    overrideAccess: false,
  })
})
