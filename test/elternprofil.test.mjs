// Was der Reiter „Profil“ im Eltern-Blick über die Einstellungen sagt (js/elternprofil.js, docs/eltern.md#was-das-profil-bewirkt).
import test from 'node:test';
import assert from 'node:assert/strict';
import { WIRKUNG_ALTER, wirkungKlasse, wirkungStart, wirkungSchulzeit, wirkungWege, wirkungAnzeige, auswahlHtml, themenHtml, alterKlassenText } from '../js/elternprofil.js';
import { klasseZumAlter } from '../js/schule/klassen.js';
import { HAENGT_AB, LIEGT_MAX } from '../js/schule/noten.js';

test('Das Alter nennt genau die Klassen, die es vorschlägt', () => {
  for (const a of [6, 7, 8, 9, 10]) assert.match(alterKlassenText(), new RegExp(`${a}[^→]*→ ${klasseZumAlter(a)}`));
  assert.match(WIRKUNG_ALTER, /ändert die Klasse nicht/);
});

test('Die Klasse sagt, ob Frau Eule vorliest und woher die Sternseiten kommen', () => {
  assert.match(wirkungKlasse(1), /liest jede Aufgabe von selbst vor/);
  assert.match(wirkungKlasse(2), /Knopf zum Vorlesen/);
  assert.doesNotMatch(wirkungKlasse(3), /Vorlesen|liest/);
  assert.match(wirkungKlasse(3), /Sternseiten mit Stoff aus Klasse 4/);
  assert.match(wirkungKlasse(4), /gibt es hier nicht/);
});

test('Start und Schulzeit beschreiben ihre Wirkung', () => {
  assert.match(wirkungStart('leicht'), /beginnt auf ★,/);
  assert.match(wirkungStart('stark'), /zuletzt/);
  assert.match(wirkungSchulzeit(90), /1½ Std\./);
});

test('Die Auswahl nennt die Zahlen aus js/schule/noten.js und passt zur Klasse', () => {
  const drei = auswahlHtml(3);
  assert.match(drei, /vierten Stern/);
  assert.match(drei, /Wechsel in Klasse 4/);
  assert.ok(drei.includes(`letzten ${{ 6: 'sechs' }[HAENGT_AB] ?? HAENGT_AB} Seiten`));
  assert.ok(drei.includes(`während ${{ 6: 'sechs' }[LIEGT_MAX] ?? LIEGT_MAX} andere`));
  assert.doesNotMatch(auswahlHtml(1), /vierten Stern|Klasse davor/);
  assert.doesNotMatch(auswahlHtml(4), /Sternseiten\.<\/b>/);
});

test('Der Schalter für Rechenwege anderer Länder nennt die Themen der Klasse und die Regeln', () => {
  assert.match(wirkungWege(3), /Ergänzen und Erweitern.*nach „Schriftlich subtrahieren“/);
  assert.match(wirkungWege(3), /★★★/);
  assert.match(wirkungWege(3), /nie zur Gesamtnote/);
  assert.match(wirkungWege(2), /keine Rechenwege/);
  assert.match(wirkungKlasse(3), /, dazu zwei Rechenwege anderer Länder, wenn Sie sie einschalten/);
  assert.match(auswahlHtml(3), /Rechenwege anderer Länder/);
});

test('Was das Kind sieht: der Satz nennt die Stufen und die Regel nach der Klasse', () => {
  assert.match(wirkungAnzeige(1), /★★ Fast.*Noch einmal üben/);
  assert.match(wirkungAnzeige(1), /hier also Stufen/);
  assert.match(wirkungAnzeige(3), /hier also Noten/);
  assert.match(wirkungAnzeige(3, 'stufen'), /Sie haben das so gewählt/);
});

test('Der Reiter „Themen“ zeigt jedes Thema mit drei Knöpfen und sagt, was gerade gilt', async () => {
  const { neueSchule, setzeThema, verbucheSeite } = await import('../js/schule/noten.js');
  const s = neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' });
  let html = themenHtml(s);
  assert.equal((html.match(/data-wert="jetzt"/g) ?? []).length, 14);
  assert.doesNotMatch(html, /data-thema="zehnerWeg"/);
  setzeThema(s, 'einmaleins2', 'jetzt');
  setzeThema(s, 'zahlen100', 'warten');
  html = themenHtml(s);
  assert.match(html, /data-thema="einmaleins2" data-wert="jetzt" aria-pressed="true"/);
  assert.match(html, /Zuerst die Grundlage: „Verdoppeln und Halbieren“/);
  assert.match(html, /Wartet mit: „Plus und Minus bis 100“/);
  // Klasse 3 hat Rechenwege: als eigene Gruppe mit Schalter, die Themen erst, wenn er an ist.
  const k3 = neueSchule('Ben', { klasse: 3, angelegt: '2026-12-01' });
  assert.match(themenHtml(k3), /id="wege">Einschalten/);
  assert.doesNotMatch(themenHtml(k3), /data-thema="minusErgaenzen"/);
  k3.wege = true;
  assert.match(themenHtml(k3), /data-thema="minusErgaenzen"/);
  verbucheSeite(k3, { typ: 'stellen', nr: 1, niveau: 1, punkte: 2, max: 10 }, '2026-12-02');
  setzeThema(k3, 'stellen', 'warten');
  assert.match(themenHtml(k3), /Wackelt noch/);
  assert.match(auswahlHtml(2), /Reiter „Themen“/);
});
