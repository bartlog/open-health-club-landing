import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import BrandMotif from './BrandMotif'

export default function FutureSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, next, later } = tr.future

  return (
    <section id="ausblick" className="bg-bone py-section-tight sm:py-section-tight-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>

        {/* Typografische Evolution statt Card-Varianten (siehe Plan.md/I): nebeneinander
            auf Desktop, verbunden durch eine Trennlinie + das offene Kreismotiv als
            großes, statisches Zeichen von Entwicklung/Öffnung (bewusst kein Loading-Indikator:
            groß, ruhig, hinter dem Content). Unterscheidung über Typografie + Farbe + Label,
            nicht nur über Farbe. */}
        <div className="relative z-0 mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-0">
          <BrandMotif
            size={130}
            strokeWidth={10}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 text-border/70 sm:block"
          />

          <div className="sm:pr-12">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {next.label}
            </p>
            <p className="mt-2 max-w-reading font-body text-sm text-mutedInk">{next.intro}</p>
            <ul className="mt-5 space-y-3">
              {next.items.map((item) => (
                <li key={item} className="font-display text-lg leading-snug text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border pt-8 sm:border-l sm:border-t-0 sm:pl-12 sm:pt-0">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-mutedInk">
              {later.label}
            </p>
            <p className="mt-2 max-w-reading font-body text-sm text-mutedInk">{later.intro}</p>
            <ul className="mt-5 space-y-3">
              {later.items.map((item) => (
                <li key={item} className="font-body text-base leading-snug text-mutedInk">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
