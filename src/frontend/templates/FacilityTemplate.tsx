import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import { findSafeHref } from '@/frontend/data/urls'
import type { Facility } from '@/payload-types'

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

export function FacilityTemplate({ facility }: { facility: Facility }) {
  const department = typeof facility.department === 'object' ? facility.department : undefined
  const descriptions = facility.lab?.descriptions || []
  const subjects = facility.lab?.subjects || []
  const software = facility.lab?.software || []
  const links = (facility.links || []).flatMap((link) => {
    const href = findSafeHref(link.url)
    return href ? [{ ...link, href }] : []
  })
  const gallery = facility.gallery || []
  const hasSpecifications = Boolean(facility.lab?.equipment || descriptions.length)

  return (
    <article className="min-h-screen bg-white">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-[92rem] px-4 py-12 sm:px-6 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
          >
            <Link className="hover:text-white" href="/facilities">
              Facilities
            </Link>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              /
            </span>
            <span aria-current="page">{facility.name}</span>
          </nav>
          <div className="max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              {facility.type ? label(facility.type) : 'Institute facility'}
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              {facility.name}
            </h1>
            {department ? (
              <p className="mt-5 text-base font-semibold text-slate-300 sm:text-lg">
                {department.name}
              </p>
            ) : null}
          </div>
        </div>
      </header>

      <section aria-label="Facility overview" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [facility.type ? label(facility.type) : undefined, 'Type'],
            [facility.location || undefined, 'Location'],
            [department?.name, 'Department'],
            [subjects.length || undefined, 'Subject entries'],
          ]
            .filter((item): item is [number | string, string] => item[0] !== undefined)
            .map(([value, itemLabel], index) => (
              <div
                className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
                key={itemLabel}
              >
                <p className="text-base font-bold leading-tight text-title sm:text-xl">{value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                  {itemLabel}
                </p>
              </div>
            ))}
        </div>
      </section>

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.72fr)] lg:gap-16">
          <div>
            {facility.description ? (
              <section aria-labelledby="facility-description-heading" id="overview">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Profile
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="facility-description-heading"
                >
                  About this facility
                </h2>
                <div className="mt-5 text-base leading-8 text-body sm:text-lg">
                  <RichTextContent data={facility.description} />
                </div>
              </section>
            ) : (
              <section aria-labelledby="facility-record-heading" id="overview">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Profile
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="facility-record-heading"
                >
                  Facility record
                </h2>
                <p className="mt-5 text-base leading-8 text-body sm:text-lg">
                  This published record currently contains structured specifications rather than a
                  general introduction.
                </p>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              On this page
            </p>
            <nav aria-label="Facility sections" className="mt-4">
              <ul className="space-y-1 text-sm font-semibold text-body">
                <li>
                  <a
                    className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                    href="#overview"
                  >
                    Overview
                  </a>
                </li>
                {hasSpecifications ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#specifications"
                    >
                      Specifications
                    </a>
                  </li>
                ) : null}
                {subjects.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#subjects"
                    >
                      Subjects
                    </a>
                  </li>
                ) : null}
                {software.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#software"
                    >
                      Software
                    </a>
                  </li>
                ) : null}
                {gallery.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#gallery"
                    >
                      Gallery
                    </a>
                  </li>
                ) : null}
                {links.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#links"
                    >
                      Related links
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
            {department ? (
              <Link
                className="mt-6 block border-t border-slate-200 pt-5 text-sm font-bold text-primary hover:underline"
                href={`/departments/${department.slug}`}
              >
                View {department.name}
              </Link>
            ) : null}
          </aside>
        </div>

        {hasSpecifications ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="specifications"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Laboratory details
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Equipment and spaces</h2>
            <div className="mt-7 grid gap-5 lg:grid-cols-2">
              {facility.lab?.equipment ? (
                <article className="rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-title">
                    System configuration and equipment
                  </h3>
                  <div className="mt-4 text-sm leading-7 text-body sm:text-base">
                    <RichTextContent data={facility.lab.equipment} />
                  </div>
                </article>
              ) : null}
              {descriptions.map((lab, index) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8"
                  key={lab.id || index}
                >
                  <h3 className="text-xl font-bold text-title">{lab.name}</h3>
                  {lab.description ? (
                    <div className="mt-4 text-sm leading-7 text-body sm:text-base">
                      <RichTextContent data={lab.description} />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {subjects.length ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="subjects"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Teaching</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Subjects supported</h2>
            <div className="mt-7 overflow-x-auto rounded-3xl border border-slate-200">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <thead className="bg-slate-950 text-white">
                  <tr>
                    <th className="px-5 py-4 font-bold" scope="col">
                      Subject
                    </th>
                    <th className="px-5 py-4 font-bold" scope="col">
                      Code
                    </th>
                    <th className="px-5 py-4 font-bold" scope="col">
                      Class, branch or semester
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {subjects.map((subject, index) => (
                    <tr className="align-top" key={subject.id || index}>
                      <td className="px-5 py-4 font-bold text-title">{subject.name}</td>
                      <td className="px-5 py-4 text-body">{subject.code || '—'}</td>
                      <td className="px-5 py-4 text-body">{subject.classSemester || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {software.length ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="software"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Tools</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Software</h2>
            <ul className="mt-7 flex flex-wrap gap-3">
              {software.map((item, index) => (
                <li
                  className="rounded-full border border-slate-200 bg-surface px-4 py-2 text-sm font-bold text-title"
                  key={item.id || index}
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {gallery.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="gallery">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Media</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Gallery</h2>
            <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {gallery.map((item, index) => (
                <li
                  className={`${index % 5 === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden rounded-2xl bg-slate-100`}
                  key={item.id || index}
                >
                  <figure className="h-full">
                    <CmsImage
                      alt={item.caption || facility.name}
                      className="h-full min-h-44 w-full object-cover"
                      media={item.image}
                    />
                    {item.caption ? (
                      <figcaption className="p-3 text-xs text-muted">{item.caption}</figcaption>
                    ) : null}
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {links.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="links">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Resources</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Related links</h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {links.map((link, index) => (
                <li key={link.id || index}>
                  <a
                    className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
