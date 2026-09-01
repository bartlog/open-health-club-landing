import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function FitSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, fitLabel, fitItems, notFitLabel, notFitItems } = tr.fit

  return (
    <section id="fuer-wen" className="bg-bone py-section-tight sm:py-section-tight-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>

        <div className="mt-10 grid gap-10 border-t border-border pt-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-body text-sm font-semibold text-ink">{fitLabel}</p>
            <ul className="mt-4 font-body text-ink">
              {fitItems.map((item) => (
                <li key={item} className="mb-3 flex items-baseline gap-3 text-lg leading-relaxed last:mb-0">
                  <span aria-hidden="true" className="text-mutedInk">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <p className="font-body text-sm font-semibold text-mutedInk">{notFitLabel}</p>
            <ul className="mt-4 font-body text-mutedInk">
              {notFitItems.map((item) => (
                <li key={item} className="mb-3 flex items-baseline gap-3 text-lg leading-relaxed last:mb-0">
                  <span aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
