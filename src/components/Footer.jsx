import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-cream-dark bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-start gap-6">
        <div>
          <img src="/OHC Logo.png" alt="Open Health Club" className="h-8 w-auto mb-3" />
          <p className="text-sm text-slate-500 max-w-xs">Plattform für Health Coaches — Sichtbarkeit, Tools und Community.</p>
        </div>

        <div className="text-sm text-slate-500">
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-peach transition-colors">Impressum</a></li>
            <li><a href="#" className="hover:text-peach transition-colors">Datenschutz</a></li>
            <li><a href="#" className="hover:text-peach transition-colors">Kontakt</a></li>
          </ul>
        </div>

        <p className="text-xs text-slate-400 max-w-xs">
          Open Health Club ersetzt keine medizinische Beratung, Diagnostik oder Therapie.
        </p>
      </div>
    </footer>
  )
}
