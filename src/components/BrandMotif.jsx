import React from 'react'

// Dekoratives Echo der offenen Kreisform aus dem Logo (SSOT §50) — reines SVG,
// kein Nachbau des Logos selbst. Farbe via currentColor (über className steuerbar).
export default function BrandMotif({ size = 480, strokeWidth = 28, gapRatio = 0.22, className = '' }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const gap = circumference * gapRatio

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${circumference - gap} ${gap}`}
        strokeDashoffset={gap / 2}
      />
    </svg>
  )
}
