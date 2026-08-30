import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-body font-medium text-ink">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-mutedInk transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <p className="pb-5 font-body text-mutedInk">{a}</p>}
    </div>
  )
}

export default function MissionFaqSection() {
  const { tr } = useLanguage()
  const mission = tr.mission
  const faq = tr.faq
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="ueber-uns" className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 lg:items-start">
          <div>
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {mission.eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              {mission.h2}
            </h2>
            <p className="mt-6 max-w-reading font-body text-lg leading-relaxed text-mutedInk">
              {mission.intro}
            </p>

            <div className="mt-8">
              <a
                href="#fuer-coaches"
                className="inline-flex items-center rounded-btn bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors hover:bg-mutedInk"
              >
                {mission.finalCta}
              </a>
            </div>
          </div>

          <div>
            <p className="mb-2 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {faq.eyebrow}
            </p>
            <h3 className="font-display text-2xl text-ink">{faq.h2}</h3>
            <div className="mt-4 border-t border-border">
              {faq.items.map((item, i) => (
                <FaqItem
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
