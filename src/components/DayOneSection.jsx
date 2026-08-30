import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import PhotoPlaceholder from './PhotoPlaceholder'
import BrandMotif from './BrandMotif'
import { photoAssets } from '../content/photoAssets'

export default function DayOneSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, netzwerk, peerCircles, sessions } = tr.dayOne

  return (
    <section id="fuer-coaches" className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
        <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>

        {/* ono Netzwerk — knapper Text-Einstieg, bewusst kein Card-Format (siehe Plan.md/I) */}
        <div className="mt-8 max-w-reading border-l-2 border-border pl-6">
          <p className="font-display text-lg text-ink">{netzwerk.title}</p>
          <p className="mt-1.5 font-body text-mutedInk">{netzwerk.description}</p>
        </div>

        {/* ono Peer Circles — dominanter visueller Moment des Day-1-Bereichs: asymmetrische
            Komposition (Text ~43% / Visual ~57%), kein Card-in-Card, kein 50/50-Feature-Row
            (siehe Plan.md/I). Reales Foto seit 2026-08-30: moderierter Video-Austausch
            (weicht vom ursprünglichen In-Person-Bildbrief docs/photo-assets.md#2 ab). */}
        <div className="relative z-0 mt-14">
          <BrandMotif
            size={200}
            strokeWidth={14}
            className="pointer-events-none absolute left-[42%] top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 text-signalClay/10 lg:block"
          />
          <div className="grid gap-10 lg:grid-cols-7 lg:items-center lg:gap-12">
            <div className="lg:col-span-3">
              <h3 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{peerCircles.title}</h3>
              <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">
                {peerCircles.description}
              </p>
              <p className="mt-6 font-body text-sm text-ink">{peerCircles.attributes.join(' · ')}</p>
            </div>
            <PhotoPlaceholder
              label={photoAssets.peerCircles.label}
              aspect={photoAssets.peerCircles.aspect}
              focal={photoAssets.peerCircles.focal}
              src={photoAssets.peerCircles.src}
              alt={photoAssets.peerCircles.alt}
              className="w-full lg:col-span-4 lg:translate-y-4"
            />
          </div>
        </div>

        {/* ono Sessions — sichtbar sekundär: kompakt, an Peer Circles angeschlossen,
            keine gleichwertige Hero-Card (siehe Plan.md/I). */}
        {/* Bildbrief (voll): docs/photo-assets.md#3-ono-sessions--professional-development.
            Kurzfassung: kleine Session/Workshop, ein Impuls + Austausch, moderner ruhiger
            Raum, natürliches Licht. Geplanter Dateiname: ono-session.jpg. */}
        <div className="mt-10 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:gap-6 lg:mt-16">
          <PhotoPlaceholder
            label={photoAssets.sessions.label}
            aspect={photoAssets.sessions.aspect}
            focal={photoAssets.sessions.focal}
            src={photoAssets.sessions.src}
            alt={photoAssets.sessions.alt}
            className="w-28 shrink-0 sm:w-36"
          />
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-mutedInk">
              {sessions.title}
            </p>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink">{sessions.description}</p>
            <p className="mt-2 font-display text-base text-ink">{sessions.formatPrinciple}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
