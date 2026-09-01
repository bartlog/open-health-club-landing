import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import CoachApplicationForm from './CoachApplicationForm'

export default function ApplicationSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro } = tr.application

  return (
    <section id="bewerbung" className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
            <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>
          </div>

          <div className="lg:col-span-7">
            <CoachApplicationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
