// Themen aus den Lehrplänen anderer Länder in Klasse 4 (js/schule/weltweit.js): Die Antworten stimmen, jede Rechenart
// kommt vor, und jede Frage hat mehrere Formulierungen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPEN, baueSeite } from '../js/schule/klasse4.js';
import { TYPEN_WELT, komma } from '../js/schule/weltweit.js';
import { HILFEN_WELTWEIT } from '../js/schule/hilfen-weltweit.js';

const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const WELT = Object.keys(TYPEN_WELT);
const seiten = function* (typen = WELT, saaten = 80) {
  for (const typ of typen) for (let saat = 1; saat <= saaten; saat += 1) for (const n of [1, 2, 3]) yield baueSeite(typ, n, zufallMit(saat * 7 + n));
};
// Ein Ausdruck in deutscher Schreibweise als JavaScript: · → *, : → /, − → -.
const rechne = (t) => Function(`return (${t.replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-')});`)();
const alsZahl = (d) => Number(d.replace(',', '.'));

test('Die neuen Themen gehören zu Klasse 4 und stehen hinten im Buch', () => {
  for (const t of WELT) {
    assert.ok(TYPEN[t], t);
    assert.ok(TYPEN[t].buch > 98, `${t} steht vor den Hamburger Themen`);
    assert.ok(TYPEN[t].aus.length, `${t} nennt keine Vorläufer`);
  }
});

test('Jede Rechenart der neuen Themen kommt vor', () => {
  const arten = new Set();
  for (const s of seiten()) for (const a of s.aufgaben) for (const t of a.teile) arten.add(t.hilfe.art);
  for (const art of Object.keys(HILFEN_WELTWEIT)) assert.ok(arten.has(art), `${art} kommt nie vor`);
});

test('Die Antworten stimmen: Ausdrücke, Gleichungen, Dezimalzahlen, Brüche und Knobelaufgaben', () => {
  for (const s of seiten()) {
    for (const a of s.aufgaben) {
      for (const t of a.teile) {
        const w = t.hilfe;
        switch (w.art) {
          case 'reihenfolge': assert.equal(rechne(t.text.replace(' = ?', '')), t.antwort, t.text); assert.notEqual(w.links, t.antwort, `${t.text}: ohne Regel dasselbe`); break;
          case 'gleichung': { const [l, r] = w.glg.split(' = '); assert.equal(rechne(l.replace('x', `(${t.antwort})`)), Number(r), w.glg); break; }
          case 'vergleichKomma': { const [x, y] = t.text.split(' ? ').map(alsZahl); assert.equal(t.antwort, x < y ? '<' : x > y ? '>' : '=', t.text); break; }
          case 'groessteKomma': assert.equal(t.antwort, komma(Math.max(...w.l))); assert.equal(new Set(t.wahl).size, 3); break;
          case 'plusKomma': { const [x, , y] = t.text.split(' '); assert.ok(Math.abs(alsZahl(t.antwort) - rechne(`${alsZahl(x)} ${w.op} ${alsZahl(y)}`)) < 1e-9, t.text); break; }
          case 'bruchKomma': assert.equal(alsZahl(t.antwort), w.z / w.n); break;
          case 'bruchGleichwertig': assert.equal(t.antwort / (w.n * w.f), w.z / w.n); break;
          case 'bruchVergleichen': { const p = w.za / w.na, q = w.zb / w.nb; assert.equal(t.antwort, p < q ? '<' : p > q ? '>' : '='); break; }
          case 'huehnerKaninchen': assert.equal(2 * (w.k - t.antwort) + 4 * t.antwort, w.b); break;
          case 'summeUnterschied': assert.equal(t.antwort * 2 + w.u, w.s); break;
          case 'dreieckArt': { const [p, q, r] = [...w.l].sort((m, n) => m - n); assert.ok(p + q > r, `kein Dreieck: ${w.l}`); break; }
          case 'begegnung': assert.equal(t.antwort * (w.va + w.vb), w.s); break;
          default:
        }
        if (t.art === 'wahl') assert.ok(new Set(t.wahl).size === t.wahl.length, `doppelte Knöpfe: ${t.text}`);
      }
    }
  }
});

test('Jede Frage hat mehrere Formulierungen', () => {
  for (const typ of WELT) {
    // Je Aufgabe der Seite (an derselben Stelle) die Texte über viele Seiten, ohne Zahlen und Namen.
    const formen = new Map();
    for (const s of seiten([typ], 120)) {
      s.aufgaben.forEach((a, i) => {
        const text = `${a.titel} | ${a.teile.map((t) => t.text).join(' | ')}`.replace(/\d+/g, '#').replace(/Malia|Fiete|Ida|Kerem|Lotta|Yusuf|Pia|Emil|Jonte|Ben/g, 'K');
        if (!formen.has(i)) formen.set(i, new Set());
        formen.get(i).add(text);
      });
    }
    for (const [i, l] of formen) assert.ok(l.size >= 2, `${typ}, Aufgabe ${i + 1}: nur eine Formulierung`);
  }
});
