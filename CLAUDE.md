# ono health Landing Page — Claude Instructions

## Projekt
Landing Page für **ono health** (Kurzform `ono`) — das professionelle Netzwerk für Health Coaches, sekundäre Zielgruppe Partner. Verbindliche fachliche Grundlage: `ono_health_single_source_of_truth.md` (Projekt-Root). Technischer Umsetzungsplan: `Plan.md` (Projekt-Root, Paket 6A). **Live auf `openhealthclub.com`** (Vercel-Deployment, Stand 2026-08-28; endgültige Domain-Entscheidung steht noch aus, siehe `Plan.md`/U).

**Status: Phase A–H abgeschlossen, live deployed, launch-bereit (DE).** Vollständige Homepage von Header bis Footer gebaut, alle Nav-Anchors haben ein reales Ziel. **Beide Formulare (Coach-Bewerbung, Partner-Kontakt) sind an echte Formspree-Endpoints angebunden** (`mzebbkea` / `meaqqpar`). **Impressum + Datenschutzerklärung (DE) mit realen Angaben befüllt** (`legal.impressumContent`/`legal.datenschutzContent` in `src/i18n/de.js`) — Formspree und Vercel als Auftragsverarbeiter benannt, siehe `docs/datenschutz-relevante-tools.md`. Kein offener Pflichtpunkt mehr für den DE-Betrieb. **Echte Fotos für Hero, Peer Circles und Sessions seit 2026-08-30 eingebaut** (`public/photos/`, als JPEG komprimiert; Registry: `src/content/photoAssets.js`). Optional noch offen: Founders-Foto (weiterhin bewusst Platzhalter, siehe `docs/photo-assets.md`#4), EN-Übersetzung der Legal-Texte (nicht live), finale Domain-Bestätigung. Frühere Rebrand-Versuche (Open Health Club → "The Ever Club" → unfertiger "ono"-Pivot) sind Legacy; unfertige Vorarbeiten liegen (git-ignored) in `_archive/ono-pivot-2026-06/` und in `docs/archive/`.

## Stack
- **Vite 5** + **React 18** + **Tailwind CSS 3** + **Lucide React**
- Deployment: **Vercel** (`vercel --prod`)
- Sprache: Deutsch live (UI-Text auf Deutsch); EN-Struktur technisch vollständig mitgepflegt, aber nicht veröffentlicht (kein Sprachumschalter, siehe `Plan.md`/F)

## Befehle
```
npm run dev        # Dev-Server auf Port 5173
npm run build      # Build nach dist/
npx vercel --prod  # Deploy zu Vercel (vercel ist nicht im PATH → immer npx nutzen)
```

## Seitenstruktur (App.jsx)
Skip-Link → Header → Hero → RealitySection → ValueArchitecture → DayOneSection → PrinciplesSection → FutureSection → FoundingMembersSection (inkl. CoachApplicationForm) → PartnerSection (inkl. PartnerContactForm) → MissionFaqSection → Footer (inkl. LegalModal)

Entspricht 1:1 der SSOT-Homepage-Struktur (§40) und `Plan.md`/H. Jede Section ist eine eigene Komponente in `src/components/`.

## i18n
`LanguageProvider` (`src/context/LanguageContext.jsx`) ist in `main.jsx` gemounted, fest auf `'de'`. Texte kommen aus `src/i18n/de.js` / `en.js` — vollständige Struktur: `nav`, `hero`, `reality`, `valueArchitecture`, `dayOne`, `principles`, `future`, `founding`, `coachForm`, `partner`, `partnerForm`, `mission`, `faq`, `footer`, `legal`. Neue Komponenten sollten `useLanguage()` nutzen statt hartkodierter Strings.

---

## Design-System (SSOT-basiert, seit Phase A / 2026-08-28)

**Quelle:** `ono_health_single_source_of_truth.md` + `Plan.md` (Paket 6A). Die folgenden Tokens in `tailwind.config.cjs` ersetzen vollständig die alte Peach/Sage/Cream-Palette und die Playfair/DM-Sans-Fonttokens — bewusst kein Merge mit dem Altbestand.

### Farben (`theme.extend.colors`)
| Token | Hex | Rolle |
|---|---|---|
| `ink` | `#18221E` | Primary Text, Headlines, Nav, Primary CTA, dunkle Flächen |
| `bone` | `#F3EFE6` | Warmer Hauptbackground, Editorial Sections |
| `paper` | `#FCFAF5` | Cards, Formulare, helle Content-Flächen |
| `mutedInk` | `#5E6661` | Sekundärer Text, Metadaten (offiziell angepasst am 2026-08-28, ersetzt `#68716C` — siehe unten) |
| `border` | `#DAD8D0` | Hairlines, Divider, Card-/Form-Borders |
| `signalClay` | `#C66F4E` | Warmer Akzent — sparsam einsetzen |
| `researchBlue` | `#91AEB7` | Evidence/Research-Akzent — **nicht** als Fließtextfarbe (AA-Kontrastrisiko) |

**Kontrast-Fix offiziell übernommen (2026-08-28):** `mutedInk` wurde in der SSOT von `#68716C` auf `#5E6661` geändert (Sol-Entscheidung, „Option B"). Grund: der alte Wert erreichte auf `bone` nur 4,39:1 (AA-Grenzwert: 4,5:1), der neue Wert 5,16:1 auf `bone` / 5,67:1 auf `paper` — sicherer Abstand, gleicher Farbcharakter. **Verbindliche Regel:** `mutedInk` ist die Standardfarbe für sekundäre Texte/Metadaten auf `bone` UND `paper`. `text-ink` mit reduzierter Opacity (z. B. `text-ink/70`) ist **keine** reguläre Ersatzlösung für Textfarben mehr — alle Vorkommen wurden in Phase C/D auf `text-mutedInk` umgestellt. `signalClay` auf `bone`/`paper` liegt weiterhin bei 3,16–3,48:1 — reicht nur für großformatige/dekorative Nutzung, nicht für Fließtext oder kleine Labels.

### Typografie (`theme.extend.fontFamily`)
- `font-display` — Instrument Serif (Headlines), Fallback `Georgia, serif`
- `font-body` — Geist (Body/UI/Buttons), Fallback `ui-sans-serif, system-ui, sans-serif`
- **Self-hosted, seit 2026-08-28 eingebunden.** Dateien: `public/fonts/geist-variable.woff2` (+ `geist-italic-variable.woff2`, Variable Font, Gewicht 100–900) und `public/fonts/instrument-serif-regular.woff2` (+ `instrument-serif-italic.woff2`, nur Regular/400 — Instrument Serif hat keine weiteren Schnitte). `@font-face`-Deklarationen in `src/styles/index.css`. Lizenz: SIL Open Font License (OFL), Lizenztexte liegen als `public/fonts/OFL-*.txt` bei — bei Weitergabe/Redistribution der Fonts müssen diese Texte mitgeliefert werden.
- Quelle der Font-Dateien: `Geist,Instrument_Serif.zip` im Projekt-Root (Original-Download, WOFF2-Dateien in `public/fonts/` daraus konvertiert). Die ZIP ist danach redundant und kann bei Bedarf gelöscht werden — wurde hier bewusst nicht automatisch entfernt.
- Alte Klassen `font-playfair`/`font-dm` existieren nicht mehr und werden auch nirgends im Code mehr referenziert (per Suche verifiziert, Stand Phase H).

### Spacing / Radius / Max-Width (`theme.extend`)
- `py-section` (84px, mobile) / `py-section-lg` (140px, Desktop) — Section-Abstände
- `rounded-btn` (8px) / `rounded-card` (14px) / `rounded-media` (18px)
- `max-w-content` (1280px) / `max-w-reading` (680px)

### Buttons
- Primär: `bg-ink text-paper rounded-btn hover:bg-mutedInk` — SSOT: „hohe Klarheit", keine Pill-Buttons. Durchgängig in Header, Hero, Formularen, Mission-Final-CTA angewendet.
- Sekundär: `border border-border text-ink hover:border-ink` (Hero Secondary CTA)

### Cards / Sections
- Cards: `rounded-card bg-paper border border-border` (bzw. `bg-bone` auf der `PartnerSection`, deren Umgebung selbst `bg-paper` ist — Card immer im Kontrast zur Section-Fläche). Kaum Shadow (SSOT §49).
- Section-Hintergründe: durchgängig `bg-bone`, mit Ausnahme von `PartnerSection` (`bg-paper` als bewusste "Kontrastzone", siehe `Plan.md`/K).

### Fotos
Seit 2026-08-28 echte Fotos für Hero, Peer Circles und Sessions in `public/photos/` (als JPEG komprimiert, ~140-165 KB/Bild), eingebunden über `src/components/PhotoPlaceholder.jsx` (fixer Aspect Ratio, `object-fit: cover`, kein Layout Shift) und die zentrale Registry `src/content/photoAssets.js` (`src`/`alt` je Position). Bild für Peer Circles weicht inhaltlich vom ursprünglichen Bildbrief ab (moderierter Video-Austausch statt In-Person-Runde) — bewusst akzeptiert, siehe `docs/photo-assets.md`#2. Founders-Platzhalter (optional) weiterhin bewusst nicht eingebaut — keine verifizierten Founder-Namen/Bios vorhanden (siehe `docs/photo-assets.md`#4).

### Social-Preview-Bild
`public/og-image.png` (1200×630) — automatisch aus dem `ink`-Logo + Brand-Motif-Ring generiert, kein finales Design-Asset. In `index.html` als `og:image` eingebunden. Bei Bedarf durch ein gestaltetes Pendant ersetzen.

### Logo
- ono-Logo-v1-Assets unter `public/brand/`: `ono-logo-full.png` (Wortmark, im Header/Footer), `ono-symbol.png` (Symbol, Favicon). Beide nur als **dunkle Variante** (schwarz auf transparent) vorhanden — funktionieren auf hellen Flächen (Bone/Paper). Für einen zukünftigen Ink-Hintergrund fehlt weiterhin eine helle Variante (SSOT §6, offener Asset-Bedarf — aktuell nicht benötigt, da keine Section mit Ink-Hintergrund gebaut ist).
- **Farbvarianten:** `public/brand/variants/` enthält beide Logos je einmal eingefärbt in allen 7 Design-Tokens (reines RGB-Recolor der Alphamaske). Kontaktblatt: `docs/logo-variants-preview.png`.
- Die alte `public/OHC Logo.png` (Open-Health-Club-Platzhalter, 3,2 MB) wurde entfernt — seit Phase H von nichts mehr referenziert.

---

## Technische Learnings (aus der Projekterstellung)

### 1. ESM/CJS-Konflikt bei Tailwind- und PostCSS-Configs
`tailwind.config.cjs` und `postcss.config.cjs` haben bewusst die `.cjs`-Endung — NICHT zu `.js` umbenennen.

**Warum:** Vite parst seine eigene Config intern (ESM ok), aber Tailwind und PostCSS werden direkt von Node.js geladen. Ohne `"type": "module"` in `package.json` erwartet Node CommonJS — `.js` mit `export default` crasht. `.cjs` ist die sichere Lösung.

**Alternative:** `"type": "module"` in `package.json` setzen und ALLE Configs auf ESM umstellen — dann aber konsequent durch.

### 2. Windows / PowerShell
Dieses Projekt läuft auf Windows, Claude Code nutzt PowerShell. Unix-Syntax schlägt fehl:
- Kein `&&` → stattdessen `; if ($?) { ... }`
- Umgebungsvariablen: `$env:VAR` statt `export VAR=`
- Pfade mit `\` oder in Anführungszeichen

### 3. Vercel CLI auf Windows
- `vercel` ist global installiert, aber **nicht im PowerShell-PATH** — direkter Aufruf schlägt fehl mit "nicht erkannt"
- Immer via `npx vercel --prod` deployen — das findet die CLI zuverlässig
- Einmalig einloggen: `npx vercel login`
- `.vercel/project.json` ist im Repo und muss es bleiben — enthält `projectId` und `orgId` für das richtige Vercel-Projekt (`ohc-landingpage`). Bei Vercel-Problemen zuerst prüfen: Datei vorhanden? `orgId` korrekt?
- Custom Domain `openhealthclub.com` ist bereits in Vercel verknüpft — jedes `npx vercel --prod` deployt dorthin

### 4. Vite Build-Output und Vercel Framework-Detection
Vercel erkennt Vite automatisch und erwartet Build-Output in `dist/`. Den `outDir` in `vite.config.js` nicht ändern — Standard `dist/` beibehalten, sonst schlägt das Deployment fehl.

### 5. Windows Pfadlängen-Limit
Windows hat ein Limit von 260 Zeichen für Pfade. Tief verschachtelte `node_modules` können `ENAMETOOLONG`-Fehler bei `npm install` verursachen.

**Fix:** Projekt nah am Laufwerk-Root ablegen (hier: `c:\vibecoding\`) — oder Long Paths in Windows aktivieren: Registry `HKLM\SYSTEM\CurrentControlSet\Control\FileSystem\LongPathsEnabled = 1`.

### 6. Lucide React Icon-Imports
Immer named imports verwenden: `import { IconName } from 'lucide-react'` — kein Default-Import. Lucide exportiert keinen Default-Export; falscher Import führt zu Runtime-Fehler. Icon-Namen sind PascalCase.
