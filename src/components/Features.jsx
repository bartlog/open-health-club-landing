import React from 'react'
import { Megaphone, TestTube, Brain, Calendar, MessageCircle, Users } from 'lucide-react'

const features = [
  { title: 'Sichtbarkeit & Anfragen', text: 'Social-Media-Kampagnen, Content Marketing und Plattform-Sichtbarkeit helfen dir, von passenden Klienten gefunden zu werden – ohne alles allein aufbauen zu müssen.', icon: Megaphone, color: 'peach' },
  { title: 'Bluttests, DNA-Tests & Mikrobiomtests', text: 'Günstige Partnerkonditionen und spezielle Features rund um Labortests, genetische Analysen und Mikrobiomtests – damit du dateninformierter arbeiten kannst.', icon: TestTube, color: 'sage' },
  { title: 'Kuratiertes Wissen & AI', text: 'Zugang zu kuratierten Ressourcen und AI-gestützten Lösungen für Recherche, Vorbereitung, Klientenkommunikation und Angebotsentwicklung.', icon: Brain, color: 'peach' },
  { title: 'Administrative Lösungen', text: 'Buchung, Rechnungsstellung und Angebotsverwaltung einfacher gestalten – damit mehr Zeit in wirksames Coaching fließt.', icon: Calendar, color: 'sage' },
  { title: 'Kommunikation & Datenaustausch', text: 'Strukturierte Klientenkommunikation, relevante Informationen teilen und Fortschritte begleiten – in einem professionellen digitalen Rahmen.', icon: MessageCircle, color: 'peach' },
  { title: 'Health Coach Community', text: 'Von anderen Coaches lernen, Erfahrungen austauschen und gemeinsam bessere Wege für gesunde, informierte Klienten entwickeln.', icon: Users, color: 'sage' },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">Was dich erwartet</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">Features auf einen Blick</h2>
        <p className="mt-4 text-slate-600 max-w-2xl">Die wichtigsten Funktionen und Vorteile der Plattform.</p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon
            const isPeach = f.color === 'peach'
            return (
              <div key={f.title} className="rounded-2xl p-7 bg-white shadow-sm border border-cream-dark flex flex-col gap-5">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isPeach ? 'bg-peach-light text-peach-dark' : 'bg-sage-light text-sage-dark'}`}>
                  <Icon size={32} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">{f.title}</h3>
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
