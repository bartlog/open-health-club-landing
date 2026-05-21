import React from 'react'

const suitable = [
  'Health Coaches',
  'Longevity Coaches',
  'Ernährungscoaches',
  'Mikronährstoff-orientierte Coaches',
  'Biohacking Coaches',
  'Präventionscoaches',
  'Fitness- und Performance-Coaches mit Gesundheitsfokus',
  'Coaches in Ausbildung, die professionell starten wollen'
]

const nots = [
  'Anbieter mit Heilversprechen ohne saubere Abgrenzung',
  'aggressive Supplement-Verkäufer',
  'rein esoterische Angebote ohne Qualitätsanspruch',
  'Coaches, die keine professionelle Klientenbetreuung aufbauen wollen'
]

export default function ForWho() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Für Coaches, die Health Coaching professioneller machen wollen</h2>
          <p className="mt-3 text-slate-700">Geeignet für:</p>
          <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-slate-700">
            {suitable.map((s) => <li key={s}>• {s}</li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Nicht geeignet für</h3>
          <ul className="mt-3 text-slate-700">
            {nots.map((n) => <li key={n}>• {n}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
