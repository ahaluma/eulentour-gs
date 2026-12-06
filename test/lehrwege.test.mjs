// Rechenwege aus anderen Ländern (js/schule/lehrwege.js): Die Wege rechnen richtig, die Bilder sind gültig, und jede
// Frage hat mehrere Formulierungen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { klasseVon } from '../js/schule/klassen.js';
import { TYPEN_WEGE1, TYPEN_WEGE3, TYPEN_WEGE4, erweiternSpalten } from '../js/schule/lehrwege.js';
import { HILFEN_LEHRWEGE } from '../js/schule/hilfen-lehrwege.js';
import { hilfeBild } from '../js/schule/hilfbilder.js';

const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const WEGE = [[1, TYPEN_WEGE1], [3, TYPEN_WEGE3], [4, TYPEN_WEGE4]].flatMap(([k, T]) => Object.keys(T).map((t) => [k, t]));
function* seiten(liste = WEGE, saaten = 80) {
  for (const [k, typ] of liste) for (let saat = 1; saat <= saaten; saat += 1) for (const n of [1, 2, 3]) yield klasseVon({ klasse: k }).baueSeite(typ, n, zufallMit(saat * 13 + n));
}

test('Jede Klasse kennt ihre Rechenwege, und jede Rechenart kommt vor', () => {
  for (const [k, t] of WEGE) assert.ok(klasseVon({ klasse: k }).TYPEN[t], `Klasse ${k}: ${t}`);
  const arten = new Set();
  for (const s of seiten()) for (const a of s.aufgaben) for (const t of a.teile) arten.add(t.hilfe.art);
  for (const art of Object.keys(HILFEN_LEHRWEGE)) assert.ok(arten.has(art), `${art} kommt nie vor`);
});

test('Ergänzen und Erweitern geben dasselbe Ergebnis wie bei uns, auch über die Null', () => {
  for (const [x, y] of [[652, 287], [503, 384], [837, 498], [1000, 1]]) {
    const ziffern = erweiternSpalten(x, y).map((s) => s.ziffer).reverse().join('');
    assert.equal(Number(ziffern), x - y, `${x} − ${y}`);
  }
  for (const s of seiten([[3, 'minusErgaenzen']])) for (const a of s.aufgaben) {
    const [x, y] = a.bild.zahlen, sp = erweiternSpalten(x, y);
    assert.ok(sp.some((p) => p.oben >= 10), `${x} − ${y}: ohne Erweitern ist der Weg derselbe wie bei uns`);
  }
});

test('Die Uhrzeiten anderer Länder heißen bei uns richtig: halb nach drei ist halb vier', () => {
  for (const s of seiten([[3, 'uhrWorte']])) for (const a of s.aufgaben) {
    const [min, wort] = a.teile, { h, m } = min.hilfe;
    assert.equal(min.antwort, m);
    assert.ok(wort.wahl.includes(wort.antwort) && new Set(wort.wahl).size === wort.wahl.length, a.titel);
    if (m === 30) assert.match(wort.antwort, /^halb /);
    if (/halb nach|Uhr halb|dreißig|Uhr 30/.test(a.titel)) assert.equal(m, 30, a.titel);
    if (/weniger ein Viertel|ohne ein Viertel|dreiviertel/.test(a.titel)) assert.equal(m, 45, a.titel);
    assert.ok(h >= 1 && h <= 11);
  }
});

test('Division im Winkel und unter dem Haken: das Ergebnis stimmt, der Rest auch', () => {
  for (const s of seiten([[4, 'teilenWege']])) for (const a of s.aufgaben) for (const t of a.teile) {
    const w = t.hilfe;
    if (w.art === 'teilenWeg') assert.equal(t.antwort, Math.floor(w.n / w.d));
    if (w.art === 'restFrankreich' || w.art === 'restPunkte') assert.equal(t.antwort, w.n - w.d * w.q);
    if (w.art === 'quotientFrankreich') assert.equal(t.antwort * w.d + w.r, w.n);
  }
});

test('Die Bilder sind gültiges SVG und verraten das Ergebnis nicht', () => {
  for (const b of [{ art: 'teilenWinkel', n: 864, d: 4 }, { art: 'teilenHaken', n: 13558, d: 8 }, { art: 'malUntereinander', x: 243, y: 34 }]) {
    const svg = hilfeBild(b);
    assert.match(svg, /^<svg[^>]*viewBox="0 0 [\d.]+ [\d.]+"/, b.art);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, b.art);
    assert.match(svg, />\?</, b.art);
  }
  assert.doesNotMatch(hilfeBild({ art: 'teilenWinkel', n: 864, d: 4 }), />216</);
  // Der Zehner-Weg streicht in der ersten Reihe: 13 − 8 streicht Plättchen 3 bis 10.
  const feld = hilfeBild({ art: 'zwanzig', n: 13, weg: 8, wegAb: 2 });
  assert.equal((feld.match(/<path d="M/g) ?? []).length, 8);
});

test('Jede Frage hat mehrere Formulierungen', () => {
  for (const [k, typ] of WEGE) {
    const formen = new Map();
    for (const s of seiten([[k, typ]], 120)) {
      s.aufgaben.forEach((a, i) => {
        const text = `${a.titel} | ${a.teile.map((t) => t.text).join(' | ')}`.replace(/\d+/g, '#').replace(/zwölf|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf/g, 'S');
        if (!formen.has(i)) formen.set(i, new Set());
        formen.get(i).add(text);
      });
    }
    for (const [i, l] of formen) assert.ok(l.size >= 2, `${typ}, Aufgabe ${i + 1}: nur eine Formulierung`);
  }
});
