// Zentrale Foto-Asset-Spezifikation für die ono-health-Landingpage.
// Vollständige Bildbriefs (Bildbrief, Komposition, Vermeiden): docs/photo-assets.md
// Hero, Peer Circles und Sessions nutzen seit 2026-08-30 echte Fotos (public/photos/,
// als JPEG komprimiert). Founders bleibt bewusst Platzhalter (siehe unten).
export const photoAssets = {
  hero: {
    label: 'PHOTO — HERO',
    filename: 'hero-health-coach.jpg',
    src: '/photos/hero-health-coach.jpg',
    alt: 'Health Coach im ruhigen Gespräch mit einer Klientin an einem Tisch',
    aspect: '4 / 3',
    focal: 'center',
    status: 'eingebaut (echtes Foto, Hero.jsx)',
  },
  peerCircles: {
    label: 'PHOTO — PEER CIRCLES',
    filename: 'peer-circles.jpg',
    src: '/photos/peer-circles.jpg',
    alt: 'Health Coach im moderierten Video-Austausch mit mehreren Peers',
    aspect: '4 / 3',
    focal: 'center',
    status: 'eingebaut (echtes Foto, DayOneSection.jsx)',
  },
  sessions: {
    label: 'PHOTO — ONO SESSIONS',
    filename: 'ono-session.jpg',
    src: '/photos/ono-session.jpg',
    alt: 'Referent in einer ono Session im Austausch mit Teilnehmenden per Video',
    aspect: '4 / 3',
    focal: 'center',
    status: 'eingebaut (echtes Foto, DayOneSection.jsx)',
  },
  founders: {
    label: 'PHOTO — FOUNDERS',
    filename: 'founders.jpg',
    aspect: '4 / 3',
    focal: 'center',
    status: 'bewusst nicht eingebaut — keine verifizierten Founder-Namen/Bios vorhanden (siehe docs/photo-assets.md#4); bei Bedarf jederzeit in MissionFaqSection.jsx nachrüstbar',
  },
}
