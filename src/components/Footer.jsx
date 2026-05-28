import React from 'react'
import LegalModal, { useLegalModal } from './LegalModal'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { tr } = useLanguage()
  const f = tr.footer
  const { open, activeTab, openTab, close } = useLegalModal()

  return (
    <>
      <footer className="border-t border-cream-dark bg-cream">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-start gap-6">
          <div>
            <img src="/tec-logo.svg" alt="The Ever Club" className="h-8 w-auto mb-3" />
            <p className="text-sm text-slate-500 max-w-xs">{f.tagline}</p>
          </div>

          <div className="text-sm text-slate-500">
            <ul className="space-y-2">
              <li><button onClick={() => openTab('impressum')} className="hover:text-peach transition-colors text-left">{f.impressum}</button></li>
              <li><button onClick={() => openTab('datenschutz')} className="hover:text-peach transition-colors text-left">{f.datenschutz}</button></li>
              <li><button onClick={() => openTab('kontakt')} className="hover:text-peach transition-colors text-left">{f.kontakt}</button></li>
            </ul>
          </div>

          <p className="text-xs text-slate-400 max-w-xs">{f.disclaimer}</p>
        </div>
      </footer>

      <LegalModal
        open={open}
        activeTab={activeTab}
        onTabChange={(tab) => openTab(tab)}
        onClose={close}
      />
    </>
  )
}
