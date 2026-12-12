import { findLinkHref } from '@/frontend/components/CmsLink'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'
import type { CmsLinkData } from '@/frontend/types'
import type { SiteSetting } from '@/payload-types'

export type NavLink = {
  label: string
  href: string
  external: boolean
  children?: NavLink[]
}

export type NavGroup = {
  label: string
  links: NavLink[]
}

export type ContactLine = {
  label: string
  value: string
  href?: string
}

export type SiteAnnouncement = {
  message: string
  href?: string
  external: boolean
}

export type SocialLink = NavLink & {
  platform: 'facebook' | 'instagram' | 'linkedin' | 'x' | 'youtube'
}

export type SiteChrome = {
  instituteName: string
  logoSrc?: string
  utilityLinks: NavLink[]
  quickLinks: NavLink[]
  groups: NavGroup[]
  topLinks: NavLink[]
  headerAction?: NavLink
  address?: { text: string; mapUrl?: string }
  contactLines: ContactLine[]
  footerColumns: NavGroup[]
  footerTagline?: string
  socialLinks: SocialLink[]
  publicationLink?: NavLink
  footerDisclaimer?: string
  legalLinks: NavLink[]
  footerText?: string
}

const toNavLink = (link: CmsLinkData & { label: string }): NavLink | undefined => {
  const href = findLinkHref(link)
  if (!href) return undefined

  return {
    label: link.label,
    href,
    external: Boolean(link.openInNewTab) || /^https?:\/\//.test(href),
  }
}

const toNavLinks = (links?: (CmsLinkData & { label: string })[] | null): NavLink[] =>
  (links || []).map(toNavLink).filter((link): link is NavLink => Boolean(link))

export const buildAnnouncements = (site: SiteSetting): SiteAnnouncement[] =>
  (site.announcements || []).map((announcement) => {
    const href = findLinkHref(announcement)

    return {
      message: announcement.message,
      href,
      external: Boolean(announcement.openInNewTab) || Boolean(href && /^https?:\/\//.test(href)),
    }
  })

export function buildSiteChrome(site: SiteSetting): SiteChrome {
  const groups = (site.navigationGroups || [])
    .map((group) => ({ label: group.label, links: toNavLinks(group.links) }))
    .filter((group) => group.links.length > 0)
  const contactLines = (site.contactLines || []).map((line) => ({
    label: line.label,
    value: line.value,
    href: findSafeHref(line.href),
  }))
  const socialLinks = (site.socialLinks || [])
    .map((link) => {
      const navLink = toNavLink(link)
      return navLink ? { ...navLink, platform: link.platform } : undefined
    })
    .filter((link): link is SocialLink => Boolean(link))
  const logoFromCms = typeof site.logo === 'object' && site.logo ? site.logo.url : undefined
  const headerAction = toNavLink(site.headerAction)
  const publicationLink = toNavLink(site.publicationLink)

  return {
    instituteName: site.instituteName,
    logoSrc: findSafeResourceUrl(logoFromCms || site.legacyLogoUrl),
    utilityLinks: toNavLinks(site.utilityLinks),
    quickLinks: toNavLinks(site.primaryLinks),
    groups,
    topLinks: toNavLinks(site.topLinks),
    headerAction,
    address: site.address
      ? { text: site.address, mapUrl: findSafeHref(site.addressMapUrl) }
      : undefined,
    contactLines,
    footerColumns: (site.footerColumns || [])
      .map((column) => ({ label: column.label, links: toNavLinks(column.links) }))
      .filter((column) => column.links.length > 0),
    footerTagline: site.footerTagline || undefined,
    socialLinks,
    publicationLink,
    footerDisclaimer: site.footerDisclaimer || undefined,
    legalLinks: toNavLinks(site.legalLinks),
    footerText: site.footerText || undefined,
  }
}
