# Design-Notizen · Referenz Xiaomi Watch 5

Referenz: https://www.mi.com/de/product/xiaomi-watch-5/ (von Marco gewählt, 02.12.2026, vorläufig; später evtl. durch eine passendere Referenz ersetzt).
Gelesen wurde nur die **Design-Sprache**. Keine Texte, Bilder, Produktnamen oder Slogans wurden übernommen.

Marcos Eindruck: modern, aufgeräumt, seriös. Offen: Die Seite wirbt für Hardware (Uhr). Übertragbar ist die Gestaltung, nicht der Aufbau. Mockups von App-Screens könnten später die Rolle der Produktbilder übernehmen.

Quelle der Werte: im Browser geladen und per Computed Styles gemessen (Kennzeichnung **gemessen**) oder auf einem Screenshot geschätzt (**geschätzt**). Die Startseite wurde nur teilweise ausgelesen (Leiste, Kaufbutton, Variablen, Kartenraster).

## Design-Sprache

- **Gesamtanmutung:** Viel Weißraum, ruhige helle Flächen, große Produktbilder, wenig Text pro Kachel. Wechsel zwischen heller Seite und dunklem Abschnitt.
- **Seitenhintergrund:** sehr helles Grau `#f5f5f5` (**gemessen**), Kacheln fast weiß bis hellgrau (**geschätzt**).
- **Text:** fast schwarz `#191919` und `#333`, Zweittext grau `#898989` (**gemessen**). Kein reines Schwarz auf Weiß für Fließtext.
- **Akzentfarbe der Marke:** Orange `#ff6700` (**gemessen**, nur als CSS-Variable). Im sichtbaren Bereich dominiert aber Schwarz, die Farbe tritt kaum auf. Wird **nicht übernommen**, wir haben eigene Markenfarben.
- **Typografie:** eine serifenlose Hausschrift (MiSans), Überschrift 28 px / Gewicht 600 / Zeilenhöhe 1,5 (**gemessen**); Kachel-Überschriften deutlich größer als der Text und fett, kurz, zweizeilig (**geschätzt**). Fließtext 14 bis 15 px.
- **Raster:** Inhalt in einer schmalen Spalte (ca. 830 px breit auf 1250 px Fenster, **geschätzt**), Kacheln im Masonry-Raster mit gleichmäßigem Abstand von ca. 16 px (**geschätzt**), jede Kachel mit einer Überschrift oben und einem Bild darunter.
- **Karten:** hellgraue Flächen, großer Radius (ca. 24 px, **geschätzt**), keine sichtbaren Ränder, kaum Schatten.
- **Buttons:** der Kauf-Button ist schwarz `#191919`, weiße Schrift 15 px / 500, Höhe 36 px, seitlich 24 px Innenabstand, Radius 12 px, Hover nur über Deckkraft in 0,3 s (**gemessen**). Pro Bereich ein klarer Hauptbutton.
- **Navigation:** schmale, feste Leiste oben mit Produktname, Unterpunkten, Preis und Kauf-Button; der Button bleibt beim Scrollen sichtbar (**gemessen/gesehen**).
- **Flächenübergänge:** Der helle Bereich endet unten in einer sehr großen Rundung (ca. 64 px und mehr, **geschätzt**) vor einem dunklen Abschnitt.
- **Bewegung:** weiche Übergänge von 0,2 bis 0,35 s, Kurven `ease-in-out` und `cubic-bezier(0.5, 0, 0, 0.75)` (**gemessen**); Scroll-Effekte mit Textfläche in großen Wörtern (Seite zeigt große Hintergrundwörter wie Zwischentitel, **geschätzt**).

## Was wir übernehmen und was nicht

| Übernehmen | Anpassen | Nicht übernehmen |
|---|---|---|
| Viel Weißraum, ruhige Flächen | Karten bei uns weiß und hellgrau (`#EEEEF0`), Space-Farben nur als Tags oder Flächen | Orange als Akzent |
| Große Radien, keine Ränder | Hauptbutton mit Marken-Verlauf statt Schwarz | Schwarze Abschnitte (passt nicht zu „hell und ruhig“) |
| Feste Leiste mit Download-Button | Gleicher Radius 12 px für Buttons | Produktfotografie von Hardware |
| Kurze Überschriften, wenig Text je Kachel | Überschriften in Comfortaa statt Hausschrift | Große Hintergrundwörter, solange Text und Mockups fehlen |
| Weiche Übergänge, 0,25 bis 0,35 s | Mit `prefers-reduced-motion` abschaltbar | |
| Große Rundung am Abschnittsende | Auf Hero angewendet (`--radius-xl`) | |

## Hero-Bild

`public/images/hero-laptop.jpg`: Foto von Corinne Kutz auf Unsplash (https://unsplash.com/de/fotos/person-die-einen-laptop-neben-aloe-vera-benutzt-tMI2_-r5Nfo), Unsplash-Lizenz (kostenlos, Namensnennung nicht verpflichtend, aber erwünscht). Draufsicht, aufgeräumter Tisch, Hände beim Tun, helles Licht, passt zur Bildwelt aus dem Brand-Board. Platzhalter: zeigt keine Software auf dem Bildschirm; später durch ein Foto mit echtem App-Screen oder ein Mockup ersetzen.

## Fotos der Beispielstimmen (04.12.2026)

Beide Fotos stehen unter der Unsplash-Lizenz. Die Personen auf den Fotos sind keine Kund:innen von Daily Space; Namen, Rollen und Zitate in den Karten „Das kann Daily Space“ sind erfunden (Beispielstimmen). Die Unsplash-Lizenz erlaubt keine Darstellung, die eine Empfehlung durch die abgebildete Person nahelegt. Vor einem echten Launch ersetzen durch echte Stimmen mit schriftlicher Freigabe, oder die Karten ausblenden.

| Datei | Fotograf:in | Quelle |
|---|---|---|
| `public/images/stimme-frau.jpg` | LinkedIn Sales Solutions | https://unsplash.com/photos/wS73LE0GnKs |
| `public/images/stimme-mann.jpg` | Brooke Cagle | https://unsplash.com/photos/LCcFI_26diA |

Social-Icons im Footer: Pfade aus simple-icons (CC0), Marken gehören den jeweiligen Anbietern. Die Links zeigen noch auf `#`, bis es Profile gibt (`SocialLinks.astro`, Prop `urls`).

## Beispielfotos Homepage (03.12.2026)

Alle Fotos stehen unter der Unsplash-Lizenz (kostenlos, Namensnennung nicht verpflichtend). Es sind Beispielbilder, sie werden später durch eigene Fotos und Mockups ersetzt. Die Lizenzangabe stammt von der jeweiligen Fotoseite.

| Datei | Einsatz | Fotograf:in | Quelle |
|---|---|---|---|
| `schreibtisch-aufsicht.jpg` | Problem | Olya P | https://unsplash.com/photos/a-desk-with-a-laptop-and-pencils-on-it-T8TxcGtUW2I |
| `ein-ort-schreibtisch.jpg` | Lösung, „Ein Ort“ | JESHOOTS.COM | https://unsplash.com/photos/an-open-empty-notebook-on-a-white-desk-next-to-an-iphone-and-a-macbook-pUAM5hPaCRI |
| `tablet-kalender.jpg` | So geht’s | Crystal Y | https://unsplash.com/photos/a-tablet-with-a-calendar-on-the-screen-zLlmeN-AyXY |
| `haende-laptop.jpg` | Über uns | Daria Glakteeva | https://unsplash.com/photos/a-person-typing-on-a-laptop-on-a-desk-2w0IdiEI-hg |

Geprüft und verworfen (zu dunkel für die Bildwelt): nächtlicher Schreibtisch mit Lampe (Lau Clrd), Laptop in der Bibliothek (Hasnain Ayaz).
Ebenfalls verworfen: Tisch mit Geräten und Pflanzen (Jakub Żerdzicki, zu warm und holzig), Wandorganizer-Schreibtisch (David Kristianto, zu dunkel und voll).
Bewusst ohne Foto geblieben: Kundenstimme und Ergebnis mit Zahl (nichts vortäuschen).

## Offene Punkte

- Keine echten App-Screens oder Mockups vorhanden; die Kachel-Optik der Referenz lebt von Produktbildern.
- Ob die Marke „seriöser“ oder „freundlicher“ wirken soll, hängt an der finalen Referenz.
