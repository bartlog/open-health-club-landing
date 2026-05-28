import React, { useState } from 'react'
import { useForm } from '@formspree/react'
import { Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const TOTAL_STEPS = 4

export default function FormSection() {
  const { tr } = useLanguage()
  const f = tr.form
  const [state, handleFormspreeSubmit] = useForm('mjgzlkrp')
  const [step, setStep] = useState(1)
  const [wizardData, setWizardData] = useState({
    coachFocus: [],
    diagnosticsStatus: '',
    primaryPainPoint: '',
  })

  function toggleFocus(option) {
    setWizardData((prev) => ({
      ...prev,
      coachFocus: prev.coachFocus.includes(option)
        ? prev.coachFocus.filter((o) => o !== option)
        : [...prev.coachFocus, option],
    }))
  }

  if (state.succeeded) {
    return (
      <section id="form" className="py-24 bg-cream">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-6">
            <Check size={32} className="text-sage-dark" />
          </div>
          <h3 className="font-playfair text-2xl font-semibold text-slate-900">{f.successTitle}</h3>
          <p className="mt-3 text-slate-600">{f.successText}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="form" className="py-24 bg-cream">
      <div className="max-w-2xl mx-auto px-6">
        <p className="text-xs uppercase tracking-widest text-peach font-semibold mb-3">{f.eyebrow}</p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900">{f.h2}</h2>
        <p className="mt-4 text-slate-600">{f.subtitle}</p>

        {/* Progress bar */}
        <div className="mt-10 flex items-center gap-2">
          {f.progress.map((label, i) => {
            const num = i + 1
            const done = step > num
            const active = step === num
            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${done ? 'bg-sage text-white' : active ? 'bg-peach text-white' : 'bg-cream-dark text-slate-400'}`}>
                    {done ? <Check size={14} /> : num}
                  </div>
                  <span className={`text-xs hidden sm:block ${active ? 'text-peach font-medium' : 'text-slate-400'}`}>{label}</span>
                </div>
                {i < TOTAL_STEPS - 1 && (
                  <div className={`flex-1 h-0.5 ${step > num ? 'bg-sage' : 'bg-cream-dark'}`} />
                )}
              </React.Fragment>
            )
          })}
        </div>

        <form onSubmit={handleFormspreeSubmit} className="mt-10">
          {/* Hidden fields carrying all wizard data */}
          <input type="hidden" name="lead_timestamp" value={new Date().toISOString()} />
          <input type="hidden" name="club_brand" value="The Ever Club" />
          <input type="hidden" name="coach_focus" value={wizardData.coachFocus.join(', ')} />
          <input type="hidden" name="diagnostics_status" value={wizardData.diagnosticsStatus} />
          <input type="hidden" name="primary_pain_point" value={wizardData.primaryPainPoint} />

          {/* Step 1: Coaching focus */}
          {step === 1 && (
            <div>
              <p className="font-semibold text-slate-900 mb-2">{f.step1.question}</p>
              <p className="text-sm text-slate-500 mb-5">{f.step1.hint}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {f.step1.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleFocus(opt)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-colors text-left ${wizardData.coachFocus.includes(opt) ? 'bg-peach-light border-peach text-peach-dark' : 'bg-white border-cream-dark text-slate-700 hover:border-peach'}`}
                  >
                    <span className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${wizardData.coachFocus.includes(opt) ? 'bg-peach border-peach' : 'border-slate-300'}`}>
                      {wizardData.coachFocus.includes(opt) && <Check size={12} className="text-white" />}
                    </span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Diagnostics status */}
          {step === 2 && (
            <div>
              <p className="font-semibold text-slate-900 mb-5">{f.step2.question}</p>
              <div className="space-y-3">
                {f.step2.options.map((opt) => (
                  <label key={opt} className={`flex items-center gap-3 px-5 py-4 rounded-xl border cursor-pointer transition-colors ${wizardData.diagnosticsStatus === opt ? 'bg-peach-light border-peach' : 'bg-white border-cream-dark hover:border-peach'}`}>
                    <input
                      type="radio"
                      name="diagnostics_radio"
                      value={opt}
                      checked={wizardData.diagnosticsStatus === opt}
                      onChange={() => setWizardData((p) => ({ ...p, diagnosticsStatus: opt }))}
                      className="accent-peach"
                    />
                    <span className={`text-sm font-medium ${wizardData.diagnosticsStatus === opt ? 'text-peach-dark' : 'text-slate-700'}`}>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Pain point */}
          {step === 3 && (
            <div>
              <p className="font-semibold text-slate-900 mb-5">{f.step3.question}</p>
              <div className="space-y-3">
                {f.step3.options.map((opt) => (
                  <label key={opt} className={`flex items-center gap-3 px-5 py-4 rounded-xl border cursor-pointer transition-colors ${wizardData.primaryPainPoint === opt ? 'bg-peach-light border-peach' : 'bg-white border-cream-dark hover:border-peach'}`}>
                    <input
                      type="radio"
                      name="pain_radio"
                      value={opt}
                      checked={wizardData.primaryPainPoint === opt}
                      onChange={() => setWizardData((p) => ({ ...p, primaryPainPoint: opt }))}
                      className="accent-peach"
                    />
                    <span className={`text-sm font-medium ${wizardData.primaryPainPoint === opt ? 'text-peach-dark' : 'text-slate-700'}`}>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Contact */}
          {step === 4 && (
            <div>
              <p className="font-semibold text-slate-900 mb-5">{f.step4.question}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{f.step4.firstName}</label>
                  <input name="first_name" required className="w-full rounded-xl border border-cream-dark bg-cream p-3 focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{f.step4.lastName}</label>
                  <input name="last_name" required className="w-full rounded-xl border border-cream-dark bg-cream p-3 focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent transition" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">{f.step4.email}</label>
                  <input name="email" type="email" required className="w-full rounded-xl border border-cream-dark bg-cream p-3 focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent transition" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">{f.step4.website}</label>
                  <input name="website" className="w-full rounded-xl border border-cream-dark bg-cream p-3 focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent transition" />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-start gap-2 cursor-pointer text-sm text-slate-700">
                    <input type="checkbox" name="marketing_consent_gdpr" required className="accent-peach mt-0.5 shrink-0" />
                    {f.step4.consent}
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-slate-400">{f.step4.privacy}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="px-6 py-3 border border-slate-300 rounded-full text-slate-700 text-sm font-medium hover:border-peach hover:text-peach transition-colors"
              >
                {f.back}
              </button>
            )}
            {step < TOTAL_STEPS && (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={step === 1 && wizardData.coachFocus.length === 0}
                className="px-7 py-3 bg-peach text-white text-sm font-medium rounded-full hover:bg-peach-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {f.next}
              </button>
            )}
            {step === TOTAL_STEPS && (
              <button
                type="submit"
                disabled={state.submitting}
                className="px-7 py-3 bg-peach text-white text-sm font-medium rounded-full hover:bg-peach-dark transition-colors disabled:opacity-60"
              >
                {state.submitting ? f.submitting : f.submit}
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
