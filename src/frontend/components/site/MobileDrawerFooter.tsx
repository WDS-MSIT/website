'use client'

import { SiteLink } from '@/frontend/components/site/SiteLink'
import type { NavLink, SiteChrome } from '@/frontend/data/site-navigation'

export function MobileDrawerFooter({
  chrome,
  onNavigate,
  visitLink,
}: {
  chrome: SiteChrome
  onNavigate: () => void
  visitLink?: NavLink
}) {
  const contactLinks = chrome.contactLines.filter((line) => line.href)

  return (
    <div className="mt-6 border-t border-slate-100 pb-20 pt-8">
      {contactLinks.length ? (
        <div className="mb-6">
          <p className="mb-2 px-2 pb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-900">
            Contact
          </p>
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
            {contactLinks.map((line) => (
              <a
                className="block w-full rounded-xl px-4 py-2 text-left text-base font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
                href={line.href}
                key={`${line.label}-${line.href}`}
                onClick={onNavigate}
              >
                {line.label}: {line.value}
              </a>
            ))}
          </div>
        </div>
      ) : null}
      {chrome.headerAction || visitLink ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {chrome.headerAction ? (
            <SiteLink
              className="block w-full rounded-2xl bg-slate-900 py-4 text-center text-base font-bold text-white shadow-card transition-all hover:bg-slate-800"
              link={chrome.headerAction}
              onClick={onNavigate}
            />
          ) : null}
          {visitLink ? (
            <SiteLink
              className="block w-full rounded-2xl border-2 border-slate-200 py-4 text-center text-base font-bold text-slate-700 transition-all hover:bg-slate-50"
              link={visitLink}
              onClick={onNavigate}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
