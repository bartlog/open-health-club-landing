import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function PrinciplesSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, items } = tr.principles

  return (
    <section className="bg-bone py-section-tight sm:py-section-tight-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
            <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>
          </div>

          <dl className="divide-y divide-border border-t border-border lg:border-l lg:border-t-0 lg:pl-16">
            {items.map((item) => (
              <div key={item.key} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6">
                <dt className="shrink-0 font-display text-lg text-ink sm:w-36">{item.key}</dt>
                <dd className="font-body text-base leading-relaxed text-mutedInk">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
