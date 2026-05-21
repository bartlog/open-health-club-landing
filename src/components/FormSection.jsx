import React, { useState } from 'react'

export default function FormSection() {
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    console.log('EarlyAccess form submitted', data)
    setSubmitted(true)
  }

  return (
    <section id="form" className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-bold">Early Access anfragen</h2>
        <p className="mt-3 text-slate-700">Trage dich ein, um mehr zu erfahren und Teil der ersten Coach-Gruppe zu werden.</p>

        {!submitted ? (
          <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Vorname</label>
              <input name="firstName" required className="mt-1 block w-full rounded-md border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium">Nachname</label>
              <input name="lastName" required className="mt-1 block w-full rounded-md border p-2" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">E-Mail-Adresse</label>
              <input name="email" type="email" required className="mt-1 block w-full rounded-md border p-2" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Website oder Social-Media-Profil</label>
              <input name="website" className="mt-1 block w-full rounded-md border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium">Coaching-Schwerpunkt</label>
              <input name="focus" className="mt-1 block w-full rounded-md border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium">Zertifizierungsstatus</label>
              <select name="status" className="mt-1 block w-full rounded-md border p-2">
                <option>zertifiziert</option>
                <option>in Ausbildung</option>
                <option>langjährige Praxis ohne formale Zertifizierung</option>
                <option>anderes</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Was interessiert dich besonders?</label>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <label><input type="checkbox" name="interest" value="Sichtbarkeit" /> Sichtbarkeit und Anfragen</label>
                <label><input type="checkbox" name="interest" value="Tests" /> Testpartner und Sonderkonditionen</label>
                <label><input type="checkbox" name="interest" value="AI" /> AI-Tools</label>
                <label><input type="checkbox" name="interest" value="Admin" /> Buchung und Rechnungsstellung</label>
                <label><input type="checkbox" name="interest" value="Kommunikation" /> Klientenkommunikation und Datenaustausch</label>
                <label><input type="checkbox" name="interest" value="Community" /> Community</label>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Was müsste eine Plattform bieten, damit sie für dich wirklich wertvoll ist?</label>
              <textarea name="message" rows={4} className="mt-1 block w-full rounded-md border p-2"></textarea>
            </div>

            <div className="sm:col-span-2 flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="consent" required /> Ich möchte Informationen zum Early Access erhalten.</label>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs text-slate-500">Mit dem Absenden erklärst du dich einverstanden, dass wir dich per E-Mail zum Open Health Club Early Access kontaktieren. Kein Spam. Abmeldung jederzeit möglich.</p>
              <button type="submit" className="mt-3 inline-flex items-center px-5 py-3 bg-emerald-600 text-white rounded-md">Early Access anfragen</button>
            </div>
          </form>
        ) : (
          <div className="mt-6 p-6 bg-emerald-50 rounded-lg">
            <h3 className="font-semibold">Danke — wir haben deine Anfrage erhalten.</h3>
            <p className="mt-2 text-slate-700">Wir melden uns per E-Mail mit Neuigkeiten zum Early Access.</p>
          </div>
        )}
      </div>
    </section>
  )
}
