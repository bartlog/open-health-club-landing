import React from 'react'

export default function Differentiation() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl font-bold">Kein weiteres anonymes Coach-Verzeichnis</h2>
          <p className="mt-3 text-slate-700">Open Health Club soll mehr sein als ein Profil mit Kontaktformular. Die Plattform verbindet Nachfrageaufbau, professionelle Infrastruktur, Partnerangebote, Wissen und Community.</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-xl border">
            <h3 className="font-semibold">Klassisches Coach-Verzeichnis</h3>
            <ul className="mt-2 text-sm text-slate-600">
              <li>Du erstellst ein Profil</li>
              <li>Du hoffst auf Anfragen</li>
              <li>Du kümmerst dich allein um Marketing</li>
              <li>Du nutzt viele einzelne Tools</li>
              <li>Du arbeitest oft isoliert</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-xl border">
            <h3 className="font-semibold">Open Health Club</h3>
            <ul className="mt-2 text-sm text-slate-600">
              <li>Plattformseitige Sichtbarkeit</li>
              <li>Content- und Kampagnenlogik</li>
              <li>Partnerkonditionen und Test-Ökosystem</li>
              <li>Administrative und digitale Infrastruktur</li>
              <li>Kuratierte Community und AI-Unterstützung</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
