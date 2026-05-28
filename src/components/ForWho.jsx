import React from 'react'
import { Check, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function ForWho() {
  const { tr } = useLanguage()
  const { eyebrow, h2, suitable, notFor, suitableLabel, notForLabel } = tr.forWho
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-2xl">{h2}</h2>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-sage-light">
            <h3 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sage-light flex items-center justify-center">
                <Check size={14} className="text-sage-dark" />
              </span>
              {suitableLabel}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {suitable.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check size={16} className="text-sage mt-0.5 shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-cream-dark">
            <h3 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                <X size={14} className="text-slate-400" />
              </span>
              {notForLabel}
            </h3>
            <ul className="space-y-3">
              {notFor.map((n) => (
                <li key={n} className="flex items-start gap-2 text-sm text-slate-500">
                  <X size={16} className="text-slate-300 mt-0.5 shrink-0" />{n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
