// Schneidet einzelne App-Screens aus den Präsentationsblättern in bilder/Test Bilder/ und legt sie als WebP in public/app/ ab.
// Aufruf: node scripts/zuschneiden.mjs
// Handys und Karten werden an ihrer Kontur zugeschnitten (Ecken transparent, ohne Schlagschatten des Blatts);
// Fenster (Editor, Desktop, Tablet) bleiben als Rechteck mit weißem Rand.
import sharp from 'sharp';

const quelle = (n) => `bilder/Test Bilder/${n}.png`;

// Fenster: [Ausgabe, Quelldatei, x, y, Breite, Höhe]
const fenster = [
  ['editor', '09-editor-seite', 20, 60, 1340, 1030],
  ['desktop-dunkel', '01-desktop-dunkel', 20, 97, 1362, 1040],
  ['desktop-hell', '01-desktop-dunkel', 20, 2245, 1362, 1040],
  ['seite-hell', '01-desktop-dunkel', 335, 2298, 785, 917],
  ['tablet', '04-tablet', 30, 120, 1140, 650],
];
// Karten: genaue Kontur und Eckenradius
const karten = [
  ['onboarding-start', '07-onboarding', 44, 111, 410, 420, 30],
  ['onboarding-speicher', '07-onboarding', 476, 111, 410, 420, 30],
  ['onboarding-spaces', '07-onboarding', 908, 111, 410, 420, 30],
  ['onboarding-aussehen', '07-onboarding', 44, 553, 410, 420, 30],
];
// Handys: grober Suchbereich, die dunkle Kontur wird automatisch gefunden
const handys = [
  ['handy-heute', '02-handy-hell', 30, 150, 330, 650],
  ['handy-spaces', '02-handy-hell', 356, 150, 330, 650],
  ['handy-neu', '02-handy-hell', 356, 882, 330, 650],
  ['handy-heute-dunkel', '03-handy-dunkel', 30, 150, 330, 650],
];

const maske = (w, h, r) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#fff"/></svg>`);

async function speichern(name, bild) {
  const info = await bild.webp({ quality: 90 }).toFile(`public/app/${name}.webp`);
  console.log(name, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' KB');
}
async function rund(name, datei, left, top, width, height, r) {
  const teil = await sharp(quelle(datei)).extract({ left, top, width, height }).ensureAlpha().png().toBuffer();
  await speichern(name, sharp(teil).composite([{ input: maske(width, height, r), blend: 'dest-in' }]));
}

for (const [name, datei, left, top, width, height] of fenster) {
  await speichern(name, sharp(quelle(datei)).extract({ left, top, width, height }));
}
for (const [name, datei, x, y, w, h, r] of karten) await rund(name, datei, x, y, w, h, r);
for (const [name, datei, x, y, w, h] of handys) {
  const { data, info } = await sharp(quelle(datei)).extract({ left: x, top: y, width: w, height: h }).raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, x1 = 0, y0 = info.height, y1 = 0;
  for (let j = 0; j < info.height; j++) for (let i = 0; i < info.width; i++) {
    const o = (j * info.width + i) * info.channels;
    if (data[o] + data[o + 1] + data[o + 2] < 150) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  }
  await rund(name, datei, x + x0 - 1, y + y0 - 1, x1 - x0 + 3, y1 - y0 + 3, 42);
}
