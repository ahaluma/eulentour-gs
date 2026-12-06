// Die Klassen der Schule (docs/schule.md#klassen): Typen je Klasse, Klassenwechsel, Antworten zum Wählen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { KLASSEN, KLASSEN_DA, klasseVon, klasseDa, klasseZumAlter, seitenName, ALLE_TYPEN, klasseDesTyps } from '../js/schule/klassen.js';
import { neueSchule, wechsleKlasse, fuelleSeiten, verbucheSeite, verbucheHeft, sammleFehler, sternStand, sternTypen } from '../js/schule/noten.js';
import { werteTeil } from '../js/schule/aufgaben.js';
import { waehle } from '../js/schule/bausteine.js';
import { pruefe, werteVersuche } from '../js/schule/hilfen.js';

const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

test('Die Typen aller Klassen haben eigene Namen, und jede Klasse kennt ihre Typen', () => {
  assert.deepEqual(KLASSEN, [1, 2, 3, 4]);
  assert.ok(KLASSEN_DA.includes(3));
  const ids = KLASSEN_DA.flatMap((k) => klasseVon({ klasse: k }).TYP_IDS);
  assert.equal(new Set(ids).size, ids.length, 'ein Typname kommt in zwei Klassen vor');
  for (const t of ids) assert.ok(ALLE_TYPEN[t].name && seitenName(t) === ALLE_TYPEN[t].name);
  for (const k of KLASSEN_DA) for (const t of klasseVon({ klasse: k }).TYP_IDS) {
    assert.equal(klasseDesTyps(t).klasse, k);
    for (const b of ALLE_TYPEN[t].braucht ?? []) assert.ok(klasseVon({ klasse: k }).TYPEN[b], `${t} braucht ${b} aus einer anderen Klasse`);
    for (const a of ALLE_TYPEN[t].aus ?? []) assert.ok(klasseVon({ klasse: k - 1 }).TYPEN[a], `${t}: Vorläufer ${a} fehlt in Klasse ${k - 1}`);
  }
  assert.equal(seitenName('fehler'), 'Aufgaben von neulich');
  // Ein Stand ohne Klasse übt Klasse 3.
  assert.equal(klasseVon({}).klasse, 3);
});

test('Das Alter schlägt eine Klasse vor, die es gibt', () => {
  for (const alter of [6, 7, 8, 9, 10, null]) assert.ok(klasseDa(klasseZumAlter(alter)));
  assert.equal(klasseZumAlter(8), 3);
});

test('Ein neues Schulkind bekommt die Typen seiner Klasse, eine Klasse, die es nicht gibt, wird Klasse 3', () => {
  for (const k of KLASSEN_DA) {
    const s = neueSchule('Mia', { klasse: k, angelegt: '2026-12-01' });
    assert.equal(s.klasse, k);
    assert.deepEqual(Object.keys(s.niveau), klasseVon(s).TYP_IDS);
  }
  const fremd = neueSchule('Mia', { klasse: 7, angelegt: '2026-12-01' });
  assert.equal(fremd.klasse, 3);
});

test('Verbuchte Seiten und Heftseiten tragen die Klasse; die Fehlerseite nimmt nur Aufgaben der jetzigen Klasse', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' }), z = zufallMit(3);
  fuelleSeiten(s, z);
  const seite = s.offen[0];
  verbucheSeite(s, { typ: seite.typ, nr: seite.nr, niveau: seite.niveau, punkte: 1, max: 4 }, '2026-12-01');
  const w = { punkte: 0, max: 1, eingaben: [], aufgaben: seite.aufgaben.map((a) => ({ teile: a.teile.map(() => ({ fehlversuche: 3, richtig: false })) })) };
  verbucheHeft(s, seite, w, 6, '2026-12-01');
  assert.equal(s.seiten.at(-1).klasse, 3);
  assert.equal(s.hefte.at(-1).klasse, 3);
  assert.ok(sammleFehler(s).length > 0);
  s.hefte.at(-1).klasse = 2;
  assert.equal(sammleFehler(s).length, 0);
});

test('Ein Klassenwechsel behält Noten und parkt die offenen Seiten der alten Klasse', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  fuelleSeiten(s, zufallMit(1));
  const offen = s.offen;
  assert.equal(wechsleKlasse(s, 3), false, 'dieselbe Klasse ändert nichts');
  assert.equal(wechsleKlasse(s, 9), false, 'eine Klasse, die es nicht gibt, ändert nichts');
  const andere = KLASSEN_DA.find((k) => k !== 3);
  if (!andere) return;
  assert.equal(wechsleKlasse(s, andere), true);
  assert.equal(s.klasse, andere);
  assert.deepEqual(s.offen, []);
  for (const t of klasseVon(s).TYP_IDS) assert.ok(s.niveau[t] >= 1);
  wechsleKlasse(s, 3);
  assert.equal(s.offen, offen, 'zurück in Klasse 3 liegen die alten Seiten wieder offen');
});

test('Sternthemen: Klasse 3 zählt ihre Typen mit Niveau 4 und die Typen der nächsten Klasse mit Vorläufern', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  const st = sternStand(s), { eigene, naechste } = sternTypen(s);
  assert.equal(st.naechste, 4);
  assert.equal(st.von, eigene.length + naechste.length);
  assert.equal(st.bereit, false);
  assert.deepEqual(sternTypen(s).frei, [], 'am Anfang ist kein Sternthema frei');
});

test('Antworten zum Wählen: ein Knopf ist die Antwort, ein Punkt', () => {
  const t = waehle('347 ? 374', ['<', '>', '='], '<', { art: 'vergleich', x: 347, y: 374 });
  assert.equal(t.art, 'wahl');
  assert.deepEqual(werteTeil(t, '<'), { punkte: 1, max: 1 });
  assert.deepEqual(werteTeil(t, '>'), { punkte: 0, max: 1 });
  assert.deepEqual(werteTeil(t, ''), { punkte: 0, max: 1 });
  assert.equal(pruefe(t, '<').richtig, true);
  assert.equal(pruefe(t, '=').richtig, false);
  const w = werteVersuche({ aufgaben: [{ teile: [t] }] }, [[{ fehlversuche: 1, richtig: true }]]);
  assert.equal(w.punkte, 0.5);
});
