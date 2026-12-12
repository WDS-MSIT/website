import { describe, expect, it } from 'vitest'

import { findLinkHref } from '@/frontend/components/CmsLink'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'

describe('public URL safety', () => {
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
