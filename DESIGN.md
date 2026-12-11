# DESIGN.md · Daily Space Website

Stand: 03.12.2026 · Version 1.1 (Rebranding auf Daily Space)
Gilt für die Marketing-Website (Astro). Quellen: `../Branding/daily_space-markenhandbuch.md` (Abschnitt 9), `../Branding/Branding-Generator/daily-space-brand-spec.md` (verbindliche Detailwerte), `src/styles/tokens.css`, `referenzen.md`, `design-notes.md`, `BRIEF.md`.
Werte mit **(abgeleitet)** sind Vorschläge und stehen nicht im Markenhandbuch. Pixelwerte rechnen mit 1 rem = 16 px.

## 1. Marke

**Drei Adjektive:** ruhig · ordentlich · freundlich

**Zielgruppe:** Selbständige (Priorität 1), Privatleute (Priorität 2). Sie wollen Wissen, Projekte und Alltag an einem Ort, aber ohne Durcheinander.

**Gewünschte Wirkung:** Besucher denken nach 5 Sekunden: „Das ist aufgeräumt, das verstehe ich, dem vertraue ich.“ Die Seite sieht nach Daily Space aus und nicht nach KI-Standard.

**Name:** „Daily Space“ im Text, Wortmarke „DAILY.SPACE“ (immer komplett in Versalien, echter Punkt, ohne Leerzeichen), Domain dailyspace.forestercraft.com (klein).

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
- Der Seitenton ist hell (Weiß und helles Grau). Seit 04.12.2026 gibt es zusätzlich einen **Dark Mode** (Schalter in der Kopfleiste, Wahl in `localStorage` unter `ds-theme`, Standard folgt der Systemeinstellung). Er kippt nur die neutralen Tokens (`:root[data-theme='dark']` in `tokens.css`): Seite `#0F1013`, Fläche `#1A1C21`, weiches Grau `#23262C`, Text `#F2F3F5`, Zweittext `#A9AEB8` (8,3 : 1 auf Seite), Linien `#30343B`, Links und Fokus `--color-link` `#7DA6EA` (7,0 : 1 auf Fläche). Space-Farben, Flächenverlauf und weiße Schrift darauf bleiben gleich; Textverlauf wird `--gradient-text-dark`. Weiße Buttons auf Verlauf behalten dunkle Schrift (`--color-on-light`).
- Alle Verläufe laufen im Winkel von 135°. Der Flächenverlauf füllt Buttons, Hero und Abschluss. Der Textverlauf ist nur für „.SPACE“ in der Wortmarke und höchstens einen Teil einer Hero-Überschrift (z. B. „Und endlich Ruhe.“) erlaubt, nie für Fließtext. Der schmale Verlaufsbalken oben gilt nur für Social-Media-Posts, nicht für die Website.
- Spaces haben feste Farben: Privat Blau, Arbeit Violett (Selbständigkeit gehört zu Arbeit), Studium Himbeere. Fläche in der Space-Farbe, Schrift darauf immer weiß.
- Pro Motiv eine Space-Farbe. Ausnahme: die Spaces-Section, die die Trennung der Bereiche zeigt. Inhalte ohne Space-Bezug nutzen nur Verlauf, Weiß, Grau und Fast-Schwarz.
- Überschriften H1 und H2 stehen in `#16181C`. Blau ist für Links, Zahlen und einzelne Schlüsselwörter (maximal eines je Überschrift).
- Neutrale Flächen sind Grau, nicht getönt. Die alten Lavendel-, Rosé- und Pfirsichtöne gibt es nicht mehr.

## 3. Schrift

| Rolle | Schrift | Gewicht | Token |
|---|---|---|---|
| Überschriften H1, H2 | Comfortaa | 300 (Light) | `--font-heading`, `--weight-heading` |
| H3, Zitate, Akkordeon-Fragen | Comfortaa | 400 (Regular) | `--weight-heading-sm` |
| Wortmarke | Comfortaa | 700 (unverändert, Markenhandbuch) | `--weight-logo` |
| Text, Navigation | Inter | 300 (Light) | `--font-body`, `--weight-body` |
| Buttons, Betonung | Inter | 400 (Regular) | `--weight-strong` |

Seit 04.12.2026 filigraner: Überschriften und Text sind dünner als in Version 1.1 (vorher Comfortaa 700, Inter 400/500). Nur die Wortmarke bleibt bei Comfortaa 700.

**Versalien (Markenregel, umgesetzt 08.12.2026):** H1, H2 und H3 stehen in Versalien, Laufweite 0,04 em (`text-transform: uppercase` in `base.css`, der Quelltext bleibt normal geschrieben). Seit 08.12.2026 abends auch H3 (Entscheidung Marco, passt besser zur Wortmarke; die Brand-Spec nennt H3 noch gemischt). Akkordeon-Fragen und Zitate bleiben gemischt. Längere H1/H2 brechen in Versalien breiter um, deshalb Überschriften kurz halten. Buttons bleiben gemischt, bis das Markenhandbuch entschieden hat.

Beide lokal über `@fontsource`, kein Google-Fonts-Aufruf (Datenschutz). Fallback: `system-ui, sans-serif`.

| Stufe | Token | Handy (375 px) | Tablet/Laptop (1024 px) | Maximum (ab ca. 1330 px) | Einsatz |
|---|---|---|---|---|---|
| H1 | `--text-2xl` | 38 px | 58 px | 68 px | Hero-Überschrift, einmal je Seite |
| H2 | `--text-xl` | 24 px | 32 px | 36 px | Section-Überschriften |
| H3 | `--text-lg` | 18 px | 21 px | 22 px | Kartentitel, Einleitung |
| Text | `--text-base` | 16 px | 16 px | 16 px | Fließtext, Buttons, Navigation |
| Klein | `--text-sm` | 14 px | 14 px | 14 px | nur Tags und Bildunterschriften, nie Lesetext |

Die Größen laufen fließend (`clamp`, Werte aus `tokens.css` berechnet). Zeilenhöhe: Überschriften 1,15, Text 1,6. Zeilenlänge Fließtext 60 bis 70 Zeichen. Comfortaa-Überschriften maximal 8 Wörter und 2 Zeilen. Kein Blocksatz.

**Hero-Überschrift:** Mit der dünnen Schrift (Comfortaa 300) gibt es keine Kontur mehr (`--hero-stroke: 0em`, Klasse `.hero-title` bleibt für spätere Änderungen). Vorher: Kontur `.03em` für mehr Kraft bei Comfortaa 700. Ein Teil im Textverlauf (`.text-gradient`) bleibt erlaubt.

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

**Bewegungs-Entscheidungen (Aufgabe 4, 06.12.2026)**
Genau drei Bewegungsarten, zurückhaltend (Taste: Bewegung 5, Layout-Mut hoch, Dichte niedrig; UI UX Pro Max: nur `transform` und `opacity`).
1. **Hero-Loop:** Mockup als CSS-Loop (6 s, `mock-anim.css`) plus leichter Parallax beim Scrollen. Am Desktop bewegen sich Text und App gleich (gleiche Richtung, 0,3 × Scrollweg, gleiches Ausblenden; Entscheidung Marco 06.12.2026: nichts darf in verschiedene Richtungen auseinanderfliegen), die Lichtkreise laufen in dieselbe Richtung etwas schneller. Am Handy schiebt sich das Handy-Mockup leicht nach oben. Kein Videoclip: Der Loop läuft live, das Standbild für „weniger Bewegung“ ist der Zustand ohne Animation (Freisteller `bilder/daily-space-app-freisteller-16x9.png`). Text auf dem Hero bleibt immer lesbar.
2. **Scroll-Reveal:** ein einziges Muster für alle Seiten: 20 px nach oben, `opacity` 0 → 1, 350 ms, `--ease-soft`, einmalig beim Eintreten (IntersectionObserver). Listen und Flächen gestaffelt mit 40 ms Abstand. Ohne JavaScript und bei „weniger Bewegung“ steht alles sofort da.
3. **Micro-Interactions:** Buttons (Hover 104 %, `--shadow-lift`, `:active` 1 px), Karten, Space-Flächen (Hover-Wechsel 2,6 : 1, schon vorhanden), Akkordeon. Keine neuen Effekte darüber hinaus.
- **Einheitlicher Hover (Regel, 06.12.2026, geändert 11.12.2026):** Karten, Foto-Stimmen, Fotos, Slideshow-Knöpfe und Social-Icons heben sich genau 2 px mit `--shadow-lift`, 350 ms, ohne Zoom. **Buttons und Bubbles** (Buttons, Chips, Reiter, Seiten-Chips im Space-Mockup) werden beim Hover **leicht größer, auf 104 %**, mit `--shadow-lift`, 250 ms (ausdrücklicher Wunsch von Marco, 11.12.2026, Grund: Buttons und Bubbles sollen spürbar auf den Mauszeiger reagieren). Ruhezustand von Karten ist überall `--shadow-soft`, auch bei Premium auf dem Verlauf, damit alle Karten gleich wirken. Abweichungen gibt es nur auf ausdrücklichen Wunsch und werden hier mit Grund eingetragen. Ausnahmen nach Bauart: Space-Flächen (breiter statt höher), Akkordeon und Menüpunkte (Fläche bzw. Schriftstärke).
- **Hero mittig (06.12.2026):** Der Hero ist 120 % der Bildschirmhöhe hoch, unten kommen 20 % Innenabstand dazu; dadurch liegt der Inhalt auf allen Breiten in der Mitte des ersten Bildschirms (gemessen 49 bis 50 %).
- **Weniger Bewegung bei Space-Flächen (06.12.2026):** Text und Themen stehen immer sichtbar da; auf dem Handy sind die Flächen so hoch wie ihr Inhalt.
- **Platzhalter bleiben (Entscheidung Marco 06.12.2026):** „[Platzhalter: …]“ in den Stimmen und anderswo bleibt live, die Seite ist noch nicht fertig.
- **Bewusst nicht:** Laufband (keine echten Logos), zweiter Parallax-Layer mit Freisteller (würde den Hero-Text überlappen), Dauerbewegung an jeder Komponente, Spring-Physik.
- **Konflikte Taste ↔ DESIGN.md (Entscheidung Marco: DESIGN.md gewinnt):** Inter bleibt, Violett bleibt (Space „Arbeit“), die drei Space-Flächen bleiben (8.5), keine Perpetual-Loops außer dem Hero.

## 6. Nicht so

- **Bewusste Abweichung vom Bootcamp-Prompt (Entscheidung vom 03.12.2026):** Der Prompt führt Blau-Lila-Verläufe und Glas-Effekte als KI-Look auf. Beides trifft aber Marcos Geschmack (Referenz sap.com) und passt zur Marke. Deshalb wird es für die erste Version bewusst so gewählt, auch wenn es dem Prompt widerspricht. Es soll später noch einmal geprüft werden. Mit dem Rebranding ist der Verlauf Blau → Himbeere statt Blau → Lila und damit weniger typisch für den KI-Look.
  - **Markenverlauf:** nur unsere Verläufe aus Abschnitt 2 (Fläche `#15418D → #AE2153`, Schrift auf Hell `#0D4390 → #B61F50`), 135°, nie als Rand oder Strich. Kein anderer Verlauf.
  - **Glas-Effekt:** zugelassen, aber auf der Website noch nicht eingesetzt. Wo und wie stark (Transparenz, Unschärfe, Rand) wird beim Feinschliff festgelegt und hier eingetragen. Bis dahin gilt: Text darauf muss mindestens 4,5 : 1 Kontrast behalten, und die feste Leiste bleibt vorerst deckend.
- Keine Emojis als Icons. Icons sind einheitliche Vektor-Icons, 24 px, eine Strichstärke.
- Kein zentrierter Hero mit drei gleichen Karten darunter. Hero ist linksbündig, Karten haben unterschiedliche Größen und Inhalte.
- **Keine drei Kacheln nebeneinander** (gilt überall, seit 04.12.2026: wirkt wie KI-Standard). Statt drei Karten: Slideshow, aufklappende Flächen, zwei große Karten oder eine Liste. Siehe 8.5.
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
- 08.12.2026 · **Hero-Text neu:** H1 „Weißt du, was heute ansteht?“ (Frage statt Claim, Marco), Untertext „Familie, Job, Studium: ein Ort.“. Hero-H1 kleiner (`--text-hero` 28 bis 46 px), weil sie in Versalien steht. Das Hauptkeyword „Organisations-App“ steht nur noch im Seitentitel.
- 08.12.2026 · **Mockups und Diagramme (Marco):** Keine seitlichen Farbstreifen oder „Klammern“ an Karten, Listenzeilen und Terminen (wirkt wie KI-Vorlage). Diagramme nehmen eine Farbe als Verlauf von dunkel nach hell. H3 ebenfalls in Versalien.
- 08.12.2026 · **Überschriften in Versalien:** H1 und H2 per CSS in Versalien (Laufweite 0,04 em), H3 gemischt. Quelle: `Branding/Branding-Generator/daily-space-brand-spec.md`, Abschnitt „Überschriften in Versalien“. Offen: Gewicht (Brand-Spec Comfortaa 700, DESIGN.md Comfortaa 300) und Hero-Kontur in Versalien.
- 03.12.2026 · **Rebranding auf Daily Space:** neue Farben (Blau `#0D4390`, Violett `#623170`, Himbeere `#B61F50`, Fast-Schwarz `#16181C`), Verläufe 135°, Space-Farben Privat/Arbeit/Studium mit weißer Schrift, neutrale Grauflächen statt Lavendel, neues Logo (App-Icon Kalender + „DAILY.SPACE“, Wortmarke immer in Versalien). Textverlauf jetzt auch für einen Teil der Hero-Überschrift erlaubt, Hero-H1 mit Kontur.
- 04.12.2026 · **Filigranere Schrift:** Comfortaa 300 (H3 und kleine Überschriften 400), Inter 300 (Buttons und Betonung 400), Hero-Kontur entfällt, Wortmarke bleibt Comfortaa 700. Hero: Variante A (Verlaufsfläche) mit App-Ansicht in Perspektive.
- 04.12.2026 · **Hero überarbeitet:** App-Ansicht steht ab 896 px neben dem Text (nicht darunter), Hero-H1 kleiner (`--text-hero`, 32 bis 56 px), Überschrift „Alles an einem Ort, ohne Chaos.“, Unterzeile „Daily Space ist dein täglicher Begleiter. Im Alltag, bei der Arbeit und im Studium.“ Weiße Buttons auf Verlaufsflächen (Hero, CTA-Band) in Comfortaa 400, Hover Himbeere `#B61F50` mit weißer Schrift. App-Ansicht zeigt Aufgaben, Monatskalender und Zeitplan mit Schlagschatten.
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
- Hover: Größer auf 104 % und `--shadow-lift`, 250 ms (seit 11.12.2026). Fokusring: 2 px Blau `#0D4390` mit 2 px Abstand.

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

## 8 Bausteine

Stand: 04.12.2026. Aus diesen Bausteinen werden alle Seiten gebaut. Sie ergänzen Anhang A (Komponenten) und ändern keine Regel aus den Abschnitten 1 bis 7. Code: `src/components/`, Werte: `src/styles/tokens.css` (Abschnitt „Bausteine“), Raster-Klassen `.grid` / `.col` in `src/styles/base.css`. Stil-Board aller Bausteine: Seite `/de/bausteine` (`src/pages/de/bausteine.astro`, versteckt).

**Referenz für die Bausteine:** Revolut Business (revolut.com/de-DE/business, nur Design-Sprache, ausgelesen am 04.12.2026). Wir nehmen: FAQ als Zeilen ohne Kartenrahmen mit großem Abstand, zwei Buttons nebeneinander (voll und leer) im Seitenkopf jeder Section, Link mit Pfeil am Kartenende, Produkt-Ansicht (später App-Screen) direkt in der Karte, einen Seitenkopf mit Logo links, Menü in der Mitte und CTA rechts. Wir lassen: Pillenform der Buttons (bei uns 12 px Radius), schwarzen Seitenton, zentrierten Hero, Foto-Hero als Vollbild. Xiaomi Watch 5 und apple.com gelten weiter wie in Abschnitt 7. Sap.com spielt für die Bausteine keine Rolle.

### 8.1 Raster

- Desktop (ab 1024 px): 12 Spalten, Abstand 24 px. Tablet (640 bis 1023 px): 8 Spalten, Abstand 16 px. Handy (unter 640 px): 4 Spalten, Abstand 16 px. Mobile first.
- Maximale Breite 1152 px (`--container-max`), zentriert, Seitenrand 16 bis 32 px (`--gutter`). Darüber wächst nur der Hintergrund der Section, nie der Inhalt.
- Im Code: `.grid` setzt die Spalten (`--cols` wechselt 4 / 8 / 12), `.col` mit `--span-m`, `--span-t`, `--span-d` legt die Breite je Breakpoint fest.

### 8.2 Bausteine

**Header mit Menü** (`Header.astro`; seit 04.12.2026 ohne Menüleiste, ohne CTA-Button und ohne Sprachumschalter)
- Aussehen: Logo links, rechts ein kleiner Hell/Dunkel-Schalter (flaches 20-px-Icon, Mond oder Sonne, Strich 2 px) und daneben das Hamburger-Menü (24 px). Auf dem Hero liegt die Leiste transparent, Logo (Variante Weiß mit ausgestanzten Punkten) und Icons sind weiß. Nach 40 px Scrollen wird sie deckend (`--color-surface`, `--shadow-soft`) mit Farblogo und dunklen Icons. Höhe 72 px (Handy 64 px).
- Hover: Icons bekommen eine leichte graue Fläche. Das Menü fährt als **Vollbild mit Glaseffekt** über die ganze Seite (Fläche `--color-surface` mit 72 % Deckkraft, Unschärfe 28 px, Sättigung 1,4; Einblenden 350 ms). Menüpunkte Home, Angebot, Über uns, Kontakt zentriert in Comfortaa 300, `--text-xl`, mindestens 64 px hoch (Desktop 80 px), sie kommen versetzt herein (60 ms Abstand). Hover und Tastaturfokus: nur die Schrift wird dicker (Comfortaa 700), ohne Fläche, Pfeil oder Verschiebung; die fette Breite ist reserviert, damit nichts springt. Die aktuelle Seite steht in Link-Blau. Schließt mit Esc, Klick auf eine freie Stelle, Klick auf einen Link oder erneutem Tippen auf das Icon; die Seite dahinter scrollt nicht. Logo und Icons bleiben darüber bedienbar (Farblogo, dunkle Icons). Warteliste-Button und DE/EN-Umschalter sind vorerst entfernt und kommen später wieder.

**Footer** (`Footer.astro`)
- Aussehen: Fläche `#EEEEF0`, Logo mit Claim „Getrennt, wo nötig. Verbunden, wo hilfreich.“ in Zweittext, rechts Impressum und Datenschutz, darunter © Daily Space in Klein. Keine dunkle Fläche.
- Hover: Link wird Blau (Unterstreichung bleibt). Handy: alles untereinander, jeder Link mindestens 44 px hoch.

**Button primär und sekundär** (`Button.astro`, Anhang A gilt weiter)
- Aussehen: Primär Markenverlauf mit weißer Schrift Inter 500, Sekundär weiße Fläche mit `--shadow-soft` und Fast-Schwarz; 48 px hoch, 12 px Radius, kein Rand. Auf Verlaufsflächen ist der Primärbutton weiß. Pro Section ein Primärbutton, der Sekundärbutton steht rechts daneben (z. B. „Free laden“ und „Angebot ansehen“).
- Hover: auf 104 % vergrößert und `--shadow-lift`, 250 ms; Fokusring 2 px Blau. Handy: auf dem Handy stehen die Buttons untereinander, Abstand 16 px, jeder mindestens 48 px hoch.

**Karte** (`Card.astro`)
- Aussehen: weiß mit `--shadow-soft` oder `#EEEEF0` ohne Schatten, 28 px Radius, Innenabstand 24 px (ab 640 px 32 px). Aufbau: Tag, Titel in Comfortaa H3, höchstens 40 Wörter in Zweittext, am Ende ein Link mit Pfeil in Blau 500. Space-Karten tragen ihre Farbe als Tag.
- Hover: ganze Karte 2 px nach oben, `--shadow-lift`, Pfeil rückt 4 px nach rechts. Handy: eine Spalte, 16 px Abstand, Karte füllt die Breite.

**Akkordeon** (`Accordion.astro`)
- Aussehen: Zeilen ohne Kartenrahmen, nur eine feine Linie `#E6E6E6` dazwischen. Frage in Comfortaa 700 H3, rechts ein Plus in Blau, das beim Öffnen zum Minus wird; Antwort in Zweittext. Zeilenhöhe mindestens 72 px, ein Eintrag offen.
- Hover: Zeile bekommt `#EEEEF0` als Fläche, 250 ms. Handy: volle Breite, Plus bleibt 44 px tippbar, Fragen dürfen auf zwei Zeilen umbrechen.

**Testimonial** (`Testimonial.astro`)
- Aussehen: weiße Karte, Zitat in Comfortaa 700 H3, darunter Name in Inter 500 und Rolle in Klein, kein Foto und keine Sterne. Solange es keine echte Stimme gibt, trägt der Baustein das Tag „Beispieltext“. Keine erfundenen Zitate auf der Live-Seite.
- Hover: keiner, das Zitat ist kein Link. Handy: volle Breite, Innenabstand 24 px, Zitat bleibt höchstens vier Zeilen lang.

**Formularfeld** (`FormField.astro`)
- Aussehen: Label immer darüber in Inter 500, Feld weiß, 48 px hoch, 12 px Radius, 1 px Kante in `#5B5F66` (bewusste Ausnahme zur Regel „keine Ränder“, damit das Feld mit mindestens 3 : 1 erkennbar ist), Hinweis in Klein darunter. Fehler: Kante 2 px Himbeere, Ausrufezeichen-Icon und Text in Du-Form („Bitte gib eine gültige E-Mail-Adresse ein.“), nie nur Farbe.
- Hover: leichter `--shadow-soft`, Fokus mit Blauring 2 px und `--shadow-lift`. Handy: volle Breite, Schrift mindestens 16 px (verhindert Zoom auf dem iPhone), Feld und Button untereinander.

**Mini-Pop-up „Danke, gesendet“** (`Toast.astro`)
- Aussehen: kleine weiße Karte (20 px Radius, `--shadow-lift`) mit rundem Häkchen im Markenverlauf, Text „Danke, gesendet.“ in Inter 500 und einem Schließen-Button. Keine dunkle Fläche. Erscheint 350 ms mit Einblenden und 16 px Weg, bleibt 5 Sekunden, `role="status"`.
- Hover: Schließen-Button bekommt `#EEEEF0`. Handy: unten mittig mit 16 px Abstand zum Rand (über der festen Leiste), Desktop unten rechts; Tap-Fläche zum Schließen 44 × 44 px.

### 8.3 Section-Typen

Reihenfolge und Hintergründe wechseln (Abschnitt 5); jede Section hat eine Aussage und höchstens einen Primärbutton.

**Text und Bild** (`SectionTextImage.astro`)
- Aussehen: 12 Spalten, Text 5 und Bild 6 Spalten, Abstand eine Spalte; Überschrift H2, Text, ein Button. Position wechselt von Section zu Section (`reverse`). Bild mit 28 px Radius oder Platzhalter `.ph`.
- Hover: Button wie oben. Handy: Text zuerst, Bild darunter, 32 px Abstand, Bild in voller Breite.

**Drei Karten** (`SectionCards.astro`, nicht mehr für drei Karten nebeneinander verwenden, nur für zwei Spalten oder 8 + 4; Ersatz siehe 8.5)
- Aussehen: Titel und Einleitung oben, darunter drei Karten zu je 4 Spalten; für die Spaces-Section eine große (8) und zwei kleine (4). Fläche der Section weiß oder `#F6F6F7`, Karten im Gegenton.
- Hover: Karten wie oben. Handy: eine Spalte; Tablet: erste Karte volle Breite, zwei weitere nebeneinander.

**Zitat** (`SectionQuote.astro`)
- Aussehen: ein Testimonial in 8 von 12 Spalten, linksbündig, Fläche `#EEEEF0`, viel Weißraum (72 bis 112 px oben und unten).
- Hover: keiner. Handy: volle Breite, Weißraum 72 px.

**CTA-Band** (`SectionCta.astro`)
- Aussehen: volle Verlaufsfläche (135°), H2 in Weiß, ein Satz, ein weißer Button mit Fast-Schwarz. Letzte Section vor dem Footer, linksbündig, 8 von 12 Spalten.
- Hover: Button wird auf 104 % größer mit `--shadow-lift`. Handy: Button in voller Breite, Text linksbündig, Fokusring in Weiß.

### 8.4 Was neu ist

- Neue Tokens in `tokens.css`: `--cols`, `--grid-gap`, `--header-height`, `--tap-min`, `--field-height`, `--field-border`, `--color-error` (= Himbeere), `--accordion-pad`, `--toast-width`.
- Bewusste Ausnahme: das Formularfeld hat eine sichtbare Kante (Abschnitt 4 verbietet Ränder um Buttons, Tags und Karten, nicht um Felder).
- Glas-Effekt: seit 04.12.2026 im Vollbild-Menü des Headers (Werte siehe 8.2). Die Kopfleiste selbst bleibt beim Scrollen deckend. Andere Bausteine haben keinen Glas-Effekt.

### 8.5 Statt drei Kacheln (neu am 04.12.2026)

**Slideshow** (`Slideshow.astro`), z. B. „In drei Schritten startklar“
- Aussehen: bildfüllende Folien (Foto bis zum Rand, Lesbarkeits-Schleier in Seitenfarbe links bzw. unten, Tag „Schritt 1 von 3“, H3 und ein Satz), unter dem Bild Punkte (aktiver Punkt als Strich in Link-Blau) und rechts runde Knöpfe für Pause, Zurück, Weiter. Radius 28 px, `--shadow-soft`.
- Verhalten: wechselt alle 7 s automatisch, stoppt bei Hover, Fokus, Pause-Knopf und bei „weniger Bewegung“ (dann gar nicht automatisch); Pfeiltasten, Punkte und Wischen am Handy steuern ebenfalls. Handy: Schleier von unten, Text unten im Bild, Tap-Flächen mindestens 44 px.

**Space-Flächen** (`SpacePanels.astro`), z. B. „Ein Ort für Arbeit und Alltag“
- Aussehen: drei gleich große Flächen in den Space-Farben (Privat Blau, Arbeit Violett, Studium Himbeere), weiße Schrift, Name in Comfortaa 300 groß. Beim Hover (Fokus per Tastatur) wird eine Fläche breiter (2,6 : 1), die anderen schmaler; Text und Themen-Pillen blenden ein.
- Handy: untereinander, je 96 px hoch, Tippen öffnet eine Fläche auf 336 px, erneutes Tippen schließt sie.

**Foto-Stimme** (`PhotoTestimonial.astro`), z. B. „Was Daily Space heute kann“
- Aussehen: Porträtfoto füllt die Karte (Radius 28 px), unten läuft das Foto in die Flächenfarbe `--color-soft` (Grau) aus, darauf Zitat in Comfortaa 400, Name und Rolle. Zwei Karten nebeneinander, am Handy untereinander. Hover: 2 px anheben.
- Bewusste Abweichung (Entscheidung 04.12.2026): Die Karten zeigen erfundene Beispielstimmen mit Stockfotos, obwohl „Nicht so“ erfundene Bewertungen und Stock-Gesichter ausschließt. Gilt nur, solange es keine echten Stimmen gibt; vor einem echten Launch ersetzen oder ausblenden (Irreführung, Bildrechte), siehe `design-notes.md`.

**Social-Icons** (`SocialLinks.astro`, im Footer)
- Aussehen: Facebook, Instagram, YouTube, Reddit, TikTok, Xing, LinkedIn als einfarbige 22-px-Icons in Fast-Schwarz, Tap-Fläche 44 × 44 px. Hover: Kreisfläche in Weiß, Icon Link-Blau, 2 px nach oben. Links zeigen bis zu echten Profilen auf `#`.

