import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function EarlyAccess() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, cta } = tr.earlyAccess
  return (
    <section id="early" className="py-24 bg-peach-light">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-widest text-peach-dark font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-slate-900">{h2}</h2>
        <p className="mt-6 text-slate-700 max-w-xl mx-auto text-lg leading-relaxed">{p}</p>
        <div className="mt-8">
          <a href="#form" className="inline-flex items-center px-8 py-4 bg-peach text-white font-medium rounded-full shadow-sm hover:bg-peach-dark transition-colors text-base">
            {cta}
          </a>
        </div>
      </div>
    </section>
  )
}
