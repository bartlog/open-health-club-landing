import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function ValueArchitecture() {
  const { tr } = useLanguage()
  const { eyebrow, statement, pillars } = tr.valueArchitecture

  return (
    <section className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 lg:items-start">
          <h2 className="font-display text-3xl leading-snug text-ink sm:text-4xl">{statement}</h2>

          {/* Bewusst ohne Trennlinie (anders als RealitySection direkt darüber) — Gliederung
              über Whitespace/Alignment statt wiederholter Divider (siehe Optimierungsbrief #3). */}
          <dl className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
            {pillars.map((pillar) => (
              <div key={pillar.key}>
                <dt className="font-body text-xs font-semibold uppercase tracking-widest text-mutedInk">
                  {pillar.key}
                </dt>
                <dd className="mt-2 font-display text-xl text-ink sm:text-2xl">{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
