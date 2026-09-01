import React from 'react'
import { useLanguage } from '../context/LanguageContext'

// Lebt seit der Partner-Seiten-Auslagerung (Plan R/S, Entscheidung 8) nicht mehr im
// Hauptflow der Coach-Homepage, sondern ausschließlich in PartnerApp.jsx. Das frühere
// Inline-Modal mit PartnerContactForm entfällt entsprechend — die eigenständige
// Partner-Seite verlinkt stattdessen direkt zum Kontaktformular weiter unten auf
// derselben Seite (#partner-contact).
export default function PartnerSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, pillars, cta } = tr.partner

  return (
    <section className="bg-paper py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
          <h2 className="font-display text-3xl leading-snug text-ink sm:text-4xl">{h2}</h2>
          <p className="font-body text-lg leading-relaxed text-mutedInk">{intro}</p>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-5 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.key}>
              <dt className="font-body text-xs font-semibold uppercase tracking-widest text-mutedInk">
                {pillar.key}
              </dt>
              <dd className="mt-1.5 font-body text-base leading-relaxed text-ink">{pillar.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex justify-center border-t border-border pt-8">
          <a
            href="#partner-contact"
            className="inline-flex items-center rounded-btn border border-ink px-7 py-3 font-body font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {cta}
          </a>
        </div>
      </div>
    </section>
  )
}
