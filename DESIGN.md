# DESIGN.md · Daily Space Website

Stand: 03.12.2026 · Version 1.1 (Rebranding auf Daily Space)
Gilt für die Marketing-Website (Astro). Quellen: `../Branding/daily_space-markenhandbuch.md` (Abschnitt 9), `../Branding/Branding-Generator/daily-space-brand-spec.md` (verbindliche Detailwerte), `src/styles/tokens.css`, `referenzen.md`, `design-notes.md`, `BRIEF.md`.
Werte mit **(abgeleitet)** sind Vorschläge und stehen nicht im Markenhandbuch. Pixelwerte rechnen mit 1 rem = 16 px.

## 1. Marke

**Drei Adjektive:** ruhig · ordentlich · freundlich

**Zielgruppe:** Selbständige (Priorität 1), Privatleute (Priorität 2). Sie wollen Wissen, Projekte und Alltag an einem Ort, aber ohne Durcheinander.

**Gewünschte Wirkung:** Besucher denken nach 5 Sekunden: „Das ist aufgeräumt, das verstehe ich, dem vertraue ich.“ Die Seite sieht nach Daily Space aus und nicht nach KI-Standard.

**Name:** „Daily Space“ im Text, Wortmarke „DAILY.SPACE“ (immer komplett in Versalien, echter Punkt, ohne Leerzeichen), Domain daily.space (klein).

**Logo:** App-Icon Kalender plus Wortmarke (Variante Hell B). Icon: Kachel 34 × 34 auf 40 × 40, Radius 10, Verlauf `#0D4390` → `#B61F50` diagonal, 3 × 3 weiße Punkte (Radius 2,4, Deckkraft 60 %), der Punkt Mitte rechts größer (Radius 3,6, voll) für „heute“. Wortmarke Comfortaa 700 in Versalien, Laufweite 0,1 em, „DAILY“ in `#16181C`, „.SPACE“ im Textverlauf. Verhältnis: Icon 1,3 ×, Wortmarke 0,7 ×, Abstand 0,4 × Grundgröße, Versalien mittig zum Icon. Im Code: `src/components/Logo.astro`; Favicon: `public/favicon.svg`.

**Claim:** „Getrennt, wo nötig. Verbunden, wo hilfreich.“
**Ziel der Seite:** Download der Free-Version, Kauf von Premium.

## 2. Farbe

| Rolle | Token | Hex | Einsatz |
|---|---|---|---|
| Hauptfarbe Blau | `--color-blue` | `#0D4390` | Links, Fokus, Zahlen, Space Privat |
| Mitte Violett | `--color-violet` | `#623170` | Mitte des Verlaufs, Space Arbeit |
| Akzent Himbeere | `--color-raspberry` | `#B61F50` | Verlaufsende, Space Studium |
| Flächenverlauf | `--gradient-brand` | `#15418D` → `#AE2153`, 135° | Hauptbutton, Hero-Fläche, Abschluss |
| Textverlauf auf Hell | `--gradient-text` | `#0D4390` → `#B61F50`, 135° | „.SPACE“ in der Wortmarke, ein Teil der Hero-Überschrift |
| Textverlauf auf Dunkel | `--gradient-text-dark` | `#315FA1` → `#C1416A`, 135° | Logo und Schrift auf `#16181C` (noch nicht im Einsatz) |
| Space Privat / Arbeit / Studium | `--color-space-privat` / `-arbeit` / `-studium` | `#0D4390` / `#623170` / `#B61F50` | Tags, Space-Flächen, Schrift darauf weiß |
| Weiß | `--color-surface` | `#FFFFFF` | Karten, weiße Sections |
| Text | `--color-ink` | `#16181C` | Überschriften, Fließtext (Fast-Schwarz) |
| Seitenhintergrund | `--color-bg` | `#F6F6F7` (abgeleitet) | Grundfläche, helles Grau |
| Weiches Grau | `--color-soft` | `#EEEEF0` (abgeleitet) | weiche Sections, Karten, Tags, Platzhalter |
| Zweittext | `--color-ink-muted` | `#5B5F66` (abgeleitet) | Beschreibungen, Hinweise |
| Kontur | `--color-line` | `#E6E6E6` (abgeleitet) | nur wo nötig |

**Kontrast (berechnet nach WCAG, Ziel AA: 4,5:1 für Text)**

| Kombination | Verhältnis | Urteil |
|---|---|---|
| Text `#16181C` auf Seite `#F6F6F7` | 16,5 : 1 | ok |
| Text auf Weiß / auf `#EEEEF0` | 17,8 : 1 / 15,3 : 1 | ok |
| Zweittext `#5B5F66` auf `#F6F6F7` / Weiß / `#EEEEF0` | 5,9 / 6,4 / 5,5 : 1 | ok |
| Blau `#0D4390` als Link auf `#F6F6F7` / Weiß / `#EEEEF0` | 8,8 / 9,5 / 8,2 : 1 | ok |
| Weißer Text auf Blau `#0D4390` | 9,5 : 1 | ok |
| Weißer Text auf Violett `#623170` | 9,6 : 1 | ok |
| Weißer Text auf Himbeere `#B61F50` | 6,4 : 1 | ok |
| Weißer Text auf Flächenverlauf | mind. 6,7 : 1 (Minimum am Himbeer-Ende `#AE2153`) | ok |
| Himbeere `#B61F50` als Text auf Weiß / `#F6F6F7` | 6,4 / 5,9 : 1 | ok (Ende des Textverlaufs) |
| Kontur `#E6E6E6` auf `#F6F6F7` / Weiß | 1,2 / 1,3 : 1 | nur Deko, nie als einziges Erkennungsmerkmal |

**Regeln**
- Der Seitenton ist hell (Weiß und helles Grau). Dunkle Vollflächen in `#16181C` gibt es vorerst nicht.
- Alle Verläufe laufen im Winkel von 135°. Der Flächenverlauf füllt Buttons, Hero und Abschluss. Der Textverlauf ist nur für „.SPACE“ in der Wortmarke und höchstens einen Teil einer Hero-Überschrift (z. B. „Und endlich Ruhe.“) erlaubt, nie für Fließtext. Der schmale Verlaufsbalken oben gilt nur für Social-Media-Posts, nicht für die Website.
- Spaces haben feste Farben: Privat Blau, Arbeit Violett (Selbständigkeit gehört zu Arbeit), Studium Himbeere. Fläche in der Space-Farbe, Schrift darauf immer weiß.
- Pro Motiv eine Space-Farbe. Ausnahme: die Spaces-Section, die die Trennung der Bereiche zeigt. Inhalte ohne Space-Bezug nutzen nur Verlauf, Weiß, Grau und Fast-Schwarz.
- Überschriften H1 und H2 stehen in `#16181C`. Blau ist für Links, Zahlen und einzelne Schlüsselwörter (maximal eines je Überschrift).
- Neutrale Flächen sind Grau, nicht getönt. Die alten Lavendel-, Rosé- und Pfirsichtöne gibt es nicht mehr.

## 3. Schrift

| Rolle | Schrift | Gewicht | Token |
|---|---|---|---|
| Überschriften, Wortmarke | Comfortaa | 700 | `--font-heading` |
| Text, Navigation, Buttons | Inter | 400 (Text), 500 (Buttons, Betonung) | `--font-body` |

Beide lokal über `@fontsource`, kein Google-Fonts-Aufruf (Datenschutz). Fallback: `system-ui, sans-serif`.

| Stufe | Token | Handy (375 px) | Tablet/Laptop (1024 px) | Maximum (ab ca. 1330 px) | Einsatz |
|---|---|---|---|---|---|
| H1 | `--text-2xl` | 38 px | 58 px | 68 px | Hero-Überschrift, einmal je Seite |
| H2 | `--text-xl` | 24 px | 32 px | 36 px | Section-Überschriften |
| H3 | `--text-lg` | 18 px | 21 px | 22 px | Kartentitel, Einleitung |
| Text | `--text-base` | 16 px | 16 px | 16 px | Fließtext, Buttons, Navigation |
| Klein | `--text-sm` | 14 px | 14 px | 14 px | nur Tags und Bildunterschriften, nie Lesetext |

Die Größen laufen fließend (`clamp`, Werte aus `tokens.css` berechnet). Zeilenhöhe: Überschriften 1,15, Text 1,6. Zeilenlänge Fließtext 60 bis 70 Zeichen. Comfortaa-Überschriften maximal 8 Wörter und 2 Zeilen. Kein Blocksatz.

**Hero-Überschrift:** Comfortaa gibt es höchstens in 700. Für mehr Kraft bekommt die H1 im Hero eine Kontur in Schriftfarbe: `-webkit-text-stroke: .03em currentColor` (Klasse `.hero-title`, Token `--hero-stroke`). Ein Teil im Textverlauf (`.text-gradient`) bekommt die Kontur `transparent`.

## 4. Abstände und Raster

**Abstands-System (4-px-Raster, abgeleitet)**

| Token | px |
|---|---|
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-5` | 24 |
| `--space-6` | 32 |
| `--space-7` | 48 |
| `--space-8` | 72 |
| `--space-9` | 112 |

- Zwischen Sections: 72 px (Handy) bis 112 px (Desktop).
- Innenabstand Karten: 24 bis 32 px.
- Abstand zwischen Karten: 16 px (Handy), 24 px (Desktop).

**Raster**
- Maximale Inhaltsbreite: **1152 px** (`--container-max`).
- Seitenrand: 16 px (Handy) bis 32 px (Desktop), fließend (`--gutter`).
- Spalten: 4 (Handy), 8 (Tablet), 12 (Desktop) (abgeleitet).
- Breakpoints (abgeleitet): 640 px (Handy → Tablet), 1024 px (Tablet → Desktop). Mobile first.

**Eckenradien**

| Element | Token | px |
|---|---|---|
| Buttons | `--radius-sm` | 12 |
| Farbfelder | `--radius-md` | 20 |
| Karten | `--radius-lg` | 28 |
| Große Flächenübergänge (Hero-Unterkante) | `--radius-xl` | 64 |
| Tags | `--radius-pill` | 999 |

Keine sichtbaren Ränder um Buttons, Tags und Karten (Ausnahme: der Fokusring, Abschnitt Anhang A). Schatten: `--shadow-soft` im Ruhezustand (`0 1px 2px` + `0 8px 24px`, Deckkraft 4 % / 6 %), `--shadow-lift` bei Hover und Fokus (`0 2px 4px` + `0 16px 36px`, 5 % / 10 %).

## 5. Rhythmus und Bewegung

**Wechsel der Sections (abgeleitet)**
Der Hintergrund wechselt von Section zu Section, damit die Seite in Abschnitte gegliedert ist, ohne Linien:

1. **Hero:** Markenverlauf oder Foto mit hellem Schleier, Unterkante mit 64 px Radius. Linksbündig, eine Überschrift, ein Satz, ein Primärbutton.
2. **Problem / Nutzen:** `#F6F6F7`, Text links, Bild oder Mockup rechts.
3. **Spaces:** `#FFFFFF`. Eine große Karte (8 von 12 Spalten) und zwei kleine (je 4 Spalten), Space-Farben (Blau, Violett, Himbeere) als Tags, Flächen oder Icons. Ab 1024 px nebeneinander, auf dem Handy untereinander.
4. **Vertiefung:** `#EEEEF0`, Bild links, Text rechts.
5. **Abschluss:** Verlaufsfläche mit einem Download-Button.

Regeln: Zwei Sections mit gleichem Hintergrund stehen nie direkt untereinander. Bild-Text-Position wechselt von links nach rechts. Pro Section genau eine Aussage und ein Haupt-Handlungsschritt.

**Animation**
- Dauer: 250 ms (`--duration-fast`), 350 ms (`--duration-base`). Kurve `--ease-soft`.
- Home: Scroll-Story, die zeigt, wie Spaces getrennt und doch verbunden sind. Angebot: Vergleich Free/Premium mit sanften Einblendungen. Übrige Seiten ruhig.
- Eingeblendet wird mit 16 bis 24 px Weg nach oben und `opacity` 0 → 1.
- Nur `transform` und `opacity` animieren.
- `prefers-reduced-motion: reduce`: alles aus, Inhalte stehen sofort da (in `tokens.css` umgesetzt).
- Keine Animation darf Inhalt verstecken, der ohne sie nicht erreichbar wäre.

## 6. Nicht so

- **Bewusste Abweichung vom Bootcamp-Prompt (Entscheidung vom 03.12.2026):** Der Prompt führt Blau-Lila-Verläufe und Glas-Effekte als KI-Look auf. Beides trifft aber Marcos Geschmack (Referenz sap.com) und passt zur Marke. Deshalb wird es für die erste Version bewusst so gewählt, auch wenn es dem Prompt widerspricht. Es soll später noch einmal geprüft werden. Mit dem Rebranding ist der Verlauf Blau → Himbeere statt Blau → Lila und damit weniger typisch für den KI-Look.
  - **Markenverlauf:** nur unsere Verläufe aus Abschnitt 2 (Fläche `#15418D → #AE2153`, Schrift auf Hell `#0D4390 → #B61F50`), 135°, nie als Rand oder Strich. Kein anderer Verlauf.
  - **Glas-Effekt:** zugelassen, aber auf der Website noch nicht eingesetzt. Wo und wie stark (Transparenz, Unschärfe, Rand) wird beim Feinschliff festgelegt und hier eingetragen. Bis dahin gilt: Text darauf muss mindestens 4,5 : 1 Kontrast behalten, und die feste Leiste bleibt vorerst deckend.
- Keine Emojis als Icons. Icons sind einheitliche Vektor-Icons, 24 px, eine Strichstärke.
- Kein zentrierter Hero mit drei gleichen Karten darunter. Hero ist linksbündig, Karten haben unterschiedliche Größen und Inhalte.
- Keine Floskeln und Hype-Wörter („revolutionär“, „nahtlos“, „alles-in-einem“, „next level“). Keine erfundenen Zahlen, Logos, Bewertungen.
- Kein Blocksatz, keine langen zentrierten Textabsätze.

**Mobile**
- Fließtext mindestens 16 px.
- Tap-Flächen mindestens 44 × 44 px, Abstand dazwischen mindestens 8 px.
- Nichts scrollt quer: kein horizontaler Überlauf, Tabellen und Bilder passen sich an (`max-width: 100%`).
- Jede Seite funktioniert bei 375 px Breite. Download-Button und Sprachumschalter bleiben sichtbar.

## 7. Entscheidungen

| Referenz | Wir nehmen (nur Design-Sprache) | Wir lassen |
|---|---|---|
| Xiaomi Watch 5 | Karten, große Radien, feste Leiste mit Button | Orange, Schwarz, Hardware-Fotos |
| apple.com | Weißraum, Ruhe, Scroll-Story | strenge Schwarz-Weiß-Optik |
| sap.com | Seriosität, klare Struktur | Konzern-Anmutung, tiefe Menüs |

Details: `referenzen.md`. Farben und Schriften stammen aus dem Markenhandbuch.

**Getroffene Entscheidungen**
- 03.12.2026 · **Bewusste Abweichung vom Bootcamp-Prompt:** Markenverlauf (Blau-Himbeere, vorher Blau-Lila) und Glas-Effekt bleiben erlaubt, obwohl der Prompt sie als KI-Look führt. Grund: trifft Marcos Geschmack (sap.com) und passt zur Marke. Gilt vorerst, wird später erneut geprüft. Siehe Abschnitt 6.
- 03.12.2026: Markenverlauf bleibt, aber nur als volle Fläche (Button, Hero, Abschluss).
- 03.12.2026: Klein (14 px) nur für Tags und Bildunterschriften. Lesetext ist mindestens 16 px.
- 03.12.2026 (Abgleich mit Markenhandbuch): Verlaufsbalken nur für Social Media, Verlauf im Logo bleibt; H1/H2 in Fast-Schwarz; Akzentbuttons mit dunkler Schrift, Primärbutton mit Verlauf und weißer Schrift.
- 03.12.2026 · **Rebranding auf Daily Space:** neue Farben (Blau `#0D4390`, Violett `#623170`, Himbeere `#B61F50`, Fast-Schwarz `#16181C`), Verläufe 135°, Space-Farben Privat/Arbeit/Studium mit weißer Schrift, neutrale Grauflächen statt Lavendel, neues Logo (App-Icon Kalender + „DAILY.SPACE“, Wortmarke immer in Versalien). Textverlauf jetzt auch für einen Teil der Hero-Überschrift erlaubt, Hero-H1 mit Kontur.
- Seitenhintergrund `#F6F6F7`, weiches Grau `#EEEEF0`, Zweittext `#5B5F66` und Kontur `#E6E6E6` sind abgeleitet und noch nicht im Markenhandbuch.

**Version:** 1.1 · **Datum:** 03.12.2026

**Noch offen**
- Messwerte von apple.com und sap.com (Abstände, Raster) sind nicht ausgelesen. Raster und Breakpoints sind abgeleitet.
- `tokens.css`: `--text-sm` bleibt 14 px, die Regel „nur Tags“ muss im Code beachtet werden.
- Echte App-Screens oder Mockups fehlen.
- Englische Texte brauchen mehr Platz in Buttons und Navigation (Test nötig).

## Anhang A: Komponenten

**Navigation:** schmale feste Leiste. Links: Home, Angebot, Über uns, Kontakt. Rechts: Sprachumschalter (DE/EN) und Download-Button, beides auch auf dem Handy sichtbar. Footer: Impressum, Datenschutz.

**Buttons**
- Primär: Markenverlauf, weißer Text Inter 500 16 px, 12 px Radius, Höhe 48 px, innen 24 px seitlich. Pro Section genau ein Primärbutton; die Leiste oben zählt als eigener Bereich (dort kleiner Primärbutton, Höhe 44 px).
- Primär auf Verlaufsfläche (Hero, Abschluss): weißer Button, dunkle Schrift `#16181C`, sonst gleich. Ein Verlaufsbutton auf Verlauf wäre unsichtbar.
- Space (z. B. Space-Karten): Fläche in der Space-Farbe (Blau, Violett, Himbeere), weiße Schrift.
- Sekundär: weiße oder graue Fläche (`#EEEEF0`), Text `#16181C`.
- Hover: Anheben um 2 px und `--shadow-lift`, 250 ms. Fokusring: 2 px Blau `#0D4390` mit 2 px Abstand.

**Karten:** Fläche weiß oder `#EEEEF0`, 28 px Radius, Innenabstand 24 bis 32 px. Titel H3, darunter maximal 40 Wörter. Space-Karten tragen ihre Space-Farbe als Tag, Fläche oder Icon.

**Icons:** 24 px, Vektor, Strichstärke 2 px, Farbe `#16181C` oder Blau.

**Hero-Schleier:** `#F6F6F7` über dem Foto, damit der Text mindestens 4,5 : 1 behält. Desktop: Verlauf von links 96 % über 90 % (bei 40 % Breite) und 20 % (bei 70 %) bis 0 % rechts, sodass das Foto rechts sichtbar bleibt. Handy: gleichmäßig 88 %.

**Hero-Parallax:** Das Foto ist 145 % so hoch wie der Hero und beginnt 45 % darüber. Beim Scrollen wandert es um bis zu 45 % der Hero-Höhe nach unten und läuft damit mit etwa 55 % der Seitengeschwindigkeit (nur `transform`). Bei `prefers-reduced-motion: reduce` steht das Foto still und füllt den Hero ohne Versatz.

**Tags:** Pillenform, Klein (14 px). Neutral: `#EEEEF0` mit Text `#16181C`. Space-Tags: `.tag--privat` (Blau), `.tag--arbeit` (Violett), `.tag--studium` (Himbeere), Schrift weiß.

**Logo in der Leiste:** Komponente `Logo.astro` mit Grundgröße 1,5 rem (Icon ca. 31 px, Wortmarke 19 px), verlinkt auf die Startseite der Sprache, `aria-label` mit Name und Ziel.

**Formular (Warteliste):** wenige Felder, Labels immer sichtbar, Fehlertexte klar in Du-Form.

## Anhang B: Bildwelt und Ton

- Bild: hell, natürliches Licht, Draufsicht auf aufgeräumte Tische, Hände beim Tun, Pflanzen als ruhiger Akzent. Später echte App-Screens statt Stockfotos mit leerem Bildschirm. Keine Stock-Gesichter als Kundenstimmen. Lizenzen in `design-notes.md`, Alt-Texte für alle inhaltlichen Bilder.
- Ton: Du-Form, kurze Sätze, konkrete Alltagsbeispiele, ruhig und ehrlich. Überschriften sagen, was Besucher bekommen, nicht was wir sind.

## Anhang C: Barrierefreiheit und Abnahme

- [ ] Kontrast mindestens WCAG AA (Werte in Abschnitt 2), Fokus sichtbar, Tastaturbedienung.
- [ ] Semantisches HTML (eine `h1` je Seite, Landmarken), `lang` je Sprache.
- [ ] Jede Farbe, Schrift, Größe, jeder Abstand und Radius stammt aus den Tokens.
- [ ] Ein Primärbutton pro Bereich, Download überall sichtbar.
- [ ] Verlauf als Fläche; als Schrift nur in der Wortmarke und höchstens einem Teil der Hero-Überschrift.
- [ ] Handy-Ansicht bei 375 px zuerst geprüft, kein Querscrollen, Text ab 16 px.
- [ ] Texte in Du-Form, keine Hype-Wörter, keine erfundenen Zahlen.
