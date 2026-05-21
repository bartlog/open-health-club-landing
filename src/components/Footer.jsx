import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <div className="font-semibold">Open Health Club</div>
          <div className="text-sm text-slate-600 mt-1">Plattform für Health Coaches, Sichtbarkeit, Tools und Community.</div>
        </div>

        <div className="text-sm text-slate-600">
          <ul className="space-y-2">
            <li><a href="#">Impressum</a></li>
            <li><a href="#">Datenschutz</a></li>
            <li><a href="#">Kontakt</a></li>
          </ul>
        </div>

        <div className="text-xs text-slate-500">Open Health Club ersetzt keine medizinische Beratung, Diagnostik oder Therapie.</div>
      </div>
    </footer>
  )
}
