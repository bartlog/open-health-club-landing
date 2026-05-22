import React from 'react'
import { X, Check } from 'lucide-react'

const versus = [
  { label: 'Profil erstellen', theirs: 'Du erstellst ein Profil', ours: 'Plattformseitige Sichtbarkeit' },
  { label: 'Klienten', theirs: 'Du hoffst auf Anfragen', ours: 'Content- und Kampagnenlogik' },
  { label: 'Marketing', theirs: 'Du kümmerst dich allein', ours: 'Partnerkonditionen & Test-Ökosystem' },
  { label: 'Tools', theirs: 'Viele einzelne Tools', ours: 'Administrative Infrastruktur' },
  { label: 'Netzwerk', theirs: 'Oft isoliert', ours: 'Kuratierte Community & AI' },
]

export default function Differentiation() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">Der Unterschied</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 max-w-xl">
          Kein weiteres anonymes Coach-Verzeichnis
        </h2>
        <p className="mt-4 text-slate-600 max-w-2xl">
          Open Health Club verbindet Nachfrageaufbau, professionelle Infrastruktur, Partnerangebote, Wissen und Community.
        </p>

        <div className="mt-12 rounded-2xl overflow-hidden border border-cream-dark shadow-sm">
          <div className="grid grid-cols-3 bg-cream-dark text-xs uppercase tracking-widest font-semibold text-slate-500 px-6 py-3">
            <span></span>
            <span className="text-center">Klassisches Verzeichnis</span>
            <span className="text-center text-sage-dark">Open Health Club</span>
          </div>
          {versus.map((row, i) => (
            <div key={row.label} className={`grid grid-cols-3 px-6 py-4 items-center gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-cream'}`}>
              <span className="text-sm font-medium text-slate-700">{row.label}</span>
              <div className="flex items-center gap-2 justify-center">
                <X size={16} className="text-slate-400 shrink-0" />
                <span className="text-sm text-slate-500 text-center">{row.theirs}</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Check size={16} className="text-sage-dark shrink-0" />
                <span className="text-sm text-slate-700 font-medium text-center">{row.ours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
