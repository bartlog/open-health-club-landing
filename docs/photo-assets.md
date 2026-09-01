# Foto-Assets — ono health Landingpage

Zentrale Asset-Notiz für alle geplanten Foto-Positionen. Ergänzt die technische Registry in `src/content/photoAssets.js`. **Hero, Peer Circles und Sessions sind seit 2026-08-30 mit echten Fotos befüllt** (`public/photos/`, als JPEG komprimiert); Founders bleibt weiterhin Platzhalter. Dieses Dokument beschreibt weiterhin, welches Bild an welcher Stelle inhaltlich gebraucht wird — als Referenz für zukünftigen Bildaustausch.

Visual Direction (verbindlich für alle Fotos, SSOT §44/§51): **Warm Intelligence — Editorial Intelligence × Human Connection.** Editorial, dokumentarisch, warm, zurückhaltend, europäisch, natürliches Licht. Explizit vermeiden: Yoga/Fitness-Ästhetik, generische Health-/Wellness-Stockmotive, Business-Handshake-Fotos, sterile Healthcare-Stockwelten, Studio-Headshots mit weißem Hintergrund, künstliche „Community"-Stockfotos.

Technische Vorgaben für alle Platzhalter: fester Aspect Ratio (kein Layout Shift beim späteren Bildtausch), `object-fit: cover`, neutrale Platzhalter-Optik in Bone/Paper/Muted-Ink-Tönen (kein buntes Dummy-Element), kurze Kennzeichnung im UI (`PHOTO — …`), volle Beschreibung hier + als Code-Kommentar an der Einbaustelle.

---

## 1. Hero — höchste Priorität

**Status:** ✅ eingebaut (echtes Foto) in `src/components/Hero.jsx`, ausgetauscht 2026-08-30 — zeigt jetzt drei Health Coaches im kollegialen Austausch statt Coach/Klient:in
**Dateiname:** `hero-peers.jpg` (`public/photos/`)
**Aspect Ratio:** 4:3 (Querformat)
**Position:** Große Fotofläche rechts neben der Hero-Copy auf Desktop (leicht vertikal versetzt, `lg:translate-y-6`), unterhalb der CTA-Zone auf Mobile (natürliche Dokumentreihenfolge, kein zusätzliches CSS nötig). Vom offenen ono-Kreis-Motiv an der unteren linken Ecke leicht überlagert/gerahmt (`BrandMotif`, `text-signalClay/30`, dekorativ, `aria-hidden`).

**Bildbrief:**
Editoriales, authentisches Foto eines professionellen Health Coaches in einer ruhigen, modernen Arbeits-/Gesprächssituation. Eine Person im Fokus, optional ein Gegenüber nur angeschnitten oder unscharf. Natürliches Tageslicht, europäisches Umfeld, hochwertige aber nicht luxuriöse Atmosphäre, warme neutrale Farben, glaubwürdig und ungestellt. Keine Yoga-/Fitness-Ästhetik, keine medizinische Praxis, kein Laptop-SaaS-Stockfoto, kein klassisches Business-Handshake-Motiv. Soll Kompetenz, Ruhe, menschliche Verbindung und professionelle Ambition vermitteln.

**Komposition:** Querformat, ca. 4:3 oder 3:2, ausreichend ruhige Negativfläche, Person nicht mittig/„stockfoto-artig" platziert, geeignet für leichte Überlagerung mit dem offenen Kreis-Motiv.

---

## 2. Peer Circles — wichtigste Produkt-Fotografie

**Status:** ✅ eingebaut (echtes Foto) in `src/components/DayOneSection.jsx`. **Abweichung vom Bildbrief:** Das gelieferte Foto zeigt einen moderierten Video-Austausch (Laptop-Call), nicht die unten beschriebene In-Person-Situation — bewusst akzeptiert als Übergangslösung, bei Bedarf später gegen ein Foto näher am Original-Bildbrief austauschbar (nur `src`/`alt` in `photoAssets.js` ändern).
**Dateiname:** `peer-circles.jpg` (`public/photos/`)
**Aspect Ratio:** 4:3 (Querformat)
**Position:** Im dominanten Peer-Circles-Bereich innerhalb von `DayOneSection` (Phase D) — dort, wo Peer Circles laut Plan.md/I das größte visuelle Gewicht der drei Day-1-Elemente erhält.

**Bildbrief:**
Kleine Gruppe von ca. 5–7 professionellen Health Coaches in einem echten Gespräch. Menschen sitzen in einem Kreis oder an einem Tisch, hören einander zu, diskutieren, machen Notizen. Kein Seminarraum voller Menschen, kein Vortrag, kein künstliches Lachen in die Kamera. Editorial Documentary Style, natürliches Licht, glaubwürdige Interaktion, warm und professionell. Unterschiedliche Personen, aber keine offensichtlich inszenierte Stock-Diversity. Soll Peer Learning, Vertrauen, Konzentration und Austausch auf Augenhöhe vermitteln.

**Komposition:** Landscape, eher beobachtend als frontal, keine Person schaut direkt in die Kamera, Gruppe als kleiner kuratierter Kreis erkennbar, genug Tiefe im Bild, nicht zu busy.

---

## 3. ono Sessions / Professional Development

**Status:** ⛔ wieder entfernt (2026-08-31) — als kleines Thumbnail neben dem großen Peer-Circles-Foto wirkte es als Fremdkörper statt als ruhige Ergänzung; `ono Sessions` kommuniziert jetzt rein über Text. Datei bleibt ungenutzt unter `public/photos/sessions-online.jpg`, bei Bedarf jederzeit wieder einbaubar (nur `src`/`alt` in `photoAssets.js` + `<PhotoPlaceholder>` in `DayOneSection.jsx` ergänzen).
**Dateiname:** `sessions-online.jpg` (`public/photos/`, aktuell unreferenziert)
**Aspect Ratio:** 4:3 (kleiner als das Peer-Circles-Foto)
**Position:** Sekundäre Fotofläche im Sessions-Bereich oder direkt angrenzend, innerhalb von `DayOneSection` (Phase D).

**Bildbrief:**
Professionelle Health-Coach-Session oder kleiner Workshop: eine Person gibt einen kurzen fachlichen Impuls, mehrere andere diskutieren oder arbeiten mit. Kein klassischer Bühnenvortrag, kein Corporate-Training-Stockbild. Fokus auf Austausch und konkreten Transfer. Moderner, ruhiger Raum, natürliches Licht, Notizbuch oder Laptop dürfen vorkommen, aber Technik ist nicht das Hauptmotiv.

**Komposition:** 3:2 oder 4:3, kleiner als das Peer-Circles-Foto, darf etwas dynamischer sein, Person + Interaktion sichtbar.

---

## 4. Mission / Über uns — optional

**Status:** ⏳ optional, noch nicht eingebaut — Host-Section (`MissionFaqSection`) existiert erst ab Phase G. Nur einbauen, wenn die Section dadurch klarer/menschlicher wird; sonst weglassen.
**Geplanter Dateiname:** `founders.jpg`
**Aspect Ratio:** 4:3
**Position:** Im Abschnitt „Warum wir ono bauen" / Founder-/Mission-Bereich (Teil von `MissionFaqSection`, Phase G).

**Bildbrief:**
Authentisches Portrait bzw. gemeinsames Portrait der tatsächlichen ono-Founder. Editorial, ruhig, nahbar und professionell. Kein Startup-Founder-Powerpose, keine verschränkten Arme, kein Studio-Headshot mit weißem Hintergrund. Natürliches Licht, realer Arbeits-/Health-Kontext, Blick in die Kamera möglich. Soll Vertrauen und persönliche Verantwortung für das Netzwerk vermitteln.

---

## Technische Umsetzung

Alle vier Positionen sind in `src/content/photoAssets.js` als zentrale Registry (Label, Dateiname, Aspect Ratio, Focal Position, Status) hinterlegt. Die Komponente `src/components/PhotoPlaceholder.jsx` rendert ohne `src`-Prop einen neutralen, klar beschrifteten Platzhalter mit fixem Seitenverhältnis; sobald ein echtes Foto vorliegt, genügt das Setzen von `src`/`alt` (+ ggf. `focal` anpassen) — Layout und Proportion ändern sich dabei nicht.
