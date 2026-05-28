import React from 'react'
import { X, Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Differentiation() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, colOther, colOhc, items } = tr.differentiation
  return (
    <section className="py-24 bg-cream-dark">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-xl">{h2}</h2>
        <p className="mt-4 text-slate-600 max-w-2xl">{p}</p>

        <div className="mt-12 rounded-2xl overflow-hidden border border-cream-dark shadow-sm">
          <div className="grid grid-cols-3 bg-cream-dark text-xs uppercase tracking-widest font-semibold text-slate-500 px-6 py-3">
            <span></span>
            <span className="text-center">{colOther}</span>
            <span className="text-center text-sage-dark">{colOhc}</span>
          </div>
          {items.map((row, i) => (
            <div key={row.label} className={`grid grid-cols-3 px-6 py-4 items-center gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-cream'}`}>
              <span className="text-sm font-medium text-slate-700">{row.label}</span>
              <div className="flex items-center gap-2 justify-center">
                <X size={16} className="text-slate-400 shrink-0" />
                <span className="text-sm text-slate-500 text-center">{row.theirs}</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Check size={16} className="text-sage-dark shrink-0" />
                <span className="text-sm text-slate-700 font-medium text-center">{row.ours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
