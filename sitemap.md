# Sitemap · Daily Space

**Website-Job:** Erklärt drei gleich wichtigen Zielgruppen (Privat, Arbeit inklusive Selbständige, Studierende), welchen Schmerz Daily Space löst und was es kann, und führt zum Download der Free-Version und zum Kauf von Premium.

**Hauptziel:** Download der Free-Version · **Folgeziel:** Premium (angeboten auf Angebot und Danke).

**Haupt-CTA:** Button „Kostenlos herunterladen“ fest in der Navigation, von jeder Seite mit einem Klick auf `/download`. Navigation: 4 Seiten + CTA = 5 Punkte (Sprachumschaltung DE/EN zählt nicht mit).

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
        cta(["CTA: Kostenlos herunterladen"])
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
    cta ==>|"1 Klick, von jeder Seite"| download
    start -.-> download
    angebot -.->|Premium| danke
    download -.-> danke
    notfound -.-> home

    classDef hid stroke-dasharray: 5 5,stroke:#623170,fill:#f6f6f7
    classDef main stroke:#0D4390,fill:#eef2f9
    class download,danke,start,notfound hid
    classDef ctaStyle stroke:#B61F50,fill:#B61F50,color:#fff
    class home,angebot,ueber,kontakt main
    class cta ctaStyle
```

## Abnahme-Check

- [x] Ein Hauptziel: Download der Free-Version
- [x] Jede Seite hat einen eigenen Job
- [x] Haupt-CTA in höchstens zwei Klicks erreichbar (1 Klick über die Navigation)
- [x] Navigation mit 5 Punkten (Grenze 5 bis 7)
- [x] Pflichtseiten (Impressum, Datenschutz) und versteckte Seiten eingezeichnet
