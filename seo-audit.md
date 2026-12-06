# SEO-Audit · daily-space-website.vercel.app

Stand: 04.12.2026 · Skill `marketing:seo-audit` · Werkzeuge: curl, Lighthouse (Chrome DevTools), Quelltext. Firecrawl war nicht nutzbar (CLI nicht installiert, kein API-Key). Kein SEO-Tool (Ahrefs usw.) angebunden, daher keine Ranking- oder Backlink-Daten.
Geprüft: Testseite auf der Vercel-Adresse. `daily.space` ist noch nicht verbunden.

## Kurzfazit

Die technische Basis ist sauber: ein H1 pro Seite, korrekte Sprachattribute, Alt-Texte überall, Lighthouse mobil Barrierefreiheit 100, Best Practices 100, SEO 91. Der SEO-Hebel liegt im Inhalt und in den Metadaten: Nur die deutsche Startseite hat Inhalt, alle anderen Seiten sind Platzhalter, und keine Seite hat Meta-Description, Canonical oder Open Graph.

Die drei wichtigsten Prioritäten:
1. Metadaten im Layout ergänzen (`Base.astro` kennt nur Title und noindex).
2. Platzhalterseiten (Angebot, Über uns, Kontakt, alle `/en/*`) füllen oder bis dahin aus der Sitemap nehmen.
3. Hauptkeyword in Title, H1 und Intro der Startseite aufnehmen (Vorschlag siehe `keyword-map.md`, Zielgruppen: Privat, Arbeit, Studierende, alle gleich wichtig).

## Technik-Checkliste

| Check | Status | Details |
|---|---|---|
| HTTPS | Pass | Vercel liefert HTTPS |
| `lang`-Attribut | Pass | `de` und `en` korrekt gesetzt |
| Viewport | Pass | gesetzt |
| Lighthouse SEO (mobil, `/de/`) | Warning | 91, einziger Fehler: Meta-Description fehlt |
| Lighthouse Barrierefreiheit | Pass | 100 in der Kategoriewertung; ein Axe-Hinweis (siehe unten) |
| Lighthouse Best Practices | Pass | 100 |
| Robots-Steuerung versteckter Seiten | Pass | `noindex, nofollow` auf 404, Download, Danke, Start usw. (laut Astro-Config) |
| `robots.txt` | Fail | 404, existiert nicht |
| XML-Sitemap | Warning | `sitemap-index.xml` und `sitemap-0.xml` vorhanden. Alle URLs zeigen auf `daily.space`, das noch nicht verbunden ist. Nur die Startseiten haben hreflang-Paare |
| Canonical-Tag | Fail | auf keiner Seite |
| hreflang im `<head>` | Fail | nur in der Sitemap, nicht im HTML |
| Open Graph / Social Preview | Fail | keine Tags |
| Structured Data (JSON-LD) | Fail | keine |
| `llms.txt` | Fail | 404 (optional, aber Konkurrenz Notion und ClickUp haben eine) |
| Doppelter Inhalt | Warning | Sobald `daily.space` und die Vercel-Adresse beide live sind, fehlt der Canonical-Schutz |
| Seitenladezeit | nicht geprüft | Lighthouse-Navigation lief (5,5 s Gesamtzeit der Messung), die Performance-Kategorie wird vom Tool nicht ausgegeben. Dafür wäre ein separater Performance-Trace nötig |

## On-Page-Probleme

| Seite | Problem | Schwere | Empfohlene Lösung |
|---|---|---|---|
| alle | Keine Meta-Description | Hoch | `description` als Prop in `Base.astro` ergänzen, je Seite 120 bis 160 Zeichen |
| alle | Title nur "[Seitenname] · Daily Space", z. B. "Home · Daily Space" | Hoch | Title mit Keyword und Nutzen, z. B. "Organisations-App für Alltag, Arbeit und Studium · Daily Space" (leicht über 60 Zeichen, kürzen falls nötig) |
| `/de/` | H1 "Alles an einem Ort, ohne Chaos." enthält kein Suchbegriff | Mittel | Keyword in H1 oder direkt im ersten Absatz |
| `/de/angebot/`, `/de/ueber-uns/`, `/de/kontakt/` | Nur H1 und Titel, ca. 1 KB, kein Inhalt | Hoch | Inhalte schreiben. Bis dahin `noindex` oder aus der Sitemap nehmen |
| `/en/*` (Home, Offer, About, Contact) | Platzhalter, "Home" als H1, kein Inhalt | Hoch | Englisch befüllen oder bis dahin nicht indexierbar machen |
| `/en/*` und `/de/*` | Seitennamen weichen ab (`angebot`/`offer`, `ueber-uns`/`about`), dadurch bekommen nur die Startseiten hreflang-Paare in der Sitemap | Mittel | hreflang im `<head>` pro Seite selbst setzen |
| alle | Kein Canonical | Mittel | `<link rel="canonical">` mit `Astro.site` und `Astro.url` im Layout |
| alle | Kein Open Graph, kein Twitter-Card | Mittel | `og:title`, `og:description`, `og:image`, `og:locale` |
| `/de/` | FAQ-Abschnitt "Deine Fragen, ehrlich beantwortet" ohne FAQPage-Markup | Mittel | JSON-LD `FAQPage` ergänzen |
| `/de/` | Kein `Organization`, `WebSite`, `SoftwareApplication` | Mittel | JSON-LD im Layout bzw. auf Home |
| `/de/` | Logo-Link: `aria-label="Daily Space"`, sichtbarer Text "DAILY.SPACE" (Header und Footer) | Niedrig | Label auf "DAILY.SPACE" oder "Daily Space – Startseite" mit sichtbarem Text abgleichen (Lighthouse-Hinweis) |
| `/de/` | Slideshow: Lighthouse-Hinweis "Accessibility tree not well-formed" (Agentic Browsing 50) | Niedrig | Rollen und `aria-hidden` der Folien prüfen. Betrifft vor allem KI-Agenten, nicht Google |
| `/de/` | Wortanzahl ca. 420 | Niedrig | Für eine Startseite okay, mit Keyword-Intro und klarem Nutzen aber ausbaubar |

Keyword-Vorkommen auf `/de/` (sichtbarer Text, grob): "Selbständig" 4, "Projekt" 10, "Aufgabe" 4, "Notion" 3, "App" 1, "Freiberuf" 0, "Datenschutz/DSGVO" 1.

Überschriftenstruktur `/de/` (sauber, logisch): H1 Alles an einem Ort, ohne Chaos · H2 Wo war nochmal diese Mail? · H2 Ein Ort für Arbeit und Alltag (H3 Privat, Arbeit, Studium) · H2 In drei Schritten startklar (3 × H3) · H2 Was Daily Space heute kann · H2 Wer hinter Daily Space steckt · H2 Deine Fragen, ehrlich beantwortet · H2 Probier Daily Space aus.

## Keyword-Chancen (qualitativ, ohne Volumen)

**Überholt:** Diese Tabelle war auf Selbständige verengt. Die gültige Keyword-Auswahl für alle drei Zielgruppen steht in `keyword-map.md`.

Basis ist `seo-geo-wettbewerber.md` und Google-Suggest-Stichprobe. Alle Einschätzungen sind Schätzungen, keine Messwerte.

| Keyword | Schwierigkeit (geschätzt) | Chance | Intent | Inhaltstyp |
|---|---|---|---|---|
| Organisations-App für Selbständige | mittel | hoch | kommerziell | Startseite |
| Arbeit und Privatleben trennen App | niedrig | hoch | orientierend | Startseite oder Ratgeber |
| Notion Alternative für Selbständige | mittel | mittel | vergleichend | Vergleichsseite |
| Notion Alternative DSGVO konform | mittel | mittel | vergleichend | Vergleichsseite (erst nach Speicherort-Entscheidung) |
| Projekte, Aufgaben und Zeiten in einem Tool Freiberufler | mittel | mittel | vergleichend | Angebot |
| E-Mails Projekten zuordnen | niedrig, ungeprüft | hoch, ungeprüft | kommerziell | Angebot (Projekt-Postfach) |
| Organisations-App (Familie, Paare, Haushalt) | hoch | mittel für Privatleute | orientierend | eigene Seite für Privat (Prio 2) |

## Inhaltslücken

| Thema | Warum | Format | Priorität | Aufwand |
|---|---|---|---|---|
| Angebot-Seite mit Funktionen und Keyword | Kernseite für Vergleichs-Suchen, aktuell leer | Landingpage | Hoch | Mehrere Tage |
| Vergleich "Daily Space vs. Notion" | Notion ist in jeder Suche vertreten, ClickUp hat 11 Vergleichsseiten | Vergleichsseite | Hoch | Halber Tag |
| Seite "Arbeit und Privatleben trennen" | Thema ist von Ratgebern besetzt, kein Tool | Ratgeber-Landingpage | Mittel | Halber Tag |
| Englische Version | `/en/` leer, eigene Keyword-Runde mit anderen Konkurrenten nötig | Alle Seiten | Mittel | Mehrere Tage |
| Preisseite | Offen im Projekt (Preise, Free vs. Premium). Wettbewerber ranken mit Preisseiten | Preisseite | Mittel | Hängt von Entscheidung ab |

## Wettbewerber-Vergleich (Kurzform)

| Dimension | Daily Space (Test) | Notion | ClickUp | Todoist |
|---|---|---|---|---|
| Meta-Description | fehlt | ja | ja | ja |
| Canonical | fehlt | ja | ja | ja |
| hreflang im HTML | fehlt | ja (24) | ja (7) | ja (19) |
| Open Graph | fehlt | ja | nur Bild | ja |
| JSON-LD | fehlt | ja (4 Typen) | wenig | keines |
| `llms.txt` | fehlt | ja | ja | nein |
| Inhaltsumfang | 1 Seite mit Inhalt | groß | groß | mittel |
| Zielgruppe "Selbständige" | ja (4 Treffer) | nein | nein | nein |

Vorsprung von Daily Space: Die Zielgruppen "Selbständige" und "Studierende" sprechen die Konkurrenten auf ihren Startseiten kaum an, und keiner trennt Privat, Arbeit und Studium in eigene Bereiche. Rückstand: Technische Metadaten und Seitenumfang.

## Aktionsplan

**Quick Wins (diese Woche, je unter 2 Stunden):**
1. `Base.astro` um `description`, `canonical`, `og:*` und hreflang erweitern und je Seite eine Description setzen. Wirkung hoch, Aufwand 1 bis 2 Stunden.
2. `public/robots.txt` anlegen mit Verweis auf `https://daily.space/sitemap-index.xml`. Wirkung mittel, Aufwand 15 Minuten.
3. Title der Startseite mit Hauptkeyword umbauen. Wirkung hoch, Aufwand 15 Minuten, abhängig von der Keyword-Entscheidung.
4. Platzhalterseiten bis zur Befüllung per `noindex` aus Suche und Sitemap nehmen. Wirkung mittel, Aufwand 30 Minuten.
5. Logo-`aria-label` angleichen. Wirkung niedrig, Aufwand 10 Minuten.

**Strategische Investitionen (dieses Quartal):**
1. Angebot, Über uns, Kontakt und die englische Version mit Inhalt füllen. Wirkung hoch, Aufwand mehrere Tage.
2. JSON-LD ergänzen: `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage` auf Home. Wirkung mittel, Aufwand halber Tag.
3. Vergleichsseite "Daily Space vs. Notion" und Seite "Arbeit und Privatleben trennen". Wirkung hoch, Aufwand je halber Tag, nach Keyword-Entscheidung.
4. `daily.space` im Vercel-Projekt verbinden, Vercel-Adresse per Weiterleitung oder Canonical absichern, Sitemap in der Google Search Console einreichen. Wirkung hoch, Abhängigkeit: Domain-Entscheidung.
5. `llms.txt` auf Deutsch und Englisch anlegen. Wirkung niedrig bis mittel (GEO), Aufwand 1 Stunde.
6. Nach dem Livegang Rank-Tracking über Google Search Console (kostenlos) einrichten.

## Nicht geprüft

- Keine echten Rankings, Backlinks, Suchvolumen (kein SEO-Tool).
- Core Web Vitals und Performance-Kategorie (Lighthouse-Tool liefert keine Performance, Trace nicht gelaufen).
- Seiten `/de/download/`, `/de/start/` und die englischen Unterseiten außer Titel und H1.
- Defekte Links außerhalb der Startseite (14 interne Links auf `/de/` stimmen mit den vorhandenen Seiten überein).
