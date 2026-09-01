import React from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { useLanguage } from '../context/LanguageContext'

const FORMSPREE_ID = 'meaqqpar'

export default function PartnerContactForm({ hideTitle = false }) {
  const { tr } = useLanguage()
  const f = tr.partnerForm
  const [state, handleSubmit] = useForm(FORMSPREE_ID)

  const inputClass =
    'mt-1 block w-full rounded-btn border border-border bg-paper p-2.5 text-ink placeholder:text-mutedInk focus:outline-none focus:ring-2 focus:ring-ink focus:border-transparent transition'
  const labelClass = 'block font-body text-sm font-medium text-ink'
  const errorClass = 'mt-1 font-body text-sm text-signalClay'

  if (state.succeeded) {
    return (
      <div>
        <h3 className="font-display text-xl text-ink">{f.successTitle}</h3>
        <p className="mt-2 font-body text-mutedInk">{f.successText}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      {!hideTitle && <h3 className="mb-5 font-display text-lg text-ink">{f.h3}</h3>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-name" className={labelClass}>{f.name}</label>
          <input id="partner-name" name="name" required className={inputClass} />
          <ValidationError field="name" errors={state.errors} className={errorClass} />
        </div>
        <div>
          <label htmlFor="partner-company" className={labelClass}>{f.company}</label>
          <input id="partner-company" name="company" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="partner-role" className={labelClass}>{f.role}</label>
          <input id="partner-role" name="role" className={inputClass} />
        </div>
        <div>
          <label htmlFor="partner-email" className={labelClass}>{f.email}</label>
          <input id="partner-email" name="email" type="email" required className={inputClass} />
          <ValidationError field="email" errors={state.errors} className={errorClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-website" className={labelClass}>{f.website}</label>
          <input id="partner-website" name="website" className={inputClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-collaborationType" className={labelClass}>{f.collaborationType}</label>
          <select
            id="partner-collaborationType"
            name="collaborationType"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>{f.collaborationTypePlaceholder}</option>
            {f.collaborationOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-message" className={labelClass}>{f.message}</label>
          <textarea id="partner-message" name="message" rows={2} className={`${inputClass} resize-none`} />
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
