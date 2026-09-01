import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const NAV_ITEMS = [
  { key: 'soFunktioniertOno', href: '#so-funktioniert-ono' },
  { key: 'foundingCohort', href: '#founding-cohort' },
  { key: 'fuerWen', href: '#fuer-wen' },
  { key: 'faq', href: '#faq' },
  { key: 'uberOno', href: '#team' },
]

export default function Header() {
  const { tr } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
      <div className="max-w-content mx-auto flex h-16 items-center justify-between px-6 sm:h-20">
        <a href="#top" className="shrink-0">
          <img src="/brand/variants/ono-logo-full-signalclay.png" alt="ono health" className="h-7 w-auto sm:h-8" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="font-body text-[15px] text-ink transition-colors hover:text-mutedInk"
            >
              {tr.nav[item.key]}
            </a>
          ))}
        </nav>

        <a
          href="#bewerbung"
          className="hidden items-center rounded-btn bg-ink px-5 py-2.5 font-body text-sm font-medium text-paper transition-colors hover:bg-mutedInk lg:inline-flex"
        >
          {tr.nav.cta}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-2.5 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col border-t border-border bg-paper px-6 py-2 lg:hidden"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-body text-base text-ink"
            >
              {tr.nav[item.key]}
            </a>
          ))}
          <a
            href="#bewerbung"
            onClick={() => setOpen(false)}
            className="mb-4 mt-2 inline-flex items-center justify-center rounded-btn bg-ink px-5 py-3 font-body text-sm font-medium text-paper transition-colors hover:bg-mutedInk"
          >
            {tr.nav.cta}
          </a>
        </nav>
      )}
    </header>
  )
}
