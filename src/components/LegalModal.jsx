import React, { useState } from 'react'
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
        className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-2xl max-h-[90vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-cream-dark">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => onTabChange(tab.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-peach text-white' : 'text-slate-500 hover:text-peach'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-cream transition-colors">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6">
          <h2 className="font-playfair text-2xl font-bold text-slate-900 mb-4">{active.title}</h2>
          <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{active.content}</div>
        </div>
      </div>
    </div>
  )
}
