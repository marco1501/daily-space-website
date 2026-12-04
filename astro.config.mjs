// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Versteckte Seiten: nicht in sitemap.xml, zusätzlich noindex im Layout.
// Die Root-Weiterleitung "/" fliegt ebenfalls raus.
const HIDDEN = /^\/$|\/(download|danke|thanks|start|404|tokentest|bausteine)\/?$/;

export default defineConfig({
  // Eigene Domain (gekauft 03.12.2026). Muss noch im Vercel-Projekt verbunden werden.
  site: 'https://daily.space',
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: true },
  },
  integrations: [
    sitemap({
      filter: (page) => !HIDDEN.test(new URL(page).pathname),
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE', en: 'en-US' } },
    }),
  ],
});
