import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import PartnerContactForm from './PartnerContactForm'

export default function PartnerSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, pillars, cta } = tr.partner
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeButtonRef.current?.focus()

    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <section id="fuer-partner" className="bg-paper py-section-tight sm:py-section-tight-lg">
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
              <dd className="mt-1.5 font-body text-sm leading-relaxed text-ink">{pillar.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center rounded-btn border border-ink px-7 py-3 font-body font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {cta}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-dialog-title"
            className="relative max-h-[90vh] w-full overflow-y-auto rounded-t-card bg-bone p-6 shadow-2xl sm:max-w-lg sm:rounded-card sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 id="partner-dialog-title" className="font-display text-lg text-ink">
                {tr.partnerForm.h3}
              </h3>
              <button
                ref={closeButtonRef}
                onClick={() => setOpen(false)}
                className="rounded-full p-2 transition-colors hover:bg-paper"
                aria-label="Schließen"
              >
                <X size={18} className="text-mutedInk" />
              </button>
            </div>
            <PartnerContactForm hideTitle />
          </div>
        </div>
      )}
    </section>
  )
}
