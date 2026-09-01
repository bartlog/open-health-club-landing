import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function FinalCtaSection() {
  const { tr } = useLanguage()
  const { h2, cta, facts } = tr.finalCta

  return (
    <section className="bg-bone py-section-loose sm:py-section-loose-lg">
      <div className="mx-auto max-w-content px-6 text-center">
        <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
        <div className="mt-8 flex justify-center">
          <a
            href="#bewerbung"
            className="inline-flex items-center rounded-btn bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors hover:bg-mutedInk"
          >
            {cta}
          </a>
        </div>
        <p className="mt-5 font-body text-sm text-mutedInk">{facts}</p>
      </div>
    </section>
  )
}
