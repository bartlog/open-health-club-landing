// Zentrale Foto-Asset-Spezifikation für die ono-health-Landingpage.
// Vollständige Bildbriefs (Bildbrief, Komposition, Vermeiden): docs/photo-assets.md
// Hero und Peer Circles nutzen echte Fotos (public/photos/, als JPEG komprimiert).
// Sessions-Foto wurde am 2026-08-31 wieder entfernt (wirkte als kleines Thumbnail
// wie ein Fremdkörper) — Datei bleibt ungenutzt auf der Platte. Founders bleibt
// bewusst Platzhalter (siehe unten).
export const photoAssets = {
  hero: {
    label: 'PHOTO — HERO',
    filename: 'hero-peers.jpg',
    src: '/photos/hero-peers.jpg',
    alt: 'Drei Health Coaches im kollegialen Austausch',
    aspect: '4 / 3',
    focal: 'center',
    status: 'eingebaut (echtes Foto, Hero.jsx) — ausgetauscht 2026-08-30',
  },
  peerCircles: {
    label: 'PHOTO — PEER CIRCLES',
    filename: 'peer-circles.jpg',
    src: '/photos/peer-circles.jpg',
    alt: 'Health Coach im moderierten Video-Austausch mit mehreren Peers',
    aspect: '4 / 3',
    focal: 'center',
    status: 'eingebaut (echtes Foto, HowOnoWorksSection.jsx)',
  },
  sessions: {
    label: 'PHOTO — ONO SESSIONS',
    filename: 'sessions-online.jpg',
    src: '/photos/sessions-online.jpg',
    alt: 'Online-Session mit fachlichem Input und gemeinsamem Austausch',
    aspect: '3 / 2',
    focal: 'center',
    status: 'nicht mehr eingebaut (2026-08-31 aus der damaligen DayOneSection.jsx entfernt, seit 2026-08-31 als HowOnoWorksSection.jsx fortgeführt — als kleines Thumbnail wirkte das Foto als Fremdkörper neben Peer Circles; Sessions kommuniziert weiterhin rein über Text). Datei liegt weiter unter public/photos/sessions-online.jpg.',
  },
  founders: {
    label: 'PHOTO — FOUNDERS',
    filename: 'founders.jpg',
    aspect: '4 / 3',
    focal: 'center',
    status: 'wird als Entwicklungs-Platzhalter in TeamSection.jsx gerendert (PhotoPlaceholder ohne src) — keine verifizierten Founder-Namen/Bios vorhanden (siehe docs/photo-assets.md#4); reales Foto ist Launch-Prerequisite.',
  },
}
