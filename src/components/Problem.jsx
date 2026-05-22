import React from 'react'

const pains = [
  { num: '01', text: 'Sichtbarkeit aufzubauen kostet Zeit und Geld' },
  { num: '02', text: 'Klienten gewinnen ist oft unplanbar' },
  { num: '03', text: 'Buchung, Rechnungen und Kommunikation laufen über zu viele Tools' },
  { num: '04', text: 'Bluttests, DNA-Tests oder Mikrobiomtests sind schwer sinnvoll einzubinden' },
  { num: '05', text: 'Wissen ist fragmentiert und schwer aktuell zu halten' },
  { num: '06', text: 'Viele Coaches arbeiten allein statt in einem starken Netzwerk' },
]

export default function Problem() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">Die Herausforderung</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-2xl">
          Health Coaching braucht mehr als gute Expertise
        </h2>
        <p className="mt-4 text-slate-600 max-w-2xl">
          Viele Health Coaches haben fundiertes Wissen und echte Motivation – aber zu wenig Zeit, Reichweite oder Infrastruktur, um daraus ein stabiles, professionelles Angebot zu machen.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pains.map((p) => (
            <div key={p.num} className="rounded-2xl p-6 bg-white border-l-4 border-peach shadow-sm">
              <span className="text-xs font-semibold text-peach tracking-widest">{p.num}</span>
              <p className="mt-2 text-slate-800 font-medium leading-snug">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
