# OHC Landing Page — Claude Instructions

## Projekt
Landing Page für **Open Health Club** — Early-Access-Sammlung für eine Health-Coaching-Plattform.

## Stack
- **Vite 5** + **React 18** + **Tailwind CSS 3** + **Lucide React**
- Deployment: **Vercel** (`vercel --prod`)
- Sprache: Deutsch (UI-Text auf Deutsch)

## Befehle
```
npm run dev        # Dev-Server auf Port 5173
npm run build      # Build nach dist/
npx vercel --prod  # Deploy zu Vercel (vercel ist nicht im PATH → immer npx nutzen)
```

## Seitenstruktur (App.jsx)
Hero → Problem → Solution → Features → Differentiation → ForWho → EarlyAccess → FormSection → FAQ → Footer

Jede Sektion ist eine eigene Komponente in `src/components/`.

---

## Design-System

### Typografie
- **Headlines (h1, h2):** `font-playfair` — Playfair Display (Google Fonts, geladen in `index.html`)
- **Body / Labels / Buttons:** `font-dm` — DM Sans (Google Fonts)
- **Eyebrow-Labels:** `text-xs uppercase tracking-widest text-peach font-semibold` — über jeder Section-Überschrift

### Farben (in `tailwind.config.cjs`)
| Token | Hex | Verwendung |
|---|---|---|
| `cream` | `#f8f4f0` | Haupt-Hintergrund |
| `cream-dark` | `#f0ebe4` | Abwechselnde Sections |
| `peach` | `#f4956a` | Primärer Akzent, Buttons, Eyebrows |
| `peach-light` | `#fde8d8` | Icon-Hintergründe, CTA-Section |
| `peach-dark` | `#e07a4f` | Hover-Zustände |
| `sage` | `#7bc4a8` | Sekundärer Akzent (Pastellgrün) |
| `sage-light` | `#d6ede6` | Icon-Hintergründe, Solution-Section |
| `sage-dark` | `#5aaa8c` | Text auf sage-light |

### Icons
- Lucide Icons, `size={28}` bis `size={32}` in 56–64px-Kreisen (`w-14 h-14` oder `w-16 h-16`)
- Abwechselnd Peach und Sage als Hintergrundfarbe: `bg-peach-light text-peach-dark` / `bg-sage-light text-sage-dark`
- Features-Kacheln: `rounded-2xl`, Icon oben, Titel + Text darunter (kein flex-row)

### Buttons
- Primär: `bg-peach text-white rounded-full px-7 py-3.5 hover:bg-peach-dark`
- Sekundär: `border border-slate-300 rounded-full hover:border-peach hover:text-peach`

### Cards / Sections
- Cards: `rounded-2xl bg-white shadow-sm border border-cream-dark`
- Section-Hintergründe wechseln zwischen `bg-cream` und `bg-cream-dark`
- Akzent-Sections: `bg-sage-light` (Solution), `bg-peach-light` (EarlyAccess)

### Logo
- Datei: `public/OHC Logo.png` (muss in `public/` liegen, nicht im Root)
- Einbindung: `<img src="/OHC Logo.png" alt="Open Health Club" className="h-10 w-auto" />`
- Favicon: `<link rel="icon" href="/OHC Logo.png" />` in `index.html`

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
