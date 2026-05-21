import React from 'react'

const pains = [
  'Sichtbarkeit aufzubauen kostet Zeit und Geld',
  'Klienten gewinnen ist oft unplanbar',
  'Buchung, Rechnungen und Kommunikation laufen über zu viele Tools',
  'Bluttests, DNA-Tests oder Mikrobiomtests sind schwer sinnvoll einzubinden',
  'Wissen ist fragmentiert und schwer aktuell zu halten',
  'Viele Coaches arbeiten allein statt in einem starken Netzwerk'
]

export default function Problem() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold">Health Coaching braucht mehr als gute Expertise</h2>
        <p className="mt-3 text-slate-700 max-w-2xl">Viele Health Coaches haben fundiertes Wissen und echte Motivation – aber zu wenig Zeit, Reichweite oder Infrastruktur, um daraus ein stabiles, professionelles Angebot zu machen.</p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pains.map((p) => (
            <div key={p} className="rounded-xl p-5 bg-white border border-slate-100 shadow-sm">
              <p className="text-slate-800">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
