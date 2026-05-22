import React, { useState } from 'react'

export default function FormSection() {
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    console.log('EarlyAccess form submitted', data)
    setSubmitted(true)
  }

  const inputClass = 'mt-1 block w-full rounded-xl border border-cream-dark bg-cream p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent transition'
  const labelClass = 'block text-sm font-medium text-slate-700'

  return (
    <section id="form" className="py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">Mitmachen</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">Early Access anfragen</h2>
        <p className="mt-4 text-slate-600">Trage dich ein, um mehr zu erfahren und Teil der ersten Coach-Gruppe zu werden.</p>

        {!submitted ? (
          <form onSubmit={onSubmit} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Vorname</label>
              <input name="firstName" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Nachname</label>
              <input name="lastName" required className={inputClass} />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>E-Mail-Adresse</label>
              <input name="email" type="email" required className={inputClass} />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Website oder Social-Media-Profil</label>
              <input name="website" className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Coaching-Schwerpunkt</label>
              <input name="focus" className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Zertifizierungsstatus</label>
              <select name="status" className={inputClass}>
                <option>zertifiziert</option>
                <option>in Ausbildung</option>
                <option>langjährige Praxis ohne formale Zertifizierung</option>
                <option>anderes</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass + ' mb-2'}>Was interessiert dich besonders?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                {[
                  ['Sichtbarkeit', 'Sichtbarkeit und Anfragen'],
                  ['Tests', 'Testpartner und Sonderkonditionen'],
                  ['AI', 'AI-Tools'],
                  ['Admin', 'Buchung und Rechnungsstellung'],
                  ['Kommunikation', 'Klientenkommunikation'],
                  ['Community', 'Community'],
                ].map(([val, label]) => (
                  <label key={val} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" name="interest" value={val} className="accent-peach rounded" />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Was müsste eine Plattform bieten, damit sie für dich wirklich wertvoll ist?</label>
              <textarea name="message" rows={4} className={inputClass + ' resize-none'}></textarea>
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-sm text-slate-700 cursor-pointer">
                <input type="checkbox" name="consent" required className="accent-peach mt-0.5" />
                Ich möchte Informationen zum Early Access erhalten.
              </label>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs text-slate-400 mb-4">Mit dem Absenden erklärst du dich einverstanden, dass wir dich per E-Mail zum Open Health Club Early Access kontaktieren. Kein Spam. Abmeldung jederzeit möglich.</p>
              <button type="submit" className="inline-flex items-center px-8 py-3.5 bg-peach text-white font-medium rounded-full hover:bg-peach-dark transition-colors">
                Early Access anfragen
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-10 p-8 bg-sage-light rounded-2xl">
            <h3 className="font-playfair text-xl font-semibold text-slate-900">Danke — wir haben deine Anfrage erhalten.</h3>
            <p className="mt-2 text-slate-600">Wir melden uns per E-Mail mit Neuigkeiten zum Early Access.</p>
          </div>
        )}
      </div>
    </section>
  )
}
