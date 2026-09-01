# ono health — Single Source of Truth
## Brand, Positionierung, UX und Landingpage-Spezifikation

**Status:** konsolidierter, aktueller Stand vor Übergabe an Claude Code  
**Zweck:** verbindliche strategische und gestalterische Grundlage für Planung und Umsetzung der initialen ono-health-Landingpage  
**Marke:** `ono health`  
**Kurzform:** `ono`

> Dieses Dokument ist die einzige gültige Quelle für die Landingpage.  
> Frühere Rebrand-Stände, Plan-Versionen, Archiv-Komponenten und abweichende Day-1-Featurelisten sind **Legacy** und dürfen nicht mit dieser Spezifikation vermischt werden.

---

## Change Log

Wird bei jeder Live-Änderung, die von dieser Spezifikation abweicht, unmittelbar nachgeführt (Ergänzung/Korrektur, nicht rückwirkend umformuliert).

- **2026-08-28** — `Muted Ink` von `#68716C` auf `#5E6661` geändert (WCAG-AA-Kontrast-Fix, siehe Abschnitt „Muted Ink"), inkl. neuer verbindlicher Regel zur Verwendung.
- **2026-08-31** — Themen-Liste in Abschnitt „Health Coaching endet nicht beim Coaching" (unten) aktualisiert: `AI`/`Tools` zu `AI und andere Tools` zusammengeführt, `Positionierung` → `Positionierung und Sichtbarkeit`, `Pricing` → `Angebotsvarianten und Preismodelle`, `Rechtliche Sicherheit` ergänzt, Reihenfolge angepasst.
- **2026-08-31** — Abschnitt „7. Founding Members / Fit" ergänzt: Wedge+Umbrella-Logik dokumentiert — Health Coaches bleiben primäre/kommunikative Zielgruppe (Hero/Positionierung unverändert), zusätzlich explizite Offenheit für angrenzende selbstständige Health Professionals bei passender Arbeitsweise/Haltung. Live umgesetzt als neuer editorialer Textblock „Unterschiedliche Spezialisierungen. Ein gemeinsamer Anspruch." oberhalb der Founding-Member-Kriterienliste, plus leichte Öffnung der FAQ-Antwort „Muss ich bereits zertifizierter Health Coach sein?".
- **2026-08-31** — Wedge+Umbrella-Botschaft zusätzlich früher auf der Seite platziert: neuer, ruhiger Editorial-Hinweis (2 kurze Absätze, kein Card/Chip-Look) zwischen „3. Warum ono / Value Architecture" und „So erlebst du ono" (Day-1). Founding-Members-Block „Unterschiedliche Spezialisierungen…" dafür gekürzt (Spezialisierungen jetzt als ruhige Inline-Reihe statt ausformulierter Aufzählung, Redundanz vermieden). Zusätzlich: Sessions-Foto in Day-1 wieder entfernt (wirkte als kleines Thumbnail wie ein Fremdkörper neben dem großen Peer-Circles-Foto) — `ono Sessions` kommuniziert jetzt rein textlich, siehe `docs/photo-assets.md`.
- **2026-08-31** — Editorial-Hinweis (siehe oben) um kleine Headline „Health Coaching, bewusst weit gedacht." ergänzt, Copy leicht präzisiert (jetzt explizit „ono richtet sich an Health Coaches mit unterschiedlichen Spezialisierungen…" als Einstieg).
- **2026-08-31** — Editorial-Hinweis von zentriert auf Zweispalten-Komposition umgestellt (Headline links, Copy rechts, wie RealitySection/PrinciplesSection), vertikales Padding reduziert, damit er sich ins bestehende Editorial-Grid einfügt statt isoliert zu wirken. Copy final: „Auch selbstständige Ärzt:innen, Heilpraktiker:innen, Therapeut:innen und andere Health Professionals sind willkommen…" (statt „Gleichzeitig ist das Netzwerk offen für…").

---

# 1. Ausgangslage

ono health baut zunächst ein professionelles Netzwerk für Health Coaches auf und entwickelt daraus perspektivisch ein breiteres Health Ecosystem.

Die strategische Reihenfolge lautet:

Health Coaches  
→ relevantes Netzwerk  
→ konkreter Member Value  
→ wiederkehrende Nutzung und Membership  
→ Partner Ecosystem  
→ mehr Wissen, Zugang und Opportunities  
→ perspektivisch Sichtbarkeit, Consumer Discovery, Matching und Marketplace

Die Website darf diese größere Vision zeigen, muss aber jederzeit klar unterscheiden zwischen:

- **ab Start tatsächlich verfügbar**
- **als Nächstes geplant**
- **langfristiger Perspektive**

---

# 2. Zweck der initialen Website

Die Landingpage hat drei Jobs.

## 2.1 Marke und Mission

Sie erklärt:

- Was ist ono?
- Warum existiert ono?
- Wofür steht ono?
- Welche professionelle Welt will ono für Health Coaches schaffen?

## 2.2 Health Coaches gewinnen

Potenzielle Mitglieder sollen verstehen:

- Ist ono für mich?
- Welches Problem löst ono?
- Was bekomme ich ab Start konkret?
- Warum ist ono mehr als eine WhatsApp-Gruppe?
- Wie hilft mir ono fachlich und unternehmerisch?
- Welche größere Vision steckt dahinter?
- Was wird von mir als Mitglied erwartet?
- Was ist mein nächster Schritt?

## 2.3 Partner interessieren

Potenzielle Partner sollen verstehen:

- Warum ist ono für uns relevant?
- Wer ist im Netzwerk?
- Welche Form der Zusammenarbeit ist in der Startphase realistisch?
- Welcher Nutzen kann heute entstehen?
- Was kann mit wachsendem Netzwerk später entstehen?
- Wie starten wir ein Gespräch?

**Health Coaches sind die primäre Zielgruppe.**  
**Partner sind die sekundäre Zielgruppe.**

---

# 3. Technischer Ausgangspunkt

Der bestehende Stack ist für eine schlanke Landingpage geeignet:

- React 18.2
- Vite 5
- JavaScript / JSX
- Tailwind CSS 3.4.7
- Single Page
- kein Router
- mobile-first
- schlankes DE/EN-i18n über `LanguageContext`
- Vercel Deployment
- Lucide Icons vorhanden

Aktive Komponenten:

- `Hero.jsx`
- `FormSection.jsx`
- `Footer.jsx`
- `LegalModal.jsx`

Der Bestand enthält derzeit:

- kein belastbares SEO-Setup
- kein Analytics
- kein CRM
- kein Cookie-Consent
- kein vollständiges Legal-Set
- kein finales ono Design System

## Behalten

- Vite + React
- Tailwind
- bestehende schlanke i18n-Logik
- LegalModal als technische Basis
- Vercel
- leichte Form-Lösung ohne eigenes Backend, sofern datenschutzrechtlich geklärt

## Legacy / nicht übernehmen

- Open Health Club
- The Ever Club
- alte Claims
- alte Farben
- alte Mitgliederzahlen
- alte Featurelisten
- archivierte Komponenten als technische Grundlage

Archivierte Texte dürfen ausschließlich als Research-Rohmaterial dienen.

---

# 4. Rollenverteilung

## Sol

Strategische Verantwortung für:

- Brand Strategy
- Positionierung
- Messaging
- UX Strategy
- Informationsarchitektur
- Visual Brand Direction
- kritische Reviews

## NotebookLM / Gemini

Geeignet für:

- Quellen-Grounding
- Workshop-Dokumente
- Coach-Interviews
- Research-Sammlungen
- Evidence-Sammlungen
- Muster und Widersprüche in Quellen

Nicht primär Creative Director.

## Claude Code

Rolle:

**Lead Frontend Engineer mit gutem Product- und Designverständnis.**

Claude Code soll:

- Repository und technische Constraints berücksichtigen
- die definierte UX technisch planen
- Komponenten sauber strukturieren
- responsive Design umsetzen
- Accessibility, Performance, Forms und SEO technisch umsetzen
- kleinere UI-Entscheidungen innerhalb dieser Leitplanken treffen

Claude Code soll NICHT:

- die Kernpositionierung verändern
- neue Brand Territories erfinden
- die Value Architecture verändern
- Zukunftsangebote als aktuelle Produkte darstellen
- Partner gleichrangig mit Coaches positionieren
- aus eigener Initiative ein anderes Visual System etablieren

---

# 5. Markenname und Schreibweise

## Offizielle sichtbare Marke

**`ono health`**

## Kurzform

**`ono`**

## Verbindliche Schreibregel

Der Markenname selbst wird immer lowercase geschrieben:

- `ono health`
- `ono`
- `ono Netzwerk`
- `ono Peer Circles`
- `ono Sessions`
- `ono Evidence Brief`
- `ono Knowledge Spaces`
- `ono Access`

Normale deutsche Sätze folgen weiterhin der regulären Groß-/Kleinschreibung.

### Technische Vorgabe

Falls die Marke als Text statt als Logo-Asset gerendert wird, darf `text-transform: lowercase` ausschließlich auf das Brand-Element angewendet werden.

**Nie** `text-transform: lowercase` auf vollständige Headlines, Buttons, Navigationseinträge oder deutsche Fließtexte anwenden.

---

# 6. Logo v1

Ein Logo v1 liegt vor.

Charakteristisch ist die offene Kreisform der Bildmarke in Kombination mit der lowercase-Wortmarke.

Die offene Kreisform passt strategisch zu:

- Peer Circle
- Verbindung
- Offenheit
- Knowledge Lens
- Evidence Focus
- Ecosystem
- kontinuierlicher Entwicklung

Das Logo soll nicht durch generische zusätzliche Health-Symbole ergänzt werden.

## Für V1 vorzusehen

- Full Logo / Wordmark
- Symbol-only
- helle Variante auf dunklem Grund
- dunkle Variante auf hellem Grund
- Prüfung einer Small-Size-Optimierung für Favicon / Social Avatar

Das Logo wird nicht eigenmächtig durch Claude Code neu gestaltet.

---

# 7. Kategorie

**ono ist das professionelle Netzwerk für Health Coaches.**

ono ist aktuell nicht primär:

- Community-Plattform
- Coach-Verzeichnis
- Business-Coaching-Programm
- Weiterbildungsinstitut
- Health-News-Portal
- Rabattclub
- Supplement-Plattform
- Consumer Marketplace
- SaaS-Produkt

Die Community ist ein wichtiger sozialer Layer des Netzwerks, aber nicht die gesamte Kategorie.

---

# 8. Primärer ICP

Der initiale Kern-ICP lautet:

**Bereits aktive Health Coaches mit realer Klient:innen-Erfahrung, professionellem Anspruch und dem Wunsch, fachlich und unternehmerisch voranzukommen.**

Bevorzugte Merkmale:

- erste oder wiederkehrende zahlende Klient:innen
- reale Coaching-Erfahrung
- klares professionelles Commitment
- Bereitschaft, Zeit und Geld in professionelle Entwicklung zu investieren
- Interesse an starken Peers
- Bereitschaft, selbst beizutragen
- evidence-informed Haltung
- Interesse an fachlicher und unternehmerischer Entwicklung

Neu zertifizierte Coaches können passen, sind aber **nicht** der Kern des initialen Targetings.

---

# 9. Sekundäre Zielgruppe: Partner

Mögliche Partner:

- Health Tech
- Labore
- Diagnostik
- Wearables
- Konferenzen
- Education
- Software
- Plattformen
- professionelle Services
- ausgewählte Health-Unternehmen

Partner sollen Health Coaches als relevante professionelle Anwender, Multiplikatoren, Sparringspartner und perspektivische Distributionsebene verstehen.

---

# 10. Purpose

**Health Coaches sollten professionelle Exzellenz nicht allein entwickeln müssen.**

Health Coaches müssen neben der Arbeit mit Klient:innen zahlreiche fachliche, unternehmerische und technologische Themen selbst organisieren.

ono reduziert diese professionelle Fragmentierung.

---

# 11. Vision

**Eine Welt, in der Health Coaching eine vernetzte, evidenzorientierte und professionell starke Disziplin ist.**

ono will dazu beitragen, Health Coaching professionell weiterzuentwickeln – mit:

- starken Praktiker:innen
- relevanten Beziehungen
- gut kuratiertem Wissen
- professioneller Entwicklung
- einem vertrauenswürdigen Health Ecosystem

---

# 12. Mission

**ono bringt Health Coaches mit den richtigen Menschen, relevantem Wissen und professionellen Zugängen zusammen, damit sie ihre Arbeit und ihr Business kontinuierlich weiterentwickeln können.**

---

# 13. Das Problem, das ono besitzt

Das übergeordnete Problem ist:

## Professional Fragmentation

Als Health Coach musst du zu viele relevante Dinge allein zusammensuchen und lösen.

Zum Beispiel:

- Peers
- Business-Wissen
- Research
- Expert:innen
- Tools
- Partner
- Kooperationen
- Opportunities

Folgen:

- Zeitverlust
- Unsicherheit
- Isolation
- schlechtere Entscheidungen
- verpasste Kooperationen
- unnötiger Research-Aufwand
- langsamerer Fortschritt

---

# 14. Das Outcome, das ono besitzt

Nicht:

- mehr Content
- mehr Networking
- mehr Leads als pauschales Versprechen

Sondern:

## Better professional progress

Deutsch:

**Besser arbeiten. Besser entscheiden. Gemeinsam vorankommen.**

ono soll Coaches dabei unterstützen:

- fachlich besser zu werden
- bessere professionelle Entscheidungen zu treffen
- ihr Business weiterzuentwickeln
- relevante Menschen schneller zu finden
- von Erfahrungen anderer zu profitieren
- Zugang zu relevanten Möglichkeiten zu bekommen

---

# 15. Brand Idea

**Better health coaches, together.**

Diese Aussage ist eine übergeordnete Brand-Idee, nicht zwingend die Hero-Headline.

---

# 16. Core Value Proposition

**ono verbindet Health Coaches mit relevanten Menschen, Wissen und professionellen Zugängen – für ihre fachliche und unternehmerische Entwicklung.**

---

# 17. Value Architecture

Die verbindliche Value Architecture lautet:

## CONNECT
**Die richtigen Menschen.**

## GROW
**Fachlich und unternehmerisch vorankommen.**

## KNOW
**Relevantes Wissen besser einordnen.**

## ACCESS
**Zugang zu relevanten Expert:innen, Möglichkeiten und Partnern.**

CONNECT · GROW · KNOW · ACCESS ist die Produkt-/Value-Architektur.

Sie ist **nicht** die eigentliche Markenpositionierung.

---

# 18. Rolle von Business Development

Business-Themen werden ausdrücklich nicht versteckt.

Sie gehören zu professioneller Exzellenz.

Geeignete Themen:

- Positionierung
- Pricing
- Marketing
- Sales
- Content
- AI
- Business Model
- Kundengewinnung
- professionelle Praxisentwicklung

ono ist trotzdem kein Business-Coaching-Programm mit einem geschlossenen Umsatz- oder Lead-Versprechen.

Interner Qualitätsfilter:

**Ambition without hustle.**

---

# 19. Rolle von Evidence

Evidence bleibt ein zentraler Markenwert und Differentiator.

In Phase 1 ist Evidence primär:

- Qualitätsstandard
- Content-Prinzip
- Auswahlkriterium für Sessions
- Kriterium für Quellen und Expert:innen
- Haltung bei Health-Themen

Ein regelmäßiger `ono Evidence Brief` ist **nicht** als Day-1-Leistung garantiert.

Interner Qualitätsfilter:

**Evidence without overwhelm.**

---

# 20. Rolle von Community

Community ist:

- sozialer Delivery Layer
- Relationship Layer
- Peer-Learning-Raum
- Retention Layer
- potenzieller Moat

Die Community ist **nicht** das alleinige Markenversprechen.

Interner Qualitätsfilter:

**Community without noise.**

---

# 21. Rolle von Access

Access ist kurzfristig selektiv und manuell.

Langfristig kann es zu einem starken Netzwerkeffekt und wirtschaftlichen Asset werden.

ono ist kein Rabattclub.

Interner Qualitätsfilter:

**Access without compromise.**

---

# 22. Brand Values

## Evidence
Wir unterscheiden Information, Hypothesen und Evidenz.

## Curation
Wir filtern, statt einfach mehr anzubieten.

## Progress
Wissen und Beziehungen sollen zu besserem professionellem Handeln führen.

## Generosity
Ein starkes Netzwerk entsteht durch Geben und Nehmen.

## Integrity
Vertrauen steht über kurzfristigem wirtschaftlichem Nutzen.

---

# 23. Brand Personality

ono ist:

- intelligent
- warm
- präzise
- progressiv
- grounded

ono ist nicht:

- wellnessig
- esoterisch
- klinisch kalt
- hustlig
- elitär
- guruhaft
- pseudo-wissenschaftlich

---

# 24. Brand Archetype

## Sage — ca. 50 %
Wissen, Orientierung, Evidence, Klarheit

## Connector — ca. 30 %
Beziehungen, Austausch, Generosity

## Builder — ca. 20 %
Fortschritt, Umsetzung, Business

---

# 25. Brand Tensions

ono balanciert bewusst:

## Warm ↔ Scientific
**Warm Science**

## Ambitious ↔ Grounded
**Serious Ambition**

## Curated ↔ Welcoming
**Standards without status games**

## Evidence ↔ Innovation
**Curious, not credulous**

## Business ↔ Health
**Professional Practice**

## Today ↔ Future
**Build transparently**

---

# 26. Day-1-Angebot: verbindlicher Scope

ono startet bewusst schlank.

Die Website darf ab Start nur folgende drei Ebenen als tatsächlich verfügbar kommunizieren:

## 26.1 ono Netzwerk

Sozialer Netzwerk-Layer, zunächst voraussichtlich über WhatsApp.

Enthält:

- offenen Austausch auf Augenhöhe
- ASK / GIVE / CONNECT
- aktive Moderation
- gelegentliche kuratierte Introductions
- relevante Hinweise und Opportunities

WhatsApp ist der technische Kanal, nicht das Produkt.

## 26.2 ono Peer Circles

Das zentrale wiederkehrende Member-Format.

Startannahme:

- kleine kuratierte Gruppen
- ungefähr 6–8 Coaches
- moderiert
- reale fachliche oder unternehmerische Herausforderungen
- Peer Feedback
- Commitments
- wiederkehrender Rhythmus

Peer Circles sind der primäre Retention-Test.

## 26.3 ono Sessions

Ein hochwertiges gemeinsames Format pro Monat.

Alternierend bzw. nach Bedarf:

### ono Health Session
Fachliche, wissenschaftliche oder methodische Themen.

### ono Practice Session
Business, Positionierung, Pricing, Marketing, Sales, AI und professionelle Praxisentwicklung.

Formatprinzip:

**Kurzer Input. Viel Austausch. Konkreter Transfer.**

---

# 27. Nicht als Day-1-Leistung versprechen

Folgende Angebote gehören **nicht** in eine „ab Start verfügbar“-Liste:

- regelmäßiger ono Evidence Brief
- regelmäßiger ono Practice Brief
- ono Knowledge Spaces
- formales Expert Network
- strukturierter Referral Marketplace
- Member Directory
- garantierte Partner Benefits
- ausgebaute Pilotprogramme
- Consumer Discovery
- Matching
- Marketplace
- eigene AI-Produkte

Diese Elemente sind mögliche nächste Entwicklungsstufen.

---

# 28. Als Nächstes mögliche Angebote

Nur als klar markierter Ausblick kommunizieren:

- kuratierte Evidence-/Practice-Formate
- Knowledge Spaces
- strukturierter Expert Access
- ausgewählte Partnerzugänge
- Member Profiles / Directory
- systematischere Referrals und Collaboration
- Education-Angebote

Diese Angebote werden erst produktisiert, wenn:

1. echter Member-Bedarf sichtbar ist,
2. die Delivery qualitativ zuverlässig möglich ist,
3. ein klarer Owner existiert,
4. Kadenz und Aufwand realistisch sind.

---

# 29. Langfristige Perspektive

Perspektivisch kann ono entwickeln:

- breiteres Partner Ecosystem
- Professional Tools
- Visibility
- Education
- Referral Infrastructure
- Consumer Discovery
- Matching
- Marketplace
- weitergehende professionelle Infrastruktur

Diese Punkte sind **Vision**, nicht aktuelles Produkt.

---

# 30. Operativer Grundsatz

**Promise less. Deliver better. Learn fast.**

Manuelle Delivery ist in der Founding Phase ausdrücklich erlaubt und erwünscht, wenn sie schnelleres Lernen ermöglicht.

---

# 31. V1 Delivery Stack

## Netzwerk
WhatsApp Community

## Peer Circles
Zoom oder Google Meet  
+ einfacher Circle Guide / Notion / Google Doc

## ono Sessions
Zoom oder Google Meet  
+ Kalender-Einladung

## Coach-Interesse
Landingpage-Formular  
+ datenschutzrechtlich geprüfte schlanke Form-Lösung

## Member Administration
manuell / Notion / Tabelle

## Knowledge Platform
noch keine eigene Plattform

## Matching
kein automatisches Matching

## Partner
manuelle Gespräche, Roundtables und kleine Piloten

Die Landingpage darf keine Software-Produktwelt suggerieren, die operativ noch nicht existiert.

---

# 32. Partner Value Proposition in Phase 1

ono verkauft Partnern am Anfang **nicht Reichweite**.

Der realistische Nutzen ist:

## Relevant Access
Zugang zu einer kleinen, passenden Gruppe professioneller Health Coaches.

## Learn
Qualitatives Product- und Market-Feedback.

## Educate
Relevante fachliche Sessions, sofern der Member Value im Vordergrund steht.

## Pilot
Kleine Tests oder Pilotprogramme mit professionellen Anwender:innen.

Kernidee:

**Relevanz und Nähe statt Reichweite.**

---

# 33. Partner Philosophy

**MEMBER VALUE FIRST.**

**EDUCATION FIRST. SALES SECOND.**

**TRANSPARENCY ALWAYS.**

Partnerangebote werden kuratiert und transparent gekennzeichnet.

Die Marke soll langfristiges Vertrauen nicht gegen kurzfristigen Partnerumsatz eintauschen.

---

# 34. Grundlegende UX-Entscheidung

V1 wird als **eine fokussierte Homepage** gebaut.

Keine separate gleichwertige Coach- und Partner-Hauptseite für V1.

Die Coach-Story dominiert.

Der Partner-Bereich ist sekundär, aber direkt erreichbar.

---

# 35. Navigation

Empfohlene V1-Navigation:

- Warum ono
- Für Coaches
- Ausblick
- Für Partner
- Über uns

Primary CTA im Header:

**Teil des ono Netzwerks werden**

## Direkter Partnerzugang

`Für Partner` erhält im Header einen direkten Anchor-Link zur Partner-Section.

Der Footer enthält ebenfalls einen gut sichtbaren Link:

**Für Partner / Partnerschaft besprechen**

So bleibt die Coach-Hierarchie erhalten, ohne Partner auf der Longpage zu verstecken.

---

# 36. Coach User Journey

Die gewünschte mentale Reise:

1. Das ist für Health Coaches wie mich.
2. Die verstehen meine professionelle Realität.
3. ono ist mehr als eine Chatgruppe.
4. Ich erkenne den konkreten Day-1-Wert.
5. Peer Circles und Sessions könnten mir wirklich helfen.
6. Evidence und Qualität scheinen ernst genommen zu werden.
7. Die größere Vision ist nachvollziehbar, aber ehrlich als Zukunft markiert.
8. Ich möchte mehr erfahren bzw. Teil des Netzwerks werden.

---

# 37. Primary CTA

**Teil des ono Netzwerks werden**

Der CTA führt in der Founding Phase nicht direkt in einen Checkout.

Bevorzugter Funnel:

Landingpage  
→ kurzes Interesse / Bewerbung  
→ persönlicher Kontakt  
→ Membership

Die frühe Phase dient gleichzeitig Customer Research und Curation.

---

# 38. Partner CTA

**Partnerschaft besprechen**

Nicht:

**Partner werden**

Der CTA soll ein exploratives Gespräch signalisieren und kein bereits standardisiertes Partnerprogramm vortäuschen.

---

# 39. Hero

## Eyebrow

**Das professionelle Netzwerk für Health Coaches**

## H1

**Als Health Coach vorankommen. Gemeinsam.**

Diese Headline adressiert sowohl etablierte als auch wachsende Coaches und vermeidet den Eindruck, ono richte sich primär an Gründer:innen einer neuen „Praxis“.

## Subline

**ono verbindet dich mit relevanten Peers, fundiertem Wissen und professionellen Zugängen – für deine fachliche und unternehmerische Entwicklung.**

## Primary CTA

**Teil des ono Netzwerks werden**

## Secondary CTA

**Was dich bei ono erwartet**

## Supporting Line

**Wir starten bewusst mit einer kleinen, kuratierten Gruppe von Founding Members.**

---

# 40. Schlanke Homepage-Struktur

Die V1-Homepage soll ungefähr 9 Kernsektionen haben.

## 1. Hero
Kategorie, H1, Nutzen, CTA.

## 2. Die Realität professioneller Health Coaches
Problem / Professional Fragmentation.

Mögliche Botschaft:

**Health Coaching endet nicht beim Coaching.**

Themen:

- Positionierung und Sichtbarkeit
- Kundengewinnung
- Angebotsvarianten und Preismodelle
- Rechtliche Sicherheit
- AI und andere Tools
- Kooperationen
- Studien einordnen
- fachlich dranbleiben

## 3. Warum ono / Value Architecture
Kurze Erklärung des Netzwerkgedankens und CONNECT · GROW · KNOW · ACCESS.

Keine lange Featureliste.

## 4. Ab Start: So erlebst du ono
Nur drei konkrete Ebenen:

- ono Netzwerk
- ono Peer Circles
- ono Sessions

Peer Circles erhalten das größte visuelle Gewicht.

## 5. Qualitätsprinzipien
Evidence, Curation, Progress, Generosity und Integrity.

Hier kann der Unterschied zu generischen Communities sichtbar werden, ohne noch nicht verfügbare Produkte zu versprechen.

## 6. Wohin wir wollen
Klar markierter Zukunftsbereich:

- als Nächstes
- perspektivisch

Knowledge, Evidence-Formate, Experts, Access, Visibility und Marketplace gehören hierhin.

## 7. Founding Members / Fit
Für wen ono gedacht ist und welche Haltung Mitglieder mitbringen sollten. Health Coaches bleiben die primäre, kommunikative Zielgruppe (§ oben) — zusätzlich ausdrücklich offen für angrenzende selbstständige Health Professionals (z.B. Ärzt:innen, Heilpraktiker:innen, Therapeut:innen aus Longevity, Ernährung, Fitness, Stoffwechselgesundheit, Gewichtsmanagement, Schlaf, Stress, Women's Health, Prävention u.a.), sofern klientennahe Arbeitsweise und Haltung passen. Kein Umstieg auf „Health Professionals" als Oberkategorie — Wedge (Health Coaches) + Umbrella (verwandte Professionals), nicht Ersatz. Siehe Change Log 2026-08-31.

Primary CTA.

## 8. Für Partner
Relevant Access · Learn · Educate · Pilot.

Partner CTA.

## 9. Warum wir ono bauen + FAQ + Final CTA
Founder-/Mission-Trust, zentrale Einwände und Abschluss.

Falls Content-Menge oder visuelle Dramaturgie es sinnvoll machen, dürfen Mission, FAQ und Final CTA technisch getrennte Sections sein. Strategisch bleiben sie jedoch ein kompakter Abschlussblock.

---

# 41. Today vs Future — verbindliches Kommunikationssystem

## AB START

Verben:

- ono bietet
- du kannst teilnehmen
- Mitglieder können
- ab Start

Darf nur enthalten:

- ono Netzwerk
- ono Peer Circles
- ono Sessions
- ggf. einzelne reale kuratierte Introductions / Opportunities innerhalb des Netzwerks

## ALS NÄCHSTES

Verben:

- wir wollen ergänzen
- wir entwickeln
- als Nächstes
- sobald ein echter Bedarf sichtbar ist

Mögliche Themen:

- Evidence-/Practice-Formate
- Knowledge Spaces
- Expert Access
- Partnerzugänge
- Directory / Profiles
- strukturiertere Referrals

## PERSPEKTIVISCH

Verben:

- perspektivisch
- daraus kann entstehen
- mit wachsendem Netzwerk
- langfristig

Mögliche Themen:

- Visibility
- Consumer Discovery
- Matching
- Marketplace
- weitere Infrastruktur

**Future darf niemals identisch wie ein aktuelles Feature gestaltet oder formuliert werden.**

---

# 42. Hero- und Copy-Prinzipien

ono spricht:

- direkt
- intelligent
- warm
- präzise
- evidence-aware
- unaufgeregt

Vermeiden:

- „führende Community“
- „exklusives Netzwerk“
- „neueste Wissenschaft“
- „AI-powered“
- „garantiert mehr Kunden“
- „10x“
- „Gamechanger“
- „revolutionär“
- künstliche FOMO
- aggressive Growth-Sprache

Konkret schlägt abstrakt.

---

# 43. Naming-System

Verbindliche Namen:

- `ono health`
- `ono`
- `ono Netzwerk`
- `ono Peer Circles`
- `ono Sessions`
- `ono Health Session`
- `ono Practice Session`

Als zukünftige Namen vorgemerkt, aber aktuell nicht als verfügbare Produkte darstellen:

- `ono Evidence Brief`
- `ono Practice Brief`
- `ono Knowledge Spaces`
- `ono Access`

---

# 44. Visual Territory

Verbindliche visuelle Richtung:

## Warm Intelligence

Creative Direction:

**Warm Science. Serious Ambition.**

Visuelle Kernformel:

**Editorial Intelligence × Human Connection**

ono soll gleichzeitig wirken:

- intelligent
- warm
- ruhig
- professionell
- evidenzorientiert
- menschlich

---

# 45. Farbwelt

Aktuelle Design-System-Richtung:

## ono Ink
`#18221E`

Rolle:
- Primary Text
- Headlines
- Navigation
- Primary CTA
- dunkle Flächen

## Bone
`#F3EFE6`

Rolle:
- warmer Hauptbackground
- Editorial Sections

## Paper
`#FCFAF5`

Rolle:
- Cards
- Formulare
- helle Content-Flächen

## Muted Ink
`#5E6661`

*(Aktualisiert am 2026-08-28, ersetzt den ursprünglichen Wert `#68716C`: Der alte Wert erreichte auf `Bone` nur 4,39:1 Kontrast und verfehlte damit WCAG AA für Fließtext knapp — `#5E6661` erreicht 5,16:1 auf Bone / 5,67:1 auf Paper, bei gleichem Farbcharakter.)*

Rolle:
- sekundärer Text
- Metadaten

**Verbindliche Regel:**
- `mutedInk` ist die Standardfarbe für sekundäre Texte und Metadaten auf `Bone` und `Paper`.
- Reduzierte Opacity von `Ink` ist keine reguläre Ersatzlösung für Textfarben.

## Border
`#DAD8D0`

Rolle:
- Hairlines
- Divider
- Card-/Form-Borders

## Signal Clay
`#C66F4E`

Rolle:
- warmer Akzent
- Progress / Human Warmth
- sparsam einsetzen

## Research Blue
`#91AEB7`

Rolle:
- Evidence
- Research
- Knowledge
- funktionaler Science-Akzent

Research Blue ist kein zweiter Primary Brand Color.

Alle finalen Kombinationen müssen WCAG-AA-Kontrast erfüllen.

---

# 46. Typografie

Aktuelle Design-Richtung:

## Display
**Instrument Serif**

## Body / UI
**Geist**

Wirkung:

**Human ↔ Precise**

Playfair Display + DM Sans aus dem Legacy-Repo sind keine verbindliche Markenentscheidung.

Falls Instrument Serif / Geist technisch eingebunden werden, Performance und Lizenz-/Hosting-Fragen sauber berücksichtigen.

---

# 47. Typografische Größen

Desktop-Richtung:

- Display XL: 72–88 px
- H1: 64–76 px
- H2: 44–56 px
- H3: 28–34 px
- Body Large: 20–22 px
- Body: 17–18 px
- Small: 14–15 px
- Label / Eyebrow: 12–14 px

Mobile:

- H1: ca. 44–52 px
- H2: ca. 34–40 px
- Body Large: 18–20 px
- Body: 16–17 px

Lange deutsche Headlines müssen auf echten mobilen Viewports getestet werden.

---

# 48. Layout-System

## Max Content Width
1200–1280 px

## Reading Width
620–700 px

## Grid
- Desktop: 12 Spalten
- Tablet: 8 Spalten
- Mobile: 4 Spalten

## Section Spacing
- Desktop: ca. 120–160 px
- Mobile: ca. 72–96 px

Keine klassische SaaS-Abfolge aus gleichförmigen Feature-Cards.

Bevorzugt wird ein editorialer Rhythmus:

Statement  
→ Raum  
→ konkretes Detail  
→ visuelles Element  
→ nächstes Statement

---

# 49. UI-Charakter

## Radius
- Buttons: 8–10 px
- Cards: 12–16 px
- große Medien: 16–20 px

## Shadows
Nahezu keine.

Hierarchie entsteht durch:

- Whitespace
- Typografie
- Fläche
- Border
- Maßstab

## Buttons

Primary:
- ono Ink
- Paper/Bone Text
- hohe Klarheit

Secondary:
- transparent / Text-Link / dezente Border

Keine Pill-Button-Welt.

## Cards
Editorial statt SaaS:

- zurückhaltend
- dünne Border
- großzügiges Padding
- kaum Shadow
- nur einsetzen, wenn Gruppierung wirklich hilft

---

# 50. Brand Motif

Die offene Kreisform des Logos wird als sekundärer Brandcode eingesetzt.

Mögliche Bedeutungen:

- Peer Circle
- Connection
- Knowledge Lens
- Evidence Focus
- Ecosystem
- Progress

Mögliche Anwendungen:

- Section Divider
- große Hintergrundform
- Peer-Circle-Visual
- Fokus-/Lens-Element
- Research Marker
- grafische Klammer für Today/Future

Nicht als dekoratives Muster überall wiederholen.

---

# 51. Photography Direction

Bevorzugt:

- echte Coaches
- kleine Gruppen
- Peer-Gespräche
- Workshop-Situationen
- professionelle Portraits
- Research-/Arbeitsmomente
- reale Räume
- natürliches Licht

Stil:

- editorial
- documentary
- warm
- intelligent
- zurückhaltend
- europäisch

Vermeiden:

- Yoga
- Smoothies
- generische Stock-Coaches
- Handschlagbilder
- Ärzte mit verschränkten Armen
- sterile Healthcare-Stockwelten
- künstliche „Community“-Stockfotos

Wenn kein starkes Bildmaterial vorliegt:

**Typografie + Brand Motif > Stock Photography**

---

# 52. Motion, Icons und Accessibility

## Motion

Erlaubt:

- ruhige Hover States
- 150–250 ms Transitions
- leichte Opacity-/Translation-Reveals
- sehr subtile Circle-Bewegung

Nicht:

- Scroll Jacking
- große Parallax-Effekte
- Cursor Experiments
- 3D-Gimmicks
- dauerhaft animierte Network Nodes

`prefers-reduced-motion` respektieren.

## Icons

Lucide darf sparsam funktional genutzt werden.

Keine Icon-Wände.
Keine Emoji-Pillars.

## Accessibility

Ziel:

**WCAG 2.2 AA**

Insbesondere:

- Kontrast
- Keyboard Navigation
- sichtbare Focus States
- semantische Heading-Hierarchie
- ausreichend große Tap Targets
- zugängliche Forms
- Errors verständlich
- Information nicht nur über Farbe
- reduced motion

---

# 53. Conversion Flows

## Coaches

Landingpage  
→ Primary CTA  
→ kurzes Interesse-/Bewerbungsformular  
→ persönlicher Kontakt  
→ Membership

Empfohlene Felder:

- Name
- E-Mail
- Website / LinkedIn
- Coaching-Schwerpunkt
- Arbeitest du bereits mit Klient:innen?
- aktuelle wichtigste professionelle Herausforderung
- was suchst du in ono?

Formular kurz halten.

## Partner

Landingpage  
→ `Für Partner` Anchor  
→ `Partnerschaft besprechen`  
→ kurzes Kontaktformular / direkte Kontaktaufnahme

Mögliche Felder:

- Name
- Unternehmen
- Rolle
- E-Mail
- Website
- Art der möglichen Zusammenarbeit
- kurze Nachricht

Kein standardisiertes Partnerprogramm vortäuschen.

---

# 54. Launch Readiness und Non-Goals

## Vor echtem Launch klären

- ono-passende Domain
- Legal Entity / Impressum
- Datenschutz
- Formularanbieter und AVV / Datenschutz
- Newsletter-Einwilligung, falls relevant
- Analytics-Entscheidung
- Cookie-/Consent-Frage abhängig vom Tracking
- rechtssicherer Outreach im DACH-Raum
- DSGVO / UWG
- reales Logo-Asset im Repository

## V1 Non-Goals

Nicht bauen:

- Consumer Marketplace
- Coach Search
- Matching Algorithm
- Member Dashboard
- Login
- eigene Community-Plattform
- eigener AI Assistant
- Research Database
- native App
- eigenes CRM
- komplexes CMS
- Payment-Infrastruktur
- Partnerportal
- sophistiziertes Member Directory

---

# 55. Verbindliche Prioritäten für Claude Code

Bei technischen Entscheidungen gilt folgende Reihenfolge:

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

Wenn eine technische oder gestalterische Idee diesen Prioritäten widerspricht, wird sie nicht umgesetzt.

---

# 56. Akzeptanzkriterien für die V1-Landingpage

Die Seite ist strategisch bereit zur Umsetzung, wenn:

- die Marke konsequent `ono health` / `ono` lowercase verwendet
- normale deutsche Texte nicht künstlich lowercased werden
- der Hero lautet: **„Als Health Coach vorankommen. Gemeinsam.“**
- Health Coaches klar die primäre Zielgruppe sind
- der initiale ICP als bereits aktiver Coach adressiert wird
- Day 1 ausschließlich `ono Netzwerk`, `ono Peer Circles` und `ono Sessions` konkret verspricht
- Evidence als Qualitätsprinzip sichtbar bleibt, ohne einen festen Evidence Brief zu versprechen
- Future-Angebote klar als Zukunft gekennzeichnet sind
- Partner direkt über Header und Footer zur Partner-Section gelangen können
- Partnern in Phase 1 Relevanz und Nähe statt Reichweite versprochen wird
- keine Software-/AI-Produktreife suggeriert wird, die operativ nicht existiert
- Visual Territory `Warm Intelligence` umgesetzt wird
- das Logo v1 respektiert wird
- die Seite auf Mobile und Desktop hochwertig funktioniert
- zentrale WCAG-2.2-AA-Grundlagen erfüllt werden
- Formulare tatsächlich versenden oder vor Launch eindeutig als technisch offen markiert sind
- Legal und Datenschutz vor Live-Gang vollständig sind

---

# 57. Nächster Schritt

Claude Code erhält auf Basis dieses Dokuments einen **reinen technischen Planungsauftrag**.

Claude Code soll zunächst:

1. dieses Dokument gegen den bestehenden Repository-Zustand mappen,
2. die konkrete Komponenten- und Dateistruktur vorschlagen,
3. die Umsetzung in kleine Phasen zerlegen,
4. offene technische Entscheidungen benennen,
5. noch keinen Code verändern.

Erst nach Review dieses Plans erhält Claude Code die Freigabe zur Implementierung.
