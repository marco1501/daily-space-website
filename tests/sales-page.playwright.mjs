// Playwright-Test der Sales-Page /de/start/ (Leitfaden W3 T4, Schritt 1, Pro).
// Läuft gegen den Preview-Server: npm run build && npx astro preview --port 4400, dann:
//   npx --yes -p playwright node tests/sales-page.playwright.mjs
// Die HubSpot-Forms-API wird abgefangen, es entstehen keine echten Kontakte.
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4400/de/start/';
const fehler = [];
const pruefe = (ok, text) => { console.log((ok ? '✓ ' : '✗ ') + text); if (!ok) fehler.push(text); };

const browser = await chromium.launch();
const page = await browser.newPage();

async function absenden(url, antworten) {
  const bodies = [];
  await page.unroute('**/api.hsforms.com/**').catch(() => {});
  await page.route('**/api.hsforms.com/**', (route) => {
    bodies.push(JSON.parse(route.request().postData()));
    const status = antworten[Math.min(bodies.length - 1, antworten.length - 1)];
    route.fulfill({ status, contentType: 'application/json', body: '{}' });
  });
  await page.goto(url);
  await page.fill('#warteliste input[name=firstname]', 'TEST');
  await page.fill('#warteliste input[name=lastname]', 'Playwright');
  await page.fill('#warteliste input[name=email]', 'test@example.invalid');
  await page.click('#warteliste button[type=submit]');
  await page.waitForTimeout(1200);
  return { felder: bodies.map((b) => b.fields.map((f) => f.name)), pfad: new URL(page.url()).pathname };
}

await page.goto(BASE);
pruefe((await page.locator('h1').count()) === 1, 'genau eine H1');
pruefe((await page.locator('a[href="#warteliste"]').count()) === 2, 'zwei CTA-Buttons führen zum Formular');
pruefe((await page.locator('#warteliste').count()) === 1, 'Formular vorhanden');
pruefe((await page.locator('meta[name=robots][content*=noindex]').count()) === 1, 'noindex gesetzt');
pruefe((await page.locator('nav').count()) === 0, 'kein Menü');

let r = await absenden(BASE, [200]);
pruefe(r.pfad === '/de/danke/' && r.felder.length === 1 && !r.felder[0].includes('utm_source'), 'Absenden ohne UTM leitet auf Danke weiter');

r = await absenden(BASE + '?utm_source=newsletter&utm_campaign=start', [200]);
pruefe(r.pfad === '/de/danke/' && r.felder[0].includes('utm_source') && r.felder[0].includes('utm_campaign'), 'UTM-Parameter werden mitgesendet');

r = await absenden(BASE + '?utm_source=newsletter&utm_campaign=start', [400, 200]);
pruefe(r.felder.length === 2 && !r.felder[1].includes('utm_source') && r.pfad === '/de/danke/', 'Wird UTM abgelehnt, folgt ein zweiter Versuch ohne UTM');

await page.unroute('**/api.hsforms.com/**').catch(() => {});
await page.route('**/api.hsforms.com/**', (route) => route.fulfill({ status: 500, body: '{}' }));
await page.goto(BASE);
await page.fill('#warteliste input[name=firstname]', 'TEST');
await page.fill('#warteliste input[name=lastname]', 'Playwright');
await page.fill('#warteliste input[name=email]', 'test@example.invalid');
await page.click('#warteliste button[type=submit]');
await page.waitForTimeout(1000);
pruefe((await page.locator('.wl-status').textContent()).trim().length > 0 && new URL(page.url()).pathname === '/de/start/', 'Bei Fehler: Meldung sichtbar, Seite bleibt');

const standard = (await (async () => { await page.goto(BASE); return page.locator('h1').textContent(); })()).trim();
await page.goto(BASE + '?v=selbststaendig');
pruefe((await page.locator('h1').textContent()).includes('Selbständige'), 'Variante ?v=selbststaendig tauscht die Headline');
await page.goto(BASE + '?v=<b>x</b>');
pruefe((await page.locator('h1').textContent()).trim() === standard, 'Unbekannte Variante bleibt bei der Standard-Headline');

await browser.close();
if (fehler.length) { console.error(`\n${fehler.length} Prüfung(en) fehlgeschlagen.`); process.exit(1); }
console.log('\nAlle Prüfungen bestanden.');
