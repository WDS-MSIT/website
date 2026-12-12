'use client'

import { useMemo, useState } from 'react'

import { CmsImage } from '@/frontend/components/CmsImage'
import type { VirtualTourPage } from '@/payload-types'

type Photo = NonNullable<VirtualTourPage['archivePhotos']>[number]

export function VirtualTourGallery({
  categories,
  photos,
}: {
  categories: NonNullable<VirtualTourPage['archiveCategories']>
  photos: NonNullable<VirtualTourPage['archivePhotos']>
}) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(24)
  const [selected, setSelected] = useState<Photo | null>(null)
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return photos.filter(
      (photo) =>
        (category === 'all' || photo.categoryKey === category) &&
        (!term ||
          [photo.title, photo.description, photo.categoryName]
            .filter(Boolean)
            .some((value) => value?.toLowerCase().includes(term))),
    )
  }, [category, photos, query])
  return (
    <section id="photo-archive" className="scroll-mt-32 mt-16 border-t border-slate-200 pt-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Photo archive
          </p>
          <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Campus photographs</h2>
          <p className="mt-2 text-sm font-semibold text-muted">{filtered.length} photographs</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-primary"
            onChange={(event) => {
              setQuery(event.target.value)
              setVisible(24)
            }}
            placeholder="Search photographs"
            type="search"
            value={query}
          />
          <select
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-primary"
            onChange={(event) => {
              setCategory(event.target.value)
              setVisible(24)
            }}
            value={category}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item.id || item.key} value={item.key}>
                {item.shortName || item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {filtered.slice(0, visible).map((photo) => (
          <button
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-card"
            key={photo.id || photo.key}
            onClick={() => setSelected(photo)}
            type="button"
          >
            <CmsImage
              alt={photo.title}
              className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
              legacyUrl={photo.legacyImageUrl}
            />
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                {photo.categoryShortName}
              </p>
              <h3 className="mt-1 line-clamp-2 font-bold text-title">{photo.title}</h3>
            </div>
          </button>
        ))}
      </div>
      {visible < filtered.length ? (
        <button
          className="mx-auto mt-8 block rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white"
          onClick={() => setVisible((count) => count + 24)}
          type="button"
        >
          Load more photographs
        </button>
      ) : null}
      {selected ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/95 p-4"
          onClick={() => setSelected(null)}
          role="dialog"
        >
          <div
            className="max-w-5xl overflow-hidden rounded-3xl bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <CmsImage
              alt={selected.title}
              className="max-h-[75vh] w-full object-contain bg-black"
              legacyUrl={selected.legacyImageUrl}
            />
            <div className="p-5">
              <h2 className="text-xl font-bold text-title">{selected.title}</h2>
              {selected.description ? (
                <p className="mt-2 text-sm leading-6 text-body">{selected.description}</p>
              ) : null}
              <button
                className="mt-4 text-sm font-bold text-primary"
                onClick={() => setSelected(null)}
                type="button"
              >
                Close viewer
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
