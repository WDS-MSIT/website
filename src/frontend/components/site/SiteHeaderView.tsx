'use client'

/* eslint-disable @next/next/no-img-element */
// NOTE: The logo can be a reviewed legacy URL from Site Settings, so a plain <img> is used, as in CmsImage.

import { ArrowRight, ChevronDown, House, Search } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { HeaderSearchDialog } from '@/frontend/components/site/HeaderSearchDialog'
import { MobileDrawerFooter } from '@/frontend/components/site/MobileDrawerFooter'
import { SiteLink } from '@/frontend/components/site/SiteLink'
import type { NavGroup, NavLink, SiteChrome } from '@/frontend/data/site-navigation'

const linkMatches = (link: NavLink, path: string): boolean =>
  (!link.external && link.href === path) ||
  Boolean(link.children?.some((child) => linkMatches(child, path)))

const groupIsActive = (group: NavGroup, path: string) =>
  group.links.some((link) => linkMatches(link, path))

// One dropdown entry; an entry with children opens a nested list on hover.
function DropdownItem({
  link,
  path,
  onNavigate,
}: {
  link: NavLink
  path: string
  onNavigate: () => void
}) {
  if (link.children?.length) {
    const childActive = link.children.some((child) => linkMatches(child, path))
    return (
      <div className="group/sub w-full py-1 flex flex-col">
        <div className="flex items-center justify-between w-full py-1 cursor-pointer text-slate-600 hover:text-primary transition-colors">
          <span
            className={childActive ? 'text-primary font-bold text-sm' : 'font-semibold text-sm'}
          >
            {link.label}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`w-4 h-4 transition-transform duration-300 delay-200 group-hover/sub:rotate-180 ${
              childActive ? 'text-primary' : 'text-slate-400 group-hover/sub:text-primary'
            }`}
          />
        </div>
        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 delay-200 group-hover/sub:max-h-60 group-hover/sub:opacity-100 group-hover/sub:mt-1 group-hover/sub:mb-2 group-focus-within/sub:max-h-60 group-focus-within/sub:opacity-100 pl-4 border-l-2 border-slate-100/80 flex flex-col space-y-2.5">
          {link.children.map((child) => (
            <DropdownItem
              key={`${child.label}-${child.href}`}
              link={child}
              onNavigate={onNavigate}
              path={path}
            />
          ))}
        </div>
      </div>
    )
  }

  const active = linkMatches(link, path)
  return (
    <SiteLink
      className={`text-sm transition-all flex items-center justify-between group/link py-1 ${
        active ? 'text-primary font-bold' : 'font-semibold text-slate-600 hover:text-primary'
      }`}
      link={link}
      onClick={onNavigate}
    >
      <span>{link.label}</span>
      <ArrowRight
        aria-hidden="true"
        className={`w-3.5 h-3.5 transition-all shrink-0 text-primary ${
          active
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0'
        }`}
      />
    </SiteLink>
  )
}

// One entry in the phone menu; an entry with children toggles a nested list.
function MobileItem({
  link,
  path,
  onNavigate,
}: {
  link: NavLink
  path: string
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(false)

  if (link.children?.length) {
    const childActive = link.children.some((child) => linkMatches(child, path))
    return (
      <div className="w-full">
        <button
          aria-expanded={open}
          className={`w-full flex items-center justify-between py-2 px-4 text-base rounded-xl transition-colors cursor-pointer text-left ${
            childActive
              ? 'text-slate-900 font-bold'
              : 'font-semibold text-slate-600 hover:text-primary hover:bg-slate-50'
          }`}
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span>{link.label}</span>
          <ChevronDown
            aria-hidden="true"
            className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180 text-primary' : 'text-slate-400'}`}
          />
        </button>
        <div
          className={`pl-4 space-y-1 overflow-hidden transition-all duration-300 ${
            open ? 'max-h-[300px] opacity-100 my-1' : 'max-h-0 opacity-0'
          }`}
        >
          {link.children.map((child) => (
            <MobileItem
              key={`${child.label}-${child.href}`}
              link={child}
              onNavigate={onNavigate}
              path={path}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <SiteLink
      className={`block w-full text-left py-2 px-4 text-base transition-colors rounded-xl ${
        linkMatches(link, path)
          ? 'font-bold text-slate-900'
          : 'font-semibold text-slate-600 hover:text-primary hover:bg-slate-50'
      }`}
      link={link}
      onClick={onNavigate}
    />
  )
}

// A main-menu group in the phone menu: a collapsible section on phones, always open on tablets.
function MobileGroup({
  group,
  path,
  onNavigate,
}: {
  group: NavGroup
  path: string
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-slate-100 sm:border-none pb-2 sm:pb-0">
      <button
        aria-expanded={open}
        className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-[0.25em] text-slate-900 border-b sm:border-b-0 border-slate-100 pb-3 mb-2 sm:mb-4 px-2 text-left cursor-pointer sm:cursor-default"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span>{group.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 transition-transform duration-300 sm:hidden ${open ? 'rotate-180 text-primary' : 'text-slate-500'}`}
        />
      </button>
      <div
        className={`space-y-1 transition-all duration-300 overflow-hidden sm:max-h-none sm:opacity-100 ${
          open ? 'max-h-[600px] opacity-100 mb-3' : 'max-h-0 opacity-0'
        }`}
      >
        {group.links.map((link) => (
          <MobileItem
            key={`${link.label}-${link.href}`}
            link={link}
            onNavigate={onNavigate}
            path={path}
          />
        ))}
      </div>
    </div>
  )
}

export function SiteHeaderView({ chrome }: { chrome: SiteChrome }) {
  const path = usePathname() || '/'
  // Open state remembers the page it was opened on, so the phone menu and dropdowns close by
  // themselves after navigating (including back/forward) without an extra effect.
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const [dropdown, setDropdown] = useState<{ label: string; path: string } | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const menuOpen = menuOpenOn === path
  const transparent = path === '/' && !scrolled && !menuOpen
  const activeDropdown = dropdown?.path === path ? dropdown.label : null
  const setMenuOpen = (open: boolean) => setMenuOpenOn(open ? path : null)
  const setActiveDropdown = (label: string | null) => setDropdown(label ? { label, path } : null)

  // Lock page scrolling while the phone menu covers the screen.
  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, searchOpen])

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24)
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  // Escape closes whatever is open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenuOpenOn(null)
        setSearchOpen((open) => !open)
      }
      if (event.key === 'Escape') {
        setMenuOpenOn(null)
        setDropdown(null)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Small delays stop dropdowns flickering as the pointer crosses the menu bar.
  const openDropdown = (label: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    hoverTimeout.current = setTimeout(() => setActiveDropdown(label), 200)
  }
  const closeDropdown = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 150)
  }
  const closeAll = () => {
    setMenuOpen(false)
    setActiveDropdown(null)
    setSearchOpen(false)
  }
  const mobileQuickLinks = Array.from(
    new Map(
      [...chrome.quickLinks, ...chrome.topLinks].map((link) => [
        `${link.label}-${link.href}`,
        link,
      ]),
    ).values(),
  )

  const topLinkClass = (link: NavLink) =>
    `font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 relative py-1 ${
      transparent
        ? 'text-white/90 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
        : linkMatches(link, path)
          ? 'text-primary'
          : 'text-title hover:text-primary'
    }`

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 bg-white text-primary p-2 rounded z-[100]"
        href="#main-content"
      >
        Skip to main content
      </a>
      <header
        className={`${path === '/' ? 'fixed left-0 top-0' : 'sticky top-0'} z-[60] flex w-full flex-col transition-colors duration-300 ${
          transparent
            ? 'bg-transparent'
            : 'bg-white/95 py-1 shadow-[0_1px_0_rgba(15,23,42,0.08)] backdrop-blur-md'
        }`}
      >
        {/* Tier 0: institutional links strip */}
        {chrome.utilityLinks.length ? (
          <div
            className={`px-4 text-[11px] font-semibold tracking-wide transition-colors sm:text-xs lg:px-6 xl:px-12 ${
              transparent
                ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
                : 'border-b border-slate-100/80 text-black'
            }`}
          >
            <div className="w-full max-w-screen-2xl mx-auto flex items-center min-h-7 sm:min-h-8 py-1.5 sm:py-1">
              <nav aria-label="Institutional links" className="flex flex-wrap items-center gap-y-1">
                {chrome.utilityLinks.map((link, index) => (
                  <span className="inline-flex items-center" key={`${link.label}-${link.href}`}>
                    <SiteLink
                      className={`leading-snug underline-offset-4 hover:underline ${transparent ? 'hover:text-white/80' : 'hover:text-primary'}`}
                      link={link}
                    />
                    {index < chrome.utilityLinks.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`mx-2 sm:mx-2.5 text-[10px] sm:text-[11px] select-none font-normal ${
                          index === 2 ? 'hidden sm:inline' : ''
                        } ${transparent ? 'text-white/50' : 'text-black/35'}`}
                      >
                        |
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            </div>
          </div>
        ) : null}

        {/* Tier 1: logo, quick links and the Admissions button */}
        <div
          className={`transition-all duration-300 py-3 px-4 lg:px-6 xl:px-12 relative z-20 ${
            transparent ? 'bg-transparent' : 'bg-white text-title border-b border-slate-100/80'
          }`}
        >
          <div className="w-full max-w-screen-2xl mx-auto flex justify-between items-center">
            {/* Logo Area */}
            <Link href="/" className="flex items-center gap-3 lg:gap-4 cursor-pointer select-none">
              {chrome.logoSrc && (
                <img
                  id="header-logo"
                  src={chrome.logoSrc}
                  alt={`${chrome.instituteName} logo`}
                  className={`h-10 md:h-12 lg:h-14 w-auto object-contain shrink-0 transition-all duration-300 ${transparent ? 'brightness-[1.2] drop-shadow' : ''}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="120"
                  height="112"
                />
              )}
              <div className="flex flex-col justify-center">
                <span
                  className={`font-['Libre_Baskerville',serif] font-black text-sm md:text-base lg:text-xl tracking-tight leading-tight transition-colors duration-300 ${
                    transparent
                      ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]'
                      : 'text-primary'
                  }`}
                >
                  <span className="hidden sm:inline text-balance">{chrome.instituteName}</span>
                  <span className="sm:hidden text-base font-black">MSIT Delhi</span>
                </span>
              </div>
            </Link>

            <div
              className={`hidden xl:flex items-center space-x-6 text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 ${
                transparent ? 'text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]' : 'text-muted'
              }`}
            >
              <div className="flex items-center space-x-6">
                {chrome.quickLinks.map((link) => (
                  <SiteLink
                    key={link.href}
                    link={link}
                    className={
                      transparent
                        ? 'transition-colors hover:text-white'
                        : 'transition-colors hover:text-primary'
                    }
                  />
                ))}
                {chrome.headerAction && (
                  <SiteLink
                    link={chrome.headerAction}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                      transparent
                        ? 'bg-white text-primary hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-md'
                        : 'bg-primary text-white hover:bg-[#153a7a] hover:scale-105 active:scale-95 shadow-md shadow-blue-900/10'
                    }`}
                  >
                    {chrome.headerAction.label}
                  </SiteLink>
                )}
              </div>
              <div
                className={`w-px h-3.5 mx-2 ${transparent ? 'bg-white/30' : 'bg-slate-200'}`}
              ></div>

              <button
                onClick={() => {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }}
                className={`flex items-center gap-2 transition-colors ${transparent ? 'hover:text-white' : 'hover:text-primary'}`}
                aria-label="Search (Ctrl + K)"
              >
                <Search className="w-4 h-4" /> <span>Search</span>
              </button>
            </div>

            <div className="xl:hidden flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }}
                className={`p-2 transition-colors ${transparent ? 'text-white' : 'text-slate-700'}`}
                aria-label="Open global search overlay (Ctrl + K)"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 relative focus:outline-none flex justify-center items-center group cursor-pointer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                <span
                  className={`block w-6 h-0.5 rounded-full absolute transition-all duration-300 ease-in-out ${transparent ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'rotate-45' : '-translate-y-2'}`}
                ></span>
                <span
                  className={`block w-6 h-0.5 rounded-full absolute transition-all duration-300 ease-in-out ${transparent ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'}`}
                ></span>
                <span
                  className={`block w-6 h-0.5 rounded-full absolute transition-all duration-300 ease-in-out ${transparent ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? '-rotate-45' : 'translate-y-2'}`}
                ></span>
              </button>
            </div>
          </div>
        </div>
        {/* Tier 2: main menu with dropdowns (large screens) */}
        <div
          className={`px-4 transition-colors lg:px-6 xl:px-12 ${transparent ? 'bg-transparent py-2.5' : 'bg-white py-1.5'}`}
        >
          <div className="w-full max-w-screen-2xl mx-auto">
            <nav
              aria-label="Main"
              className="hidden xl:flex justify-center items-center space-x-7 text-[13px]"
            >
              <Link
                aria-label="Home"
                className={`flex items-center transition-colors shrink-0 py-1 ${
                  transparent
                    ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
                    : path === '/'
                      ? 'text-primary'
                      : 'text-title hover:text-primary'
                }`}
                href="/"
                title="Home"
              >
                <House aria-hidden="true" className="w-4 h-4" />
              </Link>
              {chrome.groups.map((group) => {
                const active = groupIsActive(group, path)
                const open = activeDropdown === group.label
                return (
                  <div
                    className="relative group px-1 py-1 shrink-0"
                    key={group.label}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                        closeDropdown()
                    }}
                    onFocus={() => setActiveDropdown(group.label)}
                    onMouseEnter={() => openDropdown(group.label)}
                    onMouseLeave={closeDropdown}
                  >
                    <button
                      aria-expanded={open}
                      className={`flex items-center gap-1.5 font-bold uppercase tracking-wider transition-colors whitespace-nowrap py-1 ${
                        transparent
                          ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
                          : active
                            ? 'text-primary'
                            : 'text-title hover:text-primary'
                      }`}
                      onClick={() => setActiveDropdown(open ? null : group.label)}
                      type="button"
                    >
                      {group.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-3 h-3 shrink-0 transition-colors ${
                          transparent
                            ? 'text-white/70 group-hover:text-white'
                            : active
                              ? 'text-primary'
                              : 'text-slate-400 group-hover:text-primary'
                        }`}
                      />
                    </button>
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-300 origin-top ${
                        open
                          ? 'opacity-100 scale-100 translate-y-0 visible'
                          : 'opacity-0 scale-95 -translate-y-2 invisible'
                      }`}
                    >
                      <div className="bg-white shadow-card rounded-xl border border-slate-100 p-6 w-80 text-left">
                        <div className="flex flex-col space-y-3.5">
                          {group.links.map((link) => (
                            <DropdownItem
                              key={`${link.label}-${link.href}`}
                              link={link}
                              onNavigate={closeAll}
                              path={path}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
              {chrome.topLinks.map((link) => (
                <SiteLink
                  className={topLinkClass(link)}
                  key={`${link.label}-${link.href}`}
                  link={link}
                />
              ))}
            </nav>
          </div>
        </div>
      </header>

      <HeaderSearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        quickLinks={mobileQuickLinks}
      />

      {/* Phone and tablet menu */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[55] bg-white text-slate-900 overflow-y-auto xl:hidden transition-all duration-300 ease-out pt-32 pb-16 ${
          menuOpen
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible pointer-events-none -translate-y-4'
        }`}
      >
        <div className="p-6 sm:p-10 max-w-lg sm:max-w-4xl md:max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3 sm:gap-y-8">
            {chrome.groups.map((group) => (
              <MobileGroup group={group} key={group.label} onNavigate={closeAll} path={path} />
            ))}
          </div>

          <div className="pt-8 mt-6 border-t border-slate-100 pb-20">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-900 pb-3 mb-2 px-2">
              Quick links
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 mb-6">
              {mobileQuickLinks.map((link) => (
                <MobileItem
                  key={`${link.label}-${link.href}`}
                  link={link}
                  onNavigate={closeAll}
                  path={path}
                />
              ))}
            </div>
            <MobileDrawerFooter
              chrome={chrome}
              onNavigate={closeAll}
              visitLink={chrome.quickLinks.find((link) => link.href === '/virtual-tour')}
            />
          </div>
        </div>
      </div>
    </>
  )
}
