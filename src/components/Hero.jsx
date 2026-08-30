import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import BrandMotif from './BrandMotif'
import PhotoPlaceholder from './PhotoPlaceholder'
import { photoAssets } from '../content/photoAssets'

export default function Hero() {
  const { tr } = useLanguage()
  const { eyebrow, h1, subline, primaryCta, secondaryCta, supportingLine } = tr.hero

  return (
    <section id="top" className="relative overflow-hidden bg-bone">
      <div className="relative mx-auto grid max-w-content gap-12 px-6 py-section-loose sm:py-section-loose-lg lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-ink">
            {eyebrow}
          </p>
          <h1 className="font-display text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            {h1}
          </h1>
          <p className="mx-auto mt-6 max-w-reading font-body text-lg leading-relaxed text-mutedInk lg:mx-0 sm:text-xl">
            {subline}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#fuer-coaches"
              className="inline-flex w-full items-center justify-center rounded-btn bg-ink px-7 py-3.5 font-body font-medium text-paper transition-colors hover:bg-mutedInk sm:w-auto"
            >
              {primaryCta}
            </a>
            <a
              href="#warum-ono"
              className="inline-flex w-full items-center justify-center rounded-btn border border-border px-7 py-3.5 font-body font-medium text-ink transition-colors hover:border-ink sm:w-auto"
            >
              {secondaryCta}
            </a>
          </div>

          <p className="mt-6 font-body text-sm text-mutedInk">{supportingLine}</p>
        </div>

        {/* Bildbrief (voll): docs/photo-assets.md#1-hero. Kurzfassung: editoriales,
            authentisches Foto einer/eines Health Coach in ruhiger, moderner Gesprächs-/
            Arbeitssituation, natürliches Licht, europäisches Umfeld, warm & glaubwürdig.
            Keine Yoga-/Fitness-Ästhetik, keine Arztpraxis, kein SaaS-Laptop-Stockfoto,
            kein Handshake-Motiv. Geplanter Dateiname: hero-health-coach.jpg. */}
        <div className="relative lg:translate-y-6">
          <BrandMotif
            size={260}
            strokeWidth={20}
            className="pointer-events-none absolute -bottom-10 -left-10 -z-10 text-signalClay/30"
          />
          <PhotoPlaceholder
            label={photoAssets.hero.label}
            aspect={photoAssets.hero.aspect}
            focal={photoAssets.hero.focal}
            src={photoAssets.hero.src}
            alt={photoAssets.hero.alt}
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
