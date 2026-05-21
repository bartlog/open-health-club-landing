import React from 'react'

export default function EarlyAccess() {
  return (
    <section id="early" className="py-16 bg-emerald-50">
      <div className="max-w-6xl mx-auto px-6 text-center py-12 rounded-xl">
        <h2 className="text-2xl font-bold">Werde Teil der ersten Coach-Gruppe</h2>
        <p className="mt-3 text-slate-700 max-w-2xl mx-auto">Open Health Club befindet sich im Aufbau. Gesucht werden Coaches, die früh dabei sein möchten, Feedback geben und die Plattform mitprägen wollen.</p>

        <div className="mt-6 flex justify-center gap-3">
          <a href="#form" className="inline-flex items-center px-5 py-3 bg-emerald-600 text-white rounded-md shadow-sm hover:bg-emerald-700">Jetzt als Coach vormerken lassen</a>
        </div>
      </div>
    </section>
  )
}
