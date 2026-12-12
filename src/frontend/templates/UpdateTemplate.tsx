import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import { findSafeHref } from '@/frontend/data/urls'
import type { Document, Update } from '@/payload-types'

const documentHref = (document: Document) => findSafeHref(document.url || document.legacyUrl)

export function UpdateTemplate({ update }: { update: Update }) {
  const attachments = (update.attachments || []).filter(
    (item): item is Document => typeof item === 'object' && Boolean(documentHref(item)),
  )
  const externalLink = findSafeHref(update.externalLink)
  return (
    <article className="min-h-screen bg-surface">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        {update.thumbnail || update.legacyThumbnailUrl ? (
          <CmsImage
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            legacyUrl={update.legacyThumbnailUrl}
            media={update.thumbnail}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />
        <div className="relative mx-auto max-w-[92rem] px-4 py-14 sm:px-6 sm:py-24">
          <Link
            className="text-xs font-bold uppercase tracking-wider text-blue-300"
            href="/updates"
          >
            Newsroom
          </Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            {update.referenceLabel || update.type}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl font-black leading-tight sm:text-6xl">
            {update.title}
          </h1>
          {update.publicationDate ? (
            <time
              className="mt-5 block text-sm font-semibold text-slate-300"
              dateTime={update.publicationDate}
            >
              {new Date(update.publicationDate).toLocaleDateString('en-IN', { dateStyle: 'long' })}
            </time>
          ) : null}
          {update.excerpt ? (
            <p className="mt-5 max-w-4xl text-base leading-7 text-slate-300 sm:text-lg">
              {update.excerpt}
            </p>
          ) : null}
        </div>
      </header>
      <div className="mx-auto grid max-w-[92rem] gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(18rem,0.7fr)]">
        <main className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
          {update.contentSections?.length ? (
            <div className="space-y-10">
              {update.contentSections.map((section, index) => (
                <section key={section.id || index}>
                  <h2 className="text-2xl font-bold text-title sm:text-3xl">{section.heading}</h2>
                  {section.content ? (
                    <p className="mt-4 whitespace-pre-line text-base leading-8 text-body sm:text-lg">
                      {section.content}
                    </p>
                  ) : null}
                  {section.items?.length ? (
                    <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-body">
                      {section.items.map((item, itemIndex) => (
                        <li key={item.id || itemIndex}>{item.text}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
          ) : update.body ? (
            <RichTextContent data={update.body} />
          ) : (
            <p className="text-muted">No article body is available.</p>
          )}
        </main>
        <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
          {attachments.length || update.legacyAttachments?.length ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-title">Attachments</h2>
              <ul className="mt-4 space-y-3">
                {attachments.map((attachment) => (
                  <li key={attachment.id}>
                    <a
                      className="block rounded-xl bg-surface p-4 font-bold text-title hover:text-primary"
                      href={documentHref(attachment)}
                    >
                      {attachment.title}
                    </a>
                  </li>
                ))}
                {(update.legacyAttachments || []).map((attachment, index) => {
                  const href = findSafeHref(attachment.url)
                  return href ? (
                    <li key={attachment.id || index}>
                      <a
                        className="block rounded-xl bg-surface p-4 font-bold text-title hover:text-primary"
                        href={href}
                      >
                        {attachment.label}
                        {attachment.size ? (
                          <span className="mt-1 block text-xs font-normal text-muted">
                            {attachment.size}
                          </span>
                        ) : null}
                      </a>
                    </li>
                  ) : null
                })}
              </ul>
            </section>
          ) : null}
          {update.relatedLinks?.length ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-title">Related resources</h2>
              <ul className="mt-4 space-y-3">
                {update.relatedLinks.map((link, index) => {
                  const href = findSafeHref(link.url)
                  return href ? (
                    <li key={link.id || index}>
                      <a
                        className="block rounded-xl bg-surface p-4 font-bold text-title hover:text-primary"
                        href={href}
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : null
                })}
              </ul>
            </section>
          ) : null}
          {externalLink ? (
            <a
              className="block rounded-2xl bg-primary px-5 py-4 text-center font-bold text-white"
              href={externalLink}
            >
              Visit the related page
            </a>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
