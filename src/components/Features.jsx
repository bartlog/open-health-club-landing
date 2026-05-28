import React from 'react'
import { Megaphone, TestTube, Brain, Calendar, MessageCircle, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const icons = [Megaphone, TestTube, Brain, Calendar, MessageCircle, Users]
const colors = ['peach', 'sage', 'peach', 'sage', 'peach', 'sage']

export default function Features() {
  const { tr } = useLanguage()
  const { eyebrow, h2, p, items, aiLabel, aiTooltip } = tr.features
  return (
    <section id="features" className="py-24 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">{h2}</h2>
        <p className="mt-4 text-slate-600 max-w-2xl">{p}</p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((f, i) => {
            const Icon = icons[i]
            const isPeach = colors[i] === 'peach'
            return (
              <div key={f.title} className="rounded-2xl p-7 bg-white shadow-sm border border-cream-dark flex flex-col gap-5">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isPeach ? 'bg-peach-light text-peach-dark' : 'bg-sage-light text-sage-dark'}`}>
                  <Icon size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900 text-base">{f.title}</h3>
                    {f.ai && (
                      <span
                        className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full cursor-help"
                        title={aiTooltip}
                      >
                        {aiLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
