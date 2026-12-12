'use client'

import { useState } from 'react'
import { Award, Calendar, CheckCircle, Globe, MapPin, Sparkles, Trophy, Users } from 'lucide-react'
import type { ReferenceContent } from '@/payload-types'
import { findSafeHref } from '@/frontend/data/urls'

type Festival = NonNullable<ReferenceContent['eventsPage']['festivals']>[number]

const festivalStyle = (festival: Festival) => {
  const identity = `${festival.title} ${festival.kind}`.toLowerCase()
  if (identity.includes('genesis') || identity.includes('cultural')) {
    return { color: '#7a4d6b', Icon: Users }
  }
  if (identity.includes('sport') || identity.includes('meet')) {
    return { color: '#3d6f73', Icon: Trophy }
  }
  if (identity.includes('avensis') || identity.includes('tech')) {
    return { color: '#1e4a9b', Icon: Sparkles }
  }
  return { color: '#1e4a9b', Icon: Globe }
}

export function EventsPortal({ festivals }: { festivals: Festival[] }) {
  const [activeTab, setActiveTab] = useState(0)
  if (!festivals.length) return null
  const current = festivals[activeTab] || festivals[0]
  const activeStyle = festivalStyle(current)
  const color = activeStyle.color

  return (
    <div className="w-full" style={{ '--fest': color } as React.CSSProperties}>
      <div
        role="tablist"
        aria-label="Events"
        className="flex border-b border-slate-200 mb-5 sm:mb-8 select-none print:hidden"
      >
        {festivals.map((festival, index) => (
          <button
            key={festival.id || festival.title}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            onClick={() => setActiveTab(index)}
            className={`flex-1 py-3 sm:py-4 text-center text-sm font-semibold border-b-2 -mb-px transition-colors flex justify-center items-center gap-1.5 sm:gap-2 cursor-pointer ${activeTab === index ? 'border-(--fest) text-(--fest)' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {(() => {
              const TabIcon = festivalStyle(festival).Icon
              return <TabIcon className="w-4 h-4 hidden sm:block" aria-hidden="true" />
            })()}
            {festival.title}
          </button>
        ))}
      </div>
      <div className="space-y-5 sm:space-y-8 animate-fade-in print:hidden">
        <div className="bg-(--fest) p-4 sm:p-8 rounded-2xl sm:rounded-3xl text-white space-y-2 sm:space-y-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold">{current.title}</h3>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
            {current.description}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-white/90 pt-1">
            <span>{current.kind}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" aria-hidden="true" /> {current.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" /> {current.place}
            </span>
          </div>
        </div>
        {current.items?.length ? (
          <div className="space-y-3 sm:space-y-5">
            <h4 className="text-lg sm:text-xl font-bold text-slate-900">{current.kind}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
              {current.items.map((item) => (
                <div
                  key={item.id || item.title}
                  className="bg-white border border-slate-200 p-4 sm:p-6 rounded-2xl shadow-sm flex flex-col justify-between gap-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-(--fest)/40"
                >
                  <div className="flex gap-3 sm:block">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-(--fest)/5 border border-(--fest)/20 text-(--fest) rounded-xl flex items-center justify-center shrink-0 sm:mb-4">
                      <Globe className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <div>
                      {item.tag ? (
                        <span className="inline-block text-[11px] font-bold text-(--fest) bg-(--fest)/5 border border-(--fest)/20 px-2 py-0.5 rounded-md">
                          {item.tag}
                        </span>
                      ) : null}
                      <h5 className="font-bold text-sm sm:text-base text-slate-900 mb-1 sm:mb-2">
                        {item.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {findSafeHref(item.externalUrl) ? (
                    <a
                      href={findSafeHref(item.externalUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-white border border-slate-200 text-(--fest) font-bold rounded-xl text-xs"
                    >
                      Visit event site
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
        {current.registrationNote ? (
          <div className="p-4 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3">
            <Award className="w-4 h-4 text-(--fest)" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-600">{current.registrationNote}</p>
          </div>
        ) : null}
        {current.registrationEnabled ? (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-3 sm:mb-4">
              Sports registration
            </h4>
            <fieldset disabled className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {(current.form || []).map((field) => (
                  <label className="block" key={field.id || field.label}>
                    <span className="sr-only">{field.label}</span>
                    {field.inputType === 'select' ? (
                      <select
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 outline-none bg-white text-slate-900 text-sm"
                        defaultValue=""
                      >
                        <option value="">{field.label}</option>
                        {(field.choices || []).map((choice) => (
                          <option key={choice.id || choice.label}>{choice.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.inputType || 'text'}
                        placeholder={field.label}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 outline-none bg-white text-slate-900 placeholder:text-slate-500 text-sm"
                      />
                    )}
                  </label>
                ))}
              </div>
              <button
                type="button"
                disabled
                className="w-full sm:w-auto bg-(--fest) text-white/70 font-bold px-6 py-2.5 rounded-xl text-sm cursor-not-allowed"
              >
                Register for Sports Meet
              </button>
            </fieldset>
            <div
              role="status"
              className="mt-4 bg-(--fest)/5 border border-(--fest)/20 p-4 rounded-2xl flex items-start gap-3"
            >
              <CheckCircle className="w-5 h-5 text-(--fest) shrink-0" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Registration is not available yet. The form will open when its secure submission
                workflow is connected.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
