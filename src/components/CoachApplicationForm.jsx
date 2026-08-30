import React from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { useLanguage } from '../context/LanguageContext'

const FORMSPREE_ID = 'mzebbkea'

export default function CoachApplicationForm() {
  const { tr } = useLanguage()
  const f = tr.coachForm
  const [state, handleSubmit] = useForm(FORMSPREE_ID)

  const inputClass =
    'mt-1 block w-full rounded-btn border border-border bg-bone p-3 text-ink placeholder:text-mutedInk focus:outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition'
  const labelClass = 'block font-body text-sm font-medium text-ink'
  const errorClass = 'mt-1 font-body text-sm text-signalClay'

  if (state.succeeded) {
    return (
      <div className="rounded-card border border-border bg-paper p-8">
        <h3 className="font-display text-xl text-ink">{f.successTitle}</h3>
        <p className="mt-2 font-body text-mutedInk">{f.successText}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-card border border-border bg-paper p-6">
      <h3 className="font-display text-lg text-ink">{f.h3}</h3>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          <select id="coach-workingWithClients" name="workingWithClients" className={inputClass}>
            {f.workingWithClientsOptions.map((opt) => (
              <option key={opt}>{opt}</option>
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
