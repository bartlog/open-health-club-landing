# ono health — Überarbeitungsplan: Coach-Homepage-Fokussierung + Partner-Seiten-Auslagerung

## Context

Die aktuelle Landingpage (live auf `openhealthclub.com`) ist eine breite Brand-/Vision-Seite mit 11 Sections auf einer Longpage, inkl. gleichberechtigt eingebundener Partner-Section und einer großen Roadmap-Section. Ziel dieses Auftrags ist ein reiner **Planungsauftrag** (keine Implementierung), der beschreibt, wie die Seite zu einer fokussierten, validierungsstarken **Founding-Cohort-Landingpage für aktive Health Coaches** weiterentwickelt wird — kürzer, ruhiger, konkreter, stärker auf Bewerbung + Zahlungsbereitschaft (€290/8 Wochen) ausgerichtet. Die Partner-Story verschwindet nicht, sondern wird auf eine eigene Partner-Seite ausgelagert; Partner-Vorteile bleiben aber als Day-1-Member-Benefit Teil des Founding-Angebots.

Verbindliche Quellen: `ono_health_single_source_of_truth.md` (vollständig gelesen) und `Plan.md` (vollständig gelesen, Paket 6A). Der aktuelle Code-Stand (`App.jsx`, alle Section-Komponenten, `src/i18n/de.js`) wurde vollständig eingesehen — er stammt aus derselben laufenden Session und ist exakt aktuell.

Dieses Dokument selbst ist der angeforderte Output (Struktur A–Z). Es verändert keine anderen Dateien, installiert keine Dependencies und finalisiert keine Copy, wo der Auftrag ausdrücklich Varianten zur Prüfung verlangt (insb. Hero, Abschnitt G).

---

## A. Executive Summary

1. Die Seite wird von 11 gleichrangigen Sections auf **12 fokussierte Blöcke** reduziert, wobei zwei aktuell große Sections (Value Architecture, Roadmap/„Wohin wir wollen") aus dem Hauptflow **entfernt** und drei neue, konversionsrelevante Sections (Founding Cohort, Fit/Nicht-Fit, Team) **hinzukommen**.
2. Partner wird technisch und strategisch entkoppelt: eigene Seite statt Anchor-Section, empfohlen als **Vite-Multi-Page-Setup im selben Repo** (kein Router, kein neues Deployment, siehe S).
3. Die Founding Cohort (8 Wochen, 24 Coaches, €290) ist eine **neue kommerzielle Information**, die aktuell nirgends in der SSOT existiert — das ist der inhaltlich größte Einzel-Change dieses Auftrags und muss von Sol strategisch freigegeben werden, bevor er live geht.
4. Die „Wer hinter ono steht"-Section ist **technisch blockiert**: es liegen aktuell keine verifizierten Founder-Namen, -Fotos oder -Bios im Projekt vor (bereits in `docs/photo-assets.md`#4 als offener Punkt dokumentiert). Diese Section kann erst geplant, aber nicht gebaut werden.
5. Der Day-1-Bereich („So funktioniert ono") kehrt eine in dieser Session mehrfach bewusst verstärkte Design-Entscheidung um: Peer-Circles-Foto soll künftig **kleiner/unterstützend** statt dominant sein (Text 55–60 % / Bild 40–45 % statt bisher umgekehrt). Das wird explizit als Richtungswechsel markiert, nicht stillschweigend übernommen.
6. Zwei Copy-Fragen bleiben laut Auftrag ausdrücklich offen und werden **nicht** von mir final entschieden: die Hero-Variante (Abschnitt G) und einzelne FAQ-/Founding-Cohort-Formulierungen, die noch Sol-Review brauchen.
7. Kein neues strukturelles Tooling: kein Router, keine Payment-Library, kein CMS. Die einzige neue Build-Konfiguration ist Vites native Multi-Page-Unterstützung (Standard-Vite-Feature, keine Dependency).
8. Empfehlung: 14 kleine, unabhängig reviewbare Phasen statt einer großen Umsetzung (siehe X).

---

## B. Was bleibt auf der Coach-Homepage

- Grundarchitektur: Vite 5 + React 18 + Tailwind, Single-Page ohne Router, `LanguageContext`-i18n (DE live, EN strukturell gepflegt).
- Design-System vollständig: Ink/Bone/Paper/Muted-Ink/Border/Signal-Clay/Research-Blue, Instrument Serif + Geist, `BrandMotif`, `PhotoPlaceholder`, Spacing-/Radius-Tokens, editorialer Stil ohne SaaS-Cards.
- Hero-Bild (aktuelles Foto der drei Health Coaches im Gespräch) — Visual bleibt, wird nicht neu beschafft.
- Peer-Circles-Foto — bleibt im Einsatz, nur Größenverhältnis ändert sich (siehe H).
- Formspree-Backend für das Bewerbungsformular (`mzebbkea`), Formular-Pattern (inline, kein Modal, kein Wizard).
- Footer-Grundgerüst, `LegalModal`, Impressum/Datenschutz-Inhalte (DE).
- Qualitätsprinzipien-Logik (Evidence/Curation/Progress/Generosity/Integrity) — bleibt inhaltlich, wird nur auf 3 Kern- + 2 Support-Werte umgewichtet, nicht ersetzt.
- FAQ-Accordion-Pattern (`ChevronDown`, `aria-expanded`) — Komponente bleibt, Fragenliste wird gekürzt/ausgetauscht.
- „Für wen ono gedacht ist"-Grundidee inkl. Wedge+Umbrella-Logik (Health Coaches primär, angrenzende Health Professionals klein/optional erwähnt) — wird zum Fit/Nicht-Fit-Block ausgebaut, nicht verworfen.

---

## C. Was entfällt aus der Coach-Homepage

| Entfällt | Wohin |
|---|---|
| `ValueArchitecture.jsx` (CONNECT·GROW·KNOW·ACCESS) als eigene Section im Hauptflow | Konzept bleibt intern gültig (SSOT §17 bleibt als Hintergrund-Value-Architecture bestehen), wird aber **nicht mehr als eigener Homepage-Block gerendert** — die Zielstruktur des Auftrags (12 Punkte) enthält ihn nicht mehr. **Das ist eine Inferenz meinerseits, kein expliziter Auftragspunkt — siehe W.** |
| `FutureSection.jsx` („Wohin wir wollen", Als-Nächstes/Perspektivisch) als eigene Section | Auf **eine** FAQ-Antwort verdichtet: „Wie geht es nach der Founding Cohort weiter?" (siehe P) |
| `PartnerSection.jsx` als Anchor-Section auf der Coach-Homepage | Ausgelagert auf neue Partner-Seite (siehe R) |
| `PartnerContactForm.jsx`-Einbindung auf der Coach-Homepage | Zieht mit auf die Partner-Seite um |
| Header-Nav-Punkte „Ausblick" und „Für Partner" | Entfallen ersatzlos aus der Hauptnavigation (siehe Abschnitt 2 des Auftrags) |
| `mission`-Block („Warum wir ono bauen", aktuelle `MissionFaqSection`-Kopfzeile) als eigenständiger Purpose-Absatz | Die Zielstruktur (12 Punkte) führt keine separate Mission-Section mehr — Trust-Funktion wandert zu „Wer hinter ono steht" (Team) und zum neuen, kompakten Final-CTA-Block. **Auch das ist eine Inferenz — siehe W.** |
| Footer-mäßige Erwähnung von Partner-Details/Roadmap (aktuell ohnehin nicht vorhanden) | Footer bleibt minimal, nur `Für Partner`-Link auf die neue Seite |

---

## D. Was neu hinzukommt

1. **Founding-Cohort-Section** — konkretes Angebot mit Preis, Dauer, Plätzen, „Auf einen Blick"-Faktenblock, CTA + Microcopy zur unverbindlichen Bewerbung.
2. **Fit/Nicht-Fit-Block** — Erweiterung der bestehenden „Für wen"-Kriterienliste um einen expliziten Nicht-Fit-Teil.
3. **Team-Section** — Founder-Portraits, Namen, Rollen, 1–2 Sätze, gemeinsamer Vertrauenssatz. **Blockiert bis reale Founder-Daten vorliegen.**
4. **Zwei neue Formularfelder**: „Existing Spend" (Mehrfachauswahl) und „Zahlungsbereitschaft €290" (Single-Choice).
5. **Neuer Success-State-Text** (Bewerbung unverbindlich, Zahlung erst nach Aufnahme/Bestätigung).
6. **Neue FAQ-Antwort** zur Zukunft nach der Founding Cohort (ersetzt die große Roadmap-Section inhaltlich).
7. **Eigenständiger, kompakter Final-CTA-Block** (getrennt von FAQ).
8. **Separate Partner-Seite** (neue Route/neuer Build-Entry, Abschnitt R/S).
9. **Partner-Vorteile als Day-1-Benefit-Zeile** innerhalb der Founding-Cohort-Section (nicht als eigene Section).

---

## E. Empfohlene neue Coach-Homepage-Struktur

1. Navigation (Header)
2. Hero
3. Problem / Realität
4. So funktioniert ono (Netzwerk → Peer Circles → Sessions als ein System)
5. Warum ono anders ist (Kuratiert · Evidence-informed · Fortschrittsorientiert)
6. Founding Cohort (Angebot, Preis, Auf-einen-Blick, CTA, inkl. Partner-Benefit-Zeile)
7. Für wen ono gedacht ist (Fit / Nicht-Fit)
8. Wer hinter ono steht (Team) — **blockiert**
9. Bewerbung (Formular)
10. FAQ
11. Final CTA
12. Footer

Deckt sich mit der im Auftrag vorgegebenen Zielstruktur 1:1.

---

## F. Section-by-Section-Mapping

| # | Bestehende Komponente | Neue/angepasste Komponente | Content-Auswirkung | Technische Auswirkung |
|---|---|---|---|---|
| Nav | `Header.jsx` | `Header.jsx` (angepasst) | Nav-Items reduziert auf 4 Links + 1 CTA, kein Partner/Ausblick-Anchor mehr | `NAV_ITEMS`-Array kürzen, `nav.cta`-Text ändern, Footer-Partnerlink-Ziel ändert sich (siehe Q) |
| Hero | `Hero.jsx` | `Hero.jsx` (angepasst) | Neue Subline, neuer Primary-CTA-Text, neue Trust-/Qualifier-Line unter Hero; H1/Eyebrow **offen**, siehe G | Neues i18n-Feld `hero.qualifierLine`; Bild/Layout unverändert |
| Realität | `RealitySection.jsx` | `RealitySection.jsx` (Content-Update) | 8-Punkte-Liste → 6 gruppierte Themenblöcke, neuer Abschlussgedanke als zusätzlicher Absatz | Struktur (editoriale Liste, kein Card-Grid) bleibt exakt gleich — reiner Content-Change in `reality.items`/neues `reality.closingThought` |
| Warum ono (Value Architecture) | `ValueArchitecture.jsx` | **entfällt aus App.jsx** | CONNECT/GROW/KNOW/ACCESS nicht mehr als eigener Block sichtbar | Import aus `App.jsx` entfernen; Komponente/i18n-Key bleiben im Repo (nicht löschen — evtl. Wiederverwendung auf Partner-Seite, siehe W) |
| Scope Note | `ScopeNote.jsx` | unverändert | keine | keine — Auftrag erwähnt diesen Block nicht, bleibt wie er ist |
| Ab Start | `DayOneSection.jsx` | umbenannt zu z. B. `HowOnoWorksSection.jsx` | Neue Rubrik/Headline „Drei Ebenen. Ein professionelles Netzwerk.", neue verbindliche Zahlen (6 Coaches/alle 2 Wochen/75–90 Min/2 Sessions in 8 Wochen), neue Infozeilen je Ebene, WhatsApp-Aussage ergänzt | **Layout-Umkehr**: Peer-Circles-Bild von aktuell ~57 % auf ~40–45 % Breite reduzieren, geringere Bildhöhe, Text wird dominant (55–60 %) — Gegenteil der in dieser Session zuletzt verstärkten Bild-Dominanz, siehe H |
| Qualitätsprinzipien | `PrinciplesSection.jsx` | Content-Update, evtl. umbenannt | 5 gleichwertige Werte → 3 Kernprinzipien (Kuratiert/Evidence-informed/Fortschritt) groß + „Professionalität · Integrität · Geben und Nehmen" klein als Support-Zeile | Struktur bleibt 2-spaltig editorial; `principles.items` auf 3 Haupteinträge reduzieren, neues kleines `principles.supportingLine`-Feld |
| Wohin wir wollen | `FutureSection.jsx` | **entfällt aus App.jsx**, Inhalt zu 1 FAQ-Eintrag verdichtet | Roadmap-Detailliste verschwindet von der Seite, bleibt nur als FAQ-Antwort | Import aus `App.jsx` entfernen; Komponente/i18n bleiben im Repo als Referenz |
| Founding Members | `FoundingMembersSection.jsx` | **gesplittet** in `FoundingCohortSection.jsx` (neu) + `FitSection.jsx` (umbenannt/reduziert) | Aktuelles „Für wen"-Intro + Kriterienliste wird zu Fit-Liste + neuer Nicht-Fit-Liste; Angebot/Preis/Termine/CTA wandern in die neue Founding-Cohort-Section | Zwei Komponenten statt einer; `founding`-i18n-Key wird zu `foundingCohort` + `fit` aufgeteilt; `CoachApplicationForm` bleibt inhaltlich in/an der Founding-Cohort-Section verankert (siehe M) |
| — | — | `TeamSection.jsx` (neu) | Founder-Portraits + Trust-Satz | **Blockiert** — braucht reale Assets (siehe W) |
| Für Partner | `PartnerSection.jsx` + `PartnerContactForm.jsx` | **umziehen auf neue Partner-Seite** | Inhalt bleibt weitgehend erhalten (Relevant Access/Learn/Educate/Pilot), Rahmen/Umgebung ändert sich | Neuer Build-Entry, siehe R/S |
| Mission/FAQ/Final CTA | `MissionFaqSection.jsx` | **gesplittet** in `FaqSection.jsx` (neu, reduziert) + `FinalCtaSection.jsx` (neu) | Mission-Purpose-Absatz entfällt (siehe C); FAQ auf 6–7 Fragen reduziert; Final CTA wird eigener ruhiger Block mit Facts-Zeile | Zwei schlanke Komponenten statt einer; `mission`-i18n-Key entfällt, `faq` bleibt (gekürzt), neuer `finalCta`-Key |
| Footer | `Footer.jsx` | Content-Update | Partner-Link zeigt neu auf `/partner` statt `#fuer-partner`; Inhalt bleibt sonst minimal | `href="#fuer-partner"` → `href="/partner"` bzw. `href="/partner/"` je nach Build-Setup (siehe S) |

---

## G. Hero-Variantenvergleich

| Kriterium | Variante A (bisherig) | Variante B (problemorientiert) | Variante B-natural |
|---|---|---|---|
| Eyebrow | „Das professionelle Netzwerk für Health Coaches" | „Das kuratierte Netzwerk für professionelle Health Coaches" | (wie B) |
| H1 | „Als Health Coach vorankommen. Gemeinsam." | „Als Health Coach nicht mehr alles allein lösen." | „Du musst als Health Coach nicht alles allein lösen." |
| Klarheit | Hoch — direkt, kurz, eindeutige Zielgruppe | Hoch — benennt das Problem direkt | Hoch, aber informeller Ton (Du-Ansprache im Imperativ-Kontext) |
| Conversion für Founding Cohort | Solide, aber eher Marken-/Outcome-orientiert als Pain-orientiert — konvertiert über Aspiration | Potenziell stärker, da Pain-Point sofort benannt wird (Performance-Marketing-Logik: Schmerz zieht oft besser als Aspiration) | Ähnlich wie B, zusätzlich emotional näher durch direkte Anrede |
| Brand Fit | Sehr hoch — SSOT-wörtlich (§39), passt zu „Sage/Connector"-Archetyp, „grounded" | Mittel — „professionelle Health Coaches" doppelt sich mit Eyebrow, dadurch leicht redundant | Niedrig-mittel — Umgangston reibt sich mit SSOT-Brand-Personality „nicht guruhaft, nicht wellnessig" |
| Professionalität | Hoch | Hoch | Mittel — die Du-Anrede + „musst nicht" wirkt weniger wie professionelles B2B-Netzwerk, mehr wie Coaching-für-Coaches-Ansprache |
| Risiko „Support Group" | Niedrig — „vorankommen" ist fortschrittsorientiert, nicht trostorientiert | **Mittel** — „nicht mehr allein lösen müssen" ist nah an Selbsthilfe-/Isolations-Framing | **Hoch** — „Du musst nicht mehr allein sein" ist ein klassisches Self-Help-/Support-Group-Muster |
| Risiko „zu generisch" | Niedrig-mittel — „vorankommen. Gemeinsam." ist etwas abstrakt, aber durch Kategorie-Eyebrow klar verankert | Niedrig — sehr konkret benannt | Niedrig — ebenfalls konkret |

**Empfehlung:** Variante A als H1 beibehalten — sie ist SSOT-verankert (§39, bereits Teil der Akzeptanzkriterien §56), hat das mit Abstand niedrigste „Support Group"-Risiko und passt am besten zum Brand-Archetyp (Sage/Connector, „grounded", nicht „guruhaft/wellnessig"). Variante B-natural wird **nicht** empfohlen — höchstes Support-Group-Risiko bei gleichzeitig informellerem, weniger professionellem Ton, was der explizit gewünschten Zahlungsbereitschafts-/Founding-Cohort-Positionierung eher schadet als hilft.

**Kompromissvorschlag, falls mehr Pain-Orientierung gewünscht ist:** Eyebrow von Variante B übernehmen („Das kuratierte Netzwerk für professionelle Health Coaches" — verstärkt das neue Kernprinzip „Kuratiert" aus Abschnitt 6 des Auftrags), H1 aus Variante A behalten. Das kombiniert die stärkere Kuratations-Betonung mit dem risikoärmeren H1. Diese Entscheidung liegt bei Sol — hier nicht final gesetzt.

---

## H. So-funktioniert-ono-System

**Netzwerk → Peer Circles → Sessions als ein zusammenhängendes System**, nicht drei isolierte Produkte:

- Gemeinsame Klammer-Headline „Drei Ebenen. Ein professionelles Netzwerk." + eine einleitende Erklärung, wie die drei Ebenen ineinandergreifen (kontinuierlich → wiederkehrend fest → punktuell hochwertig).
- **ono Network**: bleibt textnaher Intro-Layer (wie aktuell umgesetzt), neue Aussage „Die Technologie ist bewusst einfach. Das Produkt ist der Austausch." wird ergänzt, Infozeile „WhatsApp zum Start · moderiert · laufender Austausch".
- **ono Peer Circles bleibt das Signature-Format** — visuell weiterhin das stärkste Element der Section, aber **nicht mehr das dominante Bild-Element der ganzen Seite**: Verhältnis auf ca. 55–60 % Text / 40–45 % Bild ändern, Bildhöhe reduzieren, 4:3-Crop beibehalten. Das ist eine bewusste **Umkehr** der zuletzt in dieser Session mehrfach verstärkten Bild-Dominanz (u. a. `lg:text-6xl`-Headline, Caption-unters-Foto-Pattern, breiterer Content-Container) — visuelle Dominanz entsteht künftig stärker über **Text-Präsenz und Position im Fließ** als über reine Bildfläche.
- Neue verbindliche Zahlen als Infozeile: „6 Coaches · alle 2 Wochen · 75–90 Minuten · moderiert · Peer Feedback".
- **ono Sessions**: bleibt sichtbar sekundär (Text, gedämpfte Farbe, wie aktuell), neue Infozeile „2 Sessions in 8 Wochen · fachlich oder unternehmerisch", Abschluss „Kurzer Input. Viel Austausch. Konkreter Transfer." bleibt.
- Visuelle Hierarchie insgesamt: Netzwerk (leise) → Peer Circles (stärkstes Element der Section, aber austariert, nicht bildbeherrschend) → Sessions (leise) — das Grundprinzip „keine drei gleichwertigen Cards" bleibt zu 100 % erhalten, nur die Bild/Text-Balance verschiebt sich.

---

## I. Founding-Cohort-Darstellung

**Angebot:** ono Network (laufend) + 1 fester Peer Circle (6 Coaches, alle 2 Wochen, 75–90 Min) + 2 ono Sessions in 8 Wochen + kuratierte Introductions + direkter Einfluss auf ono + ausgewählte Partner-Vorteile.

**Preis:** €290 einmalig, Bewerbung unverbindlich, Zahlung erst nach Aufnahme + verbindlicher Bestätigung.

**Zeit:** ca. 4 Std./Monat fester Aufwand + freiwilliger Netzwerk-Austausch.

**Plätze:** 24 Founding Members (4 Circles × 6).

**CTA:** „Als Founding Member bewerben" (durchgängig identisch mit Header-/Final-CTA, keine abweichende „Jetzt buchen"-Sprache).

**Risiko „Kursprodukt":** hoch, wenn nicht bewusst gegengesteuert — 8 Wochen + Preis + „Plätze" klingt strukturell wie ein Kurs/Bootcamp.

**Gegenmaßnahmen (verbindlich einzuplanen):**
- Keine Modul-/Curriculum-Sprache („Woche 1: …", „Modul 2: …") — Zeitangaben bleiben Rahmenfakten, keine Lernpfad-Darstellung.
- Keine Vorher-Nachher-/Transformationsversprechen, keine Testimonial-Zitate im Kurs-Stil.
- CTA-Button bleibt visuell identisch mit allen anderen CTAs der Seite (kein „Jetzt kaufen"-Styling, keine Preis-Badge/Ribbon-Optik).
- „Auf einen Blick"-Fakten als ruhige Definitionsliste (wie bestehende `dl`-Patterns im Code, z. B. Partner-Pillars), **nicht** als Preistabelle/Pricing-Card mit Häkchen-Liste.
- Copy rahmt die Cohort explizit als „erste gemeinsame Startphase des Netzwerks", nicht als „Programm" — Formulierung „Starte mit uns in die erste ono Gruppe." (oder Alternative) statt „Melde dich für unser 8-Wochen-Programm an."
- Kein Countdown-Timer, keine „nur noch X Plätze frei"-Dringlichkeits-UI (SSOT §42 verbietet ohnehin künstliche FOMO).

---

## J. Partner-Benefits-Day-1-Integration

- Wird **innerhalb** der Founding-Cohort-Section als 6. Angebotspunkt gelistet („ausgewählte Partner-Vorteile"), nicht als eigene Section auf der Coach-Homepage.
- Einordnung als **„ono Access"** — wirtschaftlicher Zusatznutzen, ergänzender Member Benefit, ausdrücklich **kein** viertes gleichwertiges Kernprodukt neben Network/Peer Circles/Sessions.
- Darstellung: eine Zeile/ein Listenpunkt mit 1 kurzem Satz + optional 2–3 Beispielkategorien inline (z. B. „Konferenzen, Weiterbildung, Diagnostik — unter anderem"), **keine** eigene Card-Reihe, kein Icon-Grid, kein „Rabattclub"-Look.
- Öffentliche Copy vermeidet jede Aussage, dass Partner-Vorteile den Beitrag „ausgleichen" oder „kompensieren" — das interne Ziel (langfristige Kompensation eines Teils des späteren Mitgliedsbeitrags) bleibt strategisch intern (SSOT-Notiz, nicht Public Copy).
- Qualitätsprinzip „Member Value first" wird 1:1 aus SSOT §33 übernommen, keine Neuformulierung nötig.

---

## K. Für-wen / Fit / Nicht-Fit

**Rubrik:** „FÜR WEN ONO GEDACHT IST" · **Headline:** „Für Coaches, die Health Coaching bereits professionell betreiben."

**Fit-Block** — Erweiterung der bestehenden `founding.items`-Liste (bereits inhaltlich vorhanden, nur Framing als „ono passt wahrscheinlich zu dir, wenn …" ergänzen):
- bereits mit zahlenden Klient:innen arbeitest
- reale Coaching-Erfahrung mitbringst
- Coaching professionell betreibst
- in professionelle Entwicklung investierst
- evidence-informed arbeitest
- von starken Peers lernen möchtest
- eigene Erfahrungen einbringst

**Nicht-Fit-Block** — komplett neu, existiert aktuell nirgends im Code oder in der SSOT:
- gerade erst mit der Ausbildung beginnst
- primär kostenlose Leads/Reichweite suchst
- nur Inhalte konsumieren willst
- eine klassische Online-Fortbildung erwartest
- einfach nur einer weiteren offenen Community beitreten möchtest

**Wichtig, wie im Auftrag gefordert:** andere Health Professionals werden in Cohort 1 explizit **nicht** als gleichwertige Zielgruppe positioniert — die bestehende Wedge+Umbrella-Formulierung aus `ScopeNote`/`founding.scope` bleibt bestehen, wird hier aber nur **klein/optional** wiederholt: „Perspektivisch kann ono auch ausgewählte andere klientennah arbeitende Health Professionals einbeziehen. Zum Start konzentrieren wir uns bewusst auf Health Coaches." Das ist eine leichte Abschwächung gegenüber der aktuellen `ScopeNote`, die bewusst prominenter platziert ist (eigener Zweispalten-Block zwischen Value Architecture und Day-1) — **möglicher Widerspruch, siehe W.**

**Layout-Empfehlung:** zwei Spalten (Fit/Nicht-Fit nebeneinander auf Desktop, gestapelt auf Mobile) im bestehenden Divider-Pattern (wie `RealitySection`/`PrinciplesSection`), keine Card-Optik, Nicht-Fit-Liste in `mutedInk` statt `ink` für den gedämpften Ton.

---

## L. Team-Section

**Rubrik:** „WER HINTER ONO STEHT" · **Headline:** „Ein Netzwerk ist nur so gut wie die Menschen, die es aufbauen."

Pro Founder: Portrait, Name, Rolle, 1–2 Sätze. Gemeinsamer Trust-Satz: „Die Auswahl der Mitglieder, die Moderation der ersten Formate und die Weiterentwicklung von ono begleiten wir persönlich." — **nur verwenden, wenn operativ wahr** (expliziter Hinweis im Auftrag, hier nicht eigenmächtig bestätigt).

**Harter Blocker:** Es liegen aktuell **keine** verifizierten Founder-Namen, -Fotos oder -Bio-Sätze im Projekt vor. `docs/photo-assets.md`#4 dokumentiert das bereits für das Founders-Foto explizit als offenen Punkt („keine verifizierten Founder-Namen/Bios vorhanden"). Diese Section kann architektonisch/technisch vorbereitet, aber **nicht mit echtem Inhalt gebaut** werden, bevor diese Daten vorliegen. Sie sollte in der Implementierungsreihenfolge (siehe X) bewusst zuletzt bzw. optional/nachgelagert eingeplant werden, damit sie den restlichen Rollout nicht blockiert.

---

## M. Bewerbungsformular / Validation

Bestehendes `CoachApplicationForm.jsx` (Formspree `mzebbkea`) bleibt als Basis, wird um 2 Felder erweitert:

| # | Feld | Typ | Pflicht |
|---|---|---|---|
| 1 | Name | Text | Pflicht (bereits vorhanden) |
| 2 | E-Mail | Text | Pflicht (bereits vorhanden) |
| 3 | Website/LinkedIn | Text | **Empfehlung: optional lassen** (bereits so umgesetzt) — Pflicht-Setzen würde Coaches mit realer Praxis, aber schwacher Web-Präsenz unnötig herausfiltern; widerspricht dem Kern-ICP „reale Klient:innen-Erfahrung" wichtiger als „digitale Sichtbarkeit". Finale Entscheidung bei Sol. |
| 4 | Coaching-Schwerpunkt | Freitext | Pflicht (bereits vorhanden) |
| 5 | Arbeitest du bereits mit zahlenden Klient:innen? | Select, 4 Optionen (Ja regelmäßig / Ja gelegentlich / erste Klient:innen / noch nicht) | Pflicht — **Content-Update** ggü. aktuellem Ja/Nein-Select |
| 6 | Größte professionelle Herausforderung | Freitext | Pflicht (bereits vorhanden, explizit „unbedingt behalten") |
| 7 | Was suchst du in ono? | Freitext | Pflicht (bereits vorhanden) |
| 8 | Existing Spend | **Neu**, Mehrfachauswahl (Checkboxen): Fortbildungen / Business Coaching-Mentoring / Supervision-Intervision / Communities-Netzwerke / Tools-Software / Fachveranstaltungen / aktuell nichts davon / Sonstiges | Pflicht (mind. 1 Auswahl) |
| 9 | Zahlungsbereitschaft €290 | **Neu**, Single-Choice (Radio): Ja / Grundsätzlich ja, möchte vorher klären / Nein | Pflicht |

Consent-Checkbox bleibt unverändert. Kein zusätzliches Research-Feld über die 9 hinaus (Auftrag explizit: „Keine weiteren Research-Fragen hinzufügen").

**Technisch:** Feld 5 wird von `<select>` mit 2 Optionen auf 4 Optionen erweitert (kleine Änderung). Felder 8/9 sind neue Formularabschnitte — Feld 8 braucht eine Checkbox-Gruppe (aktuell nur einzelne Checkbox im Consent vorhanden, neues Pattern), Feld 9 eine Radio-Gruppe (aktuell keine Radios im Formular — neues, aber triviales natives HTML-Pattern, kein neues Package). Formspree-Feldnamen für Mehrfachauswahl müssen als Array (`existingSpend[]`) angelegt werden — Formspree unterstützt das nativ.

---

## N. Acceptance → Payment → Onboarding Flow

**Bewerbung → qualifiziert → Aufnahme angeboten → Coach bestätigt Platz → Zahlung → Onboarding.**

Explizit **nicht** implementieren: eigenes Payment-System, Checkout im Formular, Payment-Provider-Integration im Code.

**Empfohlene einfache V1-Lösung (rein operativ, außerhalb des Codes):** Ein gehosteter, no-code Zahlungslink (z. B. Stripe Payment Links oder vergleichbar) wird nach persönlicher Bestätigung per E-Mail verschickt — kein Checkout-Flow auf der Website, keine Webhook-Integration, kein neues Backend. Passt zu SSOT §31 („Member Administration: manuell") und §54 (Payment-Infrastruktur explizit V1-Non-Goal). Diese Empfehlung ist rein zur Einordnung gedacht — **keine Payment-Integration wird in diesem Auftrag oder den Folgephasen technisch umgesetzt.**

---

## O. Success State

Kein Router nur für eine Danke-Seite. Success State bleibt **innerhalb der bestehenden Seite**, exakt wie aktuell umgesetzt (`state.succeeded`-Zweig in `CoachApplicationForm.jsx` ersetzt das Formular inline).

**Neue Headline:** „Danke – wir schauen uns deine Bewerbung persönlich an."
**Neue Copy (sinngemäß):** passende Bewerbungen erhalten die nächsten Schritte; Platz wird erst nach Aufnahme verbindlich bestätigt; Zahlung erst danach.
**Antwortzeit:** nur nennen, wenn operativ zuverlässig einhaltbar — **hier nicht spekulativ vorgeschlagen**, das ist eine reine Betriebsentscheidung von Sol/dir.

---

## P. FAQ-Struktur

Reduktion von aktuell 5 auf **6–7 Kernfragen**. Mapping alt → neu:

| Neu | Alt (falls Vorlage vorhanden) |
|---|---|
| 1. Was ist ono genau? | neu, evtl. aus `mission`-Kerngedanke destilliert |
| 2. Ist ono einfach eine WhatsApp-Gruppe? | neu — direkte Entkräftung eines wahrscheinlichen Einwands |
| 3. Wer kann teilnehmen? | ≈ aktuelle „Muss ich bereits zertifizierter Health Coach sein?" (Wedge+Umbrella-Antwort bleibt inhaltlich verwendbar) |
| 4. Wie viel Zeit sollte ich einplanen? | neu — beantwortet über die „ca. 4 Std./Monat"-Zahl aus der Founding-Cohort-Section |
| 5. Was kostet die Founding Cohort? | neu — €290-Antwort inkl. Unverbindlichkeits-Hinweis |
| 6. Bekomme ich über ono neue Klient:innen? | = aktuelle „Bekomme ich garantiert neue Klient:innen?" (Antwort bereits vorhanden, passt unverändert) |
| 7. Wie geht es nach den acht Wochen weiter? | neu — ersetzt die entfernte Roadmap-Section (siehe C), Inhalt strikt nach Auftrag: Fortführung auf Basis realer Nutzung, kein Feature-Listing, keine Marketplace/AI/Matching-Aufzählung, Founding Members erfahren zuerst, ggf. besondere Founding-Konditionen bei Fortführung — **keine zukünftigen Monats-/Jahrespreise nennen** |

Aktuelle Frage „Welche Rolle spielt Evidence bei ono?" und „Wie werde ich Partner?" entfallen — Evidence ist über „Warum ono anders ist" abgedeckt, Partner-Frage entfällt, weil Partner nicht mehr auf dieser Seite lebt (Footer-Link genügt).

---

## Q. Final CTA / Footer

**Final CTA (eigener Block nach FAQ):** Headline „Du möchtest professionelle Entwicklung nicht mehr allein organisieren?", CTA „Als Founding Member bewerben", darunter „8 Wochen · 24 Plätze · €290 einmalig". Startdatum nur ergänzen, wenn final bestätigt. Kein weiterer Fließtext.

**Footer:** ono-Wortmarke, kurzer Marken-Satz, Impressum, Datenschutz, LinkedIn (**neu** — aktuell nicht im Footer vorhanden, braucht reale LinkedIn-URL), „Für Partner" (verlinkt neu auf `/partner`). Kein Roadmap-Link, keine Partnerangebote im Footer-Text, kein weiterer CTA.

---

## R. Partner-Seiten-Informationsarchitektur

Neue eigenständige Seite mit eigenem Zweck: **Partner gewinnen, die echten Member Value schaffen — nicht Reichweite/Werbung verkaufen.**

Struktur:
1. Eigener kompakter Header (ono-Logo, Link zurück zur Coach-Homepage, kein volles Coach-Nav-Menü nötig)
2. Hero/Intro: „Relevanz und Nähe statt Reichweite." (bestehende Copy aus `partner.h2`/`partner.intro` wiederverwendbar)
3. Wer ist ono / wer sind die Mitglieder (kurz — warum Health Coaches als professionelle Anwender relevant sind)
4. Vier Use-Cases: Member Benefits · Educate · Learn · Pilot (bestehende `partner.pillars`-Struktur direkt wiederverwendbar, ggf. um „Member Benefits" als 5. bzw. umbenannten Punkt ergänzen — aktuell nur 4 Pillars ohne expliziten „Member Benefits"-Punkt)
5. Welche Standards ono an Partner stellt (Member Value first / Education first, Sales second / Transparency always — direkt aus SSOT §33 übernehmbar)
6. Wie eine Zusammenarbeit beginnt + `PartnerContactForm` (Formspree `meaqqpar`, bestehend, unverändert)
7. Minimaler Footer (kann sich den Coach-Footer teilen oder eine reduzierte Variante sein)

Explizit **nicht**: große Reach-Claims, Fake-Logowall, Advertising-Inventory-Sprache, Rabattplattform-Optik.

---

## S. Technische Empfehlung für Coach-Seite + Partner-Seite

**Bewertete Optionen:**

| Kriterium | A) Subdomain, eigenes Deployment | B) Client-Side-Router (Pfad in derselben App) | C) Vite-Multi-Page (mehrere HTML-Entries, ein Repo/Deploy) | D) Andere |
|---|---|---|---|---|
| Technische Einfachheit | Mittel — zweites Vercel-Projekt, zweites `.vercel/project.json`, ggf. DNS-Setup | Niedrig — neue Dependency (`react-router` o. ä.), widerspricht der bestehenden „kein Router"-Architekturentscheidung | **Hoch** — reines Vite-Boardmittel (`build.rollupOptions.input`), keine neue Dependency | — |
| Wartbarkeit | Niedrig — zwei Repos/Deployments oder Monorepo-Komplexität, Design-Token-Drift-Risiko | Mittel — ein Repo, aber Router-State/Bundle-Splitting-Komplexität für nur 2 Seiten unverhältnismäßig | **Hoch** — ein Repo, gemeinsame Komponenten/Tokens, minimal zusätzlicher Code | — |
| Gemeinsames Branding | Muss aktiv synchron gehalten werden (zwei Build-Pipelines) | Trivial (eine App) | **Trivial** (gemeinsame Komponenten, ein Tailwind-Config) | — |
| SEO | Subdomains werden von Suchmaschinen teils als separate Properties behandelt, Domain-Autorität teilt sich nicht automatisch | Pfad-basiert, aber SPA-Routing kann initiales SSR/Crawling erschweren (bei dieser Seitengröße vermutlich unkritisch, aber unnötiges Risiko) | **Pfad-basiert, statisch vorgerendert** (echtes HTML pro Seite) — beste SEO-Ausgangslage ohne Zusatzaufwand | — |
| Deployment | Zwei Deployments, zwei Domains/Subdomain-DNS-Einträge nötig | Ein Deployment | **Ein Deployment**, eine Domain, zwei statische Pfade | — |
| Spätere Domain-Migration (`ono.health`) | Sauber (Subdomain zieht mit um) | Sauber (Pfad bleibt Pfad) | **Sauber** — gebauter Output lässt sich bei Bedarf später 1:1 auf eine eigene Subdomain umziehen, ohne Architektur-Änderung | — |
| Kein unnötiger Router | Erfüllt (kein Router nötig) | **Nicht erfüllt** — genau der Router, den SSOT §3/Plan.md §C bewusst ausschließen | Erfüllt | — |

**Klare Empfehlung: Option C — Vite-Multi-Page-Setup.** Zwei HTML-Entry-Points im selben Repo (`index.html` für die Coach-Homepage, `partner/index.html` für die Partner-Seite), je mit eigenem schlankem `main.jsx`-Äquivalent (z. B. `src/main.jsx` + `src/partner-main.jsx`), aber gemeinsam genutzten Komponenten (`Header`/`Footer`-Varianten, `BrandMotif`, `PhotoPlaceholder`, Tailwind-Tokens, `LanguageContext`). Vercel serviert `dist/index.html` und `dist/partner/index.html` als zwei eigenständige statische Seiten — kein Router, keine neue Dependency, ein Deployment, eine Domain (`openhealthclub.com/partner`), spätere Subdomain-Migration (`partner.ono.health`) bleibt jederzeit möglich, ohne dass die Architektur sich ändert. Einzige neue Konfiguration: `vite.config.js` um `build.rollupOptions.input` erweitern (Standard-Vite-Feature, keine Library).

---

## T. Validierungs-Funnel & Messpunkte

Besucher → CTA → Bewerbung begonnen → Bewerbung abgeschlossen → qualifizierter Coach → €290 grundsätzlich akzeptiert → Aufnahme angeboten → Platz bestätigt → tatsächlich bezahlt → Onboarding → Peer Circles/Sessions besucht → wiederkehrend aktiv → möchte nach 8 Wochen bleiben → empfiehlt weiter.

| Schritt | Direkt durch Website beeinflusst? |
|---|---|
| Besucher → CTA-Klick | **Ja** — Hero/Section-Copy, CTA-Platzierung/-Häufigkeit |
| Bewerbung begonnen → abgeschlossen | **Ja** — Formularlänge (9 Felder), Feldreihenfolge, Microcopy zur Unverbindlichkeit |
| Qualifizierter Coach | **Teilweise** — Fit/Nicht-Fit-Block auf der Website steuert Selbstselektion vorab; tatsächliche Qualifikation erfolgt manuell/operativ |
| €290 grundsätzlich akzeptiert | **Teilweise** — Feld 9 im Formular misst es direkt, aber die Akzeptanz selbst entsteht durch Preis-Framing auf der Seite (Founding-Cohort-Section) |
| Aufnahme angeboten → Platz bestätigt → bezahlt | **Nein** — vollständig operativ/außerhalb der Website (E-Mail, Zahlungslink) |
| Onboarding → aktiv → bleibt → empfiehlt weiter | **Nein** — operative Produktnutzung, nicht Website; misst sich in Notion/Tabelle/Community, nicht im Code |

Die Website beeinflusst also direkt nur die ersten drei bis vier Schritte des Funnels; alles danach ist explizit **außerhalb** des Website-Scopes zu messen (Notion/Tabelle gemäß SSOT §31, kein Analytics-Tool geplant, siehe Plan.md/N).

---

## U. Notwendige SSOT-Änderungen (nur markiert, nicht umgeschrieben)

Gemäß Auftrag werden hier ausschließlich **Änderungsbedarfe benannt** — keine SSOT-Datei wird in diesem Schritt bearbeitet.

1. **§34 „Grundlegende UX-Entscheidung"** — widerspricht direkt diesem Auftrag: „Keine separate gleichwertige Coach- und Partner-Hauptseite für V1" muss revidiert werden, sobald diese Revision freigegeben wird.
2. **§35 „Navigation"** — Nav-Liste und „Direkter Partnerzugang"-Absatz müssen komplett ersetzt werden (neue 4-Punkte-Nav, kein Partner-Anchor im Header mehr).
3. **§37 „Primary CTA"** — aktueller Wortlaut „Teil des ono Netzwerks werden" müsste zu „Als Founding Member bewerben" geändert werden, falls dieser Auftrag freigegeben wird.
4. **§40 „Schlanke Homepage-Struktur"** — die komplette 9-Punkte-Struktur muss durch die neue 12-Punkte-Struktur (Abschnitt E dieses Plans) ersetzt werden.
5. **§26 „Day-1-Angebot: verbindlicher Scope"** — aktuell „ungefähr 6–8 Coaches" ohne feste Kadenz; muss um die neuen verbindlichen Founding-Cohort-Zahlen (6 Coaches, alle 2 Wochen, 75–90 Min, 2 Sessions/8 Wochen) ergänzt oder bewusst als „Cohort-1-spezifische Parameter" von einem allgemeineren Day-1-Modell abgegrenzt werden. **Offene Frage, siehe W.**
6. **Komplett neue Sektion nötig: Founding-Cohort-Kommerzielles** — Preis (€290), Dauer (8 Wochen), Plätze (24), Bewerbungs-/Zahlungslogik existieren aktuell **nirgends** in der SSOT. Das ist die inhaltlich größte Neuerung dieses Auftrags.
7. **Komplett neue Sektion nötig: Partner-Seiten-IA** — zwei-Seiten-Struktur (Coach-Homepage + `/partner`) muss als neue verbindliche Architekturentscheidung dokumentiert werden (ersetzt/ergänzt §34).
8. **Komplett neue Sektion nötig: Team/Founder** — sobald reale Daten vorliegen, gehören Namen/Rollen/Bios in die SSOT (aktuell 0 Founder-Informationen vorhanden).
9. **§8 „Primärer ICP"** — enthält aktuell nur positive Kriterien; der neue Nicht-Fit-Block (Abschnitt K) sollte als Gegenstück in der SSOT ergänzt werden.
10. **Acceptance→Payment→Onboarding-Flow (Abschnitt N)** — aktuell nicht in der SSOT abgebildet (§31 kommt nahe, deckt Payment-Schritt aber nicht ab); sollte ergänzt werden.
11. **§17 „Value Architecture" (CONNECT·GROW·KNOW·ACCESS)** — falls dieser Auftrag freigegeben wird, entfällt die Section auf der Seite; SSOT sollte explizit vermerken, ob die Value Architecture weiterhin als internes Framing gilt oder vollständig gestrichen wird. **Offene Frage, siehe W.**
12. **`ScopeNote`/§7 „Founding Members / Fit"** — der neue, kleinere/optionale Wedge+Umbrella-Absatz (Abschnitt K) ist eine Abschwächung gegenüber der aktuell prominent platzierten `ScopeNote`-Section; falls freigegeben, muss die SSOT (Change Log vom 2026-08-31) um eine erneute Korrektur ergänzt werden. **Offene Frage, siehe W.**
13. **Mission/Purpose (§10/§12)** — bleiben als Purpose/Mission-Statement strategisch gültig, werden aber nicht mehr als eigener Homepage-Block dargestellt; SSOT sollte vermerken, dass die Darstellung, nicht der Inhalt, sich ändert.

---

## V. Notwendige Komponenten-/Dateiänderungen

**Neu:**
- `src/components/FoundingCohortSection.jsx`
- `src/components/FitSection.jsx` (ersetzt `FoundingMembersSection.jsx`)
- `src/components/TeamSection.jsx` (blockiert, siehe L)
- `src/components/FaqSection.jsx`
- `src/components/FinalCtaSection.jsx`
- `partner/index.html` + `src/partner-main.jsx` + `src/PartnerApp.jsx` (oder vergleichbare Benennung)
- `vite.config.js` — `build.rollupOptions.input`-Erweiterung

**Angepasst:**
- `src/App.jsx` — neue Komposition gemäß Abschnitt E
- `src/components/Header.jsx` — Nav-Items reduzieren
- `src/components/Footer.jsx` — Partnerlink-Ziel, LinkedIn-Link ergänzen
- `src/components/RealitySection.jsx` — Content-Update (6 gruppierte Themen + Abschlussgedanke)
- `src/components/DayOneSection.jsx` → `HowOnoWorksSection.jsx` — Layout-Verhältnis Text/Bild umkehren, neue Infozeilen
- `src/components/PrinciplesSection.jsx` — auf 3+2-Struktur reduzieren
- `src/components/CoachApplicationForm.jsx` — 2 neue Felder, neuer Success-State-Text
- `src/i18n/de.js` / `en.js` — umfassende Restrukturierung (siehe unten)

**Entfernt aus `App.jsx` (Dateien bleiben im Repo, nur ungemountet — kein Löschbedarf):**
- `src/components/ValueArchitecture.jsx`
- `src/components/FutureSection.jsx`
- `src/components/MissionFaqSection.jsx` (durch `FaqSection`/`FinalCtaSection` ersetzt)

**Umziehen (Import-Ziel ändert sich von `App.jsx` zu `PartnerApp.jsx`):**
- `src/components/PartnerSection.jsx`
- `src/components/PartnerContactForm.jsx`

**i18n-Restrukturierung (`de.js`):**
- Entfernen/nicht mehr importieren: `valueArchitecture`, `future`, `mission`
- Aufteilen: `founding` → `foundingCohort` + `fit`
- Neu: `howItWorks` (oder Umbenennung von `dayOne`), `team`, `finalCta`
- Erweitern: `coachForm` (2 neue Felder + Optionen), `faq` (neue Fragen/Antworten), `footer` (LinkedIn-Link)
- Partner-Content (`partner`, `partnerForm`) bleibt bestehen, wird aber von der neuen `PartnerApp.jsx` importiert statt von `App.jsx`

---

## W. Risiken / offene Entscheidungen

1. **Team-Section-Blocker** (siehe L) — höchste Priorität, da sie den einzigen Punkt darstellt, der ohne externen Input überhaupt nicht startbar ist.
2. **Startdatum „Oktober 2026"** — laut Auftrag selbst nur mit finaler Bestätigung zu verwenden; aktuell nicht bestätigt.
3. **Value Architecture (CONNECT·GROW·KNOW·ACCESS) komplett streichen?** — Zielstruktur des Auftrags listet sie nicht, aber der Auftrag sagt das nirgends explizit („entfernen" wird nur für Partner-Section und Roadmap ausdrücklich genannt). Bevor `ValueArchitecture.jsx` aus `App.jsx` entfernt wird, sollte das mit Sol bestätigt werden — es ist meine Inferenz, kein expliziter Auftragspunkt.
4. **Mission/Purpose-Absatz komplett streichen?** — gleiche Situation wie Punkt 3: nicht explizit genannt, aber in der neuen 12-Punkte-Struktur nicht vorhanden. Zur Bestätigung vorlegen statt automatisch umzusetzen.
5. **Wedge+Umbrella-Abschwächung** — die aktuell prominente `ScopeNote`-Section (eigener Zweispalten-Block) vs. der im Auftrag gewünschte „kleine, optionale" Hinweis in Abschnitt K sind unterschiedlich stark gewichtet. Soll `ScopeNote.jsx` komplett aus dem Hauptflow entfernt und durch den kleineren Hinweis in `FitSection.jsx` ersetzt werden, oder bleibt sie zusätzlich bestehen? **Nicht im Auftrag spezifiziert — Rückfrage nötig.**
6. **Website/LinkedIn-Pflichtfeld** — Empfehlung „optional" ausgesprochen (siehe M), aber Auftrag verlangt explizit eine Empfehlung, keine autonome Entscheidung — final bei Sol.
7. **LinkedIn-Footer-Link** — Auftrag nennt „LinkedIn" im Footer, aktuell existiert keine ono-LinkedIn-URL im Projekt. Neuer Asset-/Info-Bedarf.
8. **Day-1-Zahlen: generisch vs. Cohort-1-spezifisch** — sind „6 Coaches, alle 2 Wochen" das dauerhafte Peer-Circle-Modell oder nur die Testhypothese für Cohort 1? Wirkt sich darauf aus, wie „So funktioniert ono" (dauerhaft gültig) vs. „Founding Cohort" (Cohort-1-spezifisch) sprachlich sauber getrennt werden — aktuell im Auftrag an beiden Stellen nahezu identisch formuliert.
9. **Partner-Seiten-Redundanz** — `ValueArchitecture.jsx`/CONNECT-GROW-KNOW-ACCESS könnte auf der Partner-Seite als „warum Health Coaches als professionelle Anwender relevant sind" wiederverwendbar sein (Abschnitt R, Punkt 3) — falls Punkt 3 dieses Abschnitts (Streichung von der Coach-Seite) bestätigt wird, lohnt sich das als Wiederverwendung statt Totalverwerfung.
10. **Formspree-Konfiguration für neue Felder** — Mehrfachauswahl-Feld (`existingSpend[]`) muss im Formspree-Dashboard nicht separat konfiguriert werden (Formspree nimmt beliebige Feldnamen entgegen), aber die E-Mail-Benachrichtigungsvorlage sollte geprüft werden, damit Array-Werte lesbar ankommen — kleines operatives To-do, keine Code-Blockade.

---

## X. Empfohlene Implementierungsphasen

Klein und unabhängig reviewbar, in empfohlener Reihenfolge:

1. **Navigation + Footer** — Header-Nav auf 4 Punkte kürzen, CTA-Text ändern, Footer-Partnerlink-Ziel vorbereiten (zeigt vorerst weiter auf `#fuer-partner`, bis Partner-Seite existiert).
2. **Hero-Copy** — nach Sol-Entscheidung zu Abschnitt G: Subline/Trust-Line/CTA-Texte umsetzen.
3. **Problem-Section** — `RealitySection.jsx` Content-Update (6 gruppierte Themen + Abschlussgedanke).
4. **So-funktioniert-ono-Umbau** — `DayOneSection.jsx` → `HowOnoWorksSection.jsx`, Text/Bild-Verhältnis umkehren, neue Infozeilen, WhatsApp-Aussage.
5. **Warum-ono-anders** — `PrinciplesSection.jsx` auf 3+2-Struktur reduzieren.
6. **Vite-Multi-Page-Grundgerüst** — `vite.config.js` erweitern, leere `partner/index.html` + `PartnerApp.jsx`-Skelett anlegen, noch ohne Umzug des Contents (rein technische Vorbereitung, isoliert testbar).
7. **Partner-Content-Umzug** — `PartnerSection.jsx`/`PartnerContactForm.jsx` in `PartnerApp.jsx` einbinden, aus `App.jsx` entfernen, Footer-Link auf `/partner` umstellen.
8. **Founding-Cohort-Section (neu)** — Angebot/Preis/Auf-einen-Blick/CTA, inkl. Partner-Benefit-Zeile.
9. **Fit/Nicht-Fit-Section** — `FoundingMembersSection.jsx` zu `FitSection.jsx` umbauen.
10. **Bewerbungsformular-Erweiterung** — 2 neue Felder in `CoachApplicationForm.jsx`, neuer Success-State-Text.
11. **FAQ + Final CTA** — `MissionFaqSection.jsx` in `FaqSection.jsx` + `FinalCtaSection.jsx` splitten, Fragenliste austauschen.
12. **Roadmap-Entfernung** — `FutureSection.jsx`/`ValueArchitecture.jsx` aus `App.jsx` entfernen (erst nach Klärung der offenen Punkte W.3/W.4).
13. **Team-Section** — nur sobald reale Founder-Daten vorliegen (separat, nicht blockierend für den Rest).
14. **SSOT-Sync + QA** — SSOT gemäß Abschnitt U aktualisieren (erst nach Freigabe der jeweiligen Inhalte), vollständiger Responsive-/A11y-/Build-Durchlauf auf beiden Seiten.

---

## Y. Acceptance Criteria

- `npm run build` läuft fehlerfrei für beide Entry-Points (Coach-Homepage + Partner-Seite).
- Coach-Homepage hat genau die 12 Blöcke aus Abschnitt E, in dieser Reihenfolge.
- Partner-Section/-Formular existieren nicht mehr im Hauptflow der Coach-Homepage, sind aber über `/partner` vollständig funktionsfähig erreichbar.
- Header-Nav enthält keine Links zu „Ausblick" oder „Für Partner" mehr.
- Roadmap-Detailinhalt ist nur noch als eine FAQ-Antwort vorhanden, nicht als eigene Section.
- Founding-Cohort-Section liest sich nicht wie ein Kursprodukt (keine Modul-Sprache, kein Kurs-CTA-Styling, keine Countdown-/Dringlichkeits-UI).
- Team-Section wird **nicht** mit Platzhalter-Fotos/erfundenen Namen live gesetzt — bleibt technisch vorbereitet, bis reale Daten vorliegen.
- Bewerbungsformular hat genau 9 Felder wie in Abschnitt M, inkl. Existing-Spend- und Zahlungsbereitschafts-Frage.
- FAQ hat 6–7 Fragen, keine zusätzlichen ohne zwingenden Grund.
- Partner-Vorteile erscheinen ausschließlich als Punkt innerhalb der Founding-Cohort-Section, nicht als eigene Section auf der Coach-Homepage.
- Keine neue Dependency wurde installiert (insbesondere kein Router, kein Payment-SDK).
- Alle in Abschnitt U gelisteten SSOT-Änderungen sind zum Zeitpunkt des Live-Gangs entweder umgesetzt oder bewusst zurückgestellt und dokumentiert — nicht stillschweigend inkonsistent.

---

## Z. Genau ein empfohlener nächster Schritt

**Plan-Review und ausdrückliche Freigabe durch Sol/dich** — insbesondere die Hero-Varianten-Entscheidung (Abschnitt G) und die offenen Punkte in Abschnitt W (v. a. Value-Architecture-Streichung, Mission-Absatz-Streichung, ScopeNote-Abschwächung). Erst danach beginnt die Umsetzung mit der kleinsten, risikoärmsten Phase (Phase 1 – Navigation + Footer, siehe X).

---

**STOP. Keine Implementierung, keine Dateiänderungen, keine Dependency-Installation ohne diese Freigabe.**
