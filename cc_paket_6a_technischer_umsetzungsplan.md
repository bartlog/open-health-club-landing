# Paket 6A — Technischer Umsetzungsplan für Claude Code

Du arbeitest jetzt ausschließlich als **Lead Frontend Engineer mit gutem Product- und Designverständnis**.

Deine Aufgabe ist es, die bereits freigegebene Strategie-, UX- und Visual-Brand-Spezifikation technisch auf das bestehende Repository abzubilden.

## WICHTIG

Dies ist **nur ein Planungsauftrag**.

Noch NICHT:

- implementieren
- Dateien verändern
- Komponenten erstellen
- Dependencies installieren
- Fonts einbinden
- Assets verschieben
- Formulare anbinden
- CSS/Tailwind ändern
- SEO implementieren
- Analytics implementieren
- Routing hinzufügen
- Code refactoren

Nach dem Plan: **STOP**.

---

# 1. Verbindliche Quellen

Lies zuerst vollständig:

1. `ono_health_single_source_of_truth.md`
2. die bestehende `Plan.md`
3. `CLAUDE.md`
4. relevante aktive Dateien im Repository
5. relevante Config-Dateien

Die **Single Source of Truth** ist die höchste fachliche Instanz.

Wenn andere Dateien, ältere Pläne, archivierte Komponenten oder bestehender Code inhaltlich widersprechen, gilt:

**`ono_health_single_source_of_truth.md` gewinnt.**

Legacy-Inhalte dürfen nicht versehentlich wieder eingeführt werden.

Insbesondere NICHT als aktuelle Day-1-Leistung darstellen:

- ono Evidence Brief
- ono Practice Brief
- ono Knowledge Spaces
- Expert Network als fertiges Produkt
- Member Directory
- garantierte Partner Benefits
- Matching
- Marketplace
- AI-Produkte

Day 1 besteht ausschließlich aus:

1. `ono Netzwerk`
2. `ono Peer Circles`
3. `ono Sessions`

---

# 2. Deine Rolle

Du bist in diesem Schritt NICHT:

- Brand Strategist
- Creative Director
- Produktstratege
- Copy Lead

Die strategischen Leitplanken sind bereits entschieden.

Du darfst:

- technische Varianten bewerten
- kleinere UX-Details aus Implementierungssicht empfehlen
- auf technische Risiken hinweisen
- unnötige Komplexität reduzieren
- bessere Komponenten- oder Dateistrukturen vorschlagen

Du darfst NICHT:

- Positionierung verändern
- neue Value Pillars einführen
- neue Features erfinden
- Hero-Messaging neu schreiben
- die Marke anders kapitalisieren
- Coach und Partner gleich gewichten
- Future Features in die aktuelle Experience ziehen
- eine neue visuelle Designrichtung entwickeln

---

# 3. Verbindliche Marken- und UX-Entscheidungen

Folgendes ist gesetzt:

## Marke
`ono health`

Kurzform:
`ono`

Die Marke wird lowercase geschrieben.

Normale deutsche Texte NICHT künstlich lowercasen.

## Kategorie
**Das professionelle Netzwerk für Health Coaches**

## Hero
Eyebrow:
**Das professionelle Netzwerk für Health Coaches**

H1:
**Als Health Coach vorankommen. Gemeinsam.**

Subline:
**ono verbindet dich mit relevanten Peers, fundiertem Wissen und professionellen Zugängen – für deine fachliche und unternehmerische Entwicklung.**

Primary CTA:
**Teil des ono Netzwerks werden**

Secondary CTA:
**Was dich bei ono erwartet**

## Partner CTA
**Partnerschaft besprechen**

## Primäre Zielgruppe
Bereits aktive Health Coaches mit realer Klient:innen-Erfahrung.

## Sekundäre Zielgruppe
Potenzielle Partner.

## Value Architecture
CONNECT · GROW · KNOW · ACCESS

## Visual Territory
**Warm Intelligence**

## Creative Direction
**Warm Science. Serious Ambition.**

## Visual Core
**Editorial Intelligence × Human Connection**

## Logo
Logo v1 liegt vor und wird nicht neu gestaltet.

## Day 1
Nur:
- ono Netzwerk
- ono Peer Circles
- ono Sessions

---

# 4. Ziel dieses Pakets

Erstelle einen konkreten technischen Umsetzungsplan für die V1-Landingpage auf Basis des vorhandenen React/Vite/Tailwind-Repositories.

Der Plan soll so konkret sein, dass er nach Review in kleinen Schritten umgesetzt werden kann.

Noch kein Code.

---

# 5. Repository erneut gegen die SSOT prüfen

Prüfe den aktuellen Stand und bestätige oder korrigiere die Erkenntnisse aus Paket 1:

- React/Vite-Version
- Tailwind-Konfiguration
- aktive Komponenten
- i18n
- Fonts
- Assets
- Form
- Legal Modal
- SEO
- Analytics
- Vercel
- Routing
- Build
- Dependencies

Melde nur relevante Abweichungen.

---

# 6. Seitenarchitektur technisch abbilden

Die V1 ist eine Single-Page-Landingpage.

Es soll grundsätzlich KEIN Router eingeführt werden, solange du keinen zwingenden technischen Grund dafür findest.

Die strategische Homepage-Struktur lautet:

1. Header / Navigation
2. Hero
3. Realität professioneller Health Coaches
4. Warum ono / Value Architecture
5. Ab Start: ono Netzwerk + ono Peer Circles + ono Sessions
6. Qualitätsprinzipien
7. Wohin wir wollen
8. Founding Members / Fit + Coach CTA
9. Für Partner
10. Warum wir ono bauen / FAQ / Final CTA
11. Footer / Legal

Du darfst einzelne Punkte technisch in mehrere Komponenten zerlegen.

Du darfst aber die strategische Reihenfolge nicht ohne sehr guten Grund verändern.

---

# 7. Header / Anchor Navigation

Plane eine schlanke Navigation.

Vorgesehene Anchors:

- Warum ono
- Für Coaches
- Ausblick
- Für Partner
- Über uns

Primary CTA:
**Teil des ono Netzwerks werden**

Wichtig:

- `Für Partner` muss einen direkten Anchor-Link zur Partner-Section erhalten.
- Auch im Footer muss Partnerzugang klar auffindbar sein.
- Coaches bleiben visuell primär.

Plane:

- Desktop Header
- Mobile Navigation
- Sticky vs. static Empfehlung
- Anchor-Scroll-Verhalten
- Accessibility
- Focus States

---

# 8. Komponentenarchitektur

Schlage eine schlanke, verständliche React-Komponentenstruktur vor.

Beispielhafte Ebene:

- `Header`
- `Hero`
- `RealitySection`
- `ValueArchitecture`
- `DayOneSection`
- `PeerCirclesFeature`
- `SessionsFeature`
- `PrinciplesSection`
- `FutureSection`
- `FoundingMembersSection`
- `PartnerSection`
- `MissionSection`
- `FAQ`
- `CoachApplicationForm`
- `PartnerContactForm`
- `Footer`
- `LegalModal`

Aber:

Nicht blind übernehmen.

Prüfe, welche Komponenten wirklich sinnvoll eigenständig sind.

Vermeide:

- Micro-Components ohne Nutzen
- übermäßige Abstraktion
- generische "Section"-Komponenten, die Lesbarkeit verschlechtern
- unnötige UI-Library-Abhängigkeiten

---

# 9. Content-Architektur

Die Inhalte werden in den ersten Wochen häufig geändert.

Plane deshalb eine zentrale Content-Struktur, ohne ein CMS einzuführen.

Empfehlungsrichtung:

- zentrale Content-/Config-Datei(en)
- klare Trennung zwischen DE/EN
- keine strategischen Texte über 15 Komponenten verteilt
- Produktnamen, CTA, Navigation, FAQs und Future-Inhalte zentral pflegbar

Prüfe, ob das bestehende i18n-System dafür ausreicht.

Beantworte:

- beibehalten?
- vereinfachen?
- erweitern?
- zunächst nur DE live und EN technisch vorbereitet?

Keine unnötige Internationalisierungsarchitektur bauen.

---

# 10. Visual Design technisch planen

Plane die Umsetzung der folgenden Designrichtung:

## Farben

- Ink `#18221E`
- Bone `#F3EFE6`
- Paper `#FCFAF5`
- Muted Ink `#68716C`
- Border `#DAD8D0`
- Signal Clay `#C66F4E`
- Research Blue `#91AEB7`

Prüfe die konkreten Paarungen auf WCAG-AA-Kontrast.

Wenn eine Kombination nicht genügt:

Nicht eigenmächtig das gesamte Farbsystem verändern.

Stattdessen im Plan eine minimale notwendige Anpassung vorschlagen.

## Typografie

Arbeitshypothese:

- Instrument Serif für Display
- Geist für Body/UI

Prüfe:

- technisch sinnvolle Einbindung
- Performance
- Fallbacks
- Self-hosting vs. Provider
- bestehende Google-Font-Integration
- Auswirkungen auf DSGVO

Noch keine Fonts installieren.

## Tokens

Plane ein schlankes Token-System für:

- Farben
- Fonts
- max widths
- spacing
- radius
- ggf. shadows

Bevorzuge Tailwind-Konfiguration und/oder CSS Custom Properties passend zum bestehenden Stack.

Keine unnötige Design-System-Library.

---

# 11. Logo-Integration planen

Ein Logo v1 liegt vor.

Prüfe:

- aktuelles Dateiformat
- Dateigröße
- sinnvolle Ablage
- Header-Nutzung
- Footer-Nutzung
- Favicon
- Social Preview
- Light/Dark-Varianten

Das Logo NICHT redesignen.

Wenn für bestimmte Einsätze ein optimiertes Asset nötig ist:

Im Plan exakt benennen, welches Asset noch benötigt wird.

---

# 12. Open-Circle Brand Motif

Plane, wie das Open-Circle-Motiv sehr sparsam technisch eingesetzt werden kann.

Mögliche Anwendungen:

- Hero Background / Decoration
- Peer-Circle-Visual
- Section Divider
- Future-vs-Today-Klammer

Keine aufwendige Illustrationsengine.

Keine Canvas-/WebGL-Lösung.

Bevorzuge:

- CSS
- SVG
- einfache DOM-Elemente

Performance und reduced motion beachten.

---

# 13. Day-1-Section

Diese Section ist zentral.

Sie darf ausschließlich drei aktuelle Leistungen kommunizieren:

## ono Netzwerk
Peer-Austausch, ASK / GIVE / CONNECT, Moderation und gelegentliche kuratierte Introductions.

## ono Peer Circles
Kuratierte moderierte Kleingruppen.

## ono Sessions
Monatliche Health- oder Practice-Session.

Plane eine visuelle Hierarchie, in der:

**ono Peer Circles das größte Gewicht erhalten.**

Keine zusätzlichen aktuellen Feature Cards erfinden.

---

# 14. Qualitätsprinzipien

Evidence soll sichtbar bleiben, ohne einen `Evidence Brief` als aktuelles Produkt zu suggerieren.

Plane einen editorialen Abschnitt für:

- Evidence
- Curation
- Progress
- Generosity
- Integrity

Dieser Abschnitt soll Markenqualität erklären, nicht fünf neue Produkte darstellen.

---

# 15. Future Section

Plane ein visuell und semantisch eindeutig anderes System für:

## ALS NÄCHSTES

- Evidence-/Practice-Formate
- Knowledge Spaces
- Expert Access
- ausgewählte Partnerzugänge
- Profiles / Directory
- strukturiertere Referrals

## PERSPEKTIVISCH

- Education
- Partner Ecosystem
- Visibility
- Consumer Discovery
- Matching
- Marketplace
- weitere Infrastruktur

Wichtig:

Future-Inhalte dürfen NICHT wie aktuelle Feature Cards aussehen.

Plane konkrete visuelle Mechanismen, z. B.:

- andere Surface
- Outline statt Filled
- explizite Labels
- Timeline / Evolution
- reduzierte Kontraste

Empfiehl EIN System.

---

# 16. Partner Section

Partner sind sekundär, aber direkt erreichbar.

Plane:

- direkten Header-Anchor
- Footer-Link
- eigenständige, klar abgegrenzte Section
- passende visuelle Kontrastzone

Partner Value Phase 1:

- Relevant Access
- Learn
- Educate
- Pilot

Kernidee:

**Relevanz und Nähe statt Reichweite.**

Partner CTA:

**Partnerschaft besprechen**

Kein Fake-Partnerprogramm.
Keine Logo-Wall ohne echte Partner.
Keine Reichweitenclaims.

---

# 17. Coach Conversion Flow

Der Flow lautet:

Landingpage
→
kurzes Interesse-/Bewerbungsformular
→
persönlicher Kontakt
→
Membership

Kein Checkout.

Plane das Formular möglichst reibungsarm.

Aktuell sinnvolle Felder:

- Name
- E-Mail
- Website / LinkedIn
- Coaching-Schwerpunkt
- Arbeitest du bereits mit Klient:innen?
- wichtigste professionelle Herausforderung
- was suchst du in ono?

Prüfe kritisch:

- ein Formular vs. zwei Schritte
- Inline Section vs. Modal
- mobile UX
- Error States
- Success State

Empfiehl eine Lösung.

---

# 18. Partner Conversion Flow

Flow:

Landingpage
→
Partner-Section
→
Partnerschaft besprechen
→
kurzes Kontaktformular oder direkte Kontaktaufnahme

Mögliche Felder:

- Name
- Unternehmen
- Rolle
- E-Mail
- Website
- mögliche Art der Zusammenarbeit
- Nachricht

Empfiehl die schlankste sinnvolle Lösung.

---

# 19. Form-Backend

Im früheren Projekt existierte Formspree.

Prüfe den aktuellen Code und die verfügbaren Dependencies.

Im Plan:

- Empfiehl Formspree nur, wenn es technisch und organisatorisch sinnvoll bleibt.
- Benenne offene Datenschutz-/AVV-Fragen.
- Erfinde nicht, dass der alte Endpoint noch aktiv ist.
- Plane Submission States.
- Keine Fake-Erfolgsmeldung im finalen Produkt.

Noch nichts anbinden.

---

# 20. SEO

Plane ein minimales, sauberes SEO-Setup.

Mindestens:

- `<title>`
- Meta Description
- canonical
- Open Graph
- Social Preview
- `lang`
- semantische Headings
- robots
- sitemap nur wenn sinnvoll
- ggf. Organization-/WebSite-Structured-Data, aber nur wenn fachlich korrekt

Keine Keyword-Stuffing-Strategie.

---

# 21. Analytics

Noch nichts implementieren.

Empfiehl eine minimalistische Messstrategie.

Sinnvolle Events:

- page_view
- coach_cta_click
- partner_anchor_click
- partner_cta_click
- coach_application_started
- coach_application_submitted
- partner_contact_started
- partner_contact_submitted
- faq_opened

Bewerte:

- Plausible
- PostHog
- GA4
- zunächst kein Analytics

unter:

- DSGVO
- Consent-Aufwand
- Nutzen in der Founding Phase
- technische Einfachheit

Empfiehl eine Option, aber implementiere nichts.

---

# 22. Legal / Datenschutz

Der technische Plan muss klar markieren, was vor Live-Gang fehlt.

Insbesondere:

- Impressum
- Datenschutzerklärung
- reale Firmendaten
- Form-Provider
- Analytics
- Consent
- Font Hosting
- Newsletter-Einwilligung, falls später relevant

Keine Rechtstexte erfinden.

---

# 23. Accessibility

Plane mindestens WCAG-2.2-AA-Basics:

- semantisches HTML
- Heading-Hierarchie
- Kontrast
- Keyboard
- Focus
- Skip Link
- Form Labels
- Error Feedback
- Tap Targets
- reduced motion
- keine Information nur über Farbe

---

# 24. Responsive

Plane explizit für:

- 360–390 px
- 768 px
- 1024 px
- 1440+ px

Besonders kritisch:

- H1: `Als Health Coach vorankommen. Gemeinsam.`
- Navigation
- Peer-Circle-Visual
- Day-1-Hierarchie
- Future-System
- Partner-Section
- Formulare
- Logo

---

# 25. Performance

Bevorzuge:

- wenig JS
- keine unnötigen Dependencies
- keine Animation Library, sofern nicht zwingend nötig
- optimierte Logo-/Bildassets
- reduzierte Font-Last
- einfache SVG-/CSS-Motive

Keine Videos im Hero.
Kein WebGL.
Keine großen Background Assets.

---

# 26. Tests und QA

Da aktuell kein Test-Setup existiert:

Empfiehl nur Tests, die für diese Landingpage realen Nutzen haben.

Plane mindestens:

- Build
- Lint
- manuelles Responsive QA
- Keyboard QA
- Formular-Tests
- Link-/Anchor-Test
- Lighthouse / Performance Check
- Kontrastprüfung

Begründe, ob ein automatischer Test-Runner für V1 sinnvoll ist oder Overhead wäre.

---

# 27. Implementierungsphasen

Zerlege die spätere Umsetzung in kleine Review-Pakete.

Bevorzugte Größenordnung:

## Phase A
Design Tokens, Fonts, Logo, Global Styles

## Phase B
Header + Hero

## Phase C
Problem + Why ono + Value Architecture

## Phase D
Day-1 Experience mit Peer Circles und Sessions

## Phase E
Principles + Future

## Phase F
Founding Members + Partner

## Phase G
Forms + Mission + FAQ + Footer / Legal

## Phase H
SEO + Analytics-Abstraktion + Accessibility + Performance + QA

Challenge diese Aufteilung und verbessere sie, wenn technisch sinnvoll.

Nach jeder Phase soll ein Review möglich sein.

---

# 28. Was du NICHT planen sollst

Nicht für V1 vorsehen:

- Router ohne zwingenden Grund
- CMS
- Datenbank
- Login
- Member Dashboard
- Consumer Marketplace
- Matching Engine
- AI Assistant
- eigene Community-Plattform
- Research Database
- Partner Portal
- Payment-System
- komplexe Animationen
- große Component Library

---

# 29. Gewünschter Output

Liefere deinen Plan exakt in dieser Struktur:

## A. Executive Summary
Maximal 10 Punkte.

## B. Repository-Abgleich
Nur relevante Abweichungen zur bisherigen Analyse.

## C. Empfohlene technische Architektur
Kurz und präzise.

## D. Empfohlene Dateistruktur
Welche Dateien:
- bleiben
- geändert werden
- neu entstehen

Noch nichts ändern.

## E. Komponentenarchitektur
Mit kurzer Verantwortung jeder Komponente.

## F. Content- und i18n-Architektur
Mit Begründung.

## G. Visual-Design-Umsetzung
Tokens, Fonts, Logo, Layout, Circle Motif.

## H. Homepage-Section-Mapping
Für jede strategische Section:
- Komponente
- Datenquelle
- Anchor
- besondere technische Anforderungen

## I. Day-1-vs-Future-System
Exakte technische und visuelle Empfehlung.

## J. Coach Conversion Flow
Form-UX + technische Empfehlung.

## K. Partner Conversion Flow
Form-UX + technische Empfehlung.

## L. Forms / Backend
Empfehlung + offene Fragen.

## M. SEO
Konkreter Plan.

## N. Analytics
Konkrete Empfehlung, noch keine Implementierung.

## O. Legal / Datenschutz
Technische Blocker vor Launch.

## P. Accessibility
Konkrete Checkliste.

## Q. Responsive
Konkrete Breakpoint-/Layout-Strategie.

## R. Performance
Konkrete Maßnahmen.

## S. Tests & QA
Pragmatischer V1-Plan.

## T. Implementierungsphasen
Kleine, reviewbare Phasen.

Für jede Phase:
- Ziel
- Dateien
- Arbeit
- Abhängigkeiten
- Review-Kriterium

## U. Blockierende Entscheidungen vor Implementierung
Nur echte Blocker.

## V. Entscheidungen, die während der Umsetzung getroffen werden können
Keine unnötigen Rückfragen.

## W. Risiken
Maximal 10, priorisiert.

## X. Acceptance Criteria
Messbar und konkret.

## Y. Deine Empfehlung für den nächsten Schritt
Genau ein nächster Schritt.

---

# 30. Kritische Arbeitsweise

Deine Aufgabe ist nicht, die Spezifikation kreativ zu erweitern.

Deine Aufgabe ist:

**die definierte Strategie mit möglichst wenig technischer Komplexität hochwertig umzusetzen.**

Wenn du zwischen zwei technischen Lösungen wählen kannst:

Bevorzuge die einfachere, solange sie:

- die Brand respektiert
- responsive funktioniert
- zugänglich ist
- schnell lädt
- gut wartbar ist

Prioritäten:

1. Klarheit
2. Glaubwürdigkeit
3. Coach-Relevanz
4. Today-vs-Future-Ehrlichkeit
5. Conversion
6. Accessibility
7. Responsive Qualität
8. Performance
9. Visual Polish
10. technische Eleganz

---

# 31. STOP

Nach deinem vollständigen Plan:

**STOP.**

Noch nichts implementieren.

Keine Dateien verändern.

Keine Dependencies installieren.

Warte auf unser Review und ausdrückliche Freigabe.
