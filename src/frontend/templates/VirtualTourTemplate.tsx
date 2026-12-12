import { VirtualTourExplorer } from '@/frontend/components/virtual-tour/VirtualTourExplorer'
import type { VirtualTourPage } from '@/payload-types'

export function VirtualTourTemplate({
  page,
  initialArchive,
}: {
  page: VirtualTourPage
  initialArchive: boolean
}) {
  return <VirtualTourExplorer page={page} initialArchive={initialArchive} />
}
