import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import PhotoPlaceholder from './PhotoPlaceholder'
import { photoAssets } from '../content/photoAssets'

// Entwicklungs-Platzhalter (Plan L, Entscheidung 9): kein Development-Blocker mehr,
// aber ausdrücklich keine erfundenen Personen/Bios. Gestrichelte Umrandung, kursiver
// Text und der signalClay-farbene Hinweis am Ende machen den Platzhalter-Status
// unmissverständlich sichtbar. Reale Founder-Inhalte sind Launch-Prerequisite.
export default function TeamSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, purpose, members, placeholderNote } = tr.team

  return (
    <section id="team" className="bg-bone py-section-tight sm:py-section-tight-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
        <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{purpose}</p>

        <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, i) => (
            <div key={i} className="rounded-card border border-dashed border-border p-5">
              <PhotoPlaceholder
                label={photoAssets.founders.label}
                aspect={photoAssets.founders.aspect}
                focal={photoAssets.founders.focal}
                className="w-full"
              />
              <p className="mt-4 font-display text-lg italic text-mutedInk">{member.name}</p>
              <p className="font-body text-sm italic text-mutedInk">{member.role}</p>
              <p className="mt-2 font-body text-sm italic text-mutedInk">{member.bio}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-body text-xs font-semibold uppercase tracking-widest text-signalClay">
          {placeholderNote}
        </p>
      </div>
    </section>
  )
}
