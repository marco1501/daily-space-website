# SEO- und GEO-Wettbewerbsanalyse · Daily Space

Stand: 04.12.2026 · Aufgabe: Breakout 1 "Keyword-Detektiv" (Schritt 1, Phase 1)
Methode: Claude mit Websuche, Seitenabruf und curl (Firecrawl nicht verfügbar). Markt: DACH, deutsch.

**Korrektur vom 04.12.2026:** Die Zielgruppen sind Privat, Arbeit (inklusive Selbständige) und Studierende, alle gleich wichtig. Die erste Fassung dieser Analyse war auf Selbständige verengt (Quelle war ein veralteter Prio-Hinweis in den Unterlagen, inzwischen korrigiert). Die Keyword-Entscheidung steht jetzt in `keyword-map.md`, der Abschnitt "Keyword-Vorschlag" weiter unten ist überholt. Wettbewerber-Abdeckung: Notion deckt alle drei Gruppen ab, ClickUp vor allem Arbeit, Todoist vor allem Privat und Arbeit. Für Studium und Familie nennt die Google-Stichprobe zusätzlich My Study Life, Studo, Evernote, FamilyWall, FamilyManager und MomPlan. Sie wurden nicht im Detail analysiert.

## Grenzen dieser Analyse

- **Keine echten Suchvolumen.** Weder Sistrix noch DataForSEO noch Google Keyword Planner waren angebunden. Alle Keyword-Einschätzungen sind qualitativ (Wer rankt? Welcher Suchtyp?). Volumen vor der Entscheidung im Google Keyword Planner oder mit Google Suggest und Trends prüfen.
- **Ranking-Reihenfolge ist eine Stichprobe** der Websuche, kein Rank-Tracking.
- **GEO ist nur technisch geprüft** (robots.txt, llms.txt, Schema, Seitenstruktur). Ob ChatGPT, Perplexity oder Gemini die Marken nennen, wurde nicht live getestet. Dafür siehe "Nächste Schritte".

## Die drei Hauptkonkurrenten

Auswahl nach Google-Stichprobe mit drei Suchen: "Projektmanagement Software für Selbständige und Freelancer", "Alternative zu Notion Aufgaben Projekte Notizen alles in einem", "Organisations-App Alltag und Arbeit Aufgaben Notizen Projekte". Gegenprüfung mit der Marketing-Analyse (dort genannt: Notion, Outlook, Jira/Asana/Trello, Obsidian, Excel).

| Konkurrent | Warum er gewählt wurde | Rolle gegenüber Daily Space |
|---|---|---|
| **Notion** | Erscheint in allen Suchen, in Store-Vergleichen als "beste Allround-Lösung" | Der Baukasten für Wissen, direkter Vergleich "Warum nicht einfach Notion?" |
| **ClickUp** | Dominiert die deutschen Ergebnisse zu Freelancer-Tools und Notion-Alternativen mit Blog-Artikeln | Der "Alles-ersetzt-alles"-Anbieter für Projekte, größter SEO-Gegner |
| **Todoist** | Top-Treffer für "Organisieren von Arbeit und Leben" | Der Alltag-Anbieter, nächster am Claim "Arbeit und Alltag" |

## SEO-Vergleich (Startseite DE)

| | Notion | ClickUp | Todoist |
|---|---|---|---|
| Title | Der KI-Workspace, der für dich arbeitet. \| Notion | ClickUp™ \| Die rundum-App für die Arbeit | Todoist \| Eine To do Liste zum Organisieren von Arbeit und Leben |
| Meta-Description | KI-Workspace, Custom Agents, Teams | Produktivität, "rundum-App", Aufgaben, Dokumente, Ziele, Chat | 30 Mio. Menschen, Task Manager, "im Team oder allein" |
| H1 | Wo Teams und Agents gemeinsam denken. | Eine App, die den Rest ersetzt (4 H1 im Quelltext) | Endlich Klarheit (2 H1 im Quelltext) |
| Canonical | ja | ja | ja |
| hreflang | ja, 24 Einträge | ja, 7 Einträge | ja, 19 Einträge |
| Open Graph | vollständig | nur Bild | Titel, Beschreibung, Bild |
| Schema.org (JSON-LD) | Organization, SoftwareApplication, WebSite, Offer | Organization, ContactPoint, PostalAddress | keines |
| FAQ-Schema | nein | nein | nein |
| Zielgruppe im Text | "Teams", "Unternehmen" | keine klare | Privatpersonen und Teams |
| "Selbständige" oder "Freelancer" angesprochen | nein | nein | nein |
| Preisseite (laut Seite) | Free 0 €, Plus 9,50 €, Business 19,50 € (EUR) | Free, Core 9 $, Business 17 $ (USD) | Beginner 0, Pro 5 $, Business 8 $ (USD) |
| Inhaltsstruktur | Blog, Vorlagen, Hilfe, Kundenstories, Team-Hubs | Blog (DE-Sitemap), Templates, 11 Vergleichsseiten, Team-Seiten | Ratgeber-Themen, Branchenseiten, Vorlagen (50+), Vergleich |

## GEO-Vergleich (Auffindbarkeit für KI-Systeme)

| | Notion | ClickUp | Todoist |
|---|---|---|---|
| KI-Crawler in robots.txt | nicht gesperrt (implizit erlaubt), SEO-Tools wie Ahrefs und Semrush gesperrt | nicht gesperrt | nicht gesperrt |
| llms.txt | ja, nur englisch, ohne Preise | ja, nur englisch, Stand 18.11.2026, inkl. "Notes for AI Systems" | nein (404) |
| Vergleichsseiten ("X vs. Y") | nicht gesehen | ja, 11 | Link vorhanden, nicht geprüft |
| Strukturierte Daten | ja (4 Typen) | wenig | keine |
| Antwortfähige Inhalte (FAQ auf Seite) | FAQ auf Preisseite | ca. 14 FAQ auf Preisseite | nur Hilfe-Artikel |

## Schwächen der Wettbewerber im deutschen Markt (die Lücke)

1. **Niemand spricht Selbständige an, und Studierende kaum.** Weder auf Startseite noch auf Preisseite kommt "Selbständige" oder "Freelancer" vor. Die Freelancer-Rankings halten Ratgeber-Artikel von ClickUp, The Digital Project Manager, Harvest und Computerwoche, keine Produktseiten. Bei Studierenden nutzt nur Notion einen eigenen Plan (laut Preisseite für Studierende und Lehrende kostenlos), die Suche zeigt dort vor allem spezialisierte Planer (My Study Life, Studo). Im Familienbereich ranken eigene Familien-Apps.
2. **Niemand trennt Arbeit und Privat bewusst.** Todoist verbindet "Arbeit und Leben" in einer Liste, Notion und ClickUp denken in Teams. Das Alleinstellungsmerkmal von Daily Space (getrennte, verlinkbare Lebensbereiche) ist frei. Die Suche "Arbeit und Privatleben organisieren App Selbständige" liefert nur Ratgeber (Accountable, Shopify, t3n, Vodafone), kein Tool besetzt das Thema.
3. **Die deutsche Lokalisierung ist schwach.**
   - Notion: englische FAQ-Frage auf der deutschen Preisseite.
   - ClickUp: Preise in USD, englische CTAs ("Get started. It's FREE!"), englisches Hilfecenter (en-US), Nav-Links ohne /de.
   - Todoist: Preise in USD, englische Vorlagen.
   - Alle drei: llms.txt nur englisch (oder gar nicht).
4. **Datenschutz ist angreifbar.** Die Suche "Notion Alternative DSGVO Server Deutschland" zeigt fragmentierte Ergebnisse von Vergleichsseiten. Notion hat eine eigene DSGVO-Hilfeseite, aber US-Hosting ist das Hauptargument der Kritiker. Ein Anbieter mit klarer EU-Aussage kann hier sichtbar werden. (Hosting von Daily Space vorher festlegen, bevor wir damit werben.)
5. **Strukturierte Daten sind bei ClickUp und Todoist dünn.** SoftwareApplication, FAQPage und Offer bei Daily Space sauber zu setzen ist ein einfacher Vorsprung.

## Keyword-Vorschlag für die Homepage (überholt, siehe `keyword-map.md`)

*Dieser Abschnitt war auf Selbständige verengt und gilt nicht mehr. Der Hauptbegriff der Startseite ist jetzt "Organisations-App", die Long-Tails decken alle drei Zielgruppen ab. Die Google-Check-Tabelle unten bleibt als Stichprobe zur Arbeit-Gruppe stehen.*

**Hauptkeyword:** `Organisations-App für Selbständige`
Begründung: Suchbegriff folgt der Vorlage [Angebot] + [Zielgruppe], besetzt die Lücke "Selbständige" und passt zum Produkt. Gegenprobe: Der Begriff "Projektmanagement Software für Selbständige" ist von ClickUp-Artikeln besetzt und für eine neue Marke zu schwer.

**Fünf Long-Tails mit Google-Check:**

| Long-Tail | Suchabsicht | Google-Check (Stichprobe) | Chance |
|---|---|---|---|
| Arbeit und Privatleben trennen App | orientieren | Nur Ratgeber (Accountable, Shopify, t3n), kein Tool | hoch |
| Notion Alternative für Selbständige | vergleichen | ClickUp, experte.de, OMR, guru99; keiner spricht Selbständige an | mittel |
| Projekte, Aufgaben und Zeiten in einem Tool Freiberufler | vergleichen | ClickUp, Harvest, Clockify, Computerwoche; Emnis erwähnt bei t3n | mittel |
| E-Mails Projekten zuordnen Tool | vergleichen | in den Stichproben kaum Produktseiten (noch nicht gezielt geprüft) | wahrscheinlich hoch, prüfen |
| Notion Alternative DSGVO | vergleichen | europeanpurpose, meetergo, Affine, Notion-Hilfeseite; zersplittert | mittel |

Alle Chancen sind Einschätzungen aus der Websuche, keine Messwerte.

## Google-Suggest-Stichprobe (04.12.2026, ein Abruf, Deutschland/Deutsch)

Keine Volumen, nur: Schlägt Google bei diesem Begriff etwas vor? Ein zweiter Abruf kam leer zurück (vermutlich gedrosselt), die Ergebnisse sind also dünn.

| Begriff | Vorschläge |
|---|---|
| organisations app | ja, 10: kostenlos, apple, familie, für paare, für gruppen, adhs, haushalt, für vereine |
| notion alternative dsgvo | ja: "notion alternative dsgvo konform" |
| e-mails projekten zuordnen | nur die Schreibvariante "e mails projekten zuordnen" |
| arbeit und privatleben trennen app | keine |
| projekte aufgaben zeiten in einem tool freiberufler | keine |
| "…für selbständige" (zwei Begriffe) | nicht verwertbar: Umlaute kamen beim Abruf nicht korrekt an |

Lesart, mit Vorsicht: Der Oberbegriff "Organisations-App" wird vor allem privat gesucht (Familie, Paare, Haushalt, ADHS, Vereine), nicht von Selbständigen. Das passt zu drei gleichwertigen Zielgruppen und spricht gegen eine Verengung auf Selbständige. "Notion Alternative DSGVO konform" ist ein echter Suchbegriff. Lange Begriffe ohne Vorschlag sind nicht gleich "ungesucht", sie sind nur zu spezifisch für Autocomplete.

## Nächste Schritte

1. Hauptkeyword und Long-Tails im Google Keyword Planner oder mit Google Suggest und Trends auf Volumen prüfen.
2. Long-Tail "E-Mails Projekten zuordnen" gezielt googeln, weil er nur indirekt geprüft wurde.
3. GEO-Stichprobe von Hand, je Zielgruppe eine Frage: "Welche App hilft mir, Alltag und Arbeit zu organisieren?", "Welche App hilft Selbständigen, Projekte, Mails und Zeiten zu bündeln?", "Welche App hilft mir, Studium und Nebenjob zu organisieren?" in ChatGPT, Perplexity und Gemini stellen, Nennungen notieren.
4. Keyword-Map: erledigt, siehe `keyword-map.md`.
5. Domain: `daily.space` ist laut Website-CLAUDE.md gekauft, aber noch nicht verbunden. Die Namensdiskussion betrifft Zusatz- oder Ersatzdomains. Für SEO im DACH-Raum ist eine `.de`-Weiterleitung sinnvoll, weil `.space` weniger vertraut wirkt.
6. Die Website ist zweisprachig (`/de`, `/en`). Diese Analyse gilt nur für `/de`. Für `/en` wäre eine eigene Keyword-Runde nötig, mit anderen Wettbewerbern.
7. Offen im Projekt: Datenspeicherort. Das DSGVO-Long-Tail erst bewerben, wenn der Speicherort entschieden ist.
8. Rohdaten der Kopfbereiche liegen nur im Temp-Ordner der Session und sind nicht gesichert.
