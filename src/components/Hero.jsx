import React from 'react'
import { TrendingUp, Puzzle, BookOpen } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const tiles = [
  { key: 'tile1', icon: TrendingUp, color: 'peach' },
  { key: 'tile2', icon: Puzzle, color: 'sage' },
  { key: 'tile3', icon: BookOpen, color: 'peach' },
]

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="bg-gradient-to-b from-cream to-cream-dark">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-4">
              {t('hero.eyebrow')}
            </p>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-tight text-slate-900">
              {t('hero.h1')}
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              {t('hero.p')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#form" className="inline-flex items-center px-7 py-3.5 bg-peach text-white font-medium rounded-full shadow-sm hover:bg-peach-dark transition-colors">
                {t('hero.cta')}
              </a>
              <a href="#features" className="inline-flex items-center px-7 py-3.5 border border-slate-300 rounded-full text-slate-700 hover:border-peach hover:text-peach transition-colors">
                {t('hero.learnMore')}
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center py-8">
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-peach-light via-cream to-sage-light rounded-3xl opacity-60" />
              <div className="relative p-8 grid grid-cols-3 gap-4">
                {tiles.map(({ key, icon: Icon, color }) => (
                  <div key={key} className="flex flex-col items-center gap-3 bg-white/80 rounded-2xl p-4 shadow-sm">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color === 'peach' ? 'bg-peach-light text-peach-dark' : 'bg-sage-light text-sage-dark'}`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-medium text-slate-600 text-center leading-tight">{t(`hero.${key}`)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
