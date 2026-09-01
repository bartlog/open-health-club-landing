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

export default function FaqSection() {
  const { tr } = useLanguage()
  const faq = tr.faq
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-paper py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <div className="mx-auto max-w-reading">
          <p className="mb-2 font-body text-xs font-semibold uppercase tracking-widest text-ink">
            {faq.eyebrow}
          </p>
          <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{faq.h2}</h2>
          <div className="mt-6 border-t border-border">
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
    </section>
  )
}
