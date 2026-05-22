import React from 'react'

const faqs = [
  { q: 'Ist Open Health Club schon live?', a: 'Die Plattform befindet sich im Aufbau. Über die Registrierung kannst du dich für Early Access vormerken lassen.' },
  { q: 'Kostet die Registrierung etwas?', a: 'Die Vormerkung ist unverbindlich und kostenlos. Konkrete Konditionen werden vor Start transparent kommuniziert.' },
  { q: 'Muss ich bereits zertifizierter Health Coach sein?', a: 'Nicht zwingend. Wichtig sind Professionalität, Lernbereitschaft, klare Grenzen und ein verantwortungsvoller Umgang mit Gesundheitsthemen.' },
  { q: 'Bekomme ich garantiert Klienten?', a: 'Nein. Die Plattform soll Sichtbarkeit, Kampagnen und Anfragen unterstützen, aber keine garantierten Umsätze versprechen.' },
  { q: 'Geht es um medizinische Beratung?', a: 'Nein. Open Health Club richtet sich an Coaches und ersetzt keine medizinische Diagnostik oder Therapie. Medizinische Grenzen müssen klar respektiert werden.' },
  { q: 'Welche Rolle spielen AI-Lösungen?', a: 'AI kann Coaches bei Recherche, Strukturierung, Vorbereitung, Kommunikation und Wissensmanagement unterstützen. Die fachliche Verantwortung bleibt beim Coach.' },
  { q: 'Welche Tests sind gemeint?', a: 'Perspektivisch können Bluttests, DNA-Tests, Mikrobiomtests und ähnliche datenbasierte Angebote über Partner eingebunden werden – mit Fokus auf Orientierung, Coaching-Kontext und bessere Entscheidungsgrundlagen.' },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-cream-dark">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">FAQ</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">Häufige Fragen</h2>

        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="bg-white rounded-2xl p-6 border-l-4 border-sage shadow-sm">
              <h4 className="font-semibold text-slate-900">{f.q}</h4>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
