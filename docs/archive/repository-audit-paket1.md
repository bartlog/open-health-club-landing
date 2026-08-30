# Archiv — Paket 1: Repository- und Bestandsanalyse (vollständig)

> **Historisches Dokument.** Dieser vollständige Audit wurde vor der `ono_health_single_source_of_truth.md` erstellt. Alle darin enthaltenen Bewertungen und Empfehlungen (Abschnitte 7–12: "Behalten", "Weiterentwickeln", "Nicht übernehmen", "Empfehlung für Paket 2") sind durch die SSOT überholt und **nicht mehr gültig**. Aufbewahrt ausschließlich als Research-/Kontext-Referenz. Für aktuelle technische Fakten siehe `Plan.md` (Repository-Fakten-Kurzfassung) und Paket 6A/B (erneuter Repository-Abgleich).

## 1. Executive Summary

1. Technisch sauberes, sehr kleines Vite+React+Tailwind-Setup — kein Altlasten-Ballast, aber auch kaum Substanz (keine Pages/Routing, keine Tests, kein TypeScript).
2. Repo hat **drei abgeschlossene Rebrand-Zyklen** hinter sich (Open Health Club → The Ever Club → unfertiger "ono"-Pivot) — reichlich Content-/Strategie-Rohmaterial, aber keine einzige Marke wurde fertig durchgezogen.
3. Es existiert **kein ONO-Markenmaterial** — kein Logo, keine Farben, keine ONO-spezifischen Texte im aktiven Code. Alles was an "ono" existierte, liegt jetzt archiviert und unvollständig in `_archive/ono-pivot-2026-06/`.
4. Aktuell aktiver Stand ist ein **bewusst neutrales Minimal-Skeleton** (Hero + Formular + Footer/Legal-Modal), aus einem vorherigen Reset-Auftrag — Platzhalter-Texte, neutrale Farben, kein Branding.
5. Es gab bereits ein **funktionierendes Lead-Formular** (Formspree, Endpoint `mjgzlkrp`, 4-Schritt-Wizard) im Commit `346037d` — dieses Backend ist inzwischen komplett entfernt, aber die Formspree-ID könnte evtl. noch gültig sein.
6. **Kein SEO, kein Analytics, kein Cookie-Consent, kein CRM** ist irgendwo im Projekt vorhanden — Launch-Readiness in diesen Punkten ist bei null.
7. Impressum/Datenschutz waren **nie vollständig** — auch im committeten Stand nur Platzhalter (`[ADRESSE BITTE EINTRAGEN]`).
8. **Domain-/Repo-Namen widersprechen der neuen Marke**: Domain `openhealthclub.com`, GitHub-Repo `open-health-club-landing`, Vercel-Projekt `ohc-landingpage` — alle noch auf "Open Health Club" getauft, nicht auf "ono".
9. Playfair Display + DM Sans (Google Fonts) wurden über alle drei Rebrand-Versuche hinweg beibehalten — einziges wirklich stabiles Design-Element.
10. Die Positionierung "Community/Ökosystem für Health Coaches, sekundär Partner" deckt sich stark mit dem, was im "ono"-Pivot bereits inhaltlich durchdacht wurde (Gründungsmitglieder-Konzept, Voraussetzungen, Partnerzugänge) — das ist die wertvollste vorhandene Denkarbeit, auch wenn der Code dazu archiviert ist.

## 2. Technischer Bestand

| Bereich | Stand |
|---|---|
| **Framework** | React 18.2 + Vite 5.0 (`@vitejs/plugin-react` 4.0) |
| **Sprache** | Reines JavaScript (JSX) — **kein TypeScript**, keine `.ts`/`tsx`-Dateien, kein `tsconfig.json` |
| **Projektstruktur** | Sehr flach: `src/{components,context,i18n,styles}` + `App.jsx`/`main.jsx`. Keine Feature-Ordner, keine Layouts |
| **Routing** | **Keins.** Single-Page, Navigation nur via Anchor-Links (`#form`). Kein `react-router` o.ä. installiert |
| **Bestehende Pages** | Nur eine Seite (`/`) |
| **Bestehende Komponenten (aktiv)** | `Hero.jsx`, `FormSection.jsx`, `Footer.jsx`, `LegalModal.jsx` — alle i18n-gebunden via `useLanguage()` |
| **Styling** | Tailwind CSS 3.4.7 (`tailwind.config.cjs`, `postcss.config.cjs` — bewusst `.cjs` wegen ESM/CJS-Konflikt, siehe `CLAUDE.md`). Kein CSS-in-JS, keine Component-Library (kein shadcn/MUI/Chakra) |
| **UI-Libraries** | Nur `lucide-react` (Icons) — aktuell nur `X`-Icon im LegalModal genutzt |
| **Fonts** | Playfair Display (Headlines) + DM Sans (Body), via Google Fonts `<link>` in `index.html` — über alle 3 Rebrand-Zyklen unverändert |
| **Icons** | Lucide, PascalCase Named-Imports — Konvention ist dokumentiert und eingehalten |
| **Responsive** | Standard-Tailwind-Breakpoints (`sm:`/`lg:`), durchgängig mobile-first in den vorhandenen Komponenten |
| **i18n** | Eigenes, schlankes `LanguageContext` (dotted-path `t()` + `tr`-Objekt), DE/EN, aktuell hart auf `'de'` als Default, keine Persistenz/Browser-Erkennung |
| **Build** | `vite build` → `dist/`, funktioniert sauber (verifiziert) |
| **Deployment** | Vercel, Projekt `ohc-landingpage` verknüpft (`.vercel/project.json`, **lokal, nicht in Git** — Link müsste auf neuer Maschine neu hergestellt werden). Custom Domain laut `CLAUDE.md` bereits verknüpft: `openhealthclub.com` |
| **GitHub-Remote** | `github.com/bartlog/open-health-club-landing` |
| **Tests** | **Keine** — kein Test-Runner installiert, keine Testdateien |
| **State Management** | Nur React-lokaler State + ein Context (Sprache) — kein Redux/Zustand nötig bei dieser Größe |

## 3. Bestehende Brand Assets

- **Logo:** Es existiert **kein ONO-Logo**. Aktuell liegt nur `public/OHC Logo.png` (3,2 MB PNG — unkomprimiert, viel zu groß für Web-Einsatz) als reiner Favicon-Platzhalter, bewusst so belassen bis ein echtes Logo existiert.
- Im Commit `346037d` gab es ein textbasiertes SVG-Wordmark für "The Ever Club" (`public/tec-logo.svg`, sauber gebaut, leichtgewichtig) — als **Muster** für eine spätere ONO-Wordmark-Lösung interessant, inhaltlich aber obsolet.
- **Farben:** Aktuell **keine** — die frühere Peach/Sage/Cream-Palette (`#f4956a` / `#7bc4a8` / `#f8f4f0`) wurde im letzten Reset absichtlich entfernt, um die nächste Richtung nicht vorzuprägen. `tailwind.config.cjs` hat aktuell nur `fontFamily`, keine `colors`-Extension.
- **Design Tokens:** Kein formales Token-System (keine CSS-Variablen, kein Design-System-Package) — Farben/Radien/Spacing wurden bisher direkt als Tailwind-Utility-Klassen im Code verstreut.
- **Bilder/Illustrationen:** Keine vorhanden (weder aktuell noch archiviert) — bisher rein icon-/typografiebasiertes Design.
- **Bestehendes Design-System:** Kein separates Dokument; `CLAUDE.md` enthielt bis zum letzten Reset eine informelle Farbtabelle, die jetzt als "TBD" markiert ist.

## 4. Bestehender Content

- **Aktiver Content (im Code):** Ausschließlich neutrale Platzhalter ("Hier entsteht gerade etwas Neues.", generisches Anmelde-Formular) — praktisch kein inhaltlicher Wert für die neue Positionierung.
- **Archivierter Content (`_archive/ono-pivot-2026-06/`, nie committed):** Das ist der inhaltlich wertvollste Fund im Repo. Sieben Komponenten mit ausformulierten DE/EN-Texten zu genau der jetzt beschriebenen Positionierung (Community/Ökosystem für Health Coaches):
  - **KennstDuDas** — Pain-Point-Liste für Coaches (Sichtbarkeit, Zeitmangel, Isolation, Einzelverhandlungen)
  - **WieWaers** — "Stell dir vor"-Gegenentwurf zu den Pain Points
  - **SoGehts** — Mitgliedschafts-Mechanik: Sofort-Benefits, "erste 12 Gründungsmitglieder"-Bonus, perspektivisch geplante Features
  - **Voraussetzungen** — Aufnahmekriterien für Gründungsmitglieder (kuratiert statt Massenverzeichnis)
  - **Team** — Platzhalter-Teamsektion (2 Personen, Bios noch offen)
  - **SchonDabei** — Social-Proof-Grid für bestehende Mitglieder (aktuell leer/Platzhalter-Avatare)
  - **Aufbau** — Transparenz-Baustein ("noch im Aufbau, kein fertiges Produkt")

  Diese Texte sind nicht direkt übernehmbar (falscher Markenname "ono"/"The Health Coach Collective", ungeklärte Fakten), aber die **Struktur und Argumentationslogik** war eine gute Vorlage — mittlerweile durch die SSOT ersetzt.
- **Frühere Positionierungs-Statements:** "Open Health Club" (B2C-artig, Klienten-nah) → "The Ever Club — Curated Health Coaches" (exklusiv/kuratiert) → "ono × The Health Coach Collective" (Netzwerk/Kollektiv).
- **FAQs:** Es gab ausformulierte FAQ-Listen in beiden vorherigen Rebrand-Ständen (Live-Status, Kosten, Zertifizierungspflicht, medizinische Abgrenzung, Rolle von KI, Partnerzugänge) — aktuell nicht im Code (leeres `faq.items`-Array im Skeleton).

## 5. Bestehende Funktionen

- **Formular:** Aktuell rein clientseitig — `console.log` + Erfolgs-UI, **kein Versand**. Im Commit `346037d` gab es jedoch eine **echte Formspree-Integration** (`@formspree/react`, Endpoint-ID `mjgzlkrp`) mit 4-Schritt-Wizard (Coaching-Schwerpunkt → Diagnostik-Status → Herausforderung → Kontaktdaten) inkl. Hidden-Fields für Tracking. Diese wurde später (vor dem letzten Reset) wieder entfernt. **Offen: ist der Formspree-Account/Endpoint noch aktiv und unter Kontrolle des Nutzers?**
- **Newsletter:** Keine Anbindung vorhanden.
- **CRM:** Keine Anbindung vorhanden (auch Formspree diente nur als E-Mail-Relay, kein echtes CRM).
- **Analytics/Tracking:** Keinerlei Skripte (kein GA, Plausible, Meta-Pixel etc.) — konsistent mit dem Datenschutztext, der explizit "keine Cookies / kein Tracking" behauptet.
- **SEO:** Praktisch nicht vorhanden — nur ein `<title>`-Tag (aktuell "Coming Soon"), keine Meta-Description, kein Open-Graph/Twitter-Card, kein `robots.txt`, keine `sitemap.xml`, kein strukturierter Daten-Markup.
- **Cookie Consent:** Kein Consent-Banner/-Mechanismus vorhanden — bislang wohl bewusst, weil kein Tracking eingesetzt wird.
- **Kontaktmöglichkeiten:** Nur das (aktuell nicht funktionale) Formular; kein Chat, keine direkte Telefonnummer im Code.

## 6. Legal / Launch Readiness

- **Impressum/Datenschutz/Kontakt:** Als Modal-Komponente (`LegalModal.jsx`) technisch vorhanden und sauber gebaut — inhaltlich aber **nie vollständig ausgefüllt**. Selbst im committeten Stand (`346037d`) stehen dort Platzhalter wie `[ADRESSE BITTE EINTRAGEN]`, `[NAME BITTE EINTRAGEN]`.
- In der später verworfenen, nie committeten ono-Version stand kurzzeitig eine konkrete Adresse (Pettenkoferstr. 4c, 10247 Berlin) und E-Mail (`info@theeverclub.com`) im Entwurf — das wurde beim Reset durch `[TODO]`-Platzhalter ersetzt und ist im aktuellen Arbeitsstand nicht mehr vorhanden. **Falls diese Angaben real/gewollt waren, müssen sie neu eingepflegt werden.**
- **Fehlende rechtliche Basis komplett:** kein bestätigter Firmenname, keine ladungsfähige Anschrift, kein Handelsregistereintrag/USt-ID, keine Datenschutzerklärung mit realem Inhalt, kein Auftragsverarbeitungsvertrag-Hinweis für Formspree (nur generischer Blindtext).
- **Fazit:** Launch-Readiness in diesem Bereich war **0 %** — bleibt ein Blocker für einen echten Live-Gang, unabhängig vom Design-/Content-Fortschritt.

## 7. Behalten *(historisch — durch SSOT ersetzt)*

- **Tech-Stack:** Vite + React 18 + Tailwind 3 — schlank, unproblematisch, kein Grund zu wechseln für eine Landingpage dieser Größe.
- **i18n-Mechanismus** (`LanguageContext.jsx`) — sauber, generisch, funktioniert bereits.
- **`LegalModal.jsx`** — gut entkoppelte, wiederverwendbare Komponente (Tabs, `useLegalModal()`-Hook), braucht nur echten Inhalt.
- **Google Fonts (Playfair Display + DM Sans)** — hat zwei Rebrands überlebt, sprach für eine solide Grundentscheidung (SSOT setzt inzwischen Instrument Serif/Geist).
- **Vercel-Deployment-Setup** (Projekt existiert, Build-Pipeline funktioniert, Domain-Verknüpfung vorhanden).
- **Formspree-Grundidee** (leichtgewichtige Formular-Backend-Lösung ohne eigenes Backend) — Endpoint-ID ggf. reaktivierbar, sonst Muster neu aufsetzen.
- **Inhaltliche Denkarbeit aus dem ono-Pivot** (Gründungsmitglieder-Logik, Pain-Point/Reframe-Struktur, Voraussetzungen-Kriterien) als strategische Grundlage — mittlerweile durch die SSOT ersetzt/präzisiert.

## 8. Weiterentwickeln *(historisch — durch SSOT ersetzt)*

- **Formular:** Feldstruktur/Wizard-Idee aus `346037d` war ein Ausgangspunkt — SSOT/Paket 6A entscheiden inzwischen konkret (ein Formular, kein Wizard).
- **i18n-Datenstruktur:** Schema (`nav/hero/form/faq/footer/legal`) war brauchbar — inzwischen in Paket 6A/F konkret erweitert.
- **Legal-Texte:** Grundgerüst (Modal, Tab-Struktur) behalten, Inhalte komplett neu mit echten Unternehmensdaten befüllen (weiterhin offen).
- **`tec-logo.svg`-Ansatz** (leichtes SVG-Wordmark statt PNG) als technisches Muster — obsolet, da Logo v1 laut SSOT bereits vorliegt (Asset-Lieferung offen).

## 9. Nicht übernehmen / Legacy *(historisch)*

- Alle Markennamen/Texte zu "Open Health Club" und "The Ever Club" (Positionierung, Domain-Sprache, Claims).
- `public/OHC Logo.png` als tatsächliches Markenzeichen (nur befristet als Favicon-Lückenfüller sinnvoll).
- Die alte Peach/Sage/Cream-Farbpalette als gesetzte Marke (durch SSOT-Farbpalette ersetzt).
- Domain-/Repo-/Vercel-Projektname "Open Health Club" / `ohc-landingpage` — weiterhin klärungsbedürftig.
- Die 7 archivierten ono-Komponenten als **Code** — weiterhin nur als Research-Rohmaterial relevant, laut SSOT ausdrücklich kein technischer Ausgangspunkt.

## 10. Technische oder gestalterische Einschränkungen

- **Kein Routing-System** — Paket 6A entscheidet: kein Router für V1 nötig.
- **`.vercel/project.json` ist gitignored** — die Vercel-Projekt-Verknüpfung existiert nur lokal auf dieser Maschine, nicht im Git-Repo.
- **`.cjs`-Zwang bei `tailwind.config.cjs`/`postcss.config.cjs`** — technische Notwendigkeit, nicht änderbar ohne größeren Umbau.
- **Kein TypeScript, keine Tests** — für eine reine Landingpage vertretbar.
- **3,2-MB-Logo-Datei** — muss ersetzt/komprimiert werden, sobald ein echtes Logo da ist.

## 11. Offene Fragen *(historisch — Stand teilweise durch spätere Pakete beantwortet, siehe `Plan.md`)*

1. Bleibt die Domain **openhealthclub.com**, oder wird auf eine ONO-passende Domain umgezogen?
2. Ist der **Formspree-Endpoint `mjgzlkrp`** noch aktiv und im Zugriff des Nutzers?
3. Sollen **GitHub-Repo-Name** und **Vercel-Projektname** umbenannt werden?
4. Waren die im ono-Entwurf kurz aufgetauchten Firmendaten (Pettenkoferstr. 4c, 10247 Berlin; info@theeverclub.com) reale, gültige Angaben?
5. Wer sind die tatsächlichen Personen hinter ONO?
6. Soll Tracking/Analytics eingesetzt werden? *(Für V1 inzwischen entschieden: kein Analytics als Default, siehe Paket 6A/N.)*

## 12. Empfehlung für Paket 2 *(historisch — durch SSOT erledigt)*

- Die im ono-Pivot bereits durchdachte Gründungsmitglieder-Mechanik war ein Positionierungs-Element — SSOT hat die Positionierung inzwischen final festgelegt.
- Die Zielgruppen-Dualität (Coaches primär, Partner sekundär) ist in der SSOT bereits scharf definiert.
- Die Namensfrage ONO vs. Open Health Club vs. The Ever Club ist mit der SSOT (`ono health`) beantwortet; Domain/Repo/Vercel-Namensfrage bleibt technisch offen.
