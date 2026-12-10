# SEO-Audit · dailyspace.forestercraft.com

Stand: 10.12.2026, einen Tag nach dem Launch. Geprüft wurde die Live-Seite mit `curl` und Node, dazu zwei Websuchen. Das Plugin `claude-seo` lief nicht, weil auf diesem Rechner Python 3.10 und 3.15 installiert sind (gefordert: 3.11 bis 3.14). Deshalb ist es eine manuelle Prüfung nach denselben Punkten, ohne Gesamtpunktzahl, ohne Crawler-Tiefe und ohne Search-Console-Daten.

## Kurzfazit

Die technische Basis ist gut: Titel, Descriptions, Canonicals, Sitemap, robots.txt, Schema und Tempo stimmen. Zwei Dinge sind wirklich offen: **Impressum und Datenschutz sind leer** (rechtliche Pflicht, und sie stehen in der Sitemap), und **es gibt kein Vorschaubild für Links** (`og:image`). Der Rest sind Kleinigkeiten und Aufbauarbeit außerhalb der Website.

## Was gut ist (belegt)

- HTTPS mit HSTS, `http://` leitet mit 308 auf `https://` um, Brotli-Kompression, `/` leitet auf `/de/` weiter.
- Jede Hauptseite: eigener Title (49 bis 59 Zeichen), Description (122 bis 151 Zeichen), Canonical, genau eine H1, Open Graph (Titel, Beschreibung, URL, Typ), `lang="de"`.
- Alle 20 Bilder auf den geprüften Seiten haben Alt-Text.
- `robots.txt` erlaubt alle Crawler (auch KI-Suche) und nennt die Sitemap. Die Sitemap enthält nur die sechs gewollten Seiten, versteckte Seiten (`/de/start/`, `/de/danke/`, `/en/*`, 404) tragen `noindex`.
- Strukturierte Daten auf der Home: Organization, WebSite, SoftwareApplication, gültig und mit `site.json` abgeglichen.
- Lighthouse live: Mobile 98, Desktop 100, SEO 100 (siehe `lighthouse.md`).
- 404-Seite vorhanden, antwortet wirklich mit Status 404.

## Befunde

| Nr. | Schwere | Befund | Beleg | Empfehlung | Wer |
|---|---|---|---|---|---|
| 1 | **Hoch** | Impressum und Datenschutz sind leer und stehen trotzdem in der Sitemap | Beide Seiten haben je 5 Wörter (nur die H1), keine Description | Inhalte einfügen (Impressumspflicht, außerdem erhebt das Formular personenbezogene Daten über HubSpot). Bis dahin überlegen, beide auf `noindex` zu setzen. | Marco (Inhalt) |
| 2 | Mittel | Kein `og:image` und keine Twitter/X-Card | `og:image` fehlt auf allen Seiten, `twitter:card` fehlt | Bild 1200 × 630 px ablegen, in `Base.astro` `og:image`, `og:image:alt` und `twitter:card=summary_large_image` ergänzen. Links in Chats und sozialen Netzwerken zeigen sonst kein Bild. | **Erledigt lokal** (`public/og-image.png`, `og:image` und `twitter:card=summary_large_image` in `Base.astro`), nach dem Deployment prüfen |
| 3 | Mittel | Marke ist kaum auffindbar und der Name ist generisch | `site:`-Suche liefert nichts von der Domain (noch nicht indexiert). Die Namenssuche liefert Konkurrenz-Apps („Space - Life Planner“, „Spaces: Planner & Diary“, „Structured“) | Sitemap in der Google Search Console einreichen (Domain verifizieren), ebenso in den Bing Webmaster Tools. Mit „Daily Space“ plus „App“ oder „Organisations-App“ arbeiten. | Marco |
| 4 | Niedrig | Sicherheits-Header fehlen bis auf HSTS | Antwort enthält nur `strict-transport-security` | In `vercel.json` `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` (oder `frame-ancestors`) und `Permissions-Policy` setzen. Kein SEO-Faktor, aber Qualitätssignal. | **Erledigt lokal** (`vercel.json`), live nach dem Deployment prüfen |
| 5 | Niedrig | Es gibt keine Social-Profile, also kein `sameAs` | Footer-Links zeigen auf `#`, `site.json` hat `sameAs: []` | Profile anlegen (LinkedIn, ggf. Instagram, Product Hunt), danach in `site.json` eintragen. Das stärkt die Entität „Daily Space“. | Marco |
| 6 | Niedrig | Über uns und Kontakt nennen keine Person | Über uns hat 315 Wörter, im Impressum steht noch nichts | Name und Rolle des Gründers ergänzen, sobald Marco das möchte (Vertrauen, E-E-A-T). | Marco |
| 7 | Niedrig | 404-Seite zeigt als Canonical `/404/` | `canon` der 404-Antwort | Canonical auf der 404-Seite weglassen (sie ist `noindex`). | **Erledigt lokal** (`Base.astro`) |
| 8 | Niedrig | Zwei Bilder auf der Home ohne `width` und `height` | `imgNoDim: 2` | Maße ergänzen. Layout-Verschiebung ist mit 0,001 aktuell kein Problem. | **Erledigt lokal** (`PhotoTestimonial.astro`, Maße auf Home und Sales-Page, Darstellung unverändert) |
| 9 | Niedrig | Sitemap ohne `lastmod` | `<url>` enthält nur `<loc>` | Optional, bei Änderungen sinnvoll. | Claude |
| 10 | Info | Home-H1 ist eine Frage ohne Keyword | „Weißt du, was heute ansteht?“ | Bewusst so entschieden, das Keyword steht im ersten Absatz. | – |
| 11 | Info | Keine `llms.txt` | `/llms.txt` antwortet 404 | Laut Leitfaden Pro und optional, Google nutzt sie nicht. Erst, wenn alles andere steht. | – |
| 12 | Info | `/demo/` ist erreichbar und von der Home verlinkt | Status 200, `noindex`, nicht in der Sitemap | In Ordnung, so gewollt. | – |

## GEO und Entität

- Die Domain ist noch nicht im Index. Die Seite taucht in keiner KI-Antwort auf, das ist einen Tag nach dem Start normal.
- „Daily Space“ ist als Name generisch: Es gibt „Space – Life Planner“, „Spaces: Planner & Diary“ und „Structured – Tagesplaner“. Wer nur den Markennamen sucht, landet bei anderen Apps. Starke Begleitbegriffe und eigene Profile helfen.
- Zitierbar ist die Seite bereits: Der erste Absatz der Home und die FAQ beantworten die Keyword-Fragen direkt.

## Reihenfolge der nächsten Schritte

1. Impressum und Datenschutz füllen (Marco).
2. Search Console und Bing Webmaster Tools einrichten, Sitemap einreichen (Marco).
3. `og:image`, Twitter-Card, Sicherheits-Header, 404-Canonical, Bildmaße (Claude, wenn du ein Vorschaubild lieferst oder ich eines aus Logo und Verlauf erzeuge).
4. Social-Profile anlegen, dann `sameAs` ergänzen (Marco).
5. GEO-Protokoll ausfüllen und in vier Wochen wiederholen (siehe `geo-protokoll.md`).

## Nicht geprüft

Gesamtpunktzahl, Crawler-Tiefe, Backlinks, Suchvolumen, Search-Console-Daten (Indexierung, Klicks), echte Crawler-Sicht von KI-Bots, Konkurrenzvergleich. Dafür braucht es Python 3.11 bis 3.14 für das Plugin oder Zugänge zu den Google-Diensten.
