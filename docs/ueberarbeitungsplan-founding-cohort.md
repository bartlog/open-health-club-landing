# ono health — Überarbeitungsplan: Coach-Homepage-Fokussierung + Partner-Seiten-Auslagerung

## Context

Die aktuelle Landingpage (live auf `openhealthclub.com`) ist eine breite Brand-/Vision-Seite mit 11 Sections auf einer Longpage, inkl. gleichberechtigt eingebundener Partner-Section und einer großen Roadmap-Section. Ziel dieses Auftrags ist ein reiner **Planungsauftrag** (keine Implementierung), der beschreibt, wie die Seite zu einer fokussierten, validierungsstarken **Founding-Cohort-Landingpage für aktive Health Coaches** weiterentwickelt wird — kürzer, ruhiger, konkreter, stärker auf Bewerbung + Zahlungsbereitschaft (€290/8 Wochen) ausgerichtet. Die Partner-Story verschwindet nicht, sondern wird auf eine eigene Partner-Seite ausgelagert; Partner-Vorteile bleiben aber als Day-1-Member-Benefit Teil des Founding-Angebots.

Verbindliche Quellen: `ono_health_single_source_of_truth.md` und `Plan.md` (Paket 6A), beide vollständig gelesen. Der aktuelle Code-Stand (`App.jsx`, alle Section-Komponenten, `src/i18n/de.js`) wurde vollständig eingesehen.

**Diese Fassung ersetzt die Erstversion vollständig.** Sie konsolidiert 21 finale Entscheidungen aus dem Review-Auftrag vom 2026-08-31 — frühere offene Fragen (Hero, Value Architecture, Mission-Darstellung, ScopeNote-Platzierung, Team-Blocker-Status, Partner-Pillar-Anzahl, Technik-Bewertung Partner-Seite u. a.) sind darin final entschieden und in den jeweiligen Abschnitten eingearbeitet, nicht mehr als offene Punkte geführt. Verbleibende offene Punkte stehen ausschließlich in Abschnitt W.

Dieses Dokument selbst ist der angeforderte Output (Struktur A–Z). Es verändert keine anderen Dateien, installiert keine Dependencies und nimmt keine Implementierung vor.

---

## A. Executive Summary

1. Die Seite wird von 11 gleichrangigen Sections auf **12 fokussierte Blöcke** reduziert (siehe E). `ValueArchitecture.jsx`, `FutureSection.jsx` und `ScopeNote.jsx` entfallen aus dem Homepage-Hauptflow; `FoundingCohortSection.jsx`, `FitSection.jsx`, `ApplicationSection.jsx` (neu, eigenständig — siehe Entscheidung 4) und `TeamSection.jsx` kommen hinzu.
2. Partner wird technisch und strategisch entkoppelt: eigene Seite statt Anchor-Section. Code-Basis bleibt ein gemeinsames Repo (Vite Multi-Page); die Hosting-/URL-Frage (Pfad vs. eigene Subdomain) ist strategisch in Richtung eigener Subdomain entschieden, technisch aber noch zu verifizieren (siehe S).
3. Die Founding Cohort (8 Wochen, max./Ziel 24 Coaches, €290 einmalig zzgl. USt.) ist eine neue kommerzielle Information, die aktuell nirgends in der SSOT existiert — größter inhaltlicher Einzel-Change, SSOT-Nachtrag zwingend vor Live-Gang (siehe U).
4. Die „Wer hinter ono steht"-Section ist **kein Entwicklungs-Blocker mehr**: Sie wird mit Text-/Bild-/Rollen-Platzhaltern gebaut. Reale Founder-Inhalte sind aber **Launch-Prerequisite**, keine erfundenen Personen/Bios (siehe L, Y).
5. Der Day-1-Bereich („So funktioniert ono") kehrt eine zuvor bewusst verstärkte Design-Entscheidung um: Peer-Circles-Foto wird künftig kleiner/unterstützend statt dominant (Text 55–60 % / Bild 40–45 %).
6. Alle vormals offenen strategischen Fragen dieser Session (Hero-Variante, Value-Architecture-Streichung, Mission-Darstellung, ScopeNote-Abschwächung, Partner-Pillar-Anzahl, Team-Blocker-Status, Preislogik) sind jetzt final entschieden — siehe jeweilige Abschnitte. Verbleibende offene Punkte ausschließlich in W.
7. Kein neues strukturelles Tooling: kein Router, keine Payment-Library, kein CMS, keine Analytics-Library (V1-Non-Goal, siehe T).
8. **DE und EN werden zum Launch vollständig und konsistent gepflegt** — kein „DE live, EN nur strukturell" mehr (siehe B, U).
9. Nach finaler Freigabe werden wirklich obsolete Komponenten/i18n-Keys sauber gelöscht statt als toter Code im Repo zu verbleiben — Git ist das Archiv (siehe V).
10. Empfehlung: kleine, unabhängig reviewbare Phasen statt einer großen Umsetzung (siehe X), mit klar getrennten Launch-Prerequisites (siehe Y).

---

## B. Was bleibt auf der Coach-Homepage

- Grundarchitektur: Vite 5 + React 18 + Tailwind, kein Router, `LanguageContext`-i18n.
- **DE und EN werden zum Launch vollständig und konsistent gepflegt** — beide Sprachen ohne fehlende Keys, kein deutscher Fallback in englischen Flows (Entscheidung 16, ersetzt die bisherige „DE live / EN nur strukturell"-Prämisse).
- Design-System vollständig: Ink/Bone/Paper/Muted-Ink/Border/Signal-Clay/Research-Blue, Instrument Serif + Geist, `BrandMotif`, `PhotoPlaceholder`, Spacing-/Radius-Tokens, editorialer Stil ohne SaaS-Cards.
- Hero-Bild, Peer-Circles-Foto — bleiben im Einsatz (Peer-Circles-Größenverhältnis ändert sich, siehe H).
- Formspree-Backend für das Bewerbungsformular (`mzebbkea`), Formular-Pattern (inline, kein Modal, kein Wizard).
- Footer-Grundgerüst, `LegalModal`, Impressum/Datenschutz-Inhalte (DE) — vor Launch zusätzlich auf die neuen Formularfelder geprüft (siehe Entscheidung 18, Y).
- Qualitätsprinzipien-Logik — bleibt inhaltlich, wird auf 3 Kern- + 2 Support-Werte umgewichtet.
- FAQ-Accordion-Pattern — Komponente bleibt, Fragenliste wird angepasst (siehe P, inkl. neuer Health-Professionals-Antwort).
- „Für wen ono gedacht ist" wird zum reinen Fit/Nicht-Fit-Block (siehe K) — die Health-Professionals-Offenheit lebt ab jetzt in der FAQ, nicht mehr hier (siehe Entscheidung 1).

---

## C. Was entfällt aus der Coach-Homepage

| Entfällt | Wohin |
|---|---|
| `ValueArchitecture.jsx` (CONNECT·GROW·KNOW·ACCESS) als eigene Section | **Entschieden (nicht mehr offen):** Konzept bleibt als interne strategische Value-Architecture in der SSOT bestehen, wird aber nicht mehr als Homepage-Block gerendert. Mögliche Wiederverwendung auf der Partner-Seite ist eine kleine offene Implementierungsfrage, kein strategischer Vorbehalt mehr (siehe W). |
| `FutureSection.jsx` („Wohin wir wollen") | Auf **eine** FAQ-Antwort verdichtet (siehe P). |
| `ScopeNote.jsx` (Health-Coaching-bewusst-weit-gedacht-Block) | **Entschieden:** Section entfällt komplett aus dem Hauptflow. Inhalt wird — mit dem in Entscheidung 1 vorgegebenen, verbindlichen Wortlaut — vollständig in FAQ-Frage 3 „Wer kann teilnehmen?" integriert (siehe K, P). |
| `PartnerSection.jsx` als Anchor-Section | Ausgelagert auf neue Partner-Seite (siehe R). |
| `PartnerContactForm.jsx`-Einbindung auf der Coach-Homepage | Zieht mit auf die Partner-Seite um. |
| Header-Nav-Punkte „Ausblick" und „Für Partner" | Entfallen ersatzlos aus der Hauptnavigation. |
| `mission`-Block als eigenständiger Purpose-Absatz | **Entschieden:** keine eigene Mission-Section mehr. 1–2 kurze Purpose-Sätze wandern in die Team-Section (siehe L, Entscheidung 3). |
| Bewerbungsformular als Teil der Founding-Cohort-Section | **Entschieden:** eigene `ApplicationSection.jsx` (siehe Entscheidung 4, F, M). |

---

## D. Was neu hinzukommt

1. **Founding-Cohort-Section** — Angebot, Preis (€290 zzgl. USt.), Dauer, Plätze, „Auf einen Blick"-Faktenblock, CTA (verlinkt/scrollt zur Bewerbung), Microcopy zur Unverbindlichkeit. Enthält **kein** Formular mehr (siehe Entscheidung 4).
2. **Fit/Nicht-Fit-Block** (`FitSection.jsx`).
3. **Eigenständige `ApplicationSection.jsx`** — Rubrik, kurze Bewerbungseinleitung, Qualifikations-/Auswahlhinweis, `CoachApplicationForm` (siehe M).
4. **Team-Section** (`TeamSection.jsx`) — mit Entwicklungs-Platzhaltern gebaut, reale Founder-Inhalte sind Launch-Prerequisite (siehe L, Y). Enthält zusätzlich 1–2 kurze Purpose-Sätze (Mission-Ersatz, siehe Entscheidung 3).
5. **Zwei neue Formularfelder**: „Existing Spend" (Mehrfachauswahl, mit UX-Regel gegen gleichzeitige „aktuell nichts davon"-Auswahl) und „Zahlungsbereitschaft €290" (Single-Choice) — siehe M.
6. **Neuer Success-State-Text**.
7. **Neue FAQ-Antwort** zur Zukunft nach der Founding Cohort; **FAQ-Frage 3 trägt neu den vollständigen Health-Professionals-Openness-Text** (ersetzt `ScopeNote.jsx`, siehe P).
8. **Eigenständiger, kompakter Final-CTA-Block**.
9. **Separate Partner-Seite** — Code im selben Repo, Hosting-/URL-Frage siehe S.
10. **Partner-Vorteile als Day-1-Benefit-Zeile** innerhalb der Founding-Cohort-Section, bezeichnet als **„Ausgewählte Partner-Vorteile"** (nicht als eigenständiges Produkt „ono Access" gebrandet, siehe Entscheidung 7, J).

---

## E. Finale Coach-Homepage-Struktur

1. Header / Navigation
2. Hero
3. Problem / Realität
4. So funktioniert ono (Netzwerk → Peer Circles → Sessions als ein System)
5. Warum ono anders ist (Kuratiert · Evidence-informed · Fortschrittsorientiert)
6. Founding Cohort (Angebot, Preis, Auf-einen-Blick, CTA, inkl. Partner-Benefit-Zeile — ohne Formular)
7. Für wen ono gedacht ist (Fit / Nicht-Fit)
8. Wer hinter ono steht (Team, inkl. kurzer Purpose-Sätze)
9. Bewerbung (`ApplicationSection.jsx`, eigenständig)
10. FAQ (inkl. Health-Professionals-Antwort)
11. Final CTA
12. Footer

**Explizit nicht mehr enthalten:** ScopeNote, Value Architecture, Roadmap/„Wohin wir wollen", Partner-Section, eigene Mission-Section.

---

## F. Section-by-Section-Mapping

| # | Bestehende Komponente | Neue/angepasste Komponente | Content-Auswirkung | Technische Auswirkung |
|---|---|---|---|---|
| Nav | `Header.jsx` | `Header.jsx` (angepasst) | Nav-Items reduziert auf 4 Links + 1 CTA | `NAV_ITEMS`-Array kürzen |
| Hero | `Hero.jsx` | `Hero.jsx` (angepasst) | Eyebrow/H1 **final entschieden** (Variante A, siehe G), neue Subline/Trust-Line/CTA-Text | Neues i18n-Feld `hero.qualifierLine` |
| Realität | `RealitySection.jsx` | Content-Update | 8-Punkte-Liste → 6 gruppierte Themenblöcke + Abschlussgedanke | reiner Content-Change |
| Warum ono (Value Architecture) | `ValueArchitecture.jsx` | **entfällt aus App.jsx (entschieden)** | CONNECT/GROW/KNOW/ACCESS nicht mehr als Homepage-Block sichtbar | Import aus `App.jsx` entfernen; Komponente bleibt nur, falls auf Partner-Seite wiederverwendet (kleine offene Implementierungsfrage, siehe W), sonst nach Freigabe löschen (siehe V) |
| Scope Note | `ScopeNote.jsx` | **entfällt komplett (entschieden)** | Inhalt vollständig in FAQ-Frage 3 integriert | Import aus `App.jsx` entfernen; Komponente + `scopeNote`-i18n-Key nach Freigabe löschen (siehe V) |
| Ab Start | `DayOneSection.jsx` | umbenannt zu `HowOnoWorksSection.jsx` | neue Klammer-Headline, neue Infozeilen je Ebene (als Cohort-1-Testparameter markiert, siehe Entscheidung 10) | Layout-Umkehr: Peer-Circles-Bild ~57 % → ~40–45 % Breite (siehe H) |
| Qualitätsprinzipien | `PrinciplesSection.jsx` | Content-Update | 5 gleichwertige Werte → 3 Kern- + 2 Support-Werte | Struktur bleibt 2-spaltig editorial |
| Wohin wir wollen | `FutureSection.jsx` | **entfällt aus App.jsx** | zu 1 FAQ-Eintrag verdichtet | Import entfernen; nach Freigabe löschen (siehe V) |
| Founding Members | `FoundingMembersSection.jsx` | **dreigeteilt (entschieden, Entscheidung 4):** `FoundingCohortSection.jsx` (Angebot, ohne Formular) + `FitSection.jsx` (Fit/Nicht-Fit) + `ApplicationSection.jsx` (Formular) | Aktuelles „Für wen"-Intro wird zu Fit/Nicht-Fit; Angebot/Preis/CTA in Founding-Cohort-Section; Formular in eigener Section | Drei Komponenten statt einer; `founding`-i18n-Key wird zu `foundingCohort` + `fit` + `application` aufgeteilt |
| — | — | `TeamSection.jsx` (neu) | Founder-Portraits + Trust-Satz + kurze Purpose-Sätze (Mission-Ersatz) | **Kein Blocker mehr** — mit Platzhaltern gebaut, reale Inhalte sind Launch-Prerequisite (siehe L, Y) |
| Für Partner | `PartnerSection.jsx` + `PartnerContactForm.jsx` | **umziehen auf neue Partner-Seite** | Vier Use-Cases final: Member Benefits · Educate · Learn · Pilot (siehe R) | Neuer Build-Entry, siehe S |
| Mission/FAQ/Final CTA | `MissionFaqSection.jsx` | **gesplittet** in `FaqSection.jsx` + `FinalCtaSection.jsx` | Mission-Purpose-Absatz entfällt hier vollständig (wandert zu Team, siehe C); FAQ inkl. neuer Health-Professionals-Antwort | Zwei Komponenten; `mission`-i18n-Key entfällt, `faq` bleibt (angepasst), neuer `finalCta`-Key |
| Footer | `Footer.jsx` | Content-Update | Partner-Link zeigt neu auf Partner-Seiten-URL (siehe S), LinkedIn-Link ergänzt (URL noch offen, siehe W) | je nach S-Ergebnis `href` anpassen |

---

## G. Hero — final entschieden

Eyebrow: **„Das professionelle Netzwerk für Health Coaches"**
H1: **„Als Health Coach vorankommen. Gemeinsam."**

Keine weitere Variantenentscheidung nötig. Pain-Orientierung wird über Subline, Reality-Section, Founding-Angebot und Final CTA transportiert, nicht über den Hero-H1.

*Zur Nachvollziehbarkeit, nicht mehr handlungsrelevant:* eine problemorientierte Variante („… nicht mehr alles allein lösen müssen") wurde geprüft und verworfen — höheres „Support-Group"-Framing-Risiko, informellerer Ton passt schlechter zum Sage/Connector-Brand-Archetyp der SSOT. Diese Prüfung ist abgeschlossen.

---

## H. So-funktioniert-ono-System

**Netzwerk → Peer Circles → Sessions als ein zusammenhängendes System**, nicht drei isolierte Produkte:

- Gemeinsame Klammer-Headline „Drei Ebenen. Ein professionelles Netzwerk." + Erklärung, wie die drei Ebenen ineinandergreifen (kontinuierlich → wiederkehrend fest → punktuell hochwertig).
- **ono Network**: bleibt textnaher Intro-Layer, neue Aussage „Die Technologie ist bewusst einfach. Das Produkt ist der Austausch.", Infozeile „WhatsApp zum Start · moderiert · laufender Austausch".
- **ono Peer Circles** bleibt das Signature-Format und visuell stärkstes Element der Section, aber **nicht mehr das dominante Bild-Element der Seite**: Verhältnis auf ca. 55–60 % Text / 40–45 % Bild, Bildhöhe reduziert, 4:3-Crop beibehalten. Bewusste Umkehr der zuvor verstärkten Bild-Dominanz.
- Zahlen als Infozeile: „6 Coaches · alle 2 Wochen · 75–90 Minuten · moderiert · Peer Feedback" — **Hinweis:** Dies sind die Cohort-1-Testparameter (siehe Entscheidung 10, I). An dieser Stelle als illustratives „So sieht ein Circle aus"-Beispiel formulieren, nicht als für alle Zeit fixierte Produktzusage.
- **ono Sessions**: bleibt sichtbar sekundär, Infozeile „2 Sessions in 8 Wochen · fachlich oder unternehmerisch" (ebenfalls Cohort-1-Parameter), Abschluss „Kurzer Input. Viel Austausch. Konkreter Transfer."
- Visuelle Hierarchie: Netzwerk (leise) → Peer Circles (stärkstes Element, austariert) → Sessions (leise).

---

## I. Founding-Cohort-Darstellung

**Angebot:** ono Network (laufend) + 1 fester Peer Circle + 2 ono Sessions in 8 Wochen + kuratierte Introductions + direkter Einfluss auf ono + ausgewählte Partner-Vorteile (siehe J).

**Preis:** **€290 einmalig zzgl. USt.** — Bewerbung unverbindlich, Zahlung erst nach Aufnahme + verbindlicher Bestätigung.

**Zeit:** ca. 4 Std./Monat fester Aufwand + freiwilliger Netzwerk-Austausch.

**Plätze:** Öffentlich kommuniziert als **„24 Plätze"**. Intern: Maximal-/Zielgröße 24 (4 Circles à 6) — **die Cohort muss nicht zwanghaft exakt 24 Teilnehmer:innen erreichen, Qualität geht vor vollständiger Auslastung** (siehe Entscheidung 11).

**CTA:** „Als Founding Member bewerben" — führt zur eigenständigen `ApplicationSection.jsx` (kein Formular in dieser Section, siehe Entscheidung 4).

**Parameter-Einordnung (Entscheidung 10):** 8 Wochen, max. 24 Coaches, 4 Circles à 6, alle 2 Wochen, 75–90 Min., 2 Sessions, €290 sind **Founding-Cohort-1-Testparameter (Validation Hypothesis)**, keine dauerhafte ono-Produktdefinition. Die dauerhafte Produktlogik (Network, kleine feste Peer Circles, Sessions, Partner-Vorteile) bleibt davon unabhängig gültig — spätere Cohorts können andere Parameter haben. Copy in dieser Section sollte das nicht explizit ausformulieren (wirkt sonst unsicher), aber SSOT und interne Doku müssen die Trennung sauber führen (siehe U).

**Risiko „Kursprodukt":** hoch, wenn nicht bewusst gegengesteuert.

**Gegenmaßnahmen (verbindlich):**
- Keine Modul-/Curriculum-Sprache, keine Lernpfad-Darstellung.
- Keine Vorher-Nachher-/Transformationsversprechen, keine Kurs-Testimonials.
- CTA-Button visuell identisch mit allen anderen CTAs (kein „Jetzt kaufen"-Styling, keine Preis-Badge).
- „Auf einen Blick"-Fakten als ruhige Definitionsliste, nicht als Pricing-Card.
- Copy rahmt die Cohort als „erste gemeinsame Startphase des Netzwerks", nicht als „Programm".
- Kein Countdown, keine „nur noch X Plätze frei"-Dringlichkeits-UI.

---

## J. Partner-Benefits-Day-1-Integration

- Innerhalb der Founding-Cohort-Section als Angebotspunkt gelistet, öffentlich bezeichnet als **„Ausgewählte Partner-Vorteile"** — **nicht** als eigenständiges Produkt „ono Access" gebrandet (Entscheidung 7, korrigiert gegenüber Erstversion dieses Plans).
- Ausdrücklich **kein** viertes gleichwertiges Kernprodukt neben Network/Peer Circles/Sessions — die drei Kernexperience-Layer bleiben Network + Peer Circles + Sessions.
- Darstellung: eine Zeile/ein Listenpunkt mit 1 kurzem Satz + optional 2–3 Beispielkategorien inline, keine eigene Card-Reihe, kein Icon-Grid, kein „Rabattclub"-Look.
- Öffentliche Copy vermeidet jede Aussage, dass Partner-Vorteile den Beitrag „ausgleichen"/„kompensieren" — das interne Ziel bleibt strategisch intern.
- Intern weiterhin der ACCESS-Value-Architecture zuordenbar (siehe C — Value Architecture bleibt als internes SSOT-Framing bestehen).
- Qualitätsprinzip „Member Value first" 1:1 aus SSOT §33.
- **Launch-Prerequisite (Entscheidung 14):** Vor Cohort-Start müssen tatsächlich bestätigte, relevante Partner-Angebote vorhanden sein — keine Fake-Partner, keine Wunschpartner als bestehende Benefits dargestellt. Eine kleine, hochwertige Auswahl reicht (siehe Y).
- **Erweiterte Validierungslogik (Entscheidung 13):** siehe T.

---

## K. Für-wen / Fit / Nicht-Fit

**Rubrik:** „FÜR WEN ONO GEDACHT IST" · **Headline:** „Für Coaches, die Health Coaching bereits professionell betreiben."

**Fit-Block:**
- bereits mit zahlenden Klient:innen arbeitest
- reale Coaching-Erfahrung mitbringst
- Coaching professionell betreibst
- in professionelle Entwicklung investierst
- evidence-informed arbeitest
- von starken Peers lernen möchtest
- eigene Erfahrungen einbringst

**Nicht-Fit-Block:**
- gerade erst mit der Ausbildung beginnst
- primär kostenlose Leads/Reichweite suchst
- nur Inhalte konsumieren willst
- eine klassische Online-Fortbildung erwartest
- einfach nur einer weiteren offenen Community beitreten möchtest

**Health-Professionals-Offenheit (Entscheidung 1 — korrigiert gegenüber Erstversion):** Wird an dieser Stelle **bewusst nicht mehr ausgeführt**, um Redundanz zu vermeiden — vollständig behandelt in FAQ-Frage 3 (siehe P) mit dem dort verbindlich vorgegebenen Wortlaut. Die frühere Formulierung „Perspektivisch kann ono auch …" entfällt ersatzlos. Strategische Einordnung bleibt: Health Coaches sind der klare Kommunikations-Wedge; die Founding Cohort darf ausgewählte angrenzende Health Professionals aufnehmen, aber nicht gleich prominent wie Health Coaches in Hero/Hauptpositionierung; Fit entscheidet sich über professionelle Realität, klientennahe Arbeit, Haltung und Beitrag zum Netzwerk — nicht über Berufstitel.

**Layout-Empfehlung:** zwei Spalten (Fit/Nicht-Fit nebeneinander auf Desktop, gestapelt auf Mobile), bestehendes Divider-Pattern, keine Card-Optik, Nicht-Fit-Liste in `mutedInk`.

---

## L. Team-Section

**Rubrik:** „WER HINTER ONO STEHT" · **Headline:** „Ein Netzwerk ist nur so gut wie die Menschen, die es aufbauen."

Pro Founder: Portrait, Name, Rolle, 1–2 Sätze. Gemeinsamer Trust-Satz — **nur verwenden, wenn operativ wahr**.

**Zusätzlich (Entscheidung 3, Mission-Ersatz):** 1–2 kurze Purpose-Sätze, sinngemäß: „Wir bauen ono, weil professionelle Entwicklung im Health Coaching heute zu oft fragmentiert und allein stattfindet." Keine lange Mission-Abhandlung.

**Status (Entscheidung 9 — korrigiert gegenüber Erstversion, war zuvor „harter Blocker"):** Die Section wird bereits in der Implementierung mit **Text-, Bild- und Rollen-/Bio-Platzhaltern** gebaut und ist damit **kein Entwicklungs-Blocker**. Platzhalter dürfen während Entwicklung/Review sichtbar sein, **dürfen aber nicht mit erfundenen Personen/Bios befüllt werden**. Reale Founder-Inhalte (Portrait, Name, Rolle, 1–2 Sätze) sind eine **Launch-Prerequisite**, kein Development-Blocker (siehe Y).

---

## M. Bewerbung (`ApplicationSection.jsx`)

**Struktur (Entscheidung 4):** eigenständige Section zwischen „Wer hinter ono steht" und FAQ (siehe E), bestehend aus Rubrik, kurzer Bewerbungseinleitung, Qualifikations-/Auswahlhinweis und `CoachApplicationForm`. Ist **nicht** Teil der Founding-Cohort-Section.

**Felder:** Bestehendes `CoachApplicationForm.jsx` (Formspree `mzebbkea`) bleibt Basis.

| # | Feld | Typ | Pflicht |
|---|---|---|---|
| 1 | Name | Text | Pflicht |
| 2 | E-Mail | Text | Pflicht |
| 3 | Website/LinkedIn | Text | **Optional — final entschieden** (Entscheidung 5, kein offener Punkt mehr) |
| 4 | Coaching-Schwerpunkt | Freitext | Pflicht |
| 5 | Arbeitest du bereits mit zahlenden Klient:innen? | Select, 4 Optionen | Pflicht |
| 6 | Größte professionelle Herausforderung | Freitext | Pflicht |
| 7 | Was suchst du in ono? | Freitext | Pflicht |
| 8 | Existing Spend | Mehrfachauswahl (Checkboxen) | Pflicht (mind. 1 Auswahl) |
| 9 | Zahlungsbereitschaft €290 | Single-Choice (Radio) | Pflicht |

**Präzisierung (Entscheidung 5):** Das Formular hat **9 Bewerbungs-/Validation-Felder plus die bestehende, erforderliche Consent-/Datenschutz-Checkbox** — die Checkbox zählt nicht als 10. Bewerbungsfeld, ist aber weiterhin Pflicht. Diese Formulierung ersetzt „genau 9 Felder" überall im Plan (siehe Y).

**UX-Regel Existing Spend (Entscheidung 5, neu):** Wird die Option „aktuell nichts davon" gewählt, darf sie nicht gleichzeitig mit anderen Spend-Kategorien aktiv sein — bei Auswahl von „aktuell nichts davon" werden alle anderen Checkboxen in der Gruppe deaktiviert/zurückgesetzt (und umgekehrt).

**Technisch:** Feld 5 von `<select>` mit 2 auf 4 Optionen erweitert. Feld 8 braucht eine Checkbox-Gruppe (neues Pattern, plus die o. g. Exklusivitätsregel), Feld 9 eine native Radio-Gruppe. `existingSpend[]` als Array-Feldname, von Formspree nativ unterstützt.

Consent-Checkbox bleibt unverändert. Kein zusätzliches Research-Feld über die 9 hinaus.

**Datenschutz-Hinweis (Entscheidung 18):** Die neuen Felder (Existing Spend, Zahlungsbereitschaft) sind vor Launch datenschutzrechtlich zu prüfen — siehe Y, Launch-Prerequisites.

---

## N. Acceptance → Payment → Onboarding Flow

**Bewerbung → qualifiziert → Aufnahme angeboten → Coach bestätigt Platz → Zahlung → Onboarding.**

Explizit **nicht** implementieren: eigenes Payment-System, Checkout im Formular, Payment-Provider-Integration im Code.

**Empfohlene V1-Lösung (rein operativ, außerhalb des Codes):** Ein gehosteter, no-code Zahlungslink (z. B. Stripe Payment Links) wird nach persönlicher Bestätigung per E-Mail verschickt. Der Zahlungslink **muss dieselbe Preislogik verwenden wie die Website** — €290 einmalig zzgl. USt. (Entscheidung 17) — keine abweichende Preisangabe. Passt zu SSOT §31/§54. Keine Payment-Integration wird technisch umgesetzt.

---

## O. Success State

Kein Router nur für eine Danke-Seite. Success State bleibt innerhalb der bestehenden Seite (`state.succeeded`-Zweig in `CoachApplicationForm.jsx`, jetzt Teil von `ApplicationSection.jsx`).

**Neue Headline:** „Danke – wir schauen uns deine Bewerbung persönlich an."
**Neue Copy:** passende Bewerbungen erhalten die nächsten Schritte; Platz wird erst nach Aufnahme verbindlich bestätigt; Zahlung erst danach.
**Antwortzeit:** nur nennen, wenn operativ zuverlässig einhaltbar — reine Betriebsentscheidung, hier nicht spekulativ vorgeschlagen.

---

## P. FAQ-Struktur

6–7 Kernfragen. Mapping:

| # | Frage | Antwort-Kern |
|---|---|---|
| 1 | Was ist ono genau? | destilliert aus Purpose-Sätzen (siehe L) |
| 2 | Ist ono einfach eine WhatsApp-Gruppe? | direkte Entkräftung |
| 3 | **Wer kann teilnehmen?** | **Entscheidung 1 — verbindlicher Wortlaut, ersetzt `ScopeNote.jsx` vollständig:** „ono richtet sich an Health Coaches mit unterschiedlichen Spezialisierungen – von Longevity, Ernährung und Fitness bis zu Stoffwechsel, Schlaf, Stress und Prävention. Auch selbstständige Ärzt:innen, Heilpraktiker:innen, Therapeut:innen und andere Health Professionals sind willkommen, wenn sie klientennah arbeiten und offen für interdisziplinären Austausch sind." |
| 4 | Wie viel Zeit sollte ich einplanen? | ca. 4 Std./Monat (siehe I) |
| 5 | Was kostet die Founding Cohort? | **€290 einmalig zzgl. USt.**, inkl. Unverbindlichkeits-Hinweis |
| 6 | Bekomme ich über ono neue Klient:innen? | bestehende Antwort, unverändert |
| 7 | Wie geht es nach den acht Wochen weiter? | ersetzt die Roadmap-Section; Fortführung auf Basis realer Nutzung, kein Feature-Listing, keine zukünftigen Preise |

Aktuelle Fragen „Welche Rolle spielt Evidence bei ono?" und „Wie werde ich Partner?" entfallen.

---

## Q. Final CTA / Footer

**Final CTA:** Headline „Du möchtest professionelle Entwicklung nicht mehr allein organisieren?", CTA „Als Founding Member bewerben" (führt zu `ApplicationSection.jsx`), darunter „8 Wochen · 24 Plätze · **€290 einmalig zzgl. USt.**" (Entscheidung 17). Startdatum nur ergänzen, wenn final bestätigt (siehe W).

**Footer:** ono-Wortmarke, kurzer Marken-Satz, Impressum, Datenschutz, LinkedIn (URL noch offen, siehe W), „Für Partner" (verlinkt auf neue Partner-Seiten-URL, siehe S).

---

## R. Partner-Seiten-Informationsarchitektur

Struktur:
1. Eigener kompakter Header (ono-Logo, Link zurück zur Coach-Homepage)
2. Hero/Intro: „Relevanz und Nähe statt Reichweite."
3. Wer ist ono / wer sind die Mitglieder
4. **Vier Use-Cases, final (Entscheidung 6 — korrigiert gegenüber Erstversion, kein fünfter Pillar):** Member Benefits · Educate · Learn · Pilot. „Relevant Access" ist in dieser Partner-IA kein eigener zusätzlicher Use Case.
5. Welche Standards ono an Partner stellt (Member Value first / Education first, Sales second / Transparency always, SSOT §33)
6. Wie eine Zusammenarbeit beginnt + `PartnerContactForm` (Formspree `meaqqpar`, unverändert)
7. Minimaler Footer

Explizit **nicht**: große Reach-Claims, Fake-Logowall, Advertising-Inventory-Sprache, Rabattplattform-Optik.

---

## S. Technische Empfehlung für Coach-Seite + Partner-Seite (Entscheidung 8 — vollständig überarbeitet)

Code-Architektur und Hosting-/URL-Architektur werden **getrennt** bewertet, wie gefordert. Vorherige pauschale Aussagen („Subdomain erfordert zwingend zwei Repos", „führt zwingend zu Design-Token-Drift", „Vite-Multi-Page ist automatisch prerendered") wurden entfernt — technisch nicht sauber, siehe Korrektur unten.

**Verifizierter aktueller Stand (gelesen, nicht angenommen):** Ein Vercel-Projekt (`ohc-landingpage`, `.vercel/project.json`: `projectId prj_qgyidNckVNEDAEBwta5kBsj1lm3m`), Custom Domain `openhealthclub.com` daran gebunden. Keine `vercel.json` im Repo. `vite.config.js` aktuell im Standard-Single-Entry-Zustand, keine Multi-Page-Konfiguration vorhanden.

### S.1 Code-Architektur (unabhängig von der Hosting-Frage)

Ein gemeinsames Repo mit gemeinsam genutzten Brand-Tokens, Komponenten, i18n, Assets und Form-Patterns ist in jedem Hosting-Szenario sinnvoll — das ist keine Subdomain-vs-Pfad-Frage, sondern schlicht: kein zweites Repo, keine Duplizierung. **Vite Multi-Page** (`build.rollupOptions.input`, Standard-Vite-Feature, keine neue Dependency) bleibt die empfohlene schlanke technische Basis für zwei HTML-Entry-Points (`index.html`, `partner/index.html` bzw. äquivalent) im selben Repo, unabhängig davon, ob das Ergebnis später unter einem Pfad oder einer Subdomain ausgeliefert wird. Kein Router, egal welche Hosting-Variante gewählt wird.

### S.2 Hosting / URL — getrennt bewertet

| Option | Beschreibung | Bewertung |
|---|---|---|
| `/partner`-Pfad | Zweiter statischer Entry-Point im selben Vercel-Deployment, ausgeliefert unter `openhealthclub.com/partner` | Technisch am einfachsten, sofort mit dem verifizierten Setup umsetzbar, kein DNS-/Domain-Aufwand |
| `partner.openhealthclub.com` | Eigene Subdomain, gleiches Repo/Deployment | **Strategisch ausdrücklich gewünscht** (Entscheidung 8). Technisch bei Vercel grundsätzlich möglich (mehrere Custom Domains lassen sich demselben Projekt zuordnen), aber die konkrete Umsetzung für „eine Subdomain zeigt gezielt auf den `/partner`-Build-Output desselben Deployments" ist **nicht abschließend verifiziert** — vermutlich über eine zusätzliche Vercel-Konfiguration (Domain-Zuordnung + Rewrite/Middleware) lösbar, ohne zweites Repo und ohne Router. Muss vor Umsetzung in einer kurzen technischen Spike-Phase geprüft werden (siehe X), keine Behauptung ohne diese Verifikation. |
| `partner.ono.health` (später) | Bei künftiger Domain-Migration | Gleiche technische Grundfrage wie oben, zeitlich nachgelagert |

**Empfehlung:** Code-Architektur (S.1, Vite Multi-Page, ein Repo) jetzt festlegen — das ist unabhängig von der Hosting-Entscheidung sicher richtig. Hosting-Entscheidung (Pfad vs. Subdomain) strategisch in Richtung eigener Subdomain, aber technische Umsetzung erst nach einer kurzen Verifikations-Spike final spezifizieren (siehe X, Phase „Partner-Hosting-Spike"). Bis dahin ist `/partner` als technisch bereits abgesicherter Fallback nutzbar, falls die Subdomain-Umsetzung mehr Aufwand braucht als erwartet.

---

## T. Validierungs-Funnel, Messpunkte & Partner-Benefit-Validation (Entscheidung 12, 13 — präzisiert)

### T.1 Funnel

Besucher → CTA → Bewerbung begonnen → Bewerbung abgeschlossen → qualifizierter Coach → €290 grundsätzlich akzeptiert → Aufnahme angeboten → Platz bestätigt → tatsächlich bezahlt → Onboarding → Peer Circles/Sessions besucht → wiederkehrend aktiv → bleibt nach 8 Wochen → empfiehlt weiter.

| Schritt | Durch Website beeinflussbar | Aktuell technisch messbar (ohne Analytics) | Operative Messung |
|---|---|---|---|
| Besucher → CTA-Klick | Ja | **Nein** — ohne Analytics-Tool nicht sauber trackbar | — |
| Bewerbung begonnen → abgeschlossen | Ja | **Nein** — Formularbeginn/-abbruch nicht sauber trackbar ohne Analytics | Formspree zeigt nur abgeschlossene Submissions |
| Qualifizierter Coach | Teilweise (Fit/Nicht-Fit steuert Selbstselektion) | — | Manuell/operativ |
| €290 grundsätzlich akzeptiert | Teilweise (Feld 9 misst direkt) | Ja — Formulardaten | Formspree-Auswertung |
| Aufnahme → Platz bestätigt → bezahlt | Nein | — | E-Mail, Zahlungslink, operativ |
| Onboarding → aktiv → bleibt → empfiehlt | Nein | — | Notion/Tabelle, operativ |

**Wichtig (Entscheidung 12):** Ohne Analytics-Infrastruktur sind CTA-Klick, Formularbeginn und Formularabbruch **nicht automatisch sauber messbar**. Es wird **keine Analytics-Bibliothek nur wegen dieser Funnel-Betrachtung ergänzt** — V1 bleibt ohne Analytics-Library. Die relevanteren Validierungsdaten entstehen ohnehin über abgeschlossene Bewerbungen, deren Qualität, Zahlungsbereitschaft, tatsächliche Zahlung, Teilnahme, Retention und Weiterempfehlung — alles bereits ohne Analytics erfassbar.

### T.2 Partner-Benefit-Validation (Entscheidung 13, neu)

Nicht nur messen „wurden Partner-Vorteile genutzt?", sondern perspektivisch operativ erfassen:
- Anteil der Mitglieder mit mindestens einer Benefit-Nutzung
- tatsächliche Einlösungen
- tatsächlich realisierte Ersparnis
- wahrgenommener Nutzen
- welche Partner-Angebote besonders relevant sind

**Wichtig:** Nicht der theoretische Listenwert zählt als Member Value — ein Rabatt auf ein Produkt, das ohnehin nicht gekauft worden wäre, ist kein realer monetärer Member Value.

**Zusätzlich getrennt evaluieren:** Ist ono primär wegen Network/Peer Circles/Sessions wertvoll, oder primär wegen Discounts? Partner-Vorteile sollen den Core Member Value verstärken, nicht fehlenden Netzwerk-/Peer-Value kaschieren. Diese Trennung ist rein operativ/nach Launch zu erheben, keine Code-Anforderung.

---

## U. Notwendige SSOT-Änderungen

1. **§34 „Grundlegende UX-Entscheidung"** — „Keine separate gleichwertige Coach- und Partner-Hauptseite für V1" muss revidiert werden.
2. **§35 „Navigation"** — Nav-Liste und „Direkter Partnerzugang"-Absatz komplett ersetzen.
3. **§37 „Primary CTA"** — „Teil des ono Netzwerks werden" → „Als Founding Member bewerben".
4. **§40 „Schlanke Homepage-Struktur"** — 9-Punkte-Struktur durch die neue 12-Punkte-Struktur (Abschnitt E) ersetzen.
5. **§26 „Day-1-Angebot: verbindlicher Scope"** — **entschieden (Entscheidung 10):** klar trennen in dauerhafte Produktlogik (Network, kleine feste Peer Circles, Sessions, Partner-Vorteile — ohne feste Zahlen) und Founding-Cohort-1-spezifische Testparameter (6 Coaches/2 Wochen/75–90 Min/2 Sessions/8 Wochen/24 Plätze/€290). Beides als zwei getrennte Unterabschnitte in der SSOT führen.
6. **Neue Sektion: Founding-Cohort-Kommerzielles** — Preis (**€290 zzgl. USt.**), Dauer, Plätze (Ziel/Max 24, nicht starr), Bewerbungs-/Zahlungslogik. Größte inhaltliche Neuerung.
7. **Neue Sektion: Partner-Seiten-IA** — Zwei-Seiten-Struktur (Coach-Homepage + Partner-Seite, URL gemäß S final), vier Use-Cases final (Member Benefits · Educate · Learn · Pilot).
8. **Neue Sektion: Team/Founder — schlank (Entscheidung 15, korrigiert gegenüber Erstversion):** Die SSOT muss **nicht** vollständige Founder-Bios, Portrait-Dateien oder LinkedIn-URLs speichern. In die SSOT gehört nur die strategische Aussage, dass Team/Founder-Trust Teil der Homepage ist und die persönliche Auswahl/Moderation/Weiterentwicklung (sofern operativ wahr) — konkrete Bio-/Asset-Daten gehören in Content-/Asset-Dateien (z. B. analog `photoAssets.js`), nicht in die SSOT.
9. **§8 „Primärer ICP"** — Nicht-Fit-Block (Abschnitt K) als Gegenstück ergänzen.
10. **Acceptance→Payment→Onboarding-Flow (Abschnitt N)** — ergänzen, inkl. einheitlicher Preislogik.
11. **§17 „Value Architecture"** — **entschieden (nicht mehr offen):** bleibt als internes strategisches Framing in der SSOT vollständig bestehen, Homepage-Darstellung entfällt. SSOT-Formulierung entsprechend präzisieren (Konzept ≠ Homepage-Block).
12. **`ScopeNote`/§7 „Founding Members / Fit"** — **entschieden (nicht mehr offen):** `ScopeNote`-Section entfällt vollständig, Inhalt lebt jetzt in FAQ-Frage 3 mit dem in P vorgegebenen Wortlaut. SSOT-Change-Log (2026-08-31) um diese Korrektur ergänzen.
13. **Mission/Purpose (§10/§12)** — **entschieden (nicht mehr offen):** bleiben strategisch gültig, Darstellung wandert vollständig in die Team-Section als 1–2 kurze Sätze, keine eigene Homepage-Section mehr.
14. **Neu:** Datenschutz-Prüfung für Existing-Spend-/Zahlungsbereitschafts-Felder als dokumentierter Launch-Schritt vermerken (siehe Entscheidung 18, Y).

---

## V. Notwendige Komponenten-/Dateiänderungen

**Neu:**
- `src/components/FoundingCohortSection.jsx` (ohne Formular)
- `src/components/FitSection.jsx`
- `src/components/ApplicationSection.jsx` (neu, eigenständig — enthält `CoachApplicationForm`)
- `src/components/TeamSection.jsx` (mit Entwicklungs-Platzhaltern, kein Blocker)
- `src/components/FaqSection.jsx`
- `src/components/FinalCtaSection.jsx`
- Partner-Build-Entry (`partner/index.html` + `src/partner-main.jsx` + `src/PartnerApp.jsx` o. ä.)
- `vite.config.js` — `build.rollupOptions.input`-Erweiterung
- ggf. `vercel.json` bzw. Domain-Konfiguration, abhängig vom Ergebnis der S.2-Spike

**Angepasst:**
- `src/App.jsx` — neue Komposition gemäß E
- `src/components/Header.jsx`, `src/components/Footer.jsx`
- `src/components/RealitySection.jsx`, `src/components/PrinciplesSection.jsx`
- `src/components/DayOneSection.jsx` → `HowOnoWorksSection.jsx`
- `src/components/CoachApplicationForm.jsx` — 2 neue Felder, Existing-Spend-Exklusivitätsregel, neuer Success-State-Text
- `src/i18n/de.js` **und** `src/i18n/en.js` — vollständige Restrukturierung, **beide Sprachen parallel und vollständig** (Entscheidung 16, kein „EN folgt später" mehr)

**Nach Freigabe zu löschen (korrigiert gegenüber Erstversion — Entscheidung 16, „Git ist das Archiv"):**
Statt Komponenten nur unverknüpft im Repo zu belassen, werden nach finaler Freigabe tatsächlich obsolete Komponenten und ihre i18n-Keys sauber gelöscht:
- `src/components/ScopeNote.jsx` + `scopeNote`-i18n-Key
- `src/components/FutureSection.jsx` + `future`-i18n-Key
- `src/components/MissionFaqSection.jsx` (durch `FaqSection`/`FinalCtaSection` ersetzt) + `mission`-i18n-Key
- `src/components/ValueArchitecture.jsx` + `valueArchitecture`-i18n-Key — **außer** eine Wiederverwendung auf der Partner-Seite wird während R/S final entschieden (siehe W); dann bleibt die Komponente, wandert aber zum Partner-Build.

**Umziehen (Import-Ziel ändert sich von `App.jsx` zu `PartnerApp.jsx`):**
- `src/components/PartnerSection.jsx`, `src/components/PartnerContactForm.jsx`

**i18n-Restrukturierung:**
- Entfernen: `valueArchitecture`, `future`, `mission` (nach Löschung der Komponenten)
- Aufteilen: `founding` → `foundingCohort` + `fit` + `application`
- Neu: `howItWorks`, `team` (inkl. Purpose-Sätze), `finalCta`
- Erweitern: `coachForm` (2 neue Felder + Optionen), `faq` (Frage 3 neu, Frage 7 neu), `footer` (LinkedIn-Link)
- Partner-Content bleibt bestehen, wird von `PartnerApp.jsx` importiert
- **Beide Sprachdateien (`de.js`/`en.js`) werden bei jedem Schritt parallel gepflegt** — kein Merge „DE zuerst, EN folgt"

---

## W. Offene Punkte (nur noch echte, ungeklärte Fragen)

1. **Startdatum „Oktober 2026"** — nur mit finaler Bestätigung verwenden, aktuell nicht bestätigt.
2. **LinkedIn-Footer-URL** — aktuell existiert keine ono-LinkedIn-URL im Projekt, wird für Q/Footer benötigt.
3. **Value-Architecture-Wiederverwendung auf der Partner-Seite** — kleine Implementierungsfrage (nicht mehr strategisch offen, siehe C/U/V): Soll `ValueArchitecture.jsx`/CONNECT-GROW-KNOW-ACCESS auf der Partner-Seite als „warum Health Coaches als professionelle Anwender relevant sind" wiederverwendet werden? Falls ja, Komponente behalten und zum Partner-Build verschieben statt löschen.
4. **Formspree-Konfiguration für `existingSpend[]`** — kein Code-Blocker, aber E-Mail-Benachrichtigungsvorlage im Formspree-Dashboard sollte geprüft werden, damit Array-Werte lesbar ankommen.
5. **Partner-Subdomain-Technik-Spike (Entscheidung 8, siehe S.2)** — konkrete Vercel-Umsetzung für Domain-Zuordnung + Routing auf den `/partner`-Build-Output muss vor der finalen Hosting-Entscheidung verifiziert werden.

---

## X. Implementierungsphasen

1. **Navigation + Footer** — Header-Nav auf 4 Punkte kürzen, CTA-Text ändern, Footer-Partnerlink vorerst auf `#fuer-partner` bzw. Platzhalter-Ziel.
2. **Hero-Copy** — Variante A final umsetzen (siehe G, keine Entscheidung mehr offen).
3. **Problem-Section** — `RealitySection.jsx` Content-Update.
4. **So-funktioniert-ono-Umbau** — `DayOneSection.jsx` → `HowOnoWorksSection.jsx`, Text/Bild-Verhältnis umkehren, Cohort-1-Parameter als illustratives Beispiel formulieren (siehe H).
5. **Warum-ono-anders** — `PrinciplesSection.jsx` auf 3+2-Struktur reduzieren.
6. **ScopeNote-Entfernung + FAQ-Integration** — `ScopeNote.jsx` aus `App.jsx` entfernen, FAQ-Frage 3 mit dem in P vorgegebenen Wortlaut befüllen, `K` (Fit/Nicht-Fit) ohne Wedge+Umbrella-Absatz bauen.
7. **Founding-Cohort-Section (neu, ohne Formular)** — Angebot/Preis (inkl. USt.)/Auf-einen-Blick/CTA/Partner-Benefit-Zeile als „Ausgewählte Partner-Vorteile".
8. **Fit/Nicht-Fit-Section** — `FitSection.jsx`.
9. **Team-Section (mit Platzhaltern)** — `TeamSection.jsx` inkl. Purpose-Sätze, Text-/Bild-/Rollen-Platzhalter, kein Blocker für den restlichen Rollout.
10. **Bewerbung als eigene Section** — `ApplicationSection.jsx` mit `CoachApplicationForm`, 2 neue Felder, Existing-Spend-Exklusivitätsregel, neuer Success-State-Text.
11. **FAQ + Final CTA** — `FaqSection.jsx` + `FinalCtaSection.jsx`, Preise mit USt. konsistent.
12. **Roadmap-/Value-Architecture-Entfernung** — `FutureSection.jsx` und `ValueArchitecture.jsx` aus `App.jsx` entfernen (Value-Architecture-Wiederverwendung auf Partner-Seite vorher klären, siehe W.3).
13. **Partner-Hosting-Spike** — Vercel-Domain-/Routing-Verifikation gemäß S.2, bevor die finale Partner-URL gesetzt wird.
14. **Vite-Multi-Page-Grundgerüst + Partner-Content-Umzug** — `vite.config.js` erweitern, `PartnerSection.jsx`/`PartnerContactForm.jsx` in `PartnerApp.jsx`, Footer-Link auf finale Partner-URL.
15. **DE/EN-Parität + Dead-Code-Cleanup** — beide Sprachdateien vollständig abgleichen, obsolete Komponenten/i18n-Keys gemäß V löschen.
16. **Privacy-/Formspree-Review** — Datenschutzerklärung und tatsächliche Datenverarbeitung für die neuen Formularfelder prüfen (Entscheidung 18).
17. **Partner-Benefits-Verifikation** — reale, bestätigte Partner-Angebote sicherstellen (Entscheidung 14).
18. **SSOT-Sync + finale QA** — SSOT gemäß U aktualisieren, vollständiger Responsive-/A11y-/Build-Durchlauf auf beiden Seiten in DE und EN.

---

## Y. Acceptance Criteria & Launch Prerequisites

Bewusst getrennt (Entscheidung 21): Acceptance Criteria sind am Code/Build prüfbar und blockieren die Entwicklung. Launch Prerequisites sind inhaltlich/operativ und blockieren nur den Live-Gang, nicht die Entwicklung.

### Acceptance Criteria (Development)

- `npm run build` läuft fehlerfrei für beide Entry-Points.
- Coach-Homepage hat genau die 12 Blöcke aus Abschnitt E, in dieser Reihenfolge — inkl. eigenständiger `ApplicationSection.jsx` (nicht Teil der Founding-Cohort-Section).
- Kein `ScopeNote`-Block mehr im Hauptflow; Health-Professionals-Offenheit ausschließlich in FAQ-Frage 3 mit dem vorgegebenen Wortlaut.
- Partner-Section/-Formular existieren nicht mehr im Hauptflow der Coach-Homepage, sind aber über die Partner-Seite vollständig funktionsfähig erreichbar.
- Header-Nav enthält keine Links zu „Ausblick" oder „Für Partner" mehr.
- Founding-Cohort-Section liest sich nicht wie ein Kursprodukt (keine Modul-Sprache, kein Kurs-CTA-Styling, keine Countdown-UI).
- Partner-Vorteile erscheinen als „Ausgewählte Partner-Vorteile" ausschließlich innerhalb der Founding-Cohort-Section, nicht als „ono Access" gebrandet und nicht als eigene Section.
- Partner-Seite hat genau vier Use-Cases (Member Benefits · Educate · Learn · Pilot), keinen fünften Pillar.
- Bewerbungsformular hat **9 Bewerbungs-/Validation-Felder plus die erforderliche Consent-/Datenschutz-Checkbox** (nicht „genau 9 Felder").
- Existing-Spend-Feld erzwingt die Exklusivitätsregel für „aktuell nichts davon".
- Alle Preisangaben lauten konsistent „€290 einmalig zzgl. USt.".
- Team-Section ist im Build vorhanden (mit Platzhaltern zulässig), technisch fertig integriert.
- DE- und EN-i18n-Dateien haben zu jedem Zeitpunkt dieselben Keys, keine fehlenden Übersetzungen.
- Keine neue Dependency wurde installiert (kein Router, kein Payment-SDK, keine Analytics-Library).
- Alle in U gelisteten SSOT-Änderungen sind zum Zeitpunkt des Live-Gangs entweder umgesetzt oder bewusst zurückgestellt und dokumentiert.

### Launch Prerequisites (vor Live-Gang, kein Entwicklungs-Blocker)

- **Team-Section:** reale Founder-Inhalte (Portrait, Name, Rolle, 1–2 Sätze) ersetzen alle Platzhalter — keine Platzhalter/erfundenen Personen live.
- **Partner-Vorteile:** tatsächlich bestätigte, relevante Partner-Angebote vorhanden — keine Fake-Partner, keine Wunschpartner (Entscheidung 14).
- **Privacy-Review:** Datenschutzerklärung, Formspree-Verarbeitung und ggf. AVV/internationale Übermittlung für die neuen Bewerbungsfelder (Existing Spend, Zahlungsbereitschaft) geprüft und korrekt abgebildet (Entscheidung 18).
- **LinkedIn-URL:** reale ono-LinkedIn-URL für den Footer vorhanden.
- **Startdatum:** nur live, wenn final bestätigt.

---

## Z. Nächster Schritt

**Review und ausdrückliche Freigabe der konsolidierten Fassung durch Sol/dich.** Die einzigen verbleibenden offenen Punkte stehen in Abschnitt W (Startdatum, LinkedIn-URL, Value-Architecture-Partner-Wiederverwendung, Formspree-Array-Konfiguration, Partner-Subdomain-Technik-Spike) — keiner davon blockiert den Start von Phase 1. Nach Freigabe beginnt die Umsetzung mit der kleinsten, risikoärmsten Phase (Phase 1 — Navigation + Footer, siehe X).

---

**STOP. Keine Implementierung, keine Dateiänderungen, keine Dependency-Installation ohne diese Freigabe.**
