// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Versteckte Seiten: nicht in sitemap.xml, zusätzlich noindex im Layout.
// Deutsch liegt ohne Sprachpräfix ("/", "/angebot/"), Englisch unter "/en/". Alte "/de/…"-Adressen leitet vercel.json weiter.Impressum und Datenschutz sind vorläufige Fassungen (noindex, bis die endgültigen Angaben stehen; dann aus HIDDEN und noindex nehmen). /en/* sind noch leere Platzhalter (noindex, nicht in der Sitemap, bis es englische Inhalte gibt).
const HIDDEN = /^\/en\/|\/(download|danke|danke-kontakt|thanks|start|impressum|datenschutz|widerruf|agb|404|tokentest|bausteine|hero-test|hero-test-2)\/?$/;

export default defineConfig({
  // Subdomain von forestercraft.com (Entscheidung 09.12.2026, daily.space war nicht verfügbar). Muss noch im Vercel-Projekt verbunden werden.
  site: 'https://dailyspace.forestercraft.com',
  // Alle Styles ins HTML legen: keine blockierenden CSS-Dateien (Lighthouse: render-blocking 430 ms mobil).
  build: { inlineStylesheets: 'always' },
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !HIDDEN.test(new URL(page).pathname),
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE', en: 'en-US' } },
    }),
  ],
});
