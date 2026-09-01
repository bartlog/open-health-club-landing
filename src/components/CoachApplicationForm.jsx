import React, { useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { useLanguage } from '../context/LanguageContext'

const FORMSPREE_ID = 'mzebbkea'

export default function CoachApplicationForm() {
  const { tr } = useLanguage()
  const f = tr.coachForm
  const [state, handleSubmit] = useForm(FORMSPREE_ID)
  const [existingSpend, setExistingSpend] = useState([])
  const [spendError, setSpendError] = useState(false)

  const inputClass =
    'mt-1.5 block w-full rounded-btn border border-border bg-bone p-3.5 text-ink placeholder:text-mutedInk focus:outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition'
  const labelClass = 'block font-body text-sm font-medium text-ink'
  const errorClass = 'mt-1 font-body text-sm text-signalClay'

  // Existing-Spend-Exklusivitätsregel (Plan M, Entscheidung 5): "aktuell nichts davon"
  // schließt alle anderen Kategorien aus und umgekehrt.
  function toggleSpend(option) {
    setSpendError(false)
    setExistingSpend((prev) => {
      if (option === f.existingSpendNone) {
        return prev.includes(option) ? [] : [f.existingSpendNone]
      }
      const withoutNone = prev.filter((o) => o !== f.existingSpendNone)
      return withoutNone.includes(option)
        ? withoutNone.filter((o) => o !== option)
        : [...withoutNone, option]
    })
  }

  function onSubmit(e) {
    if (existingSpend.length === 0) {
      e.preventDefault()
      setSpendError(true)
      return
    }
    handleSubmit(e)
  }

  if (state.succeeded) {
    return (
      <div className="rounded-card border border-border bg-paper p-6 sm:p-8">
        <h3 className="font-display text-xl text-ink">{f.successTitle}</h3>
        <p className="mt-2 font-body text-mutedInk">{f.successText}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-card border border-border bg-paper p-6 sm:p-8">
      <h3 className="font-display text-xl text-ink">{f.h3}</h3>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="coach-name" className={labelClass}>{f.name}</label>
          <input id="coach-name" name="name" required className={inputClass} />
          <ValidationError field="name" errors={state.errors} className={errorClass} />
        </div>
        <div>
          <label htmlFor="coach-email" className={labelClass}>{f.email}</label>
          <input id="coach-email" name="email" type="email" required className={inputClass} />
          <ValidationError field="email" errors={state.errors} className={errorClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="coach-website" className={labelClass}>{f.website}</label>
          <input id="coach-website" name="website" className={inputClass} />
        </div>

        <div>
          <label htmlFor="coach-focus" className={labelClass}>{f.focus}</label>
          <input id="coach-focus" name="focus" className={inputClass} />
        </div>
        <div>
          <label htmlFor="coach-workingWithClients" className={labelClass}>{f.workingWithClients}</label>
          <select
            id="coach-workingWithClients"
            name="workingWithClients"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>{f.workingWithClientsPlaceholder}</option>
            {f.workingWithClientsOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="coach-challenge" className={labelClass}>{f.challenge}</label>
          <textarea id="coach-challenge" name="challenge" rows={2} className={`${inputClass} resize-none`} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="coach-lookingFor" className={labelClass}>{f.lookingFor}</label>
          <textarea id="coach-lookingFor" name="lookingFor" rows={2} className={`${inputClass} resize-none`} />
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>{f.existingSpendLabel}</span>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {f.existingSpendOptions.map((opt) => (
              <label key={opt} className="flex items-start gap-2 font-body text-sm text-ink">
                <input
                  type="checkbox"
                  name="existingSpend[]"
                  value={opt}
                  checked={existingSpend.includes(opt)}
                  onChange={() => toggleSpend(opt)}
                  className="mt-0.5 accent-ink"
                />
                {opt}
              </label>
            ))}
            <label className="flex items-start gap-2 font-body text-sm text-ink">
              <input
                type="checkbox"
                name="existingSpend[]"
                value={f.existingSpendNone}
                checked={existingSpend.includes(f.existingSpendNone)}
                onChange={() => toggleSpend(f.existingSpendNone)}
                className="mt-0.5 accent-ink"
              />
              {f.existingSpendNone}
            </label>
          </div>
          {spendError && <p className={errorClass}>{f.existingSpendError}</p>}
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>{f.paymentWillingnessLabel}</span>
          <div className="mt-2 flex flex-col gap-2">
            {f.paymentWillingnessOptions.map((opt, i) => (
              <label key={opt} className="flex items-start gap-2 font-body text-sm text-ink">
                <input
                  type="radio"
                  name="paymentWillingness"
                  value={opt}
                  required={i === 0}
                  className="mt-0.5 accent-ink"
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2 font-body text-sm text-ink">
            <input type="checkbox" name="consent" required className="mt-0.5 accent-ink" />
            {f.consent}
          </label>
        </div>

        <div className="sm:col-span-2">
          <ValidationError errors={state.errors} className={errorClass} />
          <button
            type="submit"
            disabled={state.submitting}
            className="inline-flex items-center rounded-btn bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors hover:bg-mutedInk disabled:opacity-60"
          >
            {state.submitting ? f.submitting : f.submit}
          </button>
        </div>
      </div>
    </form>
  )
}
