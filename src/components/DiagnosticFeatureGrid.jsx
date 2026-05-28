import React from 'react'
import { TestTube, Microscope, Wind } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const iconMap = { tube: TestTube, microscope: Microscope, wind: Wind }

export default function DiagnosticFeatureGrid() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, items, quote, quoteLabel } = tr.diagnostic
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-2xl">{h2}</h2>
        <p className="mt-4 text-slate-600 max-w-2xl">{p}</p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const Icon = iconMap[item.iconType]
            const isPeach = item.color === 'peach'
            return (
              <div
                key={item.title}
                className="rounded-2xl p-7 bg-white/50 backdrop-blur-sm border border-white/80 shadow-lg flex flex-col gap-4"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isPeach ? 'bg-peach-light text-peach-dark' : 'bg-sage-light text-sage-dark'}`}>
                  <Icon size={28} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">{item.benefit}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full self-start ${isPeach ? 'bg-peach-light text-peach-dark' : 'bg-sage-light text-sage-dark'}`}>
                  {item.audience}
                </span>
              </div>
            )
          })}
        </div>

        <div className="mt-16 max-w-2xl mx-auto text-center">
          <p className="font-playfair text-xl italic text-slate-700 leading-relaxed">
            <span className="text-peach text-3xl leading-none mr-1">"</span>
            {quote}
            <span className="text-peach text-3xl leading-none ml-1">"</span>
          </p>
          <p className="mt-4 text-sm font-medium text-slate-400 uppercase tracking-widest">{quoteLabel}</p>
        </div>
      </div>
    </section>
  )
}
