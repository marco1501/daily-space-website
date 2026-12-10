// Prüft nach dem Build jede Seite in dist/: JSON-LD muss gültiges JSON sein, @context und @type haben,
// und der Name der Organization muss mit src/data/site.json übereinstimmen.
// Aufruf: npm run build && npm run test:schema
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const fehler = [];
let seiten = 0, bloecke = 0;

function html(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : [];
  });
}

for (const datei of html('dist')) {
  seiten++;
  const text = readFileSync(datei, 'utf8');
  for (const m of text.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    bloecke++;
    let daten;
    try { daten = JSON.parse(m[1]); } catch (e) { fehler.push(`${datei}: kein gültiges JSON (${e.message})`); continue; }
    if (daten['@context'] !== 'https://schema.org') fehler.push(`${datei}: @context fehlt oder falsch`);
    const knoten = daten['@graph'] ?? [daten];
    for (const k of knoten) {
      if (!k['@type']) fehler.push(`${datei}: Knoten ohne @type`);
      if (['Organization', 'WebSite', 'SoftwareApplication'].includes(k['@type']) && k.name !== site.name)
        fehler.push(`${datei}: ${k['@type']}.name „${k.name}“ ≠ „${site.name}“`);
      if (k['@type'] === 'Organization' && !k.url) fehler.push(`${datei}: Organization ohne url`);
    }
  }
}

if (!bloecke) fehler.push('Kein JSON-LD-Block gefunden (Home braucht Organization).');
console.log(`${seiten} Seiten, ${bloecke} JSON-LD-Block/Blöcke geprüft.`);
if (fehler.length) { console.error(fehler.map((f) => '✗ ' + f).join('\n')); process.exit(1); }
console.log('✓ Alle strukturierten Daten gültig.');
