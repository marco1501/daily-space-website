# BRIEF · Website Daily Space

Phase 1, Briefing. Stand: 02.12.2026. Produktname seit 03.12.2026: „Daily Space“ (Wortmarke „DAILY.SPACE“, immer in Versalien; Domain dailyspace.forestercraft.com, Subdomain von forestercraft.com).

Quellen: `sitemap.md`, `homepage.md`, `warteliste.md`, `crm/README.md`, `design-notes.md`, `src/styles/tokens.css`, Cockpit Part 1 (`../Docs/Cockpit/Business-Architecture-Cockpit.md`), Markenhandbuch.

**Kennzeichnung:** **[offen]** = noch nicht entschieden, kein Text. **[vorläufig]** = Stand, kann sich ändern. **[Annahme]** = unbelegt. **[Platzhalter]** = kommt später von Marco. Nichts Erfundenes steht als Tatsache da: keine Kundenstimmen, keine Zahlen, keine künstliche Verknappung.

---

## 1. Website-Job

> Erklärt drei gleich wichtigen Zielgruppen (Privat, Arbeit inklusive Selbständige, Studierende), welchen Schmerz Daily Space löst und was es kann, und führt zum Download der Free-Version und zum Kauf von Premium.

| | |
|---|---|
| **Hauptziel** | Download der Free-Version. Solange die App nicht fertig ist: Eintrag auf die **Warteliste**. |
| **Folgeziel** | Premium (vorläufig 9 € im Monat oder 99 € im Jahr). Vorerst nur als Info, kein Kauf. |
| **Zielgruppen (gleich wichtig, seit 04.12.2026)** | Drei Gruppen, je ein Space: **Arbeit** (Solo-Selbständige mit mehreren Kunden, Persona Sarah, 38, UX-Designerin), **Privat** (Privatleute mit Ordnungswunsch, Persona Markus, 44), **Studium** (Studierende, Persona Lea, 23). Alle Personas **[Annahme, nicht durch Interviews geprüft]** |
| **Kernbotschaft** | Alles an einem Ort, ohne alles zu vermischen. |
| **Claim** | Getrennt, wo nötig. Verbunden, wo hilfreich. |
| **Leitprinzip** | UX geht vor. Design und Animation haben hohe Priorität, aber klare Navigation, Download-CTA immer sichtbar, `prefers-reduced-motion` respektieren. |

**Besucher:innen glauben müssen:** „Das spart mir mehr Zeit, als es kostet, und meine Daten bleiben meine.“ (Selbständige) bzw. „Das ist einfacher als mein jetziges Chaos.“ (Privat). Ängste abbauen ist wichtiger als mehr Features zeigen.

---

## 2. Sitemap

Variante B, vier Hauptseiten. Sprachen Deutsch (`/de`) und Englisch (`/en`). `/` leitet auf `/de/` weiter. Diagramm: `sitemap.md` und `public/sitemap.html`.

**Haupt-CTA:** Button fest in der Navigation, von jeder Seite ein Klick auf `/download`. Bis zum Release heißt er „Auf die Warteliste“ **[vorläufig]**.

### Navigation (4 Seiten + CTA = 5 Punkte, Sprachumschaltung zählt nicht mit)

| Seite | Job | URL (DE · EN) | Textstand |
|---|---|---|---|
| Home | Zeigt in Sekunden Schmerz und Lösung und führt zum Download. | `/de/` · `/en/` | Entwurf 1 (Abschnitt 3) |
| Angebot | Erklärt Funktionen, Spaces und Free vs. Premium und führt zur Warteliste. | `/de/angebot/` · `/en/offer/` | Entwurf 1 (Abschnitt 4) |
| Über uns | Schafft Vertrauen durch die Geschichte hinter dem Tool. | `/de/ueber-uns/` · `/en/about/` | **[Platzhalter]**, Gründer, Foto und Geschichte folgen |
| Kontakt | Beantwortet offene Fragen und nimmt Feedback entgegen. | `/de/kontakt/` · `/en/contact/` | **[offen]** |

### Footer

| Seite | Job | URL (DE · EN) | Textstand |
|---|---|---|---|
| Impressum | Nennt die gesetzlichen Pflichtangaben. | `/de/impressum/` · `/en/imprint/` | **[Platzhalter]**, Angaben des Gründers folgen |
| Datenschutz | Erklärt, wie Daten verarbeitet werden. | `/de/datenschutz/` · `/en/privacy/` | **[offen]**, hängt an Mail-Tool und Speicherort |

### Versteckt (nicht in der Navigation, nicht in `sitemap.xml`, `noindex`)

| Seite | Job | URL (DE · EN) | Textstand |
|---|---|---|---|
| Download | Stellt die Free-Version bereit. Bis zum Release: Warteliste-Formular. | `/de/download/` · `/en/download/` | Formular siehe Abschnitt 5 |
| Danke | Bestätigt den Eintrag auf die Warteliste (später Download oder Kauf). | `/de/danke/` · `/en/thanks/` | Entwurf 1 (Abschnitt 5) |
| Landingpage | Führt Besucher aus Anzeigen und Social Media gezielt zum Download. | `/de/start/` · `/en/start/` | **[offen]**, noch nicht entschieden, ob eigener Text |
| 404 | Bringt verirrte Besucher zurück auf den Weg. | `/404` | **[offen]** |

### Technischer Stand
Astro 7, Routen für alle Seiten angelegt (leer bis auf Home-Wireframe), Filter in `astro.config.mjs`, `noindex` in `src/layouts/Base.astro`. Live unter https://dailyspace.forestercraft.com (Subdomain von forestercraft.com, Entscheidung 09.12.2026, seit 10.12.2026 mit Vercel verbunden; in `astro.config.mjs` eingetragen; daily.space war nicht verfügbar). Die frühere Vercel-Adresse https://daily-space-website.vercel.app liefert 404 (geprüft 10.12.2026).

**Englisch:** Ob und wie die englische Version entsteht (Übersetzung, SEO und Geo-Konformität, eigene Texte statt Übersetzung), ist **[offen]**. Dieser Brief enthält deshalb nur deutsche Texte. Die Routen `/en` bleiben bestehen.

---

## 3. Homepage-Storyline

Aufbau: neun Sections, jede beantwortet eine Frage der Besucher:innen. Hero und Problem sprechen Selbständige an. Privatleute kommen über die Spaces in der Lösung dazu.

**Navigation (nicht Teil der neun Sections):** Logo · Home · Angebot · Über uns · Kontakt · Button „Auf die Warteliste“ (→ `/de/download/`) · Sprache DE/EN.

### 1. Hero · Was ist das, und ist es etwas für mich?
> **Alles an einem Ort, ohne alles zu vermischen.**
> Daily Space ist dein persönliches Projekt-System für Wissen, Projekte und Alltag. Getrennt, wo nötig. Verbunden, wo hilfreich.

Button „Auf die Warteliste“ · Visual: App-Mockup **[Entwurf, kein echter Screenshot]**. Heute Platzhalter: Foto (Unsplash, Draufsicht Schreibtisch mit Laptop) als Hintergrund.

### 2. Problem · Kenne ich das?
> Mails in Outlook, Notizen in Notion, Zeiten in Toggl, Rechnungen in Excel. Und vor jedem Call suchst du zehn Minuten nach dem, was ihr besprochen habt.
> „Ich weiß, dass wir darüber gesprochen haben. Ich weiß nur nicht mehr, wo.“

Hinweis: Der Satz ist ein Szenario aus der Persona, keine Kundenstimme. „Zehn Minuten“ stammt aus der Persona **[Annahme]** und bleibt bis zu den Interviews als Szenario stehen.

### 3. Lösung · Was macht Daily Space anders?
> **Ein Ort.** Mails, Notizen, Aufgaben und Zeiten hängen am selben Projekt.
> **Getrennte Bereiche.** Arbeit, Privates und Studium haben eigene Spaces. Ein „Heute“ verbindet sie.
> **Deins, ohne Umbau.** Du startest mit fertigen Vorlagen, Outlook bleibt, und deine Daten kannst du jederzeit exportieren.

### 4. So geht's · Wie fange ich an, und wie aufwendig ist das?
> 1. Free-Version herunterladen.
> 2. Einen Space mit Vorlage wählen, zum Beispiel für Selbständigkeit oder Privates.
> 3. Projekt anlegen, Mail anhängen, Aufgabe daraus erzeugen.

Vor dem Release: Schritt 1 lautet „Auf die Warteliste setzen und Bescheid bekommen“ **[vorläufig]**. Schritt 3 passt zur Aufteilung: Mail zu Aufgabe ist auch in Free enthalten, begrenzt auf ein Mail-Konto.

### 5. Beweise · Warum sollte ich dir das glauben?
> Wir zeigen dir, was Daily Space kann, und sagen dir ehrlich, was noch nicht feststeht.

Belege aus dem Konzept (Funktionen, keine Kundenzahlen):
- Projekt-Postfach: Mail anhängen, Aufgabe daraus erzeugen
- Spaces mit Vorlagen und „Heute“-Dashboard über alle Spaces
- Outlook-Anbindung
- Export als JSON, Markdown und CSV

Offen, später mit echten Inhalten füllen: Kundenstimme **[offen, nach den Interviews]** · Ergebnis mit Zahl **[offen, nach den Interviews]** · Screenshots **[offen, Mockups als Entwurf bis die App steht]**.

### 6. Über uns · Wer steckt dahinter?
> Daily Space gibt Menschen, die Arbeit und Alltag in einem Kopf tragen, einen ruhigen Ort, an dem alles zusammenkommt, ohne zu verschwimmen. Dahinter steht ein Gründer, den du direkt fragen kannst.

Link „Mehr über uns“ (→ `/de/ueber-uns/`) · Visual: Foto **[Platzhalter]**

### 7. FAQ · Was hält mich noch vom Download ab?
> **Noch ein Tool, das ich pflegen muss?**
> Du startest mit fertigen Vorlagen statt bei null, und Outlook bleibt, wie es ist.
>
> **Warum nicht einfach Notion?**
> Notion baust du dir erst selbst. Daily Space bringt die Struktur mit: Projektakte, Spaces und „Heute“. Fertig statt Baukasten.
>
> **Bleibt Outlook?**
> Ja. Daily Space dockt an Outlook an, statt es zu ersetzen.
>
> **Was passiert mit meinen Daten?**
> Du kannst sie jederzeit als JSON, Markdown oder CSV exportieren. Wo sie gespeichert werden: **[offen, Datenspeicherort nicht entschieden]**
>
> **Was kostet es?**
> Die Free-Version kostet 0 €. Premium kostet 9 € im Monat oder 99 € im Jahr. Preise sind ein erster Stand **[vorläufig]**. Was in Free und Premium steckt, steht auf der Angebotsseite.

### 8. Haupt-CTA · Was ist mein nächster Schritt?
> Probier Daily Space aus. Die Free-Version kostet nichts.

Vor dem Release: „Setz dich auf die Warteliste. Die Free-Version kostet nichts, und du bekommst eine Mail, sobald sie bereit ist.“ Button „Auf die Warteliste“ **[vorläufig]**.

### 9. Footer · Wo finde ich den Rest?
> Getrennt, wo nötig. Verbunden, wo hilfreich.

Links: Impressum · Datenschutz · Angebot · Über uns · Kontakt · Sprache DE/EN

---

## 4. Angebotsseite (`/de/angebot/`)

**Job:** Erklärt Funktionen, Spaces und Free vs. Premium und führt zur Warteliste. **Frage:** Was bekomme ich genau, und was kostet es?
**Stand:** Entwurf 1. Aufteilung Free/Premium und Preis **[vorläufig]**. Zeiterfassung gehört zum Produkt. Zur Abrechnung gibt es keine Aussage, bis entschieden ist **[offen]**.

### 4.1 Einstieg
> **Fertig statt Baukasten.**
> Daily Space bringt Struktur mit: ein Projekt pro Kunde oder Vorhaben, getrennte Bereiche für Arbeit und Privates und ein ruhiges „Heute“. Du musst nichts bauen, bevor du anfangen kannst.

### 4.2 Was Daily Space kann
> **Projektakte.** Alles, was zu einem Projekt gehört, liegt an einer Stelle: Notizen, Aufgaben, Mails.
> **Mail zu Aufgabe.** Hänge eine Mail an ein Projekt und mach daraus mit einem Klick eine Aufgabe.
> **Zeiterfassung.** Erfasse Zeiten direkt am Projekt, ohne in ein weiteres Tool zu wechseln.
> **Spaces.** Arbeit, Privates und Studium bleiben getrennt und lassen sich bei Bedarf verknüpfen.
> **Heute.** Eine Ansicht zeigt, was über alle Spaces hinweg ansteht.
> **Vorlagen.** Du startest mit fertigen Vorlagen statt bei null.
> **Outlook bleibt.** Daily Space dockt an Outlook an, statt es zu ersetzen.
> **Deine Daten gehören dir.** Export als JSON, Markdown und CSV, jederzeit.

Verfügbar als Desktop-App und als Web-App.

### 4.3 Drei Spaces
> **Arbeit.** Für Selbständigkeit, Kunden und Projekte. (Space-Farbe Violett `#623170`)
> **Privat.** Für Familie, Haushalt, Umzug, Urlaub, Fristen. (Space-Farbe Blau `#0D4390`)
> **Studium.** Für Prüfungsphase und Nebenjob, getrennt und trotzdem in einem „Heute“. (Space-Farbe Himbeere `#B61F50`)

### 4.4 Free und Premium **[vorläufig]**

| | **Free · 0 €** | **Premium · 9 € im Monat oder 99 € im Jahr** |
|---|---|---|
| Spaces | ein bis zwei | unbegrenzt |
| Projektakte | ✓ | ✓ |
| „Heute“-Ansicht | ✓ | ✓ |
| Zeiterfassung | ✓ **[Zuordnung offen]** | ✓ |
| Export (JSON, Markdown, CSV) | ✓ | ✓ |
| Vorlagen | Basis-Vorlagen **[Auswahl offen]** | alle Vorlagen |
| Outlook-Anbindung und Mail zu Aufgabe | ein Mail-Konto | mehrere Mail-Konten |

> Preise und Umfang sind ein erster Stand. Wir ändern sie nicht heimlich: Was du heute siehst, steht hier, und was sich ändert, sagen wir dir.

Premium gibt es vorerst nicht zu kaufen. Auf der Warteliste erfährst du, wann es soweit ist.

### 4.5 Was uns von anderen unterscheidet **[Annahme, mit echten Wettbewerber-Daten absichern]**

| Du nutzt | Dafür gut | Unterschied zu Daily Space |
|---|---|---|
| Outlook | Mails und Kalender | Outlook kommuniziert. Daily Space bleibt daneben und ordnet, was daraus wird. |
| Notion | freies Bauen | Notion baust du erst selbst. Daily Space bringt die Struktur fertig mit. |
| Todoist, Microsoft To Do | Aufgabenlisten | Listen zeigen Aufgaben. Daily Space hält Projekt, Notiz, Mail und Aufgabe zusammen und trennt Lebensbereiche. |

### 4.6 Abschluss
> **Probier Daily Space aus.**
> Setz dich auf die Warteliste. Die Free-Version kostet nichts, und du bekommst eine Mail, sobald sie bereit ist.

Button „Auf die Warteliste setzen“ (→ Formular) · Visual: App-Mockups **[Entwurf, nicht echte Screenshots]**

### 4.7 Kommerzialisierung **[vorläufig, Stand 08.12.2026]**

**Commercial Motion:** App zuerst. Menschen laden die Gratis-Version, testen Premium einen Monat und kaufen selbst online. Zubringer ist die Community (Reddit, LinkedIn, Freelancer-Gruppen, Instagram, TikTok, Xing). Ausnahme: Team/Enterprise wird im persönlichen Gespräch verhandelt.

**Signature Offer:** Daily Space Premium, die Desktop- und Web-App mit allen Spaces für Privatleute, Selbständige und Studierende, als Abo. Keine Lifetime-Zahlung.

**Product Ladder**

| Stufe | Angebot | Preis | Journey-Phase | Funnel | Status |
|---|---|---|---|---|---|
| Freebie | Gratis-Version (Free), bis zum Start Warteliste | 0 € | Decision | Lower | jetzt |
| Freebie (Zusatz) | Vorlagen-Paket oder Checkliste gegen E-Mail | offen | Consideration | Mid | später |
| Tripwire | – | – | – | – | nicht nötig |
| Door Opener | Premium-Testmonat, kostenlos, ohne Zahlungsdaten | 0 € für 30 Tage (Dauer angenommen) | Decision | Lower | jetzt |
| Signature Offer | Premium | 9 €/Monat oder 99 €/Jahr | Decision | Lower | jetzt |
| Signature (Studierende) | Premium für Studierende | 5 €/Monat oder 49 €/Jahr | Decision | Lower | jetzt |
| Flagship | Familienplan | 199 €/Jahr (Personenzahl und Monatspreis offen) | Advocacy | Loyalty | später |
| Flagship | Team / Enterprise | auf Anfrage, individuell verhandelt | Advocacy | Loyalty | später |
| Retention / Upsell | Jahresabo als Bindung | 99 € bzw. 49 € pro Jahr | Retention | Loyalty | jetzt |
| Retention | Tutorial-Videos für Premium-Kunden | enthalten | Retention | Loyalty | später |
| Retention | Freunde werben: 3 Monate Premium gratis für beide | 0 € (Obergrenze offen) | Advocacy | Loyalty | später |

**Door Opener:** Premium-Testmonat, kostenlos und ohne Zahlungsdaten. Geprüft mit den vier Fragen: in fünf Sekunden verständlich, kleine Hürde, führt logisch zu Premium, lässt Premium nicht billig wirken. Die Live-Demo im Browser kommt später, sobald die Web-App steht.

**Übergabepunkt:** Besucher:in wird zum Kontakt bei der Registrierung im Free-Tarif (bis zum Start: Eintrag auf der Warteliste). Weicherer Übergang für alle, die noch nicht testen wollen: Newsletter (Kanal offen). Danach übernimmt Daily Space mit Onboarding statt mit Reichweiten-Inhalten.

**Kommerz-Map** (Journey → Ladder → Website)

| Phase | Frage im Kopf | Angebot | Touchpoint / Seite | Nächster Schritt | Funnel-KPI |
|---|---|---|---|---|---|
| Awareness | „Moment, geht das nur mir so?“ | kein Angebot, Beiträge ohne Werbebotschaft | Social Media, Reddit; Home | Home ansehen | Reichweite, Website-Besuche |
| Consideration | „Welche Lösungen gibt es dafür?“ | Free zeigen | Angebot (FAQ), Über uns, `/start`; Ratgeber und Vergleichsseite offen | Gratis-Version holen oder Warteliste | Besuche Angebot und FAQ, Newsletter (offen) |
| Decision | „Warum genau die? Und warum jetzt?“ | Free, Testmonat, Premium | Angebot (Preise), Download, Danke, `/start`, Kontakt | Free holen, Testmonat starten, Premium wählen | Registrierungen Free, Start Testmonat, Wechsel ins Abo |
| Retention | „Hat sich das gelohnt? Bleibe ich?“ | Jahresabo, Tutorial-Videos (später) | Danke-Seite, Willkommensmail (offen), App | Erste Kundenakte anlegen | Erster Kunde angelegt, wöchentliche Nutzung, Abrechnung erstellt |
| Advocacy | „Das muss ich jemandem erzählen.“ | Freunde werben, Familienplan, Team (alle später) | Empfehlungslink in der App, Kontakt | Link teilen, Team-Anfrage | Empfehlungslinks genutzt, weitere Spaces, Upgrade Familienplan |

**Offen:** Grenzen von Free, Dauer des Testmonats, Nachweis Studierendenstatus, Personenzahl und Monatspreis Familienplan, Obergrenze bei „Freunde werben“, Newsletter und Willkommensmail (Mail-Tool), Ratgeber und Vergleichsseite, Abrechnung. Datenschutz-Versprechen (EU-Hosting, DSGVO) erst nach Klärung kommunizieren. Hinweis: Abschnitt 4.4 sagt „Premium gibt es vorerst nicht zu kaufen“; der Testmonat gilt erst ab Start der App.

**Studierendenpreis (Entscheidung Marco, 08.12.2026):** bleibt bei 5 €/Monat oder 49 €/Jahr, obwohl Notion Plus für Studierende kostenlos anbietet.

**Wettbewerb auf der Ladder** (Stand 08.12.2026, Details und Quellen in `wettbewerb-product-ladder.md`): Notion Free 0 €, Plus 9,50 €/Monat, Business 19,50 €, Enterprise auf Anfrage; Plus für Studierende kostenlos. Todoist Beginner 0 $, Pro 5 $/Monat bei Jahreszahlung (60 $/Jahr), Business 8 $/Nutzer:in. Weder Notion noch Todoist zeigen auf den Preisseiten einen Testzeitraum, einen Familientarif oder ein Empfehlungsprogramm (nicht gefunden).

---

## 5. Formular, Danke-Seite und CRM

### Entscheidung: Warteliste
Termin und Anfrage passen nicht (Beratung ist nicht das Produkt), Kauf passt nicht (Premium-Umfang offen, Selbständige brauchen erst Vertrauen). Die Warteliste ist der ehrliche Weg zum Download, solange die App nicht fertig ist. Sie sammelt zugleich Adressen für Interviews.

### Formular
- **E-Mail-Adresse** (Pflicht)
- **Checkbox:** „Ich möchte per Mail über den Start informiert werden.“ mit Link zur Datenschutzseite **[rechtlich selbst prüfen]**
- Kein Name, keine Firma, keine Telefonnummer. Selbständig oder Privat fragen wir erst in der ersten Mail.
- Verstecktes Feld `hp` als Spam-Schutz, es bleibt bei Menschen leer.

> **Auf die Warteliste setzen**
> Du bekommst eine Mail, sobald die Free-Version bereit ist.

### Danke-Seite (`/de/danke/`)
> **Du stehst fast auf der Liste.**
> Wir haben dir eine Mail geschickt. Bestätige bitte kurz deine Adresse, dann bist du dabei. Sobald die Free-Version bereit ist, bekommst du den Download-Link. Mehr schicken wir dir vorher nicht.
> Schau dir in der Zwischenzeit an, was Daily Space kann: [Zum Angebot]

Das Premium-Angebot bleibt vorerst weg.

### Mails danach (automatisch) **[Mail-Tool offen]**
1. **Sofort:** Bestätigungsmail mit Link (Double-Opt-In).
2. **Nach der Bestätigung:** kurze Willkommensmail mit der Frage „Wofür würdest du Daily Space nutzen?“. Antworten sind Kandidaten für Interviews.
3. **Zum Start der Free-Version:** Mail mit Download-Link.
4. **Dazwischen nichts.** Keine Countdowns, keine Drängelmails.

### CRM (`crm/`)
Kleine Web-App mit Astro (serverseitig) und Supabase, getrennt von der statischen Website, zweites Vercel-Projekt mit Root Directory `crm`.

- **Endpunkt:** `POST /api/anfrage` mit `{ email, consent: true, source: 'warteliste', hp: '' }`, aufgerufen per `fetch` von der erlaubten Domain (`ALLOWED_ORIGIN`).
- **Seiten:** `/login` (nur das Konto aus `ADMIN_EMAIL`), `/kontakte` (Liste mit Status-Filter), `/kontakte/[id]` (Kontaktakte mit datierten Notizen).
- **Stand:** gebaut, Build und Schutz ohne Login getestet, **noch nicht gegen ein echtes Supabase-Projekt getestet**.
- **Noch nicht enthalten:** Versand der Bestätigungsmails, Rate-Limit am Endpunkt, mehrere Nutzer, Export.
- **Offen:** Mail-Tool und Versand · Datenschutz-Text und Speicherort der Adressen · Wann der Navigations-Button von „Warteliste“ auf „Download“ wechselt.

---

## 6. Brand-Basics und Design-Referenz

### Marke
- **Mission:** Menschen, die Arbeit und Alltag in einem Kopf tragen, einen ruhigen Ort geben, an dem alles zusammenkommt, ohne zu verschwimmen.
- **Werte:** Ruhe · Ehrlichkeit · Ordnung
- **Tonalität:** ruhig, ehrlich, ordentlich. Du-Form, kurze Sätze, konkrete Alltagsbeispiele, trockener Humor, erklärend statt werbend.
- **Do’s:** Alltagssituationen statt Abstraktion · ehrlich sagen, was das Produkt kann und was nicht · Wörter wie Überblick, Ruhe, Ort, wiederfinden, gehört dir
- **Don’ts:** Hype-Wörter (revolutionär, Game-Changer, 10x, AI-powered) · erfundene Zahlen und Kundenstimmen · künstliche Verknappung („nur noch heute“) · Lock-in, Tech-Futurismus

### Farben (Tokens in `src/styles/tokens.css`)
| Rolle | Wert |
|---|---|
| Hauptfarbe | Blau `#0D4390` |
| Akzentfarbe | Himbeere `#B61F50` |
| Mitte des Verlaufs | Violett `#623170` |
| Verläufe (135°) | Fläche `#15418D` → `#AE2153`, Schrift auf Hell `#0D4390` → `#B61F50` |
| Spaces | Privat Blau `#0D4390`, Arbeit Violett `#623170`, Studium Himbeere `#B61F50`, Schrift weiß |
| Hintergrund | helles Grau `#F6F6F7` **[abgeleitet]**, Weiß `#FFFFFF` |
| Flächen | weiches Grau `#EEEEF0` **[abgeleitet]**, Weiß `#FFFFFF`, Linie `#E6E6E6` **[abgeleitet]** |
| Text | Fast-Schwarz `#16181C`, Zweittext `#5B5F66` **[abgeleitet]** |

### Logo
App-Icon Kalender (Kachel im Verlauf, 3 × 3 weiße Punkte, einer größer für „heute“) plus Wortmarke „DAILY.SPACE“ (komplett in Versalien) in Comfortaa Bold, „.SPACE“ im Textverlauf. Im Code: `src/components/Logo.astro`, Favicon `public/favicon.svg`.

### Schriften
Comfortaa Bold für Überschriften und Wortmarke (Hero-Überschrift mit Kontur 0,03 em), Inter für Text, beide lokal über `@fontsource` ausgeliefert (kein Google-Server).

### Bildwelt
Foto: weiches Tageslicht, Hände beim Tun, aufgeräumte Tische. Menschen nur angeschnitten, keine Neon- oder Roboter-Optik, keine gestellten Business-Stockfotos. **Hero heute:** Unsplash-Foto (Corinne Kutz) als Platzhalter ohne sichtbare Software, später ersetzen durch App-Mockup oder ein Foto mit sichtbarem Screen.

### Gestaltungsregeln
Hell, ruhig, viel Weißraum, abgerundete Flächen (Radien 12 / 20 / 28 / 64 px und Pille), keine Ränder um Buttons und Tags, weiche Schatten, Übergänge 0,25 bis 0,35 s mit weicher Kurve, Bewegung abschaltbar. Hauptbutton mit Marken-Verlauf, Zweitbutton weiß.

### Design-Referenz **[vorläufig, wird ersetzt]**
https://www.mi.com/de/product/xiaomi-watch-5/ (Xiaomi Watch 5). Marcos Eindruck: modern, aufgeräumt, seriös. Übertragen wird nur die Gestaltung (Details in `design-notes.md`), keine Inhalte:
- viel Weißraum, ruhige helle Flächen, große Radien ohne Ränder
- feste Leiste mit immer sichtbarem Button
- große Rundung am Ende des Hero
- weiche Übergänge

Nicht übernommen: Orange als Akzent, schwarze Abschnitte, Hardware-Fotografie. Offen: Die Referenz bewirbt eine Uhr. Mockups der App sollen später die Rolle der Produktbilder übernehmen.

### Testseite
`/de/tokentest` (noindex, nicht in der Sitemap): Hero mit Foto-Hintergrund und Parallax, Buttons, Tags, Cards, Farbfelder. Commit `f182bdb`.

---

## Offene Punkte (gesammelt)

**Entscheidungen von Marco, noch offen**
- Datenspeicherort der App und der Adressen
- Mail-Tool und Versand der Double-Opt-In-Mails
- Englische Version: übersetzen lassen, eigene Texte, SEO und Geo-Konformität
- Landingpage `/start`: eigener Text oder nur Job
- Domain dailyspace.forestercraft.com mit Vercel verbinden (eingetragen am 09.12.2026); Markenrecht prüfen
- Abrechnung (Rechnungen, Auswertung der Zeiten): Gehört sie zum Produkt? Bis dahin kein Versprechen auf der Website. Zeiterfassung ist dagegen entschieden und Teil des Produkts.
- Zeiterfassung: Gehört sie komplett in Free oder gibt es dort eine Grenze?
- Grenzen in Free genau festlegen: Anzahl Spaces (ein oder zwei), welche Vorlagen, wie viele Mail-Konten (vorläufig eins)

**Inhalte, die noch entstehen**
- Über uns: Gründer, Foto, Geschichte · Impressum-Angaben · Datenschutz-Text
- Kundenstimme und Ergebnis mit Zahl (nach 3 bis 5 Interviews)
- App-Mockups statt Screenshots

**Konsistenz (entschieden am 02.12.2026)**
- „Mail zu Aufgabe“, Outlook-Anbindung und Vorlagen sind auch in Free enthalten, aber begrenzt (ein Mail-Konto, Basis-Vorlagen). Damit stimmen „So geht’s“, Lösung und FAQ der Homepage mit der Angebotsseite überein. Wichtig: Texte dürfen nicht „alle Vorlagen“ oder „mehrere Konten“ in Free versprechen.

**Annahmen, die geprüft werden müssen**
- Persona Sarah, „zehn Minuten Suchzeit“ und die Einwände (Interviews)
- Wettbewerber-Vergleich (Outlook, Notion, Todoist, Microsoft To Do)
- Zahlungsbereitschaft bei 9 € im Monat

---

## Keyword-Map

Stand: 06.12.2026. Details und Wettbewerbs-Gap: `keyword-map.md`, `seo-geo-wettbewerber.md`. **Kein Suchvolumen belegt** (nur Google-Suche, Suggest-Stichprobe und Wettbewerbs-Lesung von Notion, ClickUp, Todoist). Alle Begriffe sind **[Vorschlag]**, Antworten übernehmen den Stand aus diesem Brief (**[vorläufig]** bleibt vorläufig).

**Chancen aus dem Gap (keiner der drei Wettbewerber besetzt sie):** Arbeit und Privatleben trennen · Solo-Selbständige mit mehreren Kunden · Familie und Haushalt · Studium organisieren · E-Mails Projekten zuordnen · Datenspeicherort verständlich erklärt **[offen]**.

| Seite | Hauptkeyword | Long-Tails | Suchabsicht |
|---|---|---|---|
| Home | Organisations-App | Alltag und Arbeit organisieren App · Arbeit und Privatleben trennen App · App für Alltag, Arbeit und Studium · Selbständig mehrere Kunden organisieren | orientieren |
| Angebot | Aufgaben, Notizen und Projekte in einer App | Studium organisieren App · Familie und Haushalt organisieren App · Projekte und Kunden verwalten App · E-Mails Projekten zuordnen · Daily Space Preise | vergleichen |
| Über uns | Daily Space | Daily Space Gründer · Daily Space Erfahrungen · Wer steckt hinter Daily Space | vertrauen |
| Kontakt | Daily Space Kontakt | Daily Space Support · Daily Space Feedback · Daily Space Kontaktformular | handeln |
| Sales-Page `/start` | Notion Alternative kostenlos | Daily Space Warteliste · Organisations-App Free-Version · kostenlose App für Aufgaben und Notizen | kaufen |

### GEO-Fragen (für FAQ und Antwort-Absätze)

**Home**
1. *Wie kann ich Arbeit und Privatleben in einer App trennen?* Daily Space gibt Arbeit, Privat und Studium je einen eigenen Space, ein gemeinsames „Heute“ zeigt trotzdem, was über alle Bereiche ansteht.
2. *Gibt es eine App für Alltag, Arbeit und Studium zusammen?* Ja, Daily Space bündelt alle drei Bereiche an einem Ort, ohne sie zu vermischen.
3. *Wie organisiere ich als Selbständige:r mehrere Kunden?* In Daily Space gibt es ein Projekt pro Kunde oder Vorhaben, getrennt von Privatem und verbunden durch ein gemeinsames „Heute“.

**Angebot**
1. *Was kostet Daily Space?* Die Free-Version kostet 0 €, Premium 9 € im Monat oder 99 € im Jahr **[vorläufig]**.
2. *Was kann Daily Space?* Spaces mit Vorlagen, ein „Heute“ über alle Spaces, Anbindung an Outlook und Export der Daten als JSON, Markdown oder CSV, als Desktop-App und als Web-App.
3. *Kann ich E-Mails aus Outlook einem Projekt zuordnen?* Daily Space dockt an Outlook an, statt es zu ersetzen, und die Funktion „Mail zu Aufgabe“ ist auch in Free enthalten, begrenzt auf ein Mail-Konto **[vorläufig]**.

**Über uns**
1. *Wer steckt hinter Daily Space?* Ein Gründer, den man direkt fragen kann **[Platzhalter, Name und Geschichte folgen]**.
2. *Warum gibt es Daily Space?* Für Menschen, die Arbeit und Alltag in einem Kopf tragen und einen ruhigen Ort dafür suchen **[Geschichte folgt]**.
3. *Gibt es Erfahrungen mit Daily Space?* Noch nicht, die App ist nicht erschienen **[echte Stimmen später ergänzen, nichts erfinden]**.

**Kontakt**
1. *Wie erreiche ich Daily Space?* Über das Kontaktformular auf der Kontaktseite **[offen, Kanal nicht entschieden]**.
2. *Wo gebe ich Feedback zu Daily Space?* Auf der Kontaktseite, der Gründer liest direkt mit **[offen]**.
3. *Wo bekomme ich Support?* Über die Kontaktseite **[offen, kein eigener Support-Kanal festgelegt]**.

**Sales-Page `/start`**
1. *Gibt es eine kostenlose Alternative zu Notion für Alltag und Arbeit?* Daily Space bringt die Struktur mit (Spaces, Projektakte, „Heute“), und die Free-Version kostet 0 €.
2. *Wie komme ich an die Free-Version?* Bis zum Release über die Warteliste, danach per Download **[vorläufig]**.
3. *Was passiert mit meinen Daten?* Export jederzeit als JSON, Markdown oder CSV, der Speicherort ist noch nicht entschieden **[offen]**.

---

## Conversion **[Stand 09.12.2026, Woche 3 Tag 3, Schritte 1 bis 4 umgesetzt]**

Capstone-Typ: **App**. CRM: **HubSpot Free** (Entscheidung Marco; das eigene CRM in `crm/` bleibt vorerst unberührt). Weg: Besucher → CTA → Formular → CRM → Termin → Danke-Seite.

**Technische Umsetzung (09.12.2026):** Keine HubSpot-Werbung auf der Website (Entscheidung Marco). Deshalb kein HubSpot-Embed: Die Formulare sind eigener Code im Look der Seite und senden per `fetch` an die öffentliche HubSpot-Forms-API (Portal `149960283`, EU). Formular „Warteliste“ `cfe1e387-fab2-498c-a2f8-5af9a164dc52` (`/de/download/`), Formular „Kontakt“ `cd35007e-29b0-4826-ac5a-701f681f639a` (`/de/kontakt/`). Spam-Schutz über verstecktes Feld `hp`. Der Termin ist ein Button auf die HubSpot-Buchungsseite (`https://meetings-eu1.hubspot.com/marco35`, öffnet in neuem Tab). Das Branding bleibt auf der Buchungsseite bei HubSpot (Free-Plan).

### Conversion
Der eine Schritt: **„Auf die Warteliste“**, nach dem App-Start „Free holen“ und danach der Premium-Testmonat. Einstiegsangebot: Freebie (Gratis-Version). Der Termin ist kein Einzelgespräch für Privatleute, sondern das **Beratungsgespräch für Organisationen** (Unternehmen, Unis, größere Teams; Preis wird individuell verhandelt, siehe 4.7).

### CTA-Map

| Seite | Button-Text | Ziel | Warum an dieser Stelle |
|---|---|---|---|
| Home | Auf die Warteliste | `/de/download/` | Nach Hero, Problem und Lösung; Hero und Abschluss führen zum selben Ziel |
| Angebot | Auf die Warteliste | `/de/download/` | Nach Funktionen, Spaces und Free/Premium |
| Über uns | Zum Angebot | `/de/angebot/` | Vertrauen ist da, jetzt zeigen, was Daily Space kann |
| Kontakt | Nachricht senden | Formular (`#formular`) | Die Seite dient Fragen |
| Kontakt, zweite Option | Gespräch vereinbaren | Terminbuchung | Nur für Organisationen, nachrangig unter dem Formular |
| Download | Auf die Warteliste setzen | Formular absenden → `/de/danke/` | Übergabepunkt: Besucher wird zum Kontakt |
| Danke (Warteliste) | Zum Angebot | `/de/angebot/` | Bis zum App-Start Angebot ansehen |
| Danke (Kontakt) | Gespräch vereinbaren | Terminbuchung | Die Danke-Seite bietet den Termin an |
| Sales-Page (`/start`) | Auf die Warteliste | `/de/download/` | Ein einziger CTA, kein Menü |
| Impressum, Datenschutz | – | – | Pflichtseiten, kein CTA |
| 404 | Zur Startseite | `/de/` | Bringt Verirrte zurück |

Der Navigations-Button „Auf die Warteliste“ führt immer zu `/de/download/` und zählt nicht als zweiter CTA.

### Formulare

| | Warteliste (`/de/download/`) | Kontakt (`/de/kontakt/`) |
|---|---|---|
| Felder | Vorname*, Nachname*, E-Mail*, Gerät | Vorname*, Nachname*, E-Mail*, Anliegen*, Nachricht |
| Button | Auf die Warteliste setzen | Nachricht senden |
| Datenschutz-Hinweis | „Mit dem Absenden stimmst du zu, dass wir dir per Mail den Start mitteilen. Mehr in der [Datenschutzerklärung].“ **[rechtlich selbst prüfen]** | „Wir nutzen deine Angaben nur, um dir zu antworten. Mehr in der [Datenschutzerklärung].“ **[rechtlich selbst prüfen]** |

*Pflicht. Die Checkbox für die Mail-Einwilligung (siehe Abschnitt 5) bleibt bei der Warteliste, falls der Hinweis rechtlich nicht reicht. Das frühere Konzept „nur E-Mail, kein Name“ aus Abschnitt 5 ist damit für das CRM überholt (Entscheidung Marco, 09.12.2026: Vor- und Nachname).

### Eigenschaften im CRM
- **Gerät** (Dropdown, freiwillig): Windows, Mac, Browser. Interner HubSpot-Name: `kontakte` (die Eigenschaft hieß zuerst „Kontakte“ und wurde umbenannt; der interne Name lässt sich nicht ändern). „Unbekannt“ gibt es nicht, wer nichts wählt, ist unbekannt. Gebraucht für Beta-Einladungen nach Plattform.
- **Anliegen** (Dropdown, Pflicht im Kontaktformular): Frage zur App, Organisation (Team, Unternehmen, Uni), Feedback, Presse, Sonstiges. Interner Name `anliegen`. Zeigt Organisations-Anfragen sofort.
- Bewusst **kein** Feld „Space“: Menschen nutzen mehrere Spaces, ein einzelner Wert hat im CRM keinen Nutzen.

### Pipeline „Daily Space“
Warteliste → Beta-Einladung geschickt → Free aktiv → Premium Testmonat → **Premium aktiv** → Beratungsgespräch → Abgeschlossen und verloren. So ist die Pipeline „DAILY SPACE“ in HubSpot angelegt (gelesen über den Connector am 09.12.2026). „Premium aktiv“ ist gegenüber dem ersten Entwurf neu.
- **Zu prüfen in HubSpot:** Beim Lesen war „Beratungsgespräch“ intern als „Gewonnen“ (`closedwon`) gesetzt und „Premium aktiv“ als offen. Richtig wäre „Premium aktiv“ = Gewonnen und „Beratungsgespräch“ = Offen, sonst zählt jedes Gespräch als gewonnener Deal.
- „Free aktiv“ = erste Kundenakte angelegt (Kennzahl aus dem Engpass der Journey).
- Nur eine Pipeline. Anfragen von Organisationen starten in „Beratungsgespräch“ und werden über `Anliegen = Organisation` gefiltert.

### Danke-Seiten (beide `noindex`, nicht im Menü)
- **Nach der Warteliste** (`/de/danke/`): Überschrift „Du stehst auf der Liste.“ · Was jetzt passiert: „Wir schreiben dir, sobald die Free-Version bereit ist. Bis dahin schicken wir dir nichts.“ · CTA „Zum Angebot“.
- **Nach dem Kontaktformular** (`/de/danke-kontakt/`): Überschrift „Danke für deine Nachricht.“ · Was jetzt passiert: „Wir melden uns bei dir. (Keine Zeitangabe, Entscheidung Marco 10.12.2026: kann nicht garantiert werden.) Für Organisationen geht es schneller mit einem Gespräch.“ · CTA „Gespräch vereinbaren“ mit Terminbuchung.

### Termin
**„Beratungsgespräch für Organisationen“**, 30 Minuten, online (Video-Link). Erscheint als Button „Gespräch vereinbaren“ auf der Danke-Seite nach dem Kontaktformular und als zweite Option auf der Kontaktseite („Lieber direkt einen Termin?“). Buchungsformular: Vorname, Nachname, E-Mail. Testlauf am 09.12.2026 bestanden (Formular, Danke-Seite, Termin, Kontakt im CRM).

### Offen
- Kontaktkanal (Kontaktseite); keine Antwortzeit-Zusage (entschieden 10.12.2026) · Datenschutz-Wortlaut rechtlich prüfen (Datenschutzerklärung muss HubSpot nennen, final am Freitag) · Pipeline-Status „Gewonnen“ in HubSpot korrigieren · Wann der Navigations-Button von „Warteliste“ auf „Download“ wechselt · Mail-Tool und Bestätigungsmail (Double-Opt-In).

---

## Sales-Page **[Stand 10.12.2026, Breakout 2, Schritt 1 Phase 1]**

Seite: `/de/start/` (`noindex`, kein Menü). Skizze der zehn Sections: `sales-page-skizze.md`.

### 1. Angebot
- **Angebot:** Free-Version von Daily Space, bis zum Release der Eintrag auf die Warteliste. Premium kommt auf der Seite nicht als Kauf vor.
- **Für wen genau:** Solo-Selbständige mit mehreren Kunden (Space Arbeit, Persona Sarah) **[entschieden Marco, 10.12.2026]**; die Persona selbst bleibt eine Annahme. Sie suchen am ehesten nach „Notion Alternative“. Privat und Studium bleiben auf Home und Angebot. **[entschieden 10.12.2026: genau eine Zielgruppe, Arbeit/Selbständige]**
- **Preis (fest, Entscheidung Marco 10.12.2026):** Free **0 €** · Premium für Studierende **5 €/Monat** (49 €/Jahr) · Premium für Selbständige und Privatleute **9 €/Monat** (99 €/Jahr). Alle Preise inklusive Mehrwertsteuer. Premium gibt es erst ab App-Start zu kaufen, bis dahin ist der Weg die Warteliste.

### 2. Quelle
Woher Besucher später kommen, in dieser Reihenfolge:
1. **Suche:** „Notion Alternative kostenlos“ (Hauptkeyword der Seite). ClickUp bietet auf denselben Begriff, hier brauchen wir eine klare Antwort.
2. **Posts in der Community:** Reddit (r/Notion, Freelancer-Threads), LinkedIn, Freelancer-Gruppen (Zubringer aus Abschnitt 4.7).
3. **Später / offen:** Newsletter (Kanal offen), Anzeigen (kein Budget festgelegt), QR (kein Anlass).

### 3. Message Match
Die Headline des Posts ist die Headline des Hero: **„Notion Alternative kostenlos: Baue dir deine Spaces, getrennt und doch verbunden.“** (Entscheidung Marco, 10.12.2026). Der frühere Vorschlag „fertig statt Baukasten“ ist **verworfen**, weil Daily Space selbst ein Baukasten ist. Die Headline trägt das Hauptkeyword „Notion Alternative kostenlos“.
- Keine Zeitangabe („in 10 Minuten“), weil sie nicht belegt ist.
- Folge: Die FAQ-Antwort „Fertig statt Baukasten“ (Home, Angebot, `start.json`, `sales-page-skizze.md`) muss auf derselben Linie neu gefasst werden.

### 4. Einwände (drei Gründe für ein Nein, mit Antwort)
| Einwand | Antwort |
|---|---|
| **Ist mir das Geld wert?** (Premium) | Die Free-Version kostet 0 €. Premium kostet 9 € im Monat (Studierende 5 €), jährlich 99 € bzw. 49 €. Du kannst Premium einen Monat kostenlos testen, ohne Zahlungsdaten **[Dauer angenommen, erst ab App-Start]**. Deine Daten kannst du jederzeit exportieren, du sitzt nicht fest. |
| **Warum nicht einfach Notion?** | Auch Notion ist ein Baukasten. Daily Space baut auf getrennten Spaces für Arbeit, Privat und Studium auf, die ein gemeinsames „Heute“ verbindet. Notion hat diese Trennung nicht fest eingebaut. **[Entwurf, mit Marco prüfen]** Notion Plus ist für Studierende kostenlos, das darf die Antwort nicht verschweigen. |
| **Was passiert mit meinen Daten?** | Du kannst sie jederzeit als JSON, Markdown oder CSV exportieren. Wo sie gespeichert werden: **[offen, Datenspeicherort nicht entschieden]**. Bis dahin kein Datenschutz-Versprechen. |

Weitere Kandidaten für die FAQ: „Noch ein Tool, das ich pflegen muss?“ (Antwort: Vorlagen, Outlook bleibt) und „Wann kommt die App?“ (ehrlich: noch nicht fertig, deshalb Warteliste).

### 5. CTA
- **Button-Text:** „Auf die Warteliste“ (genau einer, nach jedem zweiten Abschnitt wiederholt)
- **Umsetzung (10.12.2026):** Das Formular ist unten auf `/de/start/` eingebettet (gleiche HubSpot-Forms-API wie `/de/download/`, danach `/de/danke/`). Der Button steht dreimal (Hero, nach „So läuft es ab“, am Ende) und springt per Anker zum Formular. Deal „Sales-Page · Daily Space“ liegt in der Pipeline in der Phase Warteliste. Stand siehe `STATUS.md`.

---

## Snippets **[Stand 10.12.2026, Breakout 3, Schritt 2 Phase 1; Auswahl Marco]**

Vorgabe: Title ca. 60 Zeichen (Keyword vorn, Marke mit `|` am Ende), Description ca. 155 Zeichen (Keyword, eine Handlung). Gewählt aus je fünf Title- und drei Description-Varianten. `/start` ist `noindex` und hat hier keinen Snippet.

| Seite | Title | Z. | Description | Z. |
|---|---|---|---|---|
| Home | Organisations-App: Alltag, Arbeit und Studium \| Daily Space | 59 | Arbeit, Privates und Studium in einer App, aber nicht vermischt: eigene Spaces, ein gemeinsames „Heute“. Die Free-Version kostet 0 €. Zur Warteliste. | 149 |
| Angebot | Aufgaben, Notizen und Projekte in einer App \| Daily Space | 57 | Projektakte, Mail zu Aufgabe, Spaces und „Heute“: Das kann Daily Space. Free 0 €, Premium 9 € im Monat, Studierende 5 €. Funktionen und Preise ansehen. | 151 |
| Über uns | Über uns: Warum es Daily Space gibt \| Daily Space | 49 | Daily Space gibt Menschen einen ruhigen Ort für Arbeit und Alltag. Hier erfährst du, wer dahintersteht und warum es die App gibt. Mehr über uns. | 144 |
| Kontakt | Daily Space Kontakt: Fragen und Feedback \| Daily Space | 54 | Du hast eine Frage zu Daily Space oder Feedback? Schreib uns über das Formular. Organisationen können einen Termin buchen. | 122 |

- **Home:** Title auf 59 Zeichen gekürzt (vorher 62: „für“ durch Doppelpunkt ersetzt). Im Sistrix-Generator (Desktop und Mobile) prüfen. **[offen, Check Marco]**
- **Kontakt:** Keine Antwortzeit im Snippet und auf der Danke-Seite (Entscheidung Marco 10.12.2026), weil sie nicht garantiert werden kann.
- **Über uns:** Seite ist noch Platzhalter. Die Description nennt nur Mission aus dem Brief, keine Namen oder Geschichte.
- **Angebot:** Premium ist erst ab App-Start kaufbar, die Preise stehen schon im Snippet.
- **Ziel:** das Warteliste-Formular auf `/de/download/` (HubSpot, danach `/de/danke/`). **[vorläufig]**, nach dem App-Start „Free holen“.
