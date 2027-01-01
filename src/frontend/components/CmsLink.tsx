import type { ReactNode } from 'react'

import { findSafeHref } from '@/frontend/data/urls'
import type { CmsLinkData } from '@/frontend/types'

// Existing CMS records still contain the original HTTP homepages.
const legacyHomepages = new Map([
  ['http://nptel.ac.in', 'https://nptel.ac.in/'],
  ['http://grievance.msit.in', 'https://grievance.msit.in/'],
  ['http://library.msit.in', 'https://sites.google.com/site/centrallibrarymaharajasurajmal/'],
])

const pageHref = (page: CmsLinkData['page']): string | undefined => {
  if (!page || typeof page === 'number') return undefined
  return `/${page.slug.replace(/^\/+/, '')}`
}

const documentHref = (document: CmsLinkData['document']): string | undefined => {
  if (!document || typeof document === 'number') return undefined
  return findSafeHref(document.url || document.legacyUrl)
}

export const findLinkHref = (link: CmsLinkData): string | undefined => {
  switch (link.destinationType) {
    case 'page':
      return pageHref(link.page)
    case 'internal-path':
      return findSafeHref(link.internalPath)
    case 'external-url': {
      const href = findSafeHref(link.externalUrl)
      if (!href) return undefined
      return legacyHomepages.get(href.replace(/\/$/, '')) ?? href
    }
    case 'document':
      return documentHref(link.document)
    case 'none':
      return undefined
  }
}

export function CmsLink({
  children,
  className,
  link,
}: {
  children: ReactNode
  className?: string
  link: CmsLinkData
}) {
  const href = findLinkHref(link)

  if (!href) return <>{children}</>

  return (
    <a
      className={className}
      href={href}
      rel={link.openInNewTab ? 'noreferrer noopener' : undefined}
      target={link.openInNewTab ? '_blank' : undefined}
    >
      {children}
    </a>
  )
}
