# Referenzen · Daily Space Website

Stand: 02.12.2026 · Schritt 2 des Leitfadens „Von der Marke zum Website-Design“
Übernommen wird nur die **Design-Sprache** (Wirkung, Aufbau, Bewegung), keine Texte, Bilder oder Slogans.

## Referenz 1 · Xiaomi Watch 5
https://www.mi.com/de/product/xiaomi-watch-5/

**Was uns gefällt:** modern, aufgeräumt, seriös. Viel Weißraum, ruhige Flächen, große Radien, kurze Überschriften, feste Leiste mit Hauptbutton.

**Warum für Daily Space:** Die Seite zeigt, wie man ein technisches Produkt ruhig und ohne Lärm präsentiert. Das passt zu unserem Ton „ruhig, ehrlich, ordentlich“. Der feste Kauf-Button dient als Vorbild für den Download-CTA, der immer sichtbar bleibt.

**Nicht übernehmen:** Orange als Akzent, schwarze Abschnitte, Hardware-Fotografie.

Details und Messwerte: `design-notes.md`.

## Referenz 2 · apple.com
https://www.apple.com/de/

**Was uns gefällt:** Weißraum und Ruhe, Scroll-Story.

**Warum für Daily Space:** Viel Luft lässt jede Aussage einzeln wirken. Das passt zu unserem Claim „Getrennt, wo nötig. Verbunden, wo hilfreich.“: Jeder Lebensbereich bekommt seinen eigenen Raum. Die Scroll-Story erklärt Schritt für Schritt, ohne dass Besucher klicken müssen. Das nutzen wir auf Home und Angebot, wo die stärksten Animationen vorgesehen sind.

**Nicht übernehmen:** Schwarz-weiße Strenge und Produktfotografie von Hardware. Wir setzen auf Markenfarben und später auf App-Screens. Animationen müssen `prefers-reduced-motion` respektieren, UX geht vor.

## Referenz 3 · sap.com
https://www.sap.com/germany/

**Was uns gefällt:** Seriosität und Vertrauen, klare Struktur.

**Warum für Daily Space:** Selbständige (Priorität 1) legen Wissen, Projekte und Alltag in ein Tool. Dafür brauchen sie Vertrauen. Eine klare Navigation und sauber sortierte Bereiche vermitteln das. SAP zeigt, wie man viel Inhalt ordnet, ohne dass es unübersichtlich wirkt. Das nutzen wir für Angebot (Free/Premium) und Spaces.

**Nicht übernehmen:** Konzern-Anmutung, Textmenge und Menütiefe. Unsere Sitemap bleibt klein (Variante B).

## Zusammenspiel
- **Apple:** Gefühl und Bewegung (Ruhe, Scroll-Story)
- **SAP:** Vertrauen und Ordnung (Struktur, Seriosität)
- **Xiaomi:** Bausteine (Karten, Radien, fester Button)

## Messwerte (03.12.2026)

Im Browser bei 1440 px Breite aus dem Code gelesen (berechnete Stile). Nur Desktop, nur Startseite bzw. Produktseite, Cookie-Banner abgelehnt. Bewegung nur gezählt, nicht beurteilt. Radien und Abstände sind nur dort angegeben, wo sie gemessen wurden.

| | Xiaomi Watch 5 | apple.com | sap.com |
|---|---|---|---|
| Schrift | MiSans Latin | SF Pro Text | 72 Brand |
| Überschrift | Seitentitel 28 px / 600, Zeilenhöhe 42 px. Große Aussagen sind Grafiken. | 56 px / 600, Zeilenhöhe 60 px, Laufweite −0,28 px | H1 56 px / 500, Zeilenhöhe 61,6 px. H3 40 px / 500, Zeilenhöhe 44 px |
| Unterzeile / Text | – | Unterzeile 28 px / 400, Fließtext 17 px | Fließtext 15 px, Farbe `#545454` |
| Seitenhintergrund | `#F5F5F5` | `#FFFFFF`, Kacheln `#F5F5F7` und Schwarz im Wechsel | `#FFFFFF` |
| Buttons | Schwarz `#191919`, Text weiß, Radius 12 px, Höhe 36 px | blaue und umrandete Pill-Buttons (Radius und Farbe nicht gemessen) | Blau `#0070F2` und `#0057D2`, Radius 8 px, Höhe 38 bis 58 px |
| Abstände | große Weißflächen um das Produkt | Kachel 692 px hoch, volle Breite, eine Aussage je Kachel | oberer Section-Abstand 96 px |
| Rhythmus | Weiß mit stark gerundeter Unterkante, dann Schwarz mit Neon-Verlauf | Hellgrau, Weiß, Schwarz, Farbkacheln im Wechsel, alles zentriert | dunkler Hero mit blau-violettem Verlauf, dann weiße Text-Bild-Blöcke, Foto-Karussell |
| Bewegung (gezählt) | 71 Elemente mit Transformation | 10 Animationen | 1 Animation |

**Gemeinsam (Marcos Geschmack):** eine Aussage pro Screen, Sections wechseln in großen Hintergrund-Blöcken, echtes großes Produktbild als Beweis, eigene Schrift in 500 bis 600, Überschrift-Zeilenhöhe etwa 1,1, wenige schlichte Buttons ohne Rand, seriös und ruhig.

**Bewusste Abweichung vom Bootcamp-Prompt:** SAP nutzt einen blau-violetten Verlauf und eine halbtransparente Karte (Glas-Look). Beides führt der Prompt als KI-Look auf, trifft aber Marcos Geschmack und passt zur Marke. Es wird für die erste Version bewusst gewählt (Entscheidung vom 03.12.2026, siehe `DESIGN.md` Abschnitt 6). Bei SAP deshalb nicht mehr unter „Nicht übernehmen“: der Verlauf als Fläche.

Rohfassung. Mobile Ansicht und Bewegungsgefühl der drei Seiten sind nicht ausgelesen.
