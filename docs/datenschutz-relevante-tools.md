# Datenschutzrelevante Tools & Komponenten — ono health Landingpage

Bestandsaufnahme aller Stellen im aktuellen Code, an denen personenbezogene Daten verarbeitet werden könnten, Drittanbieter eingebunden sind oder Browser-Storage genutzt wird. Grundlage für die Datenschutzerklärung (`legal.datenschutzContent` in `src/i18n/de.js`/`en.js`) und die Cookie-/Consent-Prüfung vor Launch (siehe `Plan.md`/O und /U).

**Stand:** 2026-08-28, nach Abschluss aller Implementierungsphasen (A–H). Diese Aufstellung muss **erneut geprüft werden**, sobald sich einer der unten als "offen"/"geplant" markierten Punkte ändert (insbesondere: Formular-Backend, Analytics, Domain/Hosting).

---

## 1. Formulare — CoachApplicationForm & PartnerContactForm

**Aktueller Stand (seit 2026-08-28): aktiv angebunden an Formspree** (Formspree Inc., USA), über `@formspree/react`. Zwei getrennte Formulare/Endpoints:
- Coach-Bewerbung: Formspree-Formular-ID `mzebbkea`
- Partner-Kontakt: Formspree-Formular-ID `meaqqpar`

Beim Absenden werden die Formulardaten direkt aus dem Browser an Formspree übertragen (kein eigener Server/Datenbank dazwischen) und landen dort als E-Mail-Benachrichtigung bei der im jeweiligen Formspree-Formular hinterlegten Adresse.

**Erhobene Felder:**
- Coach-Formular: Name, E-Mail-Adresse, Website/LinkedIn-Profil, Coaching-Schwerpunkt, Angabe zu bestehender Klient:innen-Arbeit, freie Texteingaben (Herausforderung, Erwartung an ono)
- Partner-Formular: Name, Unternehmen, Rolle, E-Mail-Adresse, Website, Art der Zusammenarbeit, freie Nachricht

**Rechtlich abgedeckt (seit 2026-08-28):** `legal.datenschutzContent` in `src/i18n/de.js` benennt Formspree jetzt konkret als Auftragsverarbeiter (USA), inkl. Rechtsgrundlage (Art. 6 Abs. 1 lit. b/f/a DSGVO) und Hinweis auf SCC + geschlossenen AVV. Von Sol/Legal geliefert und unverändert übernommen — der AVV-Abschluss selbst wird hier als bereits erfolgt dargestellt (nicht von mir verifizierbar, siehe Hinweis unten).

**Weiterhin zu beachten:**
- `en.js` (EN-Übersetzung von `legal`) wurde **nicht** aktualisiert — enthält weiterhin die alten `[TODO]`-Platzhalter. Unkritisch, solange EN nicht live ist (siehe `Plan.md`/F), muss aber nachgezogen werden, falls die Sprachumschaltung je aktiviert wird.

**Cookie-Verifikation (2026-08-28), vor Deploy der Datenschutzerklärung durchgeführt:**
`@formspree/react` bringt transitiv `@stripe/stripe-js` + `@stripe/react-stripe-js` als Abhängigkeit mit (für optionale Kreditkarten-Zahlungsfelder, die dieses Projekt nicht nutzt). Stripes Skript ist dafür bekannt, eigene Cookies zu setzen — daher gezielt geprüft:
- Quellcode von `@formspree/react`/`@formspree/core` durchsucht: keine eigenen Cookie-/`localStorage`-/`sessionStorage`-Zugriffe.
- Stripe wird nur aktiv, wenn `FormspreeProvider` mit einem `stripePK` gerendert wird — passiert in diesem Code nirgends (`CoachApplicationForm.jsx`/`PartnerContactForm.jsx` nutzen `useForm()` direkt, ohne Provider).
- Im tatsächlich gebauten Produktions-Bundle (`dist/assets/*.js`) geprüft: Stripe-Code ist durch Tree-Shaking vollständig entfernt, keine Referenz auf `stripe.com` vorhanden.
- Der Formspree-`fetch()`-Aufruf selbst setzt `credentials` nicht auf `include` → Cookies werden bei der Formular-Übertragung weder gesendet noch von der Antwort übernommen.
- Live-Seite direkt per HTTP-Request geprüft: keine `Set-Cookie`-Header.
- Gesamtes Produktions-Bundle nach allen enthaltenen externen Domains durchsucht: außer `formspree.io` keine echten Netzwerkziele (zwei weitere Treffer sind nur Text in React-Fehlermeldungen, keine Verbindungen).

**Ergebnis:** Die Aussage "keine Cookies/kein Tracking" im Datenschutztext ist für den aktuellen Code-Stand zutreffend. Bei künftigen Änderungen an der Formular-Integration (insbesondere falls Stripe/Zahlungsfelder je genutzt werden) muss diese Prüfung wiederholt werden.

**Consent-Checkbox:** Beide Formulare haben aktuell kein einheitliches Consent-Handling — das Coach-Formular hat eine Pflicht-Checkbox ("Ich möchte im Bewerbungsprozess per E-Mail kontaktiert werden"), das Partner-Formular hat **keine** eigene Consent-Checkbox (Datenerhebung über ein B2B-Kontaktformular wird rechtlich teils anders bewertet als B2C — bitte mit Sol/Legal klären, ob das so bleiben soll).

## 2. Fonts — Instrument Serif & Geist

**Self-hosted** (`public/fonts/`, `@font-face` in `src/styles/index.css`). **Keine** Verbindung zu Google Fonts oder einem anderen externen Font-Provider — keine IP-Adressen-Übertragung an Dritte beim Laden der Schrift. Datenschutzrechtlich unkritisch.

## 3. Analytics / Tracking

**Aktuell: keinerlei Analytics oder Tracking-Skripte im Code** (bewusste Entscheidung für V1, siehe `Plan.md`/N). Kein Google Analytics, kein Meta-Pixel, kein Session-Recording, kein A/B-Testing-Tool. Es werden keine Tracking-Cookies gesetzt.

**Geplant (noch nicht umgesetzt):** Eine Analytics-Lösung wird erst gewählt, wenn ein echter Bedarf entsteht (z. B. Plausible, Fathom, PostHog oder GA4 — noch keine Entscheidung). Sobald das passiert, muss dieser Abschnitt aktualisiert und die Cookie-/Consent-Frage neu geprüft werden.

## 4. Browser-Storage (localStorage / sessionStorage / Cookies)

**Keine Nutzung im aktuellen Code.** Die Sprachumschaltung (`LanguageContext.jsx`) hält den Sprachzustand nur im React-State (RAM), nicht in localStorage/Cookies — beim Neuladen der Seite geht die Einstellung verloren (ist aktuell ohnehin irrelevant, da kein Sprachumschalter in der UI aktiv ist, siehe `Plan.md`/F). Es werden keine eigenen Cookies gesetzt.

## 5. Bilder / Fotos

Aktuell ausschließlich **Platzhalter** (`PhotoPlaceholder.jsx`, kein `<img>` mit externer Quelle). Keine Bild-CDNs, kein Facebook/Instagram-Embed, keine Drittanbieter-Bildhosting-Dienste. Sobald echte Fotos eingebunden werden (siehe `docs/photo-assets.md`), sind diese lokale Dateien im Repository (`public/`) — kein externer Bild-Server, es sei denn, das wird bewusst anders entschieden.

## 6. Logo / Icons

Logo-Dateien (`public/brand/`) und Icons (Lucide React, `lucide-react`-Package) sind vollständig lokal im Build enthalten — kein externer Icon-CDN, keine Laufzeit-Anfrage an Drittanbieter.

## 7. Hosting — Vercel

Die Seite wird über **Vercel** ausgeliefert (`.vercel/project.json`, Deployment via `npx vercel --prod`). Vercel verarbeitet als Hosting-/CDN-Anbieter technisch zwangsläufig Zugriffsdaten (IP-Adresse, Request-Metadaten, User-Agent) im Rahmen der reinen Bereitstellung der Seite — das gilt unabhängig vom sonstigen Tooling und ist bei jedem Webhosting der Fall. Vercel Inc. ist ein US-Unternehmen; ein Auftragsverarbeitungsvertrag (Data Processing Addendum) ist bei Vercel verfügbar und sollte für den Datenschutz-Text herangezogen/referenziert werden.

## 8. Externe Verbindungen — Gesamtübersicht

| Kategorie | Aktueller Stand |
|---|---|
| Formular-Backend | **Aktiv:** Formspree (USA), zwei Formulare (`mzebbkea`, `meaqqpar`) |
| Analytics/Tracking | Keins |
| Font-Provider | Keiner (self-hosted) |
| Bild-CDN | Keiner (nur lokale Platzhalter) |
| Cookies (eigene) | Keine |
| Externe Skripte/Embeds | Keine |
| Hosting | Vercel (USA, AVV verfügbar) |

**Fazit für die Datenschutzerklärung:** Erledigt für Deutsch — `legal.datenschutzContent` benennt Formspree (USA, mit SCC/AVV-Verweis) und Vercel (Hosting) konkret. Impressum enthält reale Anbieter-Angaben (§ 5 TMG). Sobald zusätzlich Analytics aktiviert wird, muss dieses Dokument **und** der Datenschutztext erneut erweitert werden.
