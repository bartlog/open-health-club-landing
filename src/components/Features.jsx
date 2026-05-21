import React from 'react'
import { Megaphone, Flask, Brain, Calendar, MessageCircle, Users } from 'lucide-react'

const features = [
  { title: 'Sichtbarkeit & Anfragen', text: 'Social-Media-Kampagnen, Content Marketing und Plattform-Sichtbarkeit sollen dir helfen, von passenden Klienten gefunden zu werden – ohne dass du alles allein aufbauen musst.', icon: <Megaphone size={20} /> },
  { title: 'Vorteile bei Bluttests, DNA-Tests & Mikrobiomtests', text: 'Profitiere perspektivisch von günstigen Konditionen, Partnerangeboten und speziellen Features rund um Labortests, genetische Analysen und Mikrobiomtests – damit du dateninformierter arbeiten kannst.', icon: <Flask size={20} /> },
  { title: 'Kuratiertes Wissen & AI-Lösungen', text: 'Erhalte Zugang zu kuratiertem Wissen, strukturierten Ressourcen und AI-gestützten Lösungen, die dich bei Recherche, Vorbereitung, Klientenkommunikation und Angebotsentwicklung unterstützen können.', icon: <Brain size={20} /> },
  { title: 'Administrative Lösungen', text: 'Buchung, Rechnungsstellung, Angebotsverwaltung und organisatorische Abläufe sollen einfacher werden – damit weniger Zeit in Administration und mehr Zeit in wirksames Coaching fließt.', icon: <Calendar size={20} /> },
  { title: 'Kommunikation & Datenaustausch', text: 'Kommuniziere strukturiert mit deinen Klienten, teile relevante Informationen und begleite Fortschritte in einem professionellen digitalen Rahmen.', icon: <MessageCircle size={20} /> },
  { title: 'Health Coach Community', text: 'Lerne von anderen Coaches, tausche Erfahrungen aus, unterstütze dich gegenseitig und entwickle gemeinsam bessere Wege für gesunde, informierte und handlungsfähige Klienten.', icon: <Users size={20} /> }
]

export default function Features() {
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold">Features</h2>
        <p className="mt-3 text-slate-700 max-w-3xl">Die wichtigsten Funktionen und Vorteile auf einen Blick.</p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl p-6 bg-white border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600">{f.icon}</div>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm">{f.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
