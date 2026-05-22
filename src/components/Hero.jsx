import React from 'react'
import { Megaphone, TestTube, Brain, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-cream to-cream-dark">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-4">
              Early Access für Health Coaches
            </p>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
              Mehr Sichtbarkeit, bessere Tools, starke Community
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Open Health Club unterstützt Health Coaches dabei, leichter passende Klienten zu erreichen, professioneller zu arbeiten und ihre Wirkung zu vergrößern.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#form" className="inline-flex items-center px-7 py-3.5 bg-peach text-white font-medium rounded-full shadow-sm hover:bg-peach-dark transition-colors">
                Als Coach vormerken lassen
              </a>
              <a href="#features" className="inline-flex items-center px-7 py-3.5 border border-slate-300 rounded-full text-slate-700 hover:border-peach hover:text-peach transition-colors">
                Mehr erfahren
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center py-8">
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-peach-light via-cream to-sage-light rounded-3xl opacity-60" />
              <div className="relative p-10 grid grid-cols-2 gap-6">
                <div className="flex flex-col items-center gap-3 bg-white/80 rounded-2xl p-5 shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-peach-light flex items-center justify-center">
                    <Megaphone size={28} className="text-peach-dark" />
                  </div>
                  <span className="text-xs font-medium text-slate-600 text-center">Sichtbarkeit</span>
                </div>
                <div className="flex flex-col items-center gap-3 bg-white/80 rounded-2xl p-5 shadow-sm mt-6">
                  <div className="w-14 h-14 rounded-full bg-sage-light flex items-center justify-center">
                    <TestTube size={28} className="text-sage-dark" />
                  </div>
                  <span className="text-xs font-medium text-slate-600 text-center">Testpartner</span>
                </div>
                <div className="flex flex-col items-center gap-3 bg-white/80 rounded-2xl p-5 shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-sage-light flex items-center justify-center">
                    <Brain size={28} className="text-sage-dark" />
                  </div>
                  <span className="text-xs font-medium text-slate-600 text-center">AI-Tools</span>
                </div>
                <div className="flex flex-col items-center gap-3 bg-white/80 rounded-2xl p-5 shadow-sm mt-6">
                  <div className="w-14 h-14 rounded-full bg-peach-light flex items-center justify-center">
                    <Users size={28} className="text-peach-dark" />
                  </div>
                  <span className="text-xs font-medium text-slate-600 text-center">Community</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
