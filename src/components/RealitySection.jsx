import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function RealitySection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, items, closingThought } = tr.reality

  return (
    <section id="warum-ono" className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
            <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">
              {intro}
            </p>
          </div>

          <ul className="border-t border-border pt-8 font-body text-ink lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            {items.map((item) => (
              <li key={item} className="mb-4 flex items-baseline gap-3 text-lg leading-relaxed last:mb-0">
                <span aria-hidden="true" className="text-mutedInk">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 max-w-reading border-t border-border pt-8 font-display text-xl leading-relaxed text-ink">
          {closingThought}
        </p>
      </div>
    </section>
  )
}
