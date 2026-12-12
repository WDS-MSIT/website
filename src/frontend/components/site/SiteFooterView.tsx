'use client'

/* eslint-disable @next/next/no-img-element */

import {
  ArrowRight,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'

import { useAccessibility } from '@/frontend/components/accessibility/AccessibilityProvider'
import { SiteLink } from '@/frontend/components/site/SiteLink'
import type { NavGroup, SiteChrome, SocialLink } from '@/frontend/data/site-navigation'

const socialIcon = (platform: SocialLink['platform']) => {
  switch (platform) {
    case 'facebook':
      return Facebook
    case 'instagram':
      return Instagram
    case 'linkedin':
      return Linkedin
    case 'x':
      return Twitter
    case 'youtube':
      return Youtube
  }
}

const contactIcon = (line: { label: string; href?: string }) =>
  line.href?.startsWith('mailto:') || /mail/i.test(line.label) ? Mail : Phone

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <h3>
        <button
          aria-expanded={open}
          className="mb-4 flex w-full cursor-pointer items-center justify-between text-left text-xs font-bold uppercase tracking-[0.25em] text-white opacity-80 lg:mb-10 lg:block lg:cursor-default"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span>{title}</span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform lg:hidden ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div
        className={`overflow-hidden transition-all duration-300 lg:overflow-visible ${open ? 'mb-6 max-h-[400px] opacity-100' : 'pointer-events-none max-h-0 opacity-0 lg:pointer-events-auto lg:max-h-none lg:opacity-100 lg:mb-0'}`}
      >
        {children}
      </div>
    </div>
  )
}

function FooterLinks({ group }: { group: NavGroup }) {
  return (
    <FooterColumn title={group.label}>
      <ul className="space-y-3 text-sm font-bold lg:space-y-5">
        {group.links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <SiteLink
              className="group flex items-center gap-2 transition-colors hover:text-[#8fb0ee]"
              link={link}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-slate-700 transition-colors group-hover:bg-[#8fb0ee]"
              />
              {link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </FooterColumn>
  )
}

export function SiteFooterView({ chrome }: { chrome: SiteChrome }) {
  const { setIsOpen: setAccessibilityOpen } = useAccessibility()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-900 bg-slate-950 pb-12 pt-12 text-slate-300 lg:pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mb-20 lg:grid-cols-5 lg:gap-8">
          <div className="pr-4 lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-4 mb-10 group"
              aria-label="MSIT New Delhi Home"
            >
              {chrome.logoSrc && (
                <img
                  src={chrome.logoSrc}
                  alt={`${chrome.instituteName} logo`}
                  className="h-12 md:h-16 w-auto object-contain transition-all duration-500 group-hover:scale-105 brightness-[1.1]"
                  width="120"
                  height="112"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="flex flex-col justify-center">
                <span className="font-['Libre_Baskerville',serif] font-black text-base md:text-xl tracking-tight leading-tight text-white group-hover:text-primary transition-colors">
                  {chrome.instituteName}
                </span>
              </div>
            </Link>
            {chrome.footerTagline ? (
              <p className="mb-6 max-w-sm font-medium leading-relaxed text-slate-300 lg:mb-10">
                {chrome.footerTagline}
              </p>
            ) : null}
            <address className="space-y-4 text-sm font-bold not-italic text-slate-400 lg:space-y-6">
              {chrome.address ? (
                <div className="group flex items-start">
                  <MapPin
                    aria-hidden="true"
                    className="mr-4 mt-0.5 h-5 w-5 shrink-0 text-slate-600 transition-colors group-hover:text-[#8fb0ee]"
                  />
                  {chrome.address.mapUrl ? (
                    <a
                      className="leading-relaxed transition-colors hover:text-white"
                      href={chrome.address.mapUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {chrome.address.text}
                    </a>
                  ) : (
                    <span className="whitespace-pre-line leading-relaxed">
                      {chrome.address.text}
                    </span>
                  )}
                </div>
              ) : null}
              {chrome.contactLines.map((line) => {
                const Icon = contactIcon(line)
                return (
                  <div className="group flex items-center" key={`${line.label}-${line.value}`}>
                    <Icon
                      aria-hidden="true"
                      className="mr-4 h-5 w-5 shrink-0 text-slate-600 transition-colors group-hover:text-[#8fb0ee]"
                    />
                    <span className="sr-only">{line.label}: </span>
                    {line.href ? (
                      <a
                        className="tracking-wide transition-colors hover:text-white"
                        href={line.href}
                      >
                        {line.value}
                      </a>
                    ) : (
                      <span className="tracking-wide">{line.value}</span>
                    )}
                  </div>
                )
              })}
            </address>
          </div>

          {/* The reference has Quick Links and Resources as separate columns. The active CMS
              adapter supplies both through footerColumns, preserving editor ordering and labels. */}
          {chrome.footerColumns.map((group) => (
            <FooterLinks group={group} key={group.label} />
          ))}

          {chrome.socialLinks.length || chrome.publicationLink ? (
            <FooterColumn title="Follow Us">
              <div className="mb-6 flex gap-4 lg:mb-10">
                {chrome.socialLinks.map((link) => {
                  const Icon = socialIcon(link.platform)
                  return (
                    <a
                      aria-label={link.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 transition-all hover:-translate-y-1 hover:border-slate-600 hover:text-white"
                      href={link.href}
                      key={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </a>
                  )
                })}
              </div>
              {chrome.publicationLink ? (
                <div className="rounded-2xl border border-slate-900 bg-slate-900/50 p-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8fb0ee]">
                    Newsletter
                  </p>
                  <SiteLink
                    className="group flex w-full items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-300 transition-all hover:border-primary/50 hover:bg-slate-900 hover:text-white"
                    link={chrome.publicationLink}
                  >
                    <span>{chrome.publicationLink.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#8fb0ee] transition-transform group-hover:translate-x-1"
                    />
                  </SiteLink>
                </div>
              ) : null}
            </FooterColumn>
          ) : null}
        </div>

        {chrome.footerDisclaimer ? (
          <p className="border-t border-slate-900/50 pb-4 pt-8 text-center text-[11px] leading-relaxed text-slate-500 md:text-left">
            <strong>Disclaimer:</strong> {chrome.footerDisclaimer}
          </p>
        ) : null}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-slate-900 pb-20 pt-12 text-xs font-bold uppercase tracking-widest text-slate-400 md:flex-row md:pb-0">
          <span>{chrome.footerText || '© ' + year + ' ' + chrome.instituteName}</span>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-4 md:gap-8">
            {chrome.legalLinks.map((link) => (
              <SiteLink
                className="transition-colors hover:text-white"
                key={`${link.label}-${link.href}`}
                link={link}
              />
            ))}
            <button
              aria-label="Open accessibility settings"
              className="cursor-pointer uppercase transition-colors hover:text-white"
              onClick={() => setAccessibilityOpen(true)}
              type="button"
            >
              Accessibility
            </button>
            <Link className="transition-colors hover:text-white" href="/admin">
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
