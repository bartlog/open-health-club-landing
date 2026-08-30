import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function useLegalModal() {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('impressum')
  const openTab = (tab) => { setActiveTab(tab); setOpen(true) }
  const close = () => setOpen(false)
  return { open, activeTab, openTab, close }
}

export default function LegalModal({ open, activeTab, onTabChange, onClose }) {
  const { tr } = useLanguage()
  const legal = tr.legal
  const footer = tr.footer
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeButtonRef.current?.focus()

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const tabs = [
    { key: 'impressum', label: footer.impressum, content: legal.impressumContent, title: legal.impressumTitle },
    { key: 'datenschutz', label: footer.datenschutz, content: legal.datenschutzContent, title: legal.datenschutzTitle },
    { key: 'kontakt', label: footer.kontakt, content: legal.kontaktContent, title: legal.kontaktTitle },
  ]
  const active = tabs.find((t) => t.key === activeTab) || tabs[0]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="relative flex max-h-[90vh] w-full flex-col rounded-t-card bg-paper shadow-2xl sm:max-w-2xl sm:rounded-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 pb-4 pt-6">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => onTabChange(tab.key)}
                className={`rounded-btn px-4 py-2 font-body text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-ink text-paper' : 'text-mutedInk hover:text-ink'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button ref={closeButtonRef} onClick={onClose} className="rounded-full p-2 transition-colors hover:bg-bone">
            <X size={18} className="text-mutedInk" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6">
          <h2 id="legal-modal-title" className="mb-4 font-display text-2xl text-ink">
            {active.title}
          </h2>
          <div className="whitespace-pre-wrap font-body text-sm leading-relaxed text-mutedInk">{active.content}</div>
        </div>
      </div>
    </div>
  )
}
