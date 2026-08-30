import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import CoachApplicationForm from './CoachApplicationForm'

export default function FoundingMembersSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, items, note } = tr.founding

  return (
    <section className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
            <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>

            <ul className="mt-8 font-body text-ink">
              {items.map((item) => (
                <li key={item} className="mb-3 flex items-baseline gap-3 last:mb-0">
                  <span aria-hidden="true" className="text-mutedInk">
                    —
                  </span>
                  <span className="text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-body text-sm text-mutedInk">{note}</p>
          </div>

          <div>
            <CoachApplicationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
