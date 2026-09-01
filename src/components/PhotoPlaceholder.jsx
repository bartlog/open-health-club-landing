import React from 'react'
import BrandMotif from './BrandMotif'

/**
 * Foto-Platzhalter mit fixem Seitenverhältnis (verhindert Layout Shift beim späteren
 * Bildtausch). Ohne `src` rendert er einen bewusst gestalteten, editorialen Platzhalter
 * (Paper-Fläche + dezentes Brand-Motif als Textur, kein Wireframe-Look). Sobald ein
 * echtes Foto vorliegt, reicht `src` (+ `alt`) — Layout/Aspect-Ratio/object-fit bleiben
 * unverändert.
 */
export default function PhotoPlaceholder({
  label,
  aspect = '4 / 3',
  focal = 'center',
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}) {
  if (src) {
    return (
      <div className={`overflow-hidden rounded-media ${className}`} style={{ aspectRatio: aspect }}>
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: focal }}
          loading={loading}
          decoding={decoding}
          fetchpriority={fetchPriority}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-media bg-paper ${className}`}
      style={{ aspectRatio: aspect }}
      role="img"
      aria-label={`Foto-Platzhalter: ${label}`}
    >
      <BrandMotif
        size={320}
        strokeWidth={16}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-border/70"
      />
      <span className="relative font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-mutedInk">
        {label}
      </span>
    </div>
  )
}
