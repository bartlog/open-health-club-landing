import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Footer({ onOpenLegal, hidePartnerLink = false }) {
  const { tr } = useLanguage()
  const { tagline, impressum, datenschutz, kontakt, partnerLink, disclaimer } = tr.footer

  return (
    <footer className="border-t border-border bg-paper">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-8 px-6 py-10 sm:flex-row">
        <div>
          <img src="/brand/variants/ono-logo-full-researchblue.png" alt="ono health" className="mb-3 h-7 w-auto" />
          <p className="max-w-xs font-body text-sm text-mutedInk">{tagline}</p>
        </div>

        <div className="font-body text-sm text-mutedInk">
          <ul className="space-y-2">
            {!hidePartnerLink && (
              <li>
                <a href="/partner" className="font-medium text-ink transition-colors hover:text-mutedInk">
                  {partnerLink}
                </a>
              </li>
            )}
            <li>
              <button onClick={() => onOpenLegal('impressum')} className="transition-colors hover:text-ink">
                {impressum}
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegal('datenschutz')} className="transition-colors hover:text-ink">
                {datenschutz}
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegal('kontakt')} className="transition-colors hover:text-ink">
                {kontakt}
              </button>
            </li>
          </ul>
        </div>

        <p className="max-w-xs font-body text-sm text-mutedInk">{disclaimer}</p>
      </div>
    </footer>
  )
}
