# Sitemap · project.labs

**Website-Job:** Erklärt Selbständigen (Prio 1) und Privatleuten (Prio 2), welchen Schmerz project.labs löst und was es kann, und führt zum Download der Free-Version und zum Kauf von Premium.

Variante B · vier Hauptseiten · Sprachen Deutsch (`/de`) und Englisch (`/en`). `/` leitet auf `/de/` weiter.

## Seiten

| Seite | Job | URL (DE · EN) | Status |
|---|---|---|---|
| Home | Zeigt in Sekunden Schmerz und Lösung und führt zum Download. | `/de/` · `/en/` | Navigation |
| Angebot | Erklärt Funktionen, Spaces und Free vs. Premium und führt zum Kauf. | `/de/angebot/` · `/en/offer/` | Navigation |
| Über uns | Schafft Vertrauen durch die Geschichte hinter dem Tool. | `/de/ueber-uns/` · `/en/about/` | Navigation |
| Kontakt | Beantwortet offene Fragen und nimmt Feedback entgegen. | `/de/kontakt/` · `/en/contact/` | Navigation |
| Impressum | Nennt die gesetzlichen Pflichtangaben. | `/de/impressum/` · `/en/imprint/` | Footer |
| Datenschutz | Erklärt, wie Daten verarbeitet werden. | `/de/datenschutz/` · `/en/privacy/` | Footer |
| Download | Stellt die Free-Version bereit. | `/de/download/` · `/en/download/` | versteckt, noindex |
| Danke | Bestätigt Download oder Kauf und bietet Premium an. | `/de/danke/` · `/en/thanks/` | versteckt, noindex |
| Landingpage | Führt Besucher aus Anzeigen und Social Media gezielt zum Download. | `/de/start/` · `/en/start/` | versteckt, noindex |
| 404 | Bringt verirrte Besucher zurück auf den Weg. | `/404` | versteckt, noindex |

Versteckte Seiten stehen nicht in der Navigation und nicht in `sitemap.xml` (Filter in `astro.config.mjs`) und tragen `noindex` (Layout `src/layouts/Base.astro`).

## Diagramm

```mermaid
flowchart TD
    root["/ → /de/"] --> home

    subgraph nav["Hauptnavigation"]
        home["Home<br/>/de/ · /en/"]
        angebot["Angebot<br/>/de/angebot/ · /en/offer/"]
        ueber["Über uns<br/>/de/ueber-uns/ · /en/about/"]
        kontakt["Kontakt<br/>/de/kontakt/ · /en/contact/"]
    end

    subgraph footer["Footer"]
        impressum["Impressum<br/>/de/impressum/ · /en/imprint/"]
        datenschutz["Datenschutz<br/>/de/datenschutz/ · /en/privacy/"]
    end

    subgraph hidden["Versteckt · noindex"]
        download["Download<br/>/de/download/ · /en/download/"]
        danke["Danke<br/>/de/danke/ · /en/thanks/"]
        start["Landingpage<br/>/de/start/ · /en/start/"]
        notfound["404"]
    end

    home --> angebot & ueber & kontakt
    home -.-> download
    angebot -.-> download
    start -.-> download
    download -.-> danke
    notfound -.-> home

    classDef hid stroke-dasharray: 5 5,stroke:#7A3FC8,fill:#faf7fe
    classDef main stroke:#1A6EC2,fill:#eaf2fc
    class download,danke,start,notfound hid
    class home,angebot,ueber,kontakt main
```
