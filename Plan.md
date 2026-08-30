# ono health — Landingpage-Plan

Lebendes Spezifikationsdokument, das paketweise gemeinsam mit Sol (ChatGPT) entwickelt wird. Wird nach jedem Paket hier im Projekt-Root aktualisiert.

**Status:** Repository-Fakten (Kurzfassung) und Paket 6A (Technischer Umsetzungsplan) freigegeben. **Umsetzung: Phase A–H vollständig abgeschlossen, live deployed.** Komplette Homepage (Header bis Footer, 11 Sections, alle Nav-Anchors funktionsfähig) gebaut, `mutedInk` final auf `#5E6661` korrigiert (SSOT + Code synchron), Foto-Platzhalter für Hero/Peer-Circles/Sessions eingebaut (Founders bewusst ausgelassen, siehe `docs/photo-assets.md`), SEO-Grundausstattung (Meta/OG/robots.txt) und A11y-Fixes ergänzt. **Beide Formulare sind an echte Formspree-Endpoints angebunden** (Coach: `mzebbkea`, Partner: `meaqqpar`) — kein Platzhalter mehr. **Impressum + Datenschutzerklärung (DE) mit realen Angaben befüllt** (Formspree + Vercel als Auftragsverarbeiter benannt, AVV/SCC referenziert). Live auf **https://openhealthclub.com** deployt (Vercel). Verbleibend: echte Fotos (optional), finale Domain-Bestätigung, EN-Übersetzung der Legal-Texte (aktuell nicht live, siehe Abschnitt U).

**Quellen für Paket 6A:** `ono_health_single_source_of_truth.md` (fachliche Single Source of Truth, alleinige strategische Wahrheit) und `cc_paket_6a_technischer_umsetzungsplan.md` (Strukturvorgabe), beide im Projekt-Root.

---

## Repository-Ausgangslage (Kurzfassung)

*Der vollständige Paket-1-Audit (inkl. der darin enthaltenen strategischen Bewertungen „Behalten"/„Weiterentwickeln"/„Nicht übernehmen"/„Empfehlung für Paket 2") ist vollständig aus dem aktiven Plan entfernt und archiviert unter [`docs/archive/repository-audit-paket1.md`](docs/archive/repository-audit-paket1.md) — reine historische Referenz. **Alle darin enthaltenen Empfehlungen sind durch die SSOT überholt und nicht mehr gültig** und werden hier im aktiven Plan bewusst nicht wiederholt. Aktuelle technische Fakten wurden in Paket 6A/B erneut verifiziert.*

Reine Fakten zum Repository-Ausgangszustand vor Paket 6A:

- Drei abgeschlossene Rebrand-Zyklen vor der SSOT: Open Health Club → The Ever Club → unfertiger, nie fertiggestellter „ono"-Pivot (Texte/Komponenten liegen in `_archive/ono-pivot-2026-06/`, git-ignored, reines Research-Material laut SSOT).
- Vor Paket 6A existierte kein ono-Markenmaterial im aktiven Code (kein Logo, keine Farben, keine ono-spezifischen Texte) — aktueller Stand siehe Paket 6A/B.
- Im Commit `346037d` gab es eine funktionierende Formspree-Integration (Endpoint `mjgzlkrp`, 4-Schritt-Wizard) — seither entfernt, Status ungeklärt (siehe Paket 6A/U).
- Kein SEO, kein Analytics, kein Cookie-Consent, kein CRM vorhanden.
- Impressum/Datenschutz waren nie vollständig (auch im committeten Stand nur Platzhalter).
- Domain (`openhealthclub.com`), GitHub-Repo (`open-health-club-landing`) und Vercel-Projekt (`ohc-landingpage`) tragen weiterhin den alten Markennamen.

Für alle strategischen Fragen (Positionierung, Zielgruppen, Value Architecture, Visual Territory, Naming etc.) gilt ausschließlich `ono_health_single_source_of_truth.md` als Quelle — nicht der archivierte Audit.

---

## Paket 6A — Technischer Umsetzungsplan

*Basierend auf `ono_health_single_source_of_truth.md` (fachliche Single Source of Truth) und `cc_paket_6a_technischer_umsetzungsplan.md` (verbindliche Struktur- und Rollenvorgabe für Claude Code). Rein technischer Planungsauftrag — keine Positionierung, kein Messaging, kein Visual-Redesign verändert, nur technische Abbildung der bereits freigegebenen Spezifikation. Noch nicht implementiert.*

### A. Executive Summary

1. Bestehender Stack (Vite 5 + React 18 + Tailwind 3, kein Router) ist für die SSOT-Struktur voll ausreichend — Single-Page-Longpage mit Anchors bleibt die richtige technische Grundentscheidung.
2. Das aktuelle Minimal-Skeleton deckt nur 2 von 11 strategischen Blöcken ab (Hero, Formular) — 9 weitere Komponenten (Header + 8 Sections) müssen neu entstehen.
3. **Kein Logo-v1-Asset im Repository vorhanden** — blockiert die Logo-Integration ab Phase B (Header/Footer/Favicon), **nicht** den Start von Phase A (siehe U).
4. Farbpalette ist vollständig aus der SSOT ableitbar (kein Blocker). Typografie (Instrument Serif/Geist, bevorzugt self-hosted) braucht noch die eigentlichen Font-Dateien als Asset-Lieferung — das ist der einzige echte Implementierungs-Blocker für Phase A (siehe U/G).
5. Der bestehende i18n-Mechanismus (`LanguageContext`) ist strukturell geeignet und bleibt bestehen, muss aber inhaltlich stark erweitert werden (6 → ca. 12–14 Top-Level-Keys). Für V1 entschieden: **Deutsch live**, EN-Struktur bleibt technisch erhalten, aber unveröffentlicht (siehe F).
6. ~~Das Formular ist aktuell nicht angebunden~~ **Erledigt (2026-08-28):** zwei getrennte Formulare (Coach/Partner) sind an zwei neue Formspree-Endpoints angebunden (`mzebbkea`, `meaqqpar`) — der alte Endpoint `mjgzlkrp` wurde bewusst nicht wiederverwendet.
7. SEO und Legal-Content hängen von externen Entscheidungen/Daten ab (Domain, Firmendaten) — das sind **Launch-Blocker, keine Implementierungs-Blocker** (siehe U). Analytics ist für V1 vollständig zurückgestellt, ohne jede Vorbereitung (siehe N); ob Cookie-/Consent-Maßnahmen nötig sind, wird erst vor Launch anhand der tatsächlich eingesetzten Drittanbieter geprüft, nicht pauschal vorab verneint (siehe O).
8. Die Day-1-vs-Future-Trennung wird **nicht** als generische Card-Engine gebaut: Day-1 mit klarer Hierarchie (Peer Circles dominant), Future als typografische Evolution/Timeline statt abgeschwächter Feature-Cards (siehe I).
9. Empfehlung: 8 kleine, unabhängig reviewbare Phasen (A–H) statt einer großen Umsetzung.
10. Kein neues strukturelles Tooling nötig (kein Router, kein CMS, kein State-Management-Framework, keine Component-Library) — die Komplexität bleibt niedrig; der Hauptaufwand liegt in Content-Architektur, Visual-Tokens und zwei sauberen Formularen.

### B. Repository-Abgleich

Nur Abweichungen zur Paket-1-Analyse:

- **Logo v1**: Die SSOT (§6) setzt voraus, dass ein Logo v1 vorliegt. Im Repository existiert weiterhin ausschließlich `public/OHC Logo.png` (3,2 MB, altes Open-Health-Club-Branding). **Kein ono-Logo-Asset ist im Repository vorhanden.**
- Alle übrigen Punkte aus Paket 1 bestätigen sich unverändert: React 18.2/Vite 5, Tailwind 3.4.7 (aktuell nur `fontFamily`-Extension, keine Farben), aktive Komponenten weiterhin nur `Hero`/`FormSection`/`Footer`/`LegalModal`, i18n mit den Platzhalter-Keys `nav/hero/form/faq/footer/legal`, kein Router, kein SEO über `<title>Coming Soon</title>` hinaus, kein Analytics, Vercel-Projekt weiterhin nur lokal verknüpft (`.vercel/project.json`, gitignored), Build läuft sauber durch.
- `_archive/ono-pivot-2026-06/` weiterhin vorhanden, git-ignored — gemäß SSOT ausdrücklich nur Research-Rohmaterial, keine technische Grundlage.

### C. Empfohlene technische Architektur

- Single-Page React-App ohne Router — kein zwingender technischer Grund für einen Router gefunden, alle Ziele sind über Anchors innerhalb einer Longpage erreichbar.
- Komponentenbasierte Sektionsarchitektur: eine Komponente pro strategischer Homepage-Section, orchestriert in `App.jsx`.
- Zentrale Content-Schicht bleibt das bestehende i18n-System, erweitert um deutlich mehr Keys — kein CMS.
- Design-Tokens über Tailwind-Config-Erweiterung (`theme.extend`), keine separate Token-Bibliothek, kein CSS-in-JS.
- Zwei schlanke, eigenständige Formular-Komponenten statt einer generischen Form-Engine.
- Day-1 und Future bewusst mit unterschiedlichen technischen Mustern (Day-1: Hierarchie-Layout; Future: Timeline) statt eines gemeinsamen Card-Varianten-Patterns — siehe I.
- Kein zusätzliches State-Management — lokaler State + bestehender `LanguageContext` reichen aus.

### D. Empfohlene Dateistruktur

**Bleiben unverändert:**
`vite.config.js`, `postcss.config.cjs`, `.gitignore`, `.vercel/project.json`, `src/context/LanguageContext.jsx`, `src/main.jsx` (LanguageProvider bereits korrekt gemountet)

**Geändert:**
- `tailwind.config.cjs` — SSOT-Farb-/Radius-/Spacing-Tokens ergänzen
- `index.html` — Fonts (Instrument Serif/Geist), Title/Meta/SEO-Tags, Favicon sobald Logo vorliegt
- `src/i18n/de.js` / `en.js` — auf vollständige Section-Struktur erweitern
- `src/App.jsx` — komplette Neukomposition aller 11 Blöcke
- `src/components/Hero.jsx` — komplett neu (SSOT-Copy, neues Visual)
- `src/components/Footer.jsx` — Partner-Link, neue Tokens
- `src/components/FormSection.jsx` → wird zu `CoachApplicationForm.jsx` (Umbenennung, kein Parallelbetrieb)
- `src/components/LegalModal.jsx` — nur Farb-Klassen auf neue Tokens umgestellt, Struktur bleibt
- `public/OHC Logo.png` — durch echtes ono-Logo-Asset ersetzen, sobald verfügbar

**Neu:**
- `src/components/Header.jsx`
- `src/components/RealitySection.jsx`
- `src/components/ValueArchitecture.jsx`
- `src/components/DayOneSection.jsx` (ggf. mit `PeerCirclesFeature.jsx`/`SessionsFeature.jsx`)
- `src/components/PrinciplesSection.jsx`
- `src/components/FutureSection.jsx`
- `src/components/FoundingMembersSection.jsx`
- `src/components/PartnerSection.jsx`
- `src/components/MissionFaqSection.jsx`
- `src/components/PartnerContactForm.jsx`
- `src/components/BrandMotif.jsx`
- ggf. `public/brand/` für Logo-/Social-Preview-Assets

Kein Löschbedarf — das Skeleton wird erweitert/umbenannt, nicht parallel weitergeführt.

### E. Komponentenarchitektur

| Komponente | Verantwortung |
|---|---|
| `Header` | Logo, Anchor-Nav, Primary CTA, Mobile-Menü, Sticky-Verhalten — **kein Sprachumschalter in V1** (DE-only, siehe F) |
| `Hero` | Eyebrow/H1/Subline/CTAs/Supporting Line, Brand-Motif-Hintergrund |
| `RealitySection` | Professional-Fragmentation-Problem, Themenliste |
| `ValueArchitecture` | CONNECT·GROW·KNOW·ACCESS, editorial |
| `DayOneSection` | Orchestriert Netzwerk/Peer Circles/Sessions — **klare Hierarchie, keine 3 gleichwertigen Cards**: Peer Circles dominant/großformatig, Sessions sekundär, Netzwerk als knapper Text-Einstieg |
| `PrinciplesSection` | Evidence/Curation/Progress/Generosity/Integrity, editorial |
| `FutureSection` | Als-Nächstes + Perspektivisch als **typografische Evolution/Timeline**, nicht als abgeschwächte Feature-Cards |
| `FoundingMembersSection` | Fit-Beschreibung + Primary CTA |
| `PartnerSection` | Partner-Value (Relevant Access/Learn/Educate/Pilot) + Partner-CTA |
| `MissionFaqSection` | Founder-Trust + FAQ-Accordion + Final CTA |
| `CoachApplicationForm` | Coach-Bewerbungsformular (ersetzt `FormSection`) |
| `PartnerContactForm` | Partner-Kontaktformular |
| `Footer` | Marke, Legal-Links, Partner-Link, LegalModal-Trigger |
| `LegalModal` | Unverändert strukturell, nur Tokens aktualisiert |
| `BrandMotif` | Parametrisierbare Open-Circle-SVG, wiederverwendet in Hero/DayOne/Future |

Bewusst **nicht** als Einzelkomponenten geplant: einzelne Feature-Cards, FAQ-Items, Value-Pillars — bleiben `.map()`-Renderings innerhalb ihrer Section, gespeist aus i18n-Arrays (vermeidet Micro-Components).

### F. Content- und i18n-Architektur

- Bestehendes `LanguageContext`-System (dotted-path `t()` + `tr`-Objekt) bleibt — kein neues i18n-Framework nötig für diese Seitengröße.
- Erweiterung auf ca. 12–14 Top-Level-Keys (ein Key je Section; `form` wird zu `coachForm`/`partnerForm` aufgeteilt).
- **Für V1 entschieden: Deutsch live.** Die bestehende EN-i18n-Struktur (`LanguageContext`, `en.js`) bleibt technisch vollständig erhalten und wird strukturell mitgepflegt, aber **nicht veröffentlicht**, solange sie nicht vollständig und qualitativ auf DE-Niveau befüllt ist — kein unvollständiger EN-Pfad live. Konkret: kein Sprachumschalter in der Header-UI für V1, `LanguageProvider` bleibt fest auf `'de'`. Die Umschaltbarkeit lässt sich jederzeit reaktivieren, sobald `en.js` vollständig ist.
- Keine Aufteilung auf viele Einzeldateien — alle Copy-Inhalte zentral in `de.js`/`en.js`.
- Produktnamen (`ono Netzwerk`, `ono Peer Circles`, `ono Sessions` etc.) als i18n-Werte, nicht hart in Komponenten — sichert konsistente lowercase-Schreibweise.
- Empfehlung: ein Struktur-Key (z. B. `today`/`next`/`later`) bildet das Day-1/Als-Nächstes/Perspektivisch-System auch inhaltlich ab, nicht nur visuell.

### G. Visual-Design-Umsetzung

**Farben:** Alle 7 SSOT-Farben als Tailwind-Tokens (`ink`, `bone`, `paper`, `mutedInk`, `border`, `signalClay`, `researchBlue`). Kontrastrisiko: Research Blue auf Paper ist als Fließtext potenziell zu hell für AA — Empfehlung: nur großflächig/dekorativ einsetzen, nicht als Fließtextfarbe; bei Bedarf für Fließtext eine abgedunkelte Variante ausschließlich für diesen Zweck ergänzen (kein Ersatz der Grundfarbe, keine eigenmächtige Systemänderung). Signal Clay sparsam, keine großflächigen Flächen mit hellem Text ohne Prüfung.

**Kontrast-Fix final entschieden (2026-08-28):** `mutedInk` wurde in der SSOT offiziell von `#68716C` auf `#5E6661` geändert (Sol-Entscheidung). Der alte Wert erreichte auf `bone` nur 4,39:1 (AA-Grenzwert: 4,5:1), der neue Wert 5,16:1 auf `bone` / 5,67:1 auf `paper`, bei gleichem Farbcharakter. **Verbindliche Regel:** `mutedInk` ist ab sofort die Standardfarbe für sekundäre Texte/Metadaten auf `bone` und `paper`; `text-ink` mit reduzierter Opacity ist keine reguläre Textfarben-Lösung mehr. Alle bisherigen `text-ink/70`-Stellen (Hero, RealitySection, ValueArchitecture) wurden auf `text-mutedInk` umgestellt. `signalClay` auf `bone`/`paper` bleibt bei 3,16–3,48:1 — weiterhin nur für großformatige/dekorative Elemente, nicht für Fließtext/kleine Labels.

**Typografie:** Instrument Serif (Display) + Geist (Body/UI), **bevorzugt self-hosted** — vermeidet die Google-Fonts-DSGVO-Diskussion (siehe O) und ist technisch analog zur bestehenden Font-Einbindung umsetzbar. Die eigentlichen Font-Dateien liegen aktuell nicht im Repository vor — das ist ein reiner **Asset-Bedarf** (siehe U), keine offene Design-Entscheidung: Sobald die Dateien geliefert sind, werden sie unter `public/fonts/` abgelegt und per `@font-face` eingebunden. Es werden **keine Ersatz-/Alternativfonts eigenmächtig festgelegt** — bis die Assets vorliegen, bleibt dieser Teil von Phase A offen markiert. Übliche CSS-Fallback-Stacks (`Georgia, serif` / `system-ui, sans-serif`) sind reine technische Absicherung für Ladezeiten/Fehlerfälle, keine Substitution der Markenentscheidung.

**Tokens:** `maxWidth` (Content 1200–1280px, Reading 620–700px), `spacing` (Section-Spacing 120–160px Desktop/72–96px Mobile als benannte Tokens), `borderRadius` (Buttons 8–10px, Cards 12–16px, Medien 16–20px). Kein Shadow-Token-System nötig (SSOT: „nahezu keine Shadows").

**Logo:** Keine Neugestaltung — nur technische Integration sobald Asset vorliegt (Asset-Bedarf, siehe U; Umsetzung in Phase B, siehe T/D).

**Brand Motif:** Eigenständige, parametrisierbare SVG-Komponente (reines SVG/CSS, kein Canvas/WebGL). Einsatz: Hero-Hintergrund (dezent), Peer-Circles-Visual, Future-Klammer. `prefers-reduced-motion` beachten, falls animiert — Default statisch.

### H. Homepage-Section-Mapping

| # | Section | Komponente | i18n-Key | Anchor | Besonderheiten |
|---|---|---|---|---|---|
| 1 | Header/Nav | `Header` | `nav` | — | Skip-Link, Mobile-Menü |
| 2 | Hero | `Hero` | `hero` | — | Brand Motif, feste SSOT-Copy |
| 3 | Realität | `RealitySection` | `reality` | `#warum-ono` | Liste statt Grid — **trägt die ID** |
| 4 | Value Architecture | `ValueArchitecture` | `valueArchitecture` | — | Editorial, keine Icon-Wand; kein eigenes Anchor-Ziel, folgt direkt auf Realität |
| 5 | Ab Start | `DayOneSection` | `dayOne` | `#fuer-coaches` | Peer Circles dominant, Sessions sekundär, Netzwerk als Text-Intro — keine 3 gleichwertigen Cards; **trägt die ID** |
| 6 | Qualitätsprinzipien | `PrinciplesSection` | `principles` | — | Editorial, kein Produktversprechen; kein eigenes Anchor-Ziel |
| 7 | Wohin wir wollen | `FutureSection` | `future` | `#ausblick` | Typografische Evolution/Timeline statt Feature-Cards |
| 8 | Founding Members | `FoundingMembersSection` + `CoachApplicationForm` | `founding`, `coachForm` | — | Formular inline; kein eigenes Anchor-Ziel, erreichbar durch Weiterscrollen nach `#fuer-coaches` |
| 9 | Für Partner | `PartnerSection` + `PartnerContactForm` | `partner`, `partnerForm` | `#fuer-partner` | Eigene Kontrastzone |
| 10 | Mission/FAQ/Final CTA | `MissionFaqSection` | `mission`, `faq` | `#ueber-uns` | Accordion, Final CTA = Primary CTA |
| 11 | Footer/Legal | `Footer` + `LegalModal` | `footer`, `legal` | — | Partner-Link Pflicht |

Jede Anchor-ID (`#warum-ono`, `#fuer-coaches`, `#ausblick`, `#fuer-partner`, `#ueber-uns`) existiert **genau einmal im DOM** — auf der jeweils ersten Section ihrer thematischen Gruppe. Es gibt keine doppelten IDs mehr. Nachfolgende Sections derselben Gruppe (Value Architecture nach Realität; Principles/Future/Founding Members nach Day-One) tragen bewusst keine eigene ID und werden durch normales Weiterscrollen erreicht — technisch kein Wrapper-Element nötig, da pro Anchor-Ziel nur eine Section die ID trägt.

### I. Day-1-vs-Future-System

Kein Card-Baukasten mit Varianten — Day-1 und Future erhalten bewusst unterschiedliche technische Muster, damit „Future" strukturell nicht wie eine leicht abgeschwächte Produktliste aussehen kann.

**Day-1 (`DayOneSection`):** keine drei gleichwertigen Feature-Cards, sondern eine klare visuelle Hierarchie:
- **Peer Circles** — dominantes, großformatiges Element (eigene große Fläche, ggf. mit Brand Motif kombiniert)
- **Sessions** — sekundärer, kompakterer Block
- **Netzwerk** — knapper, textnaher Einstieg (kein eigenständiges Card-Format nötig; kann als kurzer Absatz/Intro vor Peer Circles/Sessions stehen)

**Future (`FutureSection`):** wird **nicht** als abgeschwächte Card-Variante von Day-1 gebaut, sondern als **typografische Evolution/Timeline**:
- eine Zeitleiste/Verlaufsdarstellung mit verbindender Linie (vertikal oder horizontal)
- „Als Nächstes"-Punkte näher an Day-1, in kräftigerer Typografie/ink-naher Farbe
- „Perspektivisch"-Punkte weiter „entfernt" auf der Linie, in leichterer Typografie/Muted-Ink-Farbe
- Bedeutung entsteht durch Position auf der Zeitleiste **plus** Typografie (Größe/Gewicht/Farbe), nicht durch Card-Fill vs. Outline
- explizite Text-Labels („Als Nächstes" / „Perspektivisch") bleiben Pflicht, unabhängig vom visuellen System (Accessibility: nicht nur über Position/Farbe unterscheidbar)

Technisch: eine Timeline-Komponente (reines CSS/SVG für die Verlaufslinie, keine Illustrationsbibliothek) — keine Wiederverwendung des Day-1-Patterns für Future.

### J. Coach Conversion Flow

**Empfehlung: ein Formular, inline in der Section** — kein Modal, kein Mehrschritt-Wizard. Begründung: der frühere 4-Schritt-Wizard hat sich bei nur 7 Feldern als unnötig komplex erwiesen; ein Modal würde den redaktionellen Lesefluss unterbrechen (Priorität Responsive-Qualität).

Felder gemäß SSOT §53: Name, E-Mail, Website/LinkedIn, Coaching-Schwerpunkt, „Arbeitest du bereits mit Klient:innen?", größte professionelle Herausforderung, „Was suchst du in ono?".

States: Default → inline Validation-Errors → Submitting (Button-Disabled) → Success (ersetzt Formular) → Error (sichtbarer Text + Retry, sobald echtes Backend existiert). Mobile: einspaltig, große Tap-Targets.

### K. Partner Conversion Flow

Landingpage → `#fuer-partner` → `PartnerSection` mit CTA „Partnerschaft besprechen" → `PartnerContactForm` direkt darunter (gleiches Inline-Prinzip, keine zusätzliche Modal-Ebene).

Felder gemäß SSOT §53: Name, Unternehmen, Rolle, E-Mail, Website, Art der möglichen Zusammenarbeit (ggf. Select mit Kategorien aus SSOT §9), kurze Nachricht. Bewusst schlanker als das Coach-Formular (sekundäre Zielgruppe, explorativer Charakter).

### L. Forms / Backend

**Umgesetzt (2026-08-28):** Formspree aktiv angebunden über `@formspree/react` (`useForm`/`ValidationError`), zwei getrennte Formulare wie empfohlen:
- Coach-Bewerbung: `mzebbkea`
- Partner-Kontakt: `meaqqpar`

Der alte Endpoint `mjgzlkrp` wurde **nicht** wiederverwendet — zwei frische Formulare wurden im Formspree-Dashboard neu angelegt. Submission-States (Default → Validation-Errors → Submitting → Success) über den `useForm`-Hook-State (`state.submitting`, `state.succeeded`, `state.errors` via `ValidationError`), identisches Pattern in beiden Formularen. Kein Fake-Erfolg mehr — `state.succeeded` kommt jetzt tatsächlich von Formspree.

**Weiterhin offen (Launch-Blocker, siehe U/O):** AVV/SCC-Nachweis mit Formspree, finaler Datenschutztext.

### M. SEO

- `<title>` und Meta-Description basierend auf Core Value Proposition (SSOT §16)
- `canonical` auf die finale Domain (abhängig von offener Domain-Frage)
- Open Graph + Twitter-Card — `og:image` benötigt Social-Preview-Asset (abhängig vom Logo)
- `lang="de"` bleibt (bereits korrekt)
- Genau eine `<h1>` (Hero), konsistente `<h2>`/`<h3>`-Hierarchie
- `robots.txt` sobald Domain feststeht
- `sitemap.xml` bei nur einer Seite mit geringem Mehrwert — nur bei Bedarf
- Structured Data (`Organization`) nur mit realen, geprüften Daten — nicht vor Klärung der Legal-Frage

### N. Analytics

**Für V1 wird Analytics vollständig zurückgestellt** — keine Wrapper-Vorbereitung, keine `track()`-Aufrufe, kein No-op-Modul, weder in Phase A noch in einer anderen V1-Phase. Eine zuvor angedachte modulare Abstraktionsschicht entfällt ersatzlos für V1: eine Vorbereitung für ein Feature zu bauen, das noch nicht gebraucht wird, ist zum jetzigen Zeitpunkt unnötige Komplexität (Priorität „Klarheit" vor „technische Eleganz", SSOT §55).

**Wann Analytics tatsächlich geplant wird:** erst, wenn ein echter Bedarf entsteht — z. B. sobald das erste Formular live Anfragen sammelt und Conversion-Sichtbarkeit gebraucht wird. Provider-Wahl (Plausible, Fathom, PostHog, GA4 …) und technische Einbindung (inkl. der dann nötigen Cookie-/Consent-Prüfung, siehe O) werden zu diesem Zeitpunkt als eigener, separater Planungsschritt behandelt — nicht vorab in Paket 6A.

### O. Legal / Datenschutz — technische Blocker vor Launch

- Impressum: weiterhin nur `[TODO]`-Platzhalter im Repo — reale, geprüfte Firmendaten fehlen.
- Datenschutzerklärung: final erst formulierbar, wenn Form-Backend (L) feststeht; da V1 ohne Analytics auskommt (siehe N), entfällt diese Abhängigkeit für den Datenschutztext vorerst — muss aber bei einer späteren Analytics-Einführung nachgezogen werden.
- Form-Provider-AVV: bei Formspree Nachweis/Verweis auf EU-SCC nötig.
- Cookie-/Consent-Bedarf: **wird vor Launch anhand aller tatsächlich eingesetzten Drittanbieter, Cookies und Storage-Mechanismen geprüft** (z. B. Formspree, ggf. Google-Fonts-Provider falls kein Self-Hosting möglich ist, jeder später hinzugefügte Analytics-Dienst) — keine pauschale Vorab-Aussage, dass kein Consent nötig sei. V1 kommt ohne Analytics und damit ohne Tracking-Cookies aus, das entbindet aber nicht von der Einzelfallprüfung der übrigen eingesetzten Dienste.
- Font-Hosting: bei Google-Fonts-Provider (statt Self-Hosting) in der Datenschutzerklärung zu nennen.
- Newsletter-Einwilligung: aktuell nicht im Scope (kein Newsletter in SSOT vorgesehen).
- **Es werden keine Rechtstexte erfunden** — alle Legal-Inhalte bleiben bis zur Lieferung klar markierte Platzhalter.

### P. Accessibility — Checkliste

- [ ] Semantisches HTML durchgängig (`header`/`nav`/`main`/`section`/`footer`)
- [ ] Eine `<h1>`, konsistente Heading-Hierarchie über alle 11 Sections
- [ ] Kontrastprüfung aller Farbpaarungen aus G gegen WCAG AA
- [ ] Vollständige Tastatur-Navigierbarkeit (Nav, Anchors, FAQ, LegalModal, beide Formulare)
- [ ] Sichtbare Focus-States auf allen interaktiven Elementen
- [ ] Skip-Link vor dem Header
- [ ] Formularfelder mit echten `<label>`-Verknüpfungen (bereits im Skeleton so umgesetzt)
- [ ] Fehlermeldungen als Text, nicht nur farblich
- [ ] Tap-Targets ≥ 44×44px auf Mobile
- [ ] `prefers-reduced-motion` respektiert
- [ ] Information nie ausschließlich über Farbe oder Position (Future-Zeitleiste trägt explizite Text-Labels „Als Nächstes"/„Perspektivisch", siehe I)

### Q. Responsive — Breakpoint-/Layout-Strategie

Ziel-Breakpoints: 360–390px, 768px, 1024px, 1440px+ (grob passend zu Tailwind `sm`/`md`/`lg`/`xl`, ggf. eigene Werte prüfen). Kritisch einzeln zu testen: H1 „Als Health Coach vorankommen. Gemeinsam." auf 360px, Mobile-Nav, Peer-Circle-Visual-Skalierung, Day-1-Hierarchie (Peer-Circles-Card muss auf Mobile dominant bleiben), Future-System-Lesbarkeit, Partner-Section, beide Formulare, Logo-Skalierung Header vs. Footer. Mobile-first wird fortgeführt (bestehende Repo-Konvention). Section-Spacing responsive über Tokens aus G statt Einzel-Utility-Klassen.

### R. Performance

- Logo-Asset vor Einbindung komprimieren/optimieren (aktuelle 3,2-MB-PNG ist das größte bekannte Performance-Risiko) — SVG bevorzugt für Wordmark, < 50 KB je Asset anstreben.
- Keine zusätzlichen Runtime-Dependencies (kein Animation-Framework, kein Slider, kein Video-Player).
- `BrandMotif` als reines SVG/CSS.
- Fonts: nur genutzte Schnitte laden, `font-display: swap`.
- Kein Hero-Video, kein großes Hintergrundbild (SSOT §51 — aktuell ohnehin kein Bildmaterial vorhanden).
- Standard-Vite-Build reicht aus, kein Code-Splitting/Lazy-Loading nötig bei dieser Seitengröße.

### S. Tests & QA

Kein automatisierter Test-Runner für V1 empfohlen — reine Marketing-Landingpage ohne komplexe Logik, Aufwand steht in keinem Verhältnis zum Nutzen (Priorität „Klarheit/Conversion" vor „technische Eleganz", SSOT §55). Stattdessen je Phase:

- `npm run build` fehlerfrei
- **Kein neues ESLint-Setup für V1** — im Projekt aktuell nicht vorhanden, wird nicht eigens für V1 nachgerüstet; Build + manuelles QA reichen zunächst als Fehlernetz
- Manuelles Responsive-QA auf den 4 Breakpoints
- Manuelles Keyboard-QA
- Formular-Tests manuell (automatisiert erst sinnvoll nach echtem Backend)
- Link-/Anchor-Test (alle Nav-Anchors + Footer-Partner-Link + CTA-Ziele)
- Lighthouse-Check vor jedem Deploy-Meilenstein
- Kontrastprüfung via Browser-DevTools/axe, kein CI-Tooling nötig für V1

### T. Implementierungsphasen

**Phase A — Design Tokens, Fonts, Global Styles**
Dateien: `tailwind.config.cjs`, `index.html`, `src/styles/index.css`. Arbeit: Farb-/Radius-/Spacing-Tokens (sofort umsetzbar, kein Blocker), Font-Einbindung (Instrument Serif/Geist self-hosted — abhängig von Font-Dateien, siehe U). Kein Analytics-Wrapper, kein ESLint-Setup — beides für V1 bewusst nicht vorgesehen (siehe N/S). Logo-Integration ist **nicht** Teil von Phase A, sondern folgt in Phase B, sobald das Asset vorliegt. Abhängigkeit: Font-Dateien für den vollständigen Abschluss der Font-Einbindung; Tokens sind davon unabhängig sofort umsetzbar. Review: Build läuft, Tokens nutzbar, keine funktionale Änderung.

**Phase B — Header + Hero**
Dateien: `Header.jsx`, `Hero.jsx`, `BrandMotif.jsx`, `public/brand/` (Logo-Ablage), i18n (`nav`, `hero`). Abhängigkeit: Phase A; **Logo-v1-Asset vom Nutzer** als phasenspezifische Voraussetzung für die finale Header-/Footer-Integration (siehe U) — UI kann mit Platzhalter-Wortmarke vorbereitet werden. Review: responsive auf 4 Breakpoints, Copy 1:1 SSOT, Kontrast geprüft.

**Phase C — Realität + Warum ono + Value Architecture**
Dateien: `RealitySection.jsx`, `ValueArchitecture.jsx`, i18n (`reality`, `valueArchitecture`). Abhängigkeit: A/B. Review: editorialer Rhythmus statt Grid, Anchor funktioniert.

**Phase D — Day-1 Experience**
Dateien: `DayOneSection.jsx` (+ Unterkomponenten für Peer Circles/Sessions). Arbeit: Peer Circles dominant/großformatig, Sessions sekundär, Netzwerk als knapper Text-Einstieg — keine drei gleichgewichteten Cards (siehe I). Abhängigkeit: A–C. Review: klare visuelle Hierarchie erkennbar, nicht symmetrisch.

**Phase E — Principles + Future**
Dateien: `PrinciplesSection.jsx`, `FutureSection.jsx` (Timeline-Pattern, keine Card-Variante von Day-1), i18n (`principles`, `future`). Abhängigkeit: A–D. Review: Future als typografische Evolution/Zeitleiste erkennbar, strukturell klar anders als Day-1 — nicht nur abgeschwächt.

**Phase F — Founding Members + Partner**
Dateien: `FoundingMembersSection.jsx`, `CoachApplicationForm.jsx`, `PartnerSection.jsx`, `PartnerContactForm.jsx`, i18n (`founding`, `coachForm`, `partner`, `partnerForm`). Abhängigkeit: A–E; Formspree-Entscheidung beeinflusst Details, blockiert UI-Umsetzung mit Platzhalter-Submit nicht. Review: beide Formulare nutzbar, Partner klar sekundär.

**Phase G — Mission + FAQ + Footer/Legal**
Dateien: `MissionFaqSection.jsx`, `Footer.jsx`, `LegalModal.jsx` (Tokens), i18n (`mission`, `faq`, `footer`, `legal`). Abhängigkeit: A–F; Legal-Daten vom Nutzer für finalen Content, Struktur vorher mit Platzhaltern möglich. Review: Partner-Link im Footer, LegalModal funktioniert.

**Phase H — SEO + Accessibility + Performance + QA**
Dateien: `index.html` (Meta/OG), `robots.txt`, diverse A11y-/Performance-Fixes. Analytics ist auch hier kein Thema (siehe N) — keine Wrapper-Vorbereitung, keine Provider-Anbindung; das wird erst als eigener Schritt geplant, wenn tatsächlicher Bedarf entsteht. Cookie-/Consent-Prüfung anhand der dann tatsächlich eingesetzten Drittanbieter (siehe O) gehört in diese Phase. Abhängigkeit: alle vorherigen Phasen + Domain-Entscheidung für finales SEO. Review: Checkliste P erfüllt, Lighthouse geprüft, Build fehlerfrei.

### U. Voraussetzungen und offene Punkte

Es gibt bewusst **keine globale Liste von „Blockern vor Implementierung"**. Stattdessen wird unterschieden zwischen (a) Voraussetzungen, die sich auf eine einzelne, konkrete Phase beziehen, und (b) Punkten, die ausschließlich den Live-Gang betreffen. Domain, Legal, Formspree und die Cookie-/Consent-Prüfung gehören ausdrücklich zu Gruppe (b) — sie blockieren **weder Phase A noch Phase B**, geschweige denn den Start der Umsetzung insgesamt. Analytics ist für V1 ohnehin komplett zurückgestellt (siehe N) und taucht deshalb gar nicht erst als Blocker auf.

#### Phase-spezifische Voraussetzungen

Diese betreffen jeweils nur eine einzelne Phase und lassen alle anderen Phasen unberührt:

- ~~**Phase A** (Font-Einbindung)~~ **erledigt (2026-08-28):** Instrument Serif + Geist sind self-hosted eingebunden (`public/fonts/`, `@font-face` in `src/styles/index.css`, OFL-lizenziert). Kein offener Punkt mehr.
- ~~**Phase B** (Logo-Integration)~~ **Asset geliefert (2026-08-28):** `public/brand/ono-logo-full.png` + `public/brand/ono-symbol.png` liegen vor (dunkle Varianten, transparent). Einbindung in Header/Footer/Favicon folgt weiterhin erst in Phase B selbst. Neu offen: laut SSOT §6 fehlt noch eine **helle Variante für dunkle Flächen** — erst relevant, sobald eine Section mit Ink-Hintergrund gebaut wird.
- ~~**Phase F** (Formular-Backend)~~ **erledigt (2026-08-28):** Formspree an beide Formulare angebunden, zwei neue Endpoints (`mzebbkea`, `meaqqpar`) — siehe L. Kein offener Implementierungspunkt mehr; verbleibt nur noch als Launch-Blocker (AVV/SCC), siehe unten.
- ~~**Phase G** (Legal-Content)~~ **erledigt (2026-08-28):** Reale Firmendaten sowie Formspree/Vercel-Nennung liegen vor und sind in `legal.impressumContent`/`legal.datenschutzContent` (DE) eingetragen. Kein offener Punkt mehr für DE.
- **Phase H** (SEO-Feinschliff, ein Teilaspekt): Die finale Domain-Entscheidung wird für `canonical`/`robots.txt`/Social-Preview benötigt — die übrige Accessibility-/Performance-/QA-Arbeit in Phase H ist davon unabhängig.

#### Launch-Blocker (betreffen den Live-Gang, nicht die Implementierung)

- ~~Domain-Entscheidung~~ **de facto erledigt** — läuft bereits live auf `openhealthclub.com`, offiziell final zu bestätigen falls eine andere Domain doch noch vorgesehen ist.
- ~~Reale Legal-/Firmendaten für Impressum/Datenschutz~~ **erledigt (DE)**, siehe oben.
- ~~Formspree AVV/SCC-Nachweis~~ **erledigt** — im Datenschutztext referenziert (SCC + geschlossener AVV, laut geliefertem Text).
- Restliche Cookie-/Consent-Prüfung: laut aktuellem Datenschutztext kein Tracking/keine Cookies im Einsatz — bleibt nur relevant, falls später Analytics dazukommt (siehe N).
- **Neu:** `en.js`-Legal-Inhalte sind nicht aktualisiert (weiterhin `[TODO]`) — nur relevant, falls die EN-Sprachumschaltung je aktiviert wird (aktuell nicht der Fall, siehe F).

Praktisch sind damit alle ursprünglichen Launch-Blocker für den DE-Betrieb erledigt.

#### Bereits entschieden (kein offener Punkt mehr)

- **Analytics:** für V1 vollständig zurückgestellt, keine Wrapper-Vorbereitung, kein `track()` (siehe N).
- **Sprache:** Deutsch live, EN-Struktur bleibt technisch erhalten, aber unveröffentlicht (siehe F).
- **Font-Hosting:** bevorzugt self-hosted (siehe G) — offen ist nur noch die Asset-Lieferung (siehe „Phase-spezifische Voraussetzungen" oben).
- **Tooling:** kein neues ESLint-Setup für V1 — im Projekt aktuell nicht vorhanden und wird nicht eigens nachgerüstet; `npm run build` + manuelles QA reichen zunächst (siehe S).

### V. Entscheidungen während der Umsetzung (keine Rückfrage nötig)

- Exakte Tailwind-Breakpoint-Werte (Standard vs. leicht angepasst)
- Interne Zerlegung von `DayOneSection`/`MissionFaqSection` in Unterkomponenten vs. inline
- Naming interner Prop-/Variant-Werte
- Sticky vs. static Header — kann in Phase B gezeigt statt vorab abgefragt werden
- `BrandMotif` als separate `.svg`-Datei vs. Inline-JSX-SVG

### W. Risiken (priorisiert)

1. Fehlendes Logo-Asset verzögert die Logo-Integration ab Phase B (nicht mehr Phase A, siehe U).
2. ~~Unklarer Formspree-Status~~ **erledigt** — beide Formulare final verdrahtet (siehe L). Verbleibendes Restrisiko: AVV/SCC-Nachweis noch offen (Launch-Blocker, siehe O).
3. Fehlende reale Legal-Daten verzögern echten Launch trotz fertiger Technik.
4. Research-Blue-Kontrast könnte in bestimmten Kombinationen WCAG AA nicht erfüllen — nicht eigenmächtig lösbar, Abstimmung mit Sol nötig.
5. Lange deutsche H1 auf kleinen Screens — Umbruchverhalten früh auf echten Geräten prüfen.
6. Domain-Unsicherheit kann SEO-/Legal-Arbeit in Phase H verzögern.
7. Self-Hosting von Instrument Serif/Geist erfordert die tatsächlichen Font-Dateien als Asset-Lieferung — bis dahin bleibt dieser Teil von Phase A offen (siehe U).
8. Content-Umfang für 11 Sections ist deutlich größer als bisheriger Platzhalter-Stand — Risiko bei später Sol-Copy-Lieferung.
9. Day-1-vs-Future-Verwechslungsgefahr, falls das visuelle System nicht konsequent über alle Komponenten angewendet wird.
10. Fehlendes automatisiertes Testing erhöht Abhängigkeit von sorgfältigem manuellem QA.

### X. Acceptance Criteria

- `npm run build` läuft fehlerfrei.
- Alle 11 strategischen Homepage-Blöcke aus H sind inhaltlich vorhanden und erscheinen in der vorgegebenen Reihenfolge auf der Seite — die technische Aufteilung in Komponenten darf von der Beispielstruktur in E abweichen, solange Lesbarkeit, Wartbarkeit und die strategische Reihenfolge gewahrt bleiben (keine Kopplung an eine fixe Komponentenzahl).
- Hero-Copy entspricht wortgleich SSOT §39.
- Marke ausschließlich `ono health`/`ono` lowercase; kein `text-transform: lowercase` auf normalem Fließtext.
- Day-1-Bereich kommuniziert ausschließlich `ono Netzwerk`/`ono Peer Circles`/`ono Sessions` als aktuell verfügbar.
- Future-Section visuell eindeutig von Day-1 unterscheidbar.
- Partner-Section über Header-Anchor UND Footer-Link erreichbar, visuell klar sekundär.
- Beide Formulare vollständig nutzbar (Validierung, Loading, Success) — **erledigt:** echtes Formspree-Backend angebunden, kein Fake-Erfolg mehr (siehe L).
- Kontrastprüfung aller finalen Farbpaarungen dokumentiert AA-Konformität oder benennt begründete Ausnahme.
- Seite funktioniert auf 360/768/1024/1440px ohne horizontales Scrollen oder überlappende Elemente.
- Lighthouse Accessibility-Score ≥ 95 vor Launch.
- Keiner der Launch-Blocker aus U (Domain-Feinschliff, Legal-Daten, Formspree-AVV, Cookie-/Consent-Prüfung) bleibt beim Live-Gang ungeklärt.

### Y. Empfehlung für den nächsten Schritt

**Update (2026-08-28): Phase A–H vollständig umgesetzt, Formspree angebunden, reale Legal-Texte eingetragen, Live-Deployment auf `openhealthclub.com` durchgeführt.** Alle ursprünglichen Launch-Blocker sind für den DE-Betrieb erledigt. Es gibt keinen offenen Implementierungs- oder rechtlichen Pflichtpunkt mehr — nur noch optionale Folgeschritte:

1. **Echte Fotos** statt Platzhalter (siehe `docs/photo-assets.md`) — 3 von 4 Positionen bereit für den Austausch, sobald Bildmaterial vorliegt.
2. **Finale Domain-Bestätigung** — aktuell läuft alles bereits dauerhaft auf `openhealthclub.com`; nur relevant, falls doch noch ein Domain-Umzug geplant ist.
3. **EN-Übersetzung der Legal-Texte**, falls die Sprachumschaltung später aktiviert wird (aktuell nicht live, siehe F).
4. **Analytics-Entscheidung**, falls und sobald gewünscht (siehe N) — inkl. dann nötiger Cookie-Consent-Prüfung.

Die Seite ist damit inhaltlich und rechtlich launch-bereit für den deutschsprachigen Betrieb.
