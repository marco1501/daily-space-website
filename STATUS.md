# STATUS · project-labs-website

Stand: 02.12.2026

## Erledigt
- Website-Job formuliert, 10 Zielgruppen-Fragen gesammelt
- Sitemap Variante B festgelegt, Diagramm in `sitemap.html`
- Repo angelegt und verbunden
- `sitemap.md` mit Tabelle und Mermaid-Diagramm
- Astro-Gerüst (Astro 7): leere Routen de/en, Layout mit noindex, `@astrojs/sitemap` filtert versteckte Seiten; Build läuft

- Abnahme-Check Sitemap bestanden, Aufgabe 2 als `sitemap-varianten.md` dokumentiert
- Repo öffentlich, live auf Vercel: https://project-labs-website.vercel.app (Diagramm unter `/sitemap.html`)

- 02.12.: `homepage.md` (neun Sections mit Frage und Textentwurf) und graues Wireframe unter `src/pages/de/index.astro`; Preis vorläufig: Free 0 €, Premium 9 €/Monat oder 99 €/Jahr
- 02.12.: `warteliste.md` (nächster Schritt: Warteliste, Formular, Button, Danke-Seite, automatische Mails)
- 02.12.: Mini-CRM in `crm/` gebaut (Astro + Supabase, Endpunkt `/api/anfrage`, Kontaktliste mit Status und Notizen); Build und Schutz ohne Login getestet, noch nicht gegen echtes Supabase

## Nächste Schritte
- CRM wartet auf Supabase: Projekt anlegen, `crm/supabase/schema.sql` im SQL Editor ausführen, eigenes Konto anlegen, `crm/.env` aus `.env.example` füllen (Details in `crm/README.md`); danach zweites Vercel-Projekt mit Root Directory `crm`
- CRM später: Rate-Limit am Endpunkt, Double-Opt-In-Mails (Mail-Tool offen)
- Wireframe, `homepage.md`, `warteliste.md` und CRM sind noch nicht committet
- Weitere Arbeitsblatt-Aufgaben durchsprechen
- Echte Domain in `astro.config.mjs` eintragen (aktuell Platzhalter)
