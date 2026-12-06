# Bildwelt in Bewegung · Aufgabe 3 (Stand 06.12.2026)

Werkzeug-Entscheidung: kostenlos. Produktmotive und Clip kommen aus dem App-Mockup der Website (`AppMockup.astro`), weil es noch kein Produkt zum Fotografieren gibt. Leitbild (16:9) bis ein eigenes steht: `public/images/hero-laptop.jpg`.

## 1. Produktmotive (fertig)

| Datei | Format | Wofür | Alt-Text |
|---|---|---|---|
| `bilder/daily-space-app-freisteller-16x9.png` | 1600 × 900, transparent | Ebene für Sections, Social, Mockups | App-Fenster von Daily Space mit der Ansicht „Heute“: Aufgaben aus Arbeit, Privat und Studium, Dezemberkalender und Zeitplan „Projekt Relaunch“. |
| `bilder/daily-space-app-packshot-4x5.png` | 1200 × 1500 | Produktkarte, Angebot | Daily Space App schräg auf ruhigem hellgrauem Grund, mit Aufgabenliste, Kalender und Zeitplan. |

Entstanden per Playwright aus dem Live-Mockup (Zustand bei 4,2 s des Loops: neue Aufgabe, Kalendereintrag, Balken ausgefahren, eine Aufgabe abgehakt). Produkt bleibt exakt, weil es dasselbe HTML ist. Beispieldaten, keine echten Nutzerdaten.

## 2. Hero-Clip (fertig, live statt Datei)

Umsetzung: reine CSS-Animation in `src/styles/mock-anim.css`, 6 s, Ende gleich Anfang, keine Videodatei (Entscheidung: tokensparend, kostenlos). `prefers-reduced-motion: reduce` zeigt das Mockup statisch.

### Shot-Board

| Zeit | Bewegung |
|---|---|
| 0 – 1,2 s | Drei Gantt-Balken fahren nacheinander von links aus |
| 0,5 – 1,9 s | Neue Aufgabe „Rechnung schicken“ wird getippt, Tag „Arbeit“ poppt auf |
| 2,4 – 3 s | Kalender: Punkt am 10. poppt auf, Eintrag „Kundentermin“ gleitet ein |
| 3,3 – 3,6 s | „Angebot freigeben“ wird abgehakt |
| 5,4 – 6 s | Alles blendet zurück in den Anfangszustand (Loop) |

Licht und Farben: Markenverlauf Blau–Violett–Himbeere, Fenster hell. Ohne Logo, Personen, schnelle Schnitte.

### Falls du doch ein echtes Video generieren willst (Flow oder Kling, Startbild: Packshot oder Szene)

**Variante A (Standard):** `Slow, steady dolly-in on a laptop-style app window floating at a slight angle against a soft light grey background, camera pushes in about 4 percent over 3 seconds and eases back to the starting framing, soft natural daylight from the left, subtle gentle shadow, UI content stays sharp and unchanged, no text changes, no logo, no people, no cuts, seamless loop where the last frame matches the first frame, 16:9, 6 seconds.`

**Variante B (ruhiger):** `Locked-off camera, a single very slow ease of soft window light moving across a calm tidy desk seen from above, a plant leaf barely swaying, everything else completely still, warm natural daylight, no people, no text, no logo, no cuts, seamless loop where the last frame matches the first frame, 16:9, 6 seconds.`

## 3. Bildset für alle Seiten (bewusst nicht umgesetzt)

Entscheidung 06.12.2026: Es gibt noch kein Produkt, das man fotografieren könnte, und kein Werkzeug, mit dem sich passende Bilder erzeugen ließen. Generierte Szenen wären erfundene Motive ohne Bezug zum Produkt. Statt eines Bildsets nutzt die Website vorerst das animierte App-Mockup (Abschnitt 1 und 2) und die vorhandenen Platzhalter-Fotos aus `public/images/` (Lizenzen in `design-notes.md`). Sobald es echte App-Screens oder eigene Fotos gibt, entsteht das Bildset daraus (4:3 Angebot, 4:5 Produkt und Porträts, 21:9 Hintergrund; Negativ: keine Stockfoto-Optik, keine gestellten Szenen, kein Text im Bild, keine Wasserzeichen, keine fremden Marken).
