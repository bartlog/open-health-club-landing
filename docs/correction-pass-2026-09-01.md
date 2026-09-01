# Correction Pass — 2026-09-01

Bezug: Freigegebene Gesamtumsetzung (`docs/abschlussbericht-founding-cohort-umsetzung.md`). Gezielter Correction Pass gemäß den 10 Korrekturpunkten aus dem Auftrag vom 2026-09-01. Keine neue Strategie, keine neuen Sections, kein genereller Redesign-Pass, keine neuen Dependencies, kein Deployment.

Aktuelle Screenshots (Dev-Server, nach Korrektur): `docs/screenshots/coach-desktop.png`, `coach-mobile.png`, `partner-desktop.png`, `partner-mobile.png`.

---

## A. Vorgenommene Korrekturen

**1. Peer-Circles-Foto** — Live-Check ergab: Foto war technisch bereits korrekt eingebunden (Desktop ~58/42 Text/Bild, 4:3, `object-fit: cover`, Mobile gestapelt). Keine Code-Änderung nötig. Der Eindruck „verschwunden" kam vermutlich vom stark herunterskalierten Full-Page-Screenshot in der vorherigen Review-Nachricht — auf frischen, höher aufgelösten Screenshots ist das Foto eindeutig sichtbar (siehe `docs/screenshots/coach-desktop.png`, Abschnitt „So funktioniert ono").

**2. Reality/Problem-Section** — `reality.items` in `de.js`/`en.js` auf die 6 vereinbarten Gruppen reduziert (Positionierung & Angebot / Kundengewinnung & Pricing / Fachwissen & Evidenz / Tools & AI / Recht & Professionalität / Kooperationen & Austausch). Bestehende editoriale Zweispalten-/Listenlogik unverändert genutzt, keine Cards. Neuer `reality.closingThought` mit dem vorgegebenen Wortlaut ergänzt, in `RealitySection.jsx` als eigener Abschlussabsatz unter dem Grid gerendert. DE/EN parallel aktualisiert.

**3. Navigation** — `Header.jsx` NAV_ITEMS final auf: So funktioniert's (`#so-funktioniert-ono`) · Founding Cohort (`#founding-cohort`) · Für wen (`#fuer-wen`) · Über ono (`#team`). FAQ ohne eigenen Hauptnav-Punkt. Primary CTA unverändert „Als Founding Member bewerben" → `#bewerbung`. Alle vier Anchor-Ziele verifiziert (Playwright-Snapshot).

**4. Hero-Qualifier** — `hero.supportingLine` ersetzt durch „Kleine, kuratierte Startgruppe · für aktive Coaches mit realer Klient:innen-Erfahrung" (DE) bzw. idiomatisch „A small, curated starting group · for active coaches with real client experience" (EN). H1, Eyebrow, Bild, CTA-Struktur unangetastet.

**5. Partner-Seite: Value Architecture entfernt** — `<ValueArchitecture />` aus `PartnerApp.jsx` entfernt, Komponente danach gelöscht (`ValueArchitecture.jsx`), da nirgends mehr referenziert; `valueArchitecture`-i18n-Key aus `de.js`/`en.js` entfernt. Ersetzt durch kompakten Zweispalten-Editorial-Block „Wer ist ono" (neue `partnerPage.whoEyebrow`/`whoH2`/`whoParagraph`-Keys): kurz was ono ist/wer die Mitglieder sind + warum das für Partner relevant ist. Keine Cards, keine erfundenen Reichweiten- oder Mitgliederzahlen.

**6. Partner-Hero-Copy** — `partner.intro` von der defensiven Formulierung auf „Der Wert einer Partnerschaft liegt zum Start nicht in Reichweite, sondern in relevanter Nähe zu professionellen Anwender:innen." umgestellt (DE/EN). Keine zusätzlichen Claims ergänzt.

**7. Partnerformular** — `partnerForm.collaborationType` zu „Woran bist du interessiert?" geändert, `collaborationOptions` auf die vier realen Partner-Use-Cases + Fallback reduziert: Member Benefits · Educate · Learn · Pilot · Noch offen — Lass uns sprechen. Keine zusätzlichen Research-Felder. DE/EN parallel. Kein Code-Change an `PartnerContactForm.jsx` nötig (mappt bereits generisch über die Options-Liste).

**8. Formular/Mobile-QA (Coach-Formular)** — Bei 390px geprüft: Checkbox-/Radio-Abstände (`gap-2`), Labels, Zeilenumbrüche, Touch-Targets (ganze Label-Zeile klickbar, nicht nur die 13px-Box). Ergebnis: keine Überfüllung, keine Kollisionen, ausreichende Abstände. Keine strukturelle Änderung vorgenommen — Prüfung ergab keinen Korrekturbedarf.

**9. Team-Platzhalter** — Unverändert gelassen (gestrichelte Umrandung, kursiver Text, „PHOTO — FOUNDERS"-Platzhalter, signalClay-Hinweiszeile „Platzhalter — reale Angaben folgen vor Launch."). Kein weiteres Design, keine realen Inhalte ergänzt.

**10. QA** — siehe B.

---

## B. Build-/QA-Ergebnis

- `npm run build`: fehlerfrei, beide Entry-Points (`dist/index.html`, `dist/partner/index.html`).
- Coach-Seite Desktop (1440px) + Mobile (390px): keine Konsolenfehler, Nav/Anchors korrekt, Reality-Section mit 6 Gruppen + Abschlussgedanke sichtbar, Peer-Circles-Foto sichtbar, Hero-Qualifier aktualisiert.
- Partner-Seite Desktop (1440px) + Mobile (390px): keine Konsolenfehler, kein CONNECT/GROW/KNOW/ACCESS mehr sichtbar, neuer „Wer ist ono"-Block korrekt gerendert, Partner-Hero-Copy aktualisiert, Formular-Dropdown mit den 5 neuen Optionen korrekt (Playwright-Snapshot verifiziert).
- DE/EN-Key-Parität: automatisiert geprüft (rekursiver Key-Vergleich beider i18n-Dateien) — 0 fehlende Keys in beide Richtungen.
- Navigation/Anchors: `#so-funktioniert-ono`, `#founding-cohort`, `#fuer-wen`, `#team`, `#bewerbung` alle vorhanden und korrekt verlinkt.
- Formulare: Coach-Formular unverändert funktional (keine strukturelle Änderung); Partner-Formular mit neuen Optionen funktional.
- Keine `ValueArchitecture`-Reste mehr im Code oder auf der Seite sichtbar.

---

## C. OPEN / NEEDS INPUT

Unverändert gegenüber dem vorherigen Abschlussbericht — durch diesen Correction Pass nicht berührt:

- Reale Founder-Inhalte (Team-Section-Platzhalter bleiben bestehen)
- Reale, bestätigte Partner-Angebote
- Privacy-/Formspree-Review für die Bewerbungsfelder Existing Spend/Zahlungsbereitschaft
- ono-LinkedIn-URL
- Bestätigtes Startdatum
- SSOT-Sync (weiterhin bewusst zurückgestellt)

---

**STOP. Keine weiteren Arbeiten. Kein Deployment. Kein SSOT-Sync.**
