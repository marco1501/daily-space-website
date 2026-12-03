# STATUS · Daily Space Website

Stand: 03.12.2026

## Erledigt
- 03.12.: Rebranding project.labs → Daily Space (Name, Farben, Logo, Tokens): `tokens.css` und `base.css` auf Blau `#0D4390`, Violett `#623170`, Himbeere `#B61F50`, Fast-Schwarz `#16181C` und neutrale Grautöne; Space-Tags `.tag--privat/--arbeit/--studium`; Logo-Komponente `src/components/Logo.astro` (App-Icon Kalender + Wortmarke „DAILY.SPACE“ in Versalien), Favicon `public/favicon.svg`; Texte, Doku, Stil-Board, `public/sitemap.html` und CRM umbenannt; Paketnamen `daily-space-website` und `daily-space-crm`
- 03.12.: Domain daily.space gekauft und in `astro.config.mjs` (`site`) eingetragen; Favicons (ICO, PNG 32, Apple-Touch-Icon) aus `../Branding/Logo/` in `public/` und im Layout eingebunden; Hero-H1 „ohne alles zu vermischen.“ im Textverlauf; Wortmarke in Versalien „DAILY.SPACE“ (0,7 × Grundgröße)
- 03.12.: Branch `rebrand-daily-space` in `main` gemergt und gepusht; GitHub-Repo und Vercel-Projekt umbenannt in `daily-space-website`, live unter https://daily-space-website.vercel.app (die alte Adresse project-labs-website.vercel.app gibt es nicht mehr)
- Website-Job formuliert, 10 Zielgruppen-Fragen gesammelt
- Sitemap Variante B festgelegt, Diagramm in `sitemap.html`
- Repo angelegt und verbunden
- `sitemap.md` mit Tabelle und Mermaid-Diagramm
- Astro-Gerüst (Astro 7): leere Routen de/en, Layout mit noindex, `@astrojs/sitemap` filtert versteckte Seiten; Build läuft

- Abnahme-Check Sitemap bestanden, Aufgabe 2 als `sitemap-varianten.md` dokumentiert
- Repo öffentlich, live auf Vercel: https://daily-space-website.vercel.app (Diagramm unter `/sitemap.html`)

- 02.12.: `homepage.md` (neun Sections mit Frage und Textentwurf) und graues Wireframe unter `src/pages/de/index.astro`; Preis vorläufig: Free 0 €, Premium 9 €/Monat oder 99 €/Jahr
- 02.12.: `warteliste.md` (nächster Schritt: Warteliste, Formular, Button, Danke-Seite, automatische Mails)
- 02.12.: Mini-CRM in `crm/` gebaut (Astro + Supabase, Endpunkt `/api/anfrage`, Kontaktliste mit Status und Notizen); Build und Schutz ohne Login getestet, noch nicht gegen echtes Supabase
- 02.12.: Design-Tokens `src/styles/tokens.css` (Farben, Schriften, Abstände, Radien, Schatten, Bewegung); Testseite `/de/tokentest` mit Hero (Foto-Hintergrund mit Parallax, Lesbarkeits-Schleier), Buttons, Tags, Cards, Farbfeldern (noindex, nicht in der Sitemap); Schriften lokal über `@fontsource/comfortaa` und `@fontsource/inter`
- 02.12.: `design-notes.md` mit Design-Sprache der Referenz Xiaomi Watch 5 (nur Gestaltung, vorläufig); Hero-Foto von Corinne Kutz (Unsplash) in `public/images/hero-laptop.jpg`, nur Platzhalter ohne sichtbare Software
- 02.12.: Phase 1 (Briefing) abgeschlossen: `BRIEF.md` mit Website-Job, Sitemap, Homepage-Storyline, Angebotsseite (Textentwurf), Formular, Danke-Seite, CRM, Brand-Basics und Design-Referenz; Entscheidungen: Warteliste als nächster Schritt, Free/Premium vorläufig aufgeteilt (Mail zu Aufgabe, Outlook und Vorlagen auch in Free, aber begrenzt), Zeiterfassung gehört zum Produkt

## Nächste Schritte
- Domain daily.space verbinden (Marco, in den nächsten Tagen): im Vercel-Projekt unter Settings → Domains hinzufügen, DNS beim Registrar auf Vercel zeigen lassen; danach Erreichbarkeit prüfen und die Live-URL in `STATUS.md`, `BRIEF.md`, `CLAUDE.md` und im Second Brain auf daily.space umstellen
- Aufräumen: Branch `rebrand-daily-space` (lokal und auf GitHub) kann gelöscht werden, ist vollständig in `main`
- CRM wartet auf Supabase: Projekt anlegen, `crm/supabase/schema.sql` im SQL Editor ausführen, eigenes Konto anlegen, `crm/.env` aus `.env.example` füllen (Details in `crm/README.md`); danach zweites Vercel-Projekt mit Root Directory `crm`
- CRM später: Rate-Limit am Endpunkt, Double-Opt-In-Mails (Mail-Tool offen)
- Design: Referenz ggf. später durch eine passendere Seite ersetzen und `design-notes.md` neu schreiben; Hero-Bild durch Foto mit sichtbarer App oder Mockup ersetzen; Tokens ins Layout `Base.astro` übernehmen, sobald die echten Seiten gebaut werden
- Offene Entscheidungen aus `BRIEF.md`: Datenspeicherort, Mail-Tool, Englisch-Strategie (Übersetzung, SEO/Geo), Landingpage `/start`, Abrechnung, Grenzen von Free (Spaces, Vorlagen, Mail-Konten, Zeiterfassung); Platzhalter: Über uns, Impressum, Datenschutz
- Aufruf-Hinweise für Adobe-Designs: `../Branding/adobe-express-hinweise.md`
- Weitere Arbeitsblatt-Aufgaben durchsprechen
