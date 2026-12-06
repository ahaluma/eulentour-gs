// Die Schule ohne Netz: Der Service Worker legt beim ersten Besuch alle Dateien ab. Mit Netz kommt jede Datei
// frisch vom Server und der Vorrat wird dabei erneuert. Ohne Netz, oder wenn das Netz zu lange braucht, kommt sie
// aus dem Vorrat. Ein Test prüft, dass die Liste vollständig ist (test/ohne-netz.test.mjs).
// Vorschule und Schule liegen auf derselben Domain (ahaluma.github.io) und teilen sich darum den Speicher der
// Vorräte. Jede räumt nur Vorräte mit ihrem eigenen Vorsatz weg.
const VORSATZ = 'eulentour-gs-';
const VORRAT = `${VORSATZ}7`;
const GEDULD = 3000; // so lange wartet die Seite auf das Netz
const DATEIEN = [
  './',
  'index.html',
  'css/rahmen.css',
  'css/schule.css',
  'eulentour.webmanifest',
  'js/basis/besetzung.js',
  'js/basis/bildkarte.js',
  'js/basis/figuren.js',
  'js/basis/hausdinge.js',
  'js/basis/picknickdinge.js',
  'js/basis/sprache.js',
  'js/basis/sprachgruppe.js',
  'js/basis/sprechen.js',
  'js/basis/stimmen.js',
  'js/basis/tafel.js',
  'js/basis/wachbleiben.js',
  'js/basis/werkzeug.js',
  'js/eltern.js',
  'js/elterndaten.js',
  'js/elternrat.js',
  'js/elternprofil.js',
  'js/elternsperre.js',
  'js/kinder.js',
  'js/los.js',
  'js/rahmen.js',
  'js/schule/aufgaben.js',
  'js/schule/aufgbilder.js',
  'js/schule/bausteine.js',
  'js/schule/bilder.js',
  'js/schule/einstieg.js',
  'js/schule/glatt.js',
  'js/schule/groessen.js',
  'js/schule/heftansicht.js',
  'js/schule/hilfbilder.js',
  'js/schule/hilfen-glatt.js',
  'js/schule/hilfen-groessen.js',
  'js/schule/hilfen-mauern.js',
  'js/schule/hilfen-raum.js',
  'js/schule/hilfen-rechnen.js',
  'js/schule/hilfen-vorgriff.js',
  'js/schule/hilfen.js',
  'js/schule/klasse.js',
  'js/schule/klassen.js',
  'js/schule/einfach.js',
  'js/schule/hilfen-einfach.js',
  'js/schule/weitere.js',
  'js/schule/hilfen-weitere.js',
  'js/schule/klasse4.js',
  'js/schule/hilfen-klasse4.js',
  'js/schule/lehrwege.js',
  'js/schule/hilfen-lehrwege.js',
  'js/schule/wegebilder.js',
  'js/schule/klasse2.js',
  'js/schule/hilfen-klasse2.js',
  'js/schule/klasse1.js',
  'js/schule/hilfen-klasse1.js',
  'js/schule/vorlesen.js',
  'js/schule/mauern.js',
  'js/schule/noten.js',
  'js/schule/notenheft.js',
  'js/schule/raum.js',
  'js/schule/raumbilder.js',
  'js/schule/rechnen.js',
  'js/schule/schule.js',
  'js/schule/spiele.js',
  'js/schule/vorgriff.js',
  'js/schule/zeit.js',
  'js/speicher.js',
  'js/startseite.js',
  'schrift/fredoka.woff2',
  'schrift/nunito.woff2',
  'symbol/eule-180.png',
  'symbol/eule-192.png',
  'symbol/eule-512.png',
  'symbol/eule.svg',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(
    caches.open(VORRAT)
      .then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n.startsWith(VORSATZ) && n !== VORRAT).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

async function hole(anfrage) {
  const vorrat = await caches.open(VORRAT);
  // Die Seite selbst liegt nur einmal im Vorrat, egal mit welchen Parametern.
  const schluessel = anfrage.mode === 'navigate' ? './' : anfrage;
  // Am Zwischenspeicher des Browsers vorbei: Sonst käme bis zu zehn Minuten lang die alte Fassung.
  const netz = fetch(anfrage.url, { cache: 'no-cache' }).then((antwort) => {
    if (antwort.ok) vorrat.put(schluessel, antwort.clone());
    return antwort;
  });
  const gespart = await vorrat.match(schluessel);
  if (!gespart) return netz;
  netz.catch(() => {}); // läuft weiter und erneuert den Vorrat, wenn es noch klappt
  const zuSpaet = new Promise((_, nein) => setTimeout(nein, GEDULD));
  return Promise.race([netz, zuSpaet]).then((a) => (a.ok ? a : gespart), () => gespart);
}

self.addEventListener('fetch', (ev) => {
  const { request } = ev;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  ev.respondWith(hole(request));
});
