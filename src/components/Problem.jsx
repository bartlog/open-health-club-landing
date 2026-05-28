import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Problem() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, items } = tr.problem
  return (
    <section className="py-24 bg-gradient-to-br from-cream via-peach-light/10 to-sage-light/10">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-2xl">{h2}</h2>
        <p className="mt-4 text-slate-600 max-w-2xl">{p}</p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item.num} className="rounded-2xl p-6 bg-white/50 backdrop-blur-sm border border-white/70 shadow-md border-l-4 border-l-peach">
              <span className="text-xs font-semibold text-peach tracking-widest">{item.num}</span>
              <p className="mt-2 text-slate-800 leading-snug">
                <strong className="font-semibold">{item.bold}</strong>{item.rest}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
