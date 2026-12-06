// Der Reiter „Tipps“ im Eltern-Blick (js/elternrat.js, docs/eltern.md#tipps).
import test from 'node:test';
import assert from 'node:assert/strict';
import { lagen, ratHtml, SINKT, STEIGT, GEHE } from '../js/elternrat.js';
import { neueSchule, verbucheSeite, SEHR_RUNTER, HOCH } from '../js/schule/noten.js';

const lage = (s, id) => lagen(s).find((l) => l.id === id);
const text = (l) => [...l.schon, ...l.tun.map(([satz]) => satz), ...l.fehlt].join(' ');

test('„Zu schwer“ nennt, was Frau Eule schon tut, was Eltern ändern können und was fehlt', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  const l = lage(s, 'schwer');
  assert.ok(l.schon.includes(SINKT));
  assert.ok(SINKT.includes(`${Math.round(SEHR_RUNTER * 100)} %`));
  assert.match(text(l), /„warten“/);
  assert.match(text(l), /Klasse 2 wählen/);
  assert.match(text(l), /Stufen statt Ziffern/);
  assert.match(l.fehlt.join(' '), /nicht von Hand senken/);
  assert.match(l.fehlt.join(' '), /„Normal“.*nicht auf „Leicht“/);
});

test('Die Sätze passen sich an Klasse und Stand an', () => {
  const k1 = neueSchule('Ben', { klasse: 1, angelegt: '2026-12-01' });
  assert.doesNotMatch(text(lage(k1, 'schwer')), /Eine Klasse zurück/);
  assert.doesNotMatch(text(lage(k1, 'schwer')), /Stufen statt Ziffern/, 'Klasse 1 sieht schon Stufen');
  assert.match(text(lage(k1, 'lesen')), /liest Frau Eule jede Aufgabe von selbst vor/);
  const k4 = neueSchule('Ida', { klasse: 4, angelegt: '2026-12-01' });
  assert.doesNotMatch(text(lage(k4, 'leicht')), /Eine Klasse vor/);
  assert.match(text(lage(k4, 'lesen')), /Vorleseknopf für Klasse 4 gibt es nicht/);
  const k3 = neueSchule('Ole', { klasse: 3, angelegt: '2026-12-01' });
  assert.match(text(lage(k3, 'leicht')), /Rechenwege anderer Länder einschalten/);
  assert.ok(lage(k3, 'leicht').schon.includes(STEIGT) && STEIGT.includes(`${Math.round(HOCH * 100)} %`));
  for (let i = 0; i < 6; i += 1) verbucheSeite(k3, { typ: 'stellen', nr: 1, niveau: 1, punkte: 3, max: 10 }, '2026-12-02');
  assert.match(text(lage(k3, 'schwer')), /Gerade wackelt „Stellenwerte/);
  assert.match(text(lage(k3, 'thema')), /Gerade hakt „Stellenwerte/);
});

test('Jeder Knopf im Reiter führt zu einem Ziel, das es gibt', () => {
  const html = ratHtml(neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' }));
  const ziele = [...html.matchAll(/data-gehe="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(ziele.length > 5);
  for (const z of ziele) assert.ok(z in GEHE, z);
  assert.match(html, /<details class="lage" data-lage="schwer" open>/);
  assert.match(html, /Welcher Regler worauf wirkt/);
});
