# CLAUDE.md · Daily Space Website

Marketing-Website für Daily Space (bis 03.12.2026: project.labs). Repo und Vercel-Projekt `daily-space-website`, live unter https://dailyspace.forestercraft.com (Subdomain von forestercraft.com, seit 10.12.2026 mit Vercel verbunden; DNS bei Strato, Nameserver bleiben dort wegen der Mail); die frühere Adresse daily-space-website.vercel.app liefert 404. Strategie-Quelle: `../Docs/Cockpit/Business-Architecture-Cockpit.md` (nur bei Bedarf lesen). CI: `../Branding/daily_space-markenhandbuch.md`, verbindliche Detailwerte: `../Branding/Branding-Generator/daily-space-brand-spec.md`. Design-Regeln der Website: `DESIGN.md`, Tokens: `src/styles/tokens.css`.

## Website-Job
Erklärt drei gleich wichtigen Zielgruppen (Privat, Arbeit inklusive Selbständige, Studierende), welchen Schmerz Daily Space löst und was es kann, und führt zum Download der Free-Version und zum Kauf von Premium.

## Feste Entscheidungen
- Sitemap Variante B: Home, Angebot, Über uns, Kontakt · Footer: Impressum, Datenschutz · versteckt: Download, Danke, Landingpage (`/start`), 404. Diagramm: `public/sitemap.html` (online unter /sitemap.html).
- Sprachen: Deutsch und Englisch; Deutsch ohne Präfix (`/`, `/angebot/`), Englisch unter `/en/`.
- Produkt: Desktop-App und Web-App, Download über die Website.
- Design und Animation haben hohe Priorität, aber UX geht vor: klare Navigation, Download-CTA immer sichtbar, `prefers-reduced-motion` respektieren. Stärkste Animationen auf Home (Scroll-Story) und Angebot.
- Tech: Astro geplant. Node.js ist installiert.

## Marke (Kurzfassung)
- Name: „Daily Space“ im Text, Wortmarke „DAILY.SPACE“ (immer komplett in Versalien, echter Punkt), Domain dailyspace.forestercraft.com (klein; Hauptdomain forestercraft.com, jede App bekommt eine Subdomain)
- Logo: App-Icon Kalender (Kachel im Verlauf, 3 × 3 weiße Punkte, einer größer für „heute“) plus Wortmarke, „.SPACE“ im Textverlauf. Im Code: `src/components/Logo.astro`, Favicon `public/favicon.svg`
- Farben: Blau `#0D4390` (Hauptfarbe), Himbeere `#B61F50` (Akzent), Violett `#623170` (Mitte), Weiß `#FFFFFF`, Fast-Schwarz `#16181C`
- Verläufe, immer 135°: Fläche `#15418D` → `#AE2153`, Schrift auf Hell `#0D4390` → `#B61F50`
- Spaces: Privat `#0D4390`, Arbeit `#623170` (dazu gehört Selbständigkeit), Studium `#B61F50`, jeweils weiße Schrift
- Neutrale Flächen (abgeleitet): Seite `#F6F6F7`, weiches Grau `#EEEEF0`, Linie `#E6E6E6`
- Schriften: Comfortaa Bold 700 (Überschriften, Wortmarke), Inter (Text); Hero-Überschrift mit Kontur `-webkit-text-stroke: .03em currentColor`
- Ton: ruhig, ehrlich, ordentlich; Du-Form; kurze Sätze, konkrete Alltagsbeispiele. Keine Hype-Wörter, keine erfundenen Zahlen oder Kundenstimmen, keine künstliche Verknappung.
- Claim: „Getrennt, wo nötig. Verbunden, wo hilfreich.“

## Offen
Preise, Umfang Free vs. Premium, Datenspeicherort, Screenshots/Demo.

## Token-Sparregeln (verbindlich, seit 11.12.2026)

- Kleine Änderungen (Farben, Texte, Werte) direkt: gezielt mit Grep suchen, dann Edit. Keine Skills, Subagents, Workflows oder Brainstorming dafür.
- Dateien nur gezielt lesen (Grep, `offset`/`limit`), nichts doppelt lesen. PDFs/große Dateien nie komplett lesen: erst Marco fragen, welche Seiten/Abschnitte.
- Playwright, Chrome-DevTools, Screenshots, Build- und Dev-Server-Läufe nur nach ausdrücklicher Freigabe von Marco.
- Keine MCP-Tools (Adobe, Canva, Notion, HubSpot usw.) ohne ausdrückliche Anfrage.
- Antworten kurz: Ergebnis in 1–3 Sätzen, kein Diff wiederholen, keine Optionslisten, keine ungefragten Vorschläge.
- Bei Themenwechsel auf `/clear` hinweisen.
