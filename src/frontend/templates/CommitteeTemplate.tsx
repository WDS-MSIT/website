import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import { findSafeHref } from '@/frontend/data/urls'
import type { Committee } from '@/payload-types'

export function CommitteeTemplate({ committee }: { committee: Committee }) {
  return (
    <article className="min-h-screen bg-surface">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        {committee.legacyHeroImageUrl ? (
          <CmsImage
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-20"
            legacyUrl={committee.legacyHeroImageUrl}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
        <div className="relative mx-auto max-w-[92rem] px-4 py-14 sm:px-6 sm:py-24">
          <nav className="text-xs font-bold uppercase tracking-wider text-blue-300">
            <Link href="/committees">Committees</Link>
          </nav>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            {committee.category || 'Governance and welfare'}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl font-black leading-tight sm:text-6xl">
            {committee.name}
          </h1>
          {committee.subtitle ? (
            <p className="mt-5 max-w-4xl text-base leading-7 text-slate-300 sm:text-lg">
              {committee.subtitle}
            </p>
          ) : null}
        </div>
      </header>
      {committee.metrics?.length ? (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {committee.metrics.map((metric, index) => (
              <div
                className={`py-5 ${index % 2 ? 'pl-5' : 'border-r border-slate-200 pr-5'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''}`}
                key={metric.id || metric.label}
              >
                <p className="text-xl font-bold text-title sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        {committee.referenceSections?.length ? (
          <section className="grid gap-5 lg:grid-cols-2">
            {committee.referenceSections.map((section, index) => (
              <article
                className={`${index === 0 ? 'lg:col-span-2' : ''} rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8`}
                key={section.id || index}
              >
                <h2 className="text-2xl font-bold text-title">{section.heading}</h2>
                <p className="mt-4 whitespace-pre-line leading-7 text-body">{section.content}</p>
              </article>
            ))}
          </section>
        ) : null}
        {committee.members?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Composition
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Committee members</h2>
            <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="hidden grid-cols-[1.2fr_1.2fr_0.8fr_1fr] gap-4 border-b border-slate-200 bg-slate-950 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid">
                <span>Name</span>
                <span>Designation</span>
                <span>Role</span>
                <span>Contact</span>
              </div>
              <ul className="divide-y divide-slate-200">
                {committee.members.map((member, index) => (
                  <li
                    className="grid gap-3 px-5 py-5 md:grid-cols-[1.2fr_1.2fr_0.8fr_1fr] md:gap-4 md:px-6"
                    key={member.id || index}
                  >
                    <p className="font-bold text-title">
                      {member.person && typeof member.person === 'object' ? (
                        <Link className="hover:text-primary" href={`/people/${member.person.slug}`}>
                          {member.name}
                        </Link>
                      ) : (
                        member.name
                      )}
                    </p>
                    <p className="text-sm text-body">{member.designation || '—'}</p>
                    <p className="text-sm font-semibold text-primary">
                      {member.committeeRole || 'Member'}
                    </p>
                    <div className="text-sm text-body">
                      {member.email ? (
                        <a className="block hover:text-primary" href={`mailto:${member.email}`}>
                          {member.email}
                        </a>
                      ) : null}
                      {member.phone ? (
                        <a className="block hover:text-primary" href={`tel:${member.phone}`}>
                          {member.phone}
                        </a>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
        {committee.formDefinitions?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Public process
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Form requirements</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {committee.formDefinitions.map((form, index) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-white p-6"
                  key={form.id || index}
                >
                  <h3 className="text-xl font-bold text-title">{form.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {(form.fields || []).map((field, fieldIndex) => (
                      <li className="rounded-xl bg-surface p-4" key={field.id || fieldIndex}>
                        <p className="font-bold text-title">
                          {field.label}
                          {field.required ? ' *' : ''}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                          {field.inputType || 'text'}
                        </p>
                        {field.options?.length ? (
                          <p className="mt-2 text-sm text-body">
                            {field.options.map((option) => option.label).join(' · ')}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs leading-5 text-muted">
                    The reference form definition is preserved in the CMS. Submission remains
                    unavailable until a secure case-management workflow is connected.
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        {committee.links?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Resources</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Related links</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {committee.links.map((link, index) => {
                const href = findSafeHref(link.url)
                return href ? (
                  <a
                    className="rounded-2xl border border-slate-200 bg-white p-5 font-bold text-title transition hover:border-primary/30 hover:text-primary hover:shadow-card"
                    href={href}
                    key={link.id || index}
                  >
                    {link.label}
                  </a>
                ) : null
              })}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}
