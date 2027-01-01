import { describe, expect, it } from 'vitest'

import { findLinkHref } from '@/frontend/components/CmsLink'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'

describe('public URL safety', () => {
  it.each([
    ['http://nptel.ac.in/', 'https://nptel.ac.in/'],
    ['http://grievance.msit.in', 'https://grievance.msit.in/'],
    ['http://library.msit.in/', 'https://sites.google.com/site/centrallibrarymaharajasurajmal/'],
    ['http://library.msit.in/catalog', 'http://library.msit.in/catalog'],
    ['https://nptel.ac.in/', 'https://nptel.ac.in/'],
    ['http://example.org/', 'http://example.org/'],
  ])('resolves the CMS destination %s', (externalUrl, expected) => {
    expect(findLinkHref({ destinationType: 'external-url', externalUrl })).toBe(expected)
  })

  it('rejects executable and protocol-relative destinations', () => {
    expect(findSafeHref('javascript:alert(1)')).toBeUndefined()
    expect(findSafeHref('//evil.example')).toBeUndefined()
    expect(findSafeResourceUrl('data:text/html,unsafe')).toBeUndefined()
    expect(
      findLinkHref({
        destinationType: 'external-url',
        externalUrl: 'javascript:alert(1)',
      }),
    ).toBeUndefined()
  })

  it('allows supported public destinations', () => {
    expect(findSafeHref('/about')).toBe('/about')
    expect(findSafeHref('mailto:hello@msit.in')).toBe('mailto:hello@msit.in')
    expect(findSafeResourceUrl('https://msit.in/static/img/msit.png')).toBe(
      'https://msit.in/static/img/msit.png',
    )
  })
})
