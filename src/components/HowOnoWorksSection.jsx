import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import PhotoPlaceholder from './PhotoPlaceholder'
import BrandMotif from './BrandMotif'
import { photoAssets } from '../content/photoAssets'

export default function HowOnoWorksSection() {
  const { tr } = useLanguage()
  const { eyebrow, h2, intro, netzwerk, peerCircles, sessions } = tr.howItWorks

  return (
    <section id="so-funktioniert-ono" className="bg-bone py-section sm:py-section-lg">
      <div className="mx-auto max-w-content px-6">
        <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">{h2}</h2>
        <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">{intro}</p>

        {/* ono Netzwerk — ruhiger Intro-Layer */}
        <div className="mt-4 max-w-reading">
          <p className="font-body text-lg leading-relaxed text-mutedInk">
            <span className="font-display text-ink">{netzwerk.title}</span> — {netzwerk.description}
          </p>
          <p className="mt-2 font-body text-sm text-mutedInk">{netzwerk.attributes.join(' · ')}</p>
        </div>

        {/* ono Peer Circles — Text jetzt dominant (~58%), Bild unterstützend (~42%): bewusste
            Umkehr der zuvor verstärkten Bild-Dominanz (Plan H, Entscheidung 10, 2026-08-31). */}
        <div className="relative z-0 mt-14">
          <BrandMotif
            size={200}
            strokeWidth={14}
            className="pointer-events-none absolute left-[42%] top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 text-signalClay/10 lg:block"
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{peerCircles.title}</h3>
              <p className="mt-5 max-w-reading font-body text-lg leading-relaxed text-mutedInk">
                {peerCircles.description}
              </p>
              <p className="mt-4 font-body text-sm text-mutedInk">{peerCircles.example}</p>
              <p className="font-body text-sm font-medium text-ink">{peerCircles.attributes.join(' · ')}</p>
            </div>
            <div className="lg:col-span-5">
              <PhotoPlaceholder
                label={photoAssets.peerCircles.label}
                aspect={photoAssets.peerCircles.aspect}
                focal={photoAssets.peerCircles.focal}
                src={photoAssets.peerCircles.src}
                alt={photoAssets.peerCircles.alt}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* ono Sessions — sichtbar sekundär */}
        <div className="mt-10 max-w-reading border-t border-border pt-10 pb-3 lg:mt-16">
          <p className="font-body text-sm font-semibold uppercase tracking-widest text-mutedInk">
            {sessions.title}
          </p>
          <p className="mt-2 font-body text-base leading-relaxed text-mutedInk">{sessions.description}</p>
          <p className="mt-2 font-body text-sm text-mutedInk">{sessions.attributes.join(' · ')}</p>
          <p className="mt-2 font-display text-base text-mutedInk">{sessions.formatPrinciple}</p>
        </div>
      </div>
    </section>
  )
}
