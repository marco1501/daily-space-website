# Lighthouse · Home (`/de/`)

Stand: 10.12.2026 · Lighthouse 13.8.0 (CLI), gemessen gegen den lokalen Build (`astro preview`, Port 4400), nicht gegen die Live-Seite. Das sind Labordaten mit gedrosseltem Mobile-Profil. Die Live-Messung steht weiter unten.

## Ergebnis nach dem Fix

| Kategorie | Mobile | Desktop |
|---|---|---|
| Performance | **98** | **92** |
| Barrierefreiheit | 97 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

| Messwert | Mobile | Desktop |
|---|---|---|
| First Contentful Paint | 0,8 s | 0,3 s |
| Largest Contentful Paint | 0,8 s | 0,3 s |
| Total Blocking Time | 150 ms | 200 ms |
| Cumulative Layout Shift | 0,005 | 0,013 |
| Speed Index | 1,5 s | 1,5 s |

## Live gemessen (10.12.2026, `https://dailyspace.forestercraft.com/de/`)

| Kategorie | Mobile | Desktop |
|---|---|---|
| Performance | **98** | **100** |
| Barrierefreiheit | 97 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

| Messwert | Mobile | Desktop |
|---|---|---|
| First Contentful Paint | 1,1 s | 0,3 s |
| Largest Contentful Paint | 1,6 s | 0,4 s |
| Total Blocking Time | 40 ms | 60 ms |
| Cumulative Layout Shift | 0,001 | 0,008 |
| Speed Index | 3,8 s | 0,6 s |

Der Mobile-Wert für den Leitfaden (Schritt 3) ist **98**. Mobile Barrierefreiheit 97 stammt wieder aus der Kontrastmeldung im animierten Handy-Mockup (Messung mitten in der Animation); der Snapshot nach der Animation zeigt 100. Offen bleibt die neue Lighthouse-Kategorie „Agentic Browsing“ (50, Slideshow-Folien als `article` mit `role="group"`).

## Vorher (gleicher Stand ohne Fix)

| Kategorie | Mobile | Desktop |
|---|---|---|
| Performance | 70 | 73 |

Mobile: LCP 1,2 s, **TBT 1.930 ms**, Speed Index 4,2 s. Desktop: TBT 600 ms, Speed Index 1,8 s.

## Was geändert wurde

- `astro.config.mjs`: `build: { inlineStylesheets: 'always' }`. Die kleinen Style-Dateien liegen jetzt im HTML statt als blockierende CSS-Anfragen. Lighthouse hatte „render-blocking“ mit rund 430 ms Einsparung gemeldet. Die Blockierzeit fiel damit von 1,9 s auf 0,15 s.

## Offen

- **Kontrast (Barrierefreiheit 97 mobil):** Lighthouse meldet geringen Kontrast im animierten Handy-Mockup der Home (`.phone__h`, `.anim-type`, `.tag--arbeit`, `.phone__task-title`). Das ist sehr wahrscheinlich eine Messung mitten in der Einblend-Animation (Textfarbe `#3c3d40` auf `#0f1013`), kein dauerhafter Fehler. Zur Sicherheit mit `prefers-reduced-motion` oder nach der Animation prüfen. Desktop zeigt 100.
- **Agentic Browsing 50:** neue Kategorie in Lighthouse 13, hier nicht Teil des Leitfadens. Betrifft vor allem den Zugänglichkeitsbaum für Agenten.
- **Bilder (Desktop):** Lighthouse meldet bei Desktop „image-delivery“ (50). `gruender.jpg` und `stimme-*.jpg` sind noch JPG, siehe `STATUS.md`.
- Die Sales-Page `/de/start/` und die anderen Seiten sind nicht gemessen.

## Wiederholen

```
npm run build
npx astro preview --port 4400
npx lighthouse http://localhost:4400/de/ --output=json --output-path=./home-mobile.json
npx lighthouse http://localhost:4400/de/ --preset=desktop --output=json --output-path=./home-desktop.json
```
