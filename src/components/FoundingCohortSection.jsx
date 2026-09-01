import React from 'react'
import { useLanguage } from '../context/LanguageContext'

// bg-paper (statt bone) schafft Kontrast zu den umgebenden Sections — bewusste
// Differenzierung der unteren Seitenhälfte statt durchgängig identischer Flächen
// (siehe Plan.md/K, SSOT-Muster). Bewusst kein Pricing-Card-/Kurs-Look (Plan I):
// "Auf einen Blick"-Fakten als ruhige Definitionsliste, CTA visuell identisch zu
// allen anderen CTAs der Seite, kein Countdown, kein Badge.
export default function FoundingCohortSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, offer, facts, note, cta } = tr.foundingCohort

  return (
    <section id="founding-cohort" className="bg-paper py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
            <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>

            <p className="mt-8 font-body text-xs font-semibold uppercase tracking-widest text-mutedInk">
              {offer.label}
            </p>
            <ul className="mt-3 font-body text-ink">
              {offer.items.map((item) => (
                <li key={item} className="mb-2.5 flex items-baseline gap-3 last:mb-0">
                  <span aria-hidden="true" className="text-mutedInk">
                    —
                  </span>
                  <span className="text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <dl className="divide-y divide-border">
              {facts.map((fact) => (
                <div key={fact.key} className="flex items-baseline justify-between gap-6 py-4 first:pt-0">
                  <dt className="font-body text-sm text-mutedInk">{fact.key}</dt>
                  <dd className="font-display text-lg text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 font-body text-sm text-mutedInk">{note}</p>
            <div className="mt-6">
              <a
                href="#bewerbung"
                className="inline-flex items-center rounded-btn bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors hover:bg-mutedInk"
              >
                {cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
