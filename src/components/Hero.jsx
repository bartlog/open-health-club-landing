import React from 'react'
import { Terminal, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm text-emerald-600 font-semibold inline-flex items-center gap-2">
              <Users size={16} /> Early Access für Coaches
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight">
              Mehr Sichtbarkeit, bessere Tools und eine starke Community für Health Coaches
            </h1>
            <p className="mt-4 text-slate-700 max-w-xl">
              Open Health Club unterstützt Health Coaches dabei, leichter passende Klienten zu erreichen, professioneller zu arbeiten
              und ihre Wirkung zu vergrößern – mit Marketing, Partnerkonditionen, AI, administrativen Tools und einer kuratierten Community.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#form" className="inline-flex items-center px-5 py-3 bg-emerald-600 text-white rounded-md shadow-sm hover:bg-emerald-700">Als Coach vormerken lassen</a>
              <a href="#features" className="inline-flex items-center px-5 py-3 border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50">Mehr erfahren</a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-peach-50 p-8 shadow-md">
              <div className="h-64 rounded-lg bg-white/60 border border-slate-100 flex items-center justify-center">
                <div className="text-slate-500 text-center p-6">
                  <Terminal className="mx-auto" size={48} />
                  <div className="mt-4 font-semibold">Abstraktes Ecosystem</div>
                  <div className="mt-2 text-sm">Coach · Klient · Tests · Buchung · Community</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
