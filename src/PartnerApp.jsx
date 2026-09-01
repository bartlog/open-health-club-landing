import React from 'react'
import { useLanguage } from './context/LanguageContext'
import PartnerSection from './components/PartnerSection'
import PartnerContactForm from './components/PartnerContactForm'
import Footer from './components/Footer'
import LegalModal, { useLegalModal } from './components/LegalModal'

// Eigenständige Partner-Seite (Plan R/S, Entscheidung 8): eigenes React-Root im
// selben Repo (Vite Multi-Page, siehe vite.config.js + partner/index.html), teilt
// Design-Tokens, LanguageContext, PartnerSection/PartnerContactForm/Footer/LegalModal
// mit der Coach-Homepage. Kein Router, kein zweites Deployment.
//
// "Wer ist ono" wird hier bewusst NICHT mehr über CONNECT·GROW·KNOW·ACCESS (die
// interne Value Architecture) dargestellt — das wäre ein zweites Viererframework
// neben den vier Partner-Use-Cases und für Partner nicht die relevante Botschaft
// (Correction Pass 2026-09-01). Stattdessen ein kompakter, partnerrelevanter
// Zweispalten-Editorial-Block: was ono ist / wer die Mitglieder sind + warum das
// für Partner relevant ist. Keine erfundenen Reichweiten- oder Mitgliederzahlen.
export default function PartnerApp() {
  const { tr } = useLanguage()
  const legal = useLegalModal()
  const { backLink, whoEyebrow, whoH2, whoParagraph, standardsEyebrow, standards, contactEyebrow, contactH2 } =
    tr.partnerPage

  return (
    <div className="min-h-screen bg-bone font-body text-ink">
      <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6 sm:h-20">
          <a href="/" className="shrink-0">
            <img src="/brand/variants/ono-logo-full-signalclay.png" alt="ono health" className="h-7 w-auto sm:h-8" />
          </a>
          <a href="/" className="font-body text-sm text-ink transition-colors hover:text-mutedInk">
            {backLink}
          </a>
        </div>
      </header>

      <main>
        <PartnerSection />

        <section className="bg-bone py-section-tight sm:py-section-tight-lg">
          <div className="mx-auto max-w-content px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
                  {whoEyebrow}
                </p>
                <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{whoH2}</h2>
              </div>
              <p className="border-t border-border pt-8 font-body text-lg leading-relaxed text-mutedInk lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
                {whoParagraph}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-bone py-section-tight sm:py-section-tight-lg">
          <div className="mx-auto max-w-content px-6">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
              {standardsEyebrow}
            </p>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3">
              {standards.map((item) => (
                <div key={item.key}>
                  <dt className="font-display text-lg text-ink">{item.key}</dt>
                  <dd className="mt-2 font-body text-base leading-relaxed text-mutedInk">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="partner-contact" className="bg-paper py-section sm:py-section-lg">
          <div className="mx-auto max-w-content px-6">
            <div className="mx-auto max-w-reading">
              <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
                {contactEyebrow}
              </p>
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{contactH2}</h2>
              <div className="mt-8 rounded-card border border-border bg-bone p-6 sm:p-8">
                <PartnerContactForm hideTitle />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenLegal={legal.openTab} hidePartnerLink />
      <LegalModal open={legal.open} activeTab={legal.activeTab} onTabChange={legal.openTab} onClose={legal.close} />
    </div>
  )
}
