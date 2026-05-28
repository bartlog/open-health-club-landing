import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Solution() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, quote } = tr.solution
  return (
    <section className="py-24 bg-sage-light">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-widest text-sage-dark font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-3xl mx-auto">{h2}</h2>
        <p className="mt-6 text-slate-700 max-w-2xl mx-auto text-lg leading-relaxed">{p}</p>
        <p className="mt-6 text-xl font-playfair font-semibold text-slate-900 italic">{quote}</p>
      </div>
    </section>
  )
}
