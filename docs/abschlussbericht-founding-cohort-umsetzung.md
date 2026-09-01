# Abschlussbericht: Umsetzung Überarbeitungsplan (Founding-Cohort-Fokussierung)

Bezug: `docs/ueberarbeitungsplan-founding-cohort.md` (freigegeben 2026-08-31). Dieser Bericht dokumentiert die Umsetzung gemäß der dort in Abschnitt X definierten Implementierungsphasen und der Leitplanken aus der Freigabe.

Status: **Implementierung abgeschlossen, noch nicht deployed. STOP für Review.**

---

## Screenshots (Dev-Server, 2026-09-01)

**Coach-Homepage — Desktop (1440px)**
![Coach-Homepage Desktop](screenshots/coach-desktop.png)

**Coach-Homepage — Mobile (390px)**
![Coach-Homepage Mobile](screenshots/coach-mobile.png)

**Partner-Seite (`/partner`) — Desktop (1440px)**
![Partner-Seite Desktop](screenshots/partner-desktop.png)

**Partner-Seite (`/partner`) — Mobile (390px)**
![Partner-Seite Mobile](screenshots/partner-mobile.png)

---

## A. Umgesetzte Phasen (Plan-Abschnitt X)

Phasen 1–12 vollständig umgesetzt: Navigation/Footer, Hero-CTA, Problem-Section (unverändert, bereits konform), So-funktioniert-ono-Umbau, Warum-ono-anders-Reduktion, ScopeNote-Entfernung + FAQ-Integration, Founding-Cohort-Section, Fit/Nicht-Fit, Team-Section mit Platzhaltern, Bewerbung als eigene Section, FAQ + Final CTA, Roadmap-/Value-Architecture-Entfernung (Value Architecture auf die Partner-Seite verschoben, siehe D).

Phase 13 (Partner-Hosting-Spike): **teilweise** — Vite-Multi-Page technisch umgesetzt und build-verifiziert; Subdomain-Routing-Verifikation nicht durchgeführt (siehe G).

Phase 14 (Vite-Multi-Page + Partner-Umzug): vollständig.

Phase 15 (DE/EN-Parität + Dead-Code-Cleanup): vollständig.

Phasen 16–18 (Privacy-Review, Partner-Benefits-Verifikation, SSOT-Sync): **nicht umgesetzt** — echte Launch-Prerequisites, siehe K.

---

## B. Neue Dateien

- `src/components/HowOnoWorksSection.jsx`
- `src/components/FoundingCohortSection.jsx`
- `src/components/FitSection.jsx`
- `src/components/TeamSection.jsx`
- `src/components/ApplicationSection.jsx`
- `src/components/FaqSection.jsx`
- `src/components/FinalCtaSection.jsx`
- `src/PartnerApp.jsx`
- `src/partner-main.jsx`
- `partner/index.html`

---

## C. Geänderte Dateien

- `src/App.jsx` — neue 12-Block-Komposition
- `src/components/Header.jsx` — Nav auf 4 Links + CTA reduziert
- `src/components/Hero.jsx` — Primary-CTA-Href auf `#bewerbung`
- `src/components/Footer.jsx` — `hidePartnerLink`-Prop, Partner-Link auf `/partner`
- `src/components/PrinciplesSection.jsx` — 3 Kernprinzipien + Support-Zeile
- `src/components/CoachApplicationForm.jsx` — 2 neue Felder inkl. Exklusivitätsregel, neuer Success-Text
- `src/components/PartnerSection.jsx` — Modal entfernt, jetzt Partner-Seiten-Baustein
- `src/content/photoAssets.js` — Doku-Kommentare aktualisiert
- `src/i18n/de.js` + `src/i18n/en.js` — vollständig restrukturiert
- `vite.config.js` — Multi-Page-Input

---

## D. Gelöschte obsolete Dateien

`ScopeNote.jsx`, `FutureSection.jsx`, `MissionFaqSection.jsx`, `DayOneSection.jsx`, `FoundingMembersSection.jsx` + zugehörige i18n-Keys (`scopeNote`, `future`, `mission`, `founding`).

`ValueArchitecture.jsx` **nicht gelöscht**, sondern auf die Partner-Seite verschoben (löst den offenen Punkt W.3 aus dem Plan pragmatisch: Komponente wird dort als „Wer ist ono" wiederverwendet).

---

## E. UX-/Layout-Änderungen

- Peer-Circles-Verhältnis umgekehrt (Text ~58 % / Bild ~42 %, Headline-Größe reduziert).
- Qualitätsprinzipien auf 3 Kernprinzipien + kleine Support-Zeile verdichtet.
- Founding Cohort als ruhige Definitionsliste ohne Kurs-/Pricing-Card-Optik.
- Fit/Nicht-Fit als Zweispalten-Divider-Pattern.
- Team-Platzhalter mit gestrichelter Umrandung, kursivem Text und signalClay-Hinweiszeile klar als Platzhalter erkennbar.
- Bone/Paper-Alternation über die untere Seitenhälfte fortgeführt.

---

## F. Form-/Validation-Änderungen

- Feld 5 (Klient:innen-Status) auf 4 Optionen erweitert.
- Neues Existing-Spend-Feld (Checkbox-Gruppe, `existingSpend[]`) mit funktionierender Exklusivitätsregel für „Aktuell nichts davon" (in Playwright in beide Richtungen getestet).
- Neues Zahlungsbereitschafts-Radio-Feld (`paymentWillingness`, nativ `required`).
- 9 Bewerbungsfelder + Consent-Checkbox, keine weiteren Research-Felder.

---

## G. Partner-Seite / Hosting-Spike-Ergebnis

Partner-Seite unter `/partner` vollständig funktionsfähig (Vite-Multi-Page, ein Repo, kein Router). `npm run build` erzeugt `dist/index.html` **und** `dist/partner/index.html` fehlerfrei — der `/partner`-Pfad-Fallback ist damit technisch verifiziert.

Die gewünschte eigene Subdomain (`partner.openhealthclub.com`) wurde **nicht** verifiziert oder konfiguriert — das hätte Produktions-Domain-/Vercel-Änderungen erfordert, die laut Freigabe-Leitplanken ausdrücklich ausgeschlossen waren. Kein Deployment, keine Vercel-/DNS-Änderung vorgenommen.

---

## H. DE/EN-Status

Beide Sprachdateien vollständig parallel gepflegt, identische Keys, EN idiomatisch (nicht wörtlich) formuliert.

Ausnahme: `legal.*`-Inhalte und `footer.disclaimer` in `en.js` bleiben `[TODO]`-Platzhalter — echte Rechtstexte durften nicht erfunden werden.

Keine Sprachumschaltung ergänzt (weiterhin bewusst nicht Teil des Scopes, DE bleibt einzige live gerenderte Sprache).

---

## I. Build-/QA-Ergebnis

- `npm run build`: fehlerfrei, beide Entry-Points.
- Playwright-Check auf Coach-Seite (1440px + 390px) und Partner-Seite (1440px + 390px): keine Konsolenfehler.
- Formular inkl. Exklusivitätsregel funktional getestet.
- FAQ-Accordion funktional, mobile Hamburger-Nav funktional.
- Alle Anchor-Links (`#warum-ono`, `#so-funktioniert-ono`, `#founding-cohort`, `#fuer-wen`, `#team`, `#bewerbung`, `#faq`) vorhanden und korrekt verlinkt.
- Keine alten Sections (ScopeNote/Value-Architecture/Roadmap/Partner-Modal) mehr auf der Coach-Seite sichtbar.
- Bestehende A11y-Patterns unverändert erhalten (Skip-Link, `aria-expanded`, `aria-modal`, Label-`htmlFor`).

---

## J. OPEN / NEEDS INPUT

- Startdatum „Oktober 2026" — nicht verwendet, da nicht final bestätigt.
- ono-LinkedIn-URL — nicht im Footer ergänzt (nicht vorhanden, nicht erfunden).
- Founder-Namen/-Fotos/-Bios — Team-Section nur mit Platzhaltern.
- Reale Partner-Angebote — Founding-Cohort-Section nennt „Ausgewählte Partner-Vorteile" nur generisch, keine konkreten Partner/Logos erfunden.
- Trust-Satz „Die Auswahl der Mitglieder … begleiten wir persönlich" — bewusst **nicht** in TeamSection aufgenommen, da operative Wahrheit nicht verifizierbar.
- Partner-Subdomain-Technik-Spike — nicht durchgeführt (siehe G), `/partner`-Pfad ist der verifizierte Fallback.
- EN-Rechtstexte (Impressum/Datenschutz/Disclaimer) — weiterhin TODO-Platzhalter.

---

## K. Launch Prerequisites, die noch nicht erfüllt sind

- Reale Founder-Inhalte
- Reale, bestätigte Partner-Angebote
- Privacy-/Formspree-Review für die neuen Bewerbungsfelder
- ono-LinkedIn-URL
- Bestätigtes Startdatum
- SSOT-Sync gemäß Plan-Abschnitt U (noch nicht nachgezogen — bewusst zurückgestellt bis nach diesem Review)

---

**Keine weiteren Arbeiten ohne erneute Freigabe.**
