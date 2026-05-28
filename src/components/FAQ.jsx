import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function FAQ() {
  const { tr } = useLanguage()
  const { eyebrow, h2, items } = tr.faq
  return (
    <section id="faq" className="py-24 bg-cream-dark">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">{h2}</h2>
        <div className="mt-12 space-y-4">
          {items.map((f) => (
            <div key={f.q} className="bg-white rounded-2xl p-6 border-l-4 border-sage shadow-sm">
              <h4 className="font-semibold text-slate-900">{f.q}</h4>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
