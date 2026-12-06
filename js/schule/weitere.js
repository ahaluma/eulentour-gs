// Weitere Themen der Klasse 3 nach dem Hamburger Bildungsplan (docs/schule.md#aufgabentypen): Geld mit Euro und
// Cent, Muster und Zuordnungen, Lage und Wege im Plan mit ebenen Figuren, Zufall mit „sicher, möglich, unmöglich“.
// Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle } from './bausteine.js';

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil', 'Jonte', 'Ben'];
const komma = (ct) => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')} €`;

// ---------- Geld: Euro und Cent

function geld(zufall, niveau) {
  const a = [];
  const e1 = ganz(zufall, 2, 9), c1 = ganz(zufall, 1, 19) * 5, n2 = ganz(zufall, 2, 9) * 100 + ganz(zufall, 1, 19) * 5;
  const u = [
    zahl(`${e1} € ${c1} ct = ? ct`, e1 * 100 + c1, null, { art: 'euroCent', e: e1, c: c1 }),
    zahl(`${n2} ct = ? € ${n2 % 100} ct`, Math.floor(n2 / 100), null, { art: 'centEuro', n: n2 }),
  ];
  if (niveau >= 2) { const k = ganz(zufall, 1, 9) * 100 + ganz(zufall, 1, 99); u.push(zahl(`${komma(k)} = ? ct`, k, null, { art: 'kommaCent', ct: k })); }
  else { const e = ganz(zufall, 2, 9); u.push(zahl(`${e} € = ? ct`, e * 100, null, { art: 'euroCent', e, c: 0 })); }
  a.push({ typ: 'geld', titel: '1 Euro hat 100 Cent. Rechne um.', teile: u });
  // Einkaufen: zwei oder drei Preise, die Summe in Euro und Cent.
  const k = mische(KINDER, zufall)[0];
  const preise = Array.from({ length: niveau >= 3 ? 3 : 2 }, () => ganz(zufall, 1, niveau >= 2 ? 6 : 4) * 100 + (niveau === 1 ? ganz(zufall, 0, 1) * 50 : ganz(zufall, 1, 19) * 5));
  const summe = preise.reduce((s, p) => s + p, 0), dinge = ['ein Buch', 'einen Füller', 'ein Spiel'].slice(0, preise.length);
  const zeige = (p) => (niveau >= 2 ? komma(p) : `${Math.floor(p / 100)} € ${p % 100} ct`);
  a.push({ typ: 'geld', titel: `${k} kauft ${dinge.map((d, i) => `${d} für ${zeige(preise[i])}`).join(' und ')}. Wie viel kostet alles zusammen?`, teile: [
    zahl('? €', Math.floor(summe / 100), '€', { art: 'geldSumme', preise, teil: 'euro' }),
    zahl('? ct', summe % 100, 'ct', { art: 'geldSumme', preise, teil: 'cent' }),
  ] });
  // Rückgeld vom nächsten Schein.
  const schein = summe < 500 ? 5 : summe < 1000 ? 10 : 20, rueck = schein * 100 - summe;
  a.push({ typ: 'geld', titel: `${k} bezahlt die ${zeige(summe)} mit einem ${schein}-Euro-Schein. Wie viel Rückgeld gibt es?`, teile: [
    zahl('? €', Math.floor(rueck / 100), '€', { art: 'geldRueck', schein, summe, teil: 'euro' }),
    zahl('? ct', rueck % 100, 'ct', { art: 'geldRueck', schein, summe, teil: 'cent' }),
  ] });
  // Gleich viel Geld mit Münzen.
  const m = aus(zufall, [[2, 50], [1, 20], [5, 50], [2, 10]]);
  a.push({ typ: 'geld', titel: 'Wie viele Münzen sind so viel wert?', teile: [
    zahl(`${m[0]} € in ${m[1]}-Cent-Münzen`, (m[0] * 100) / m[1], 'Münzen', { art: 'muenzen', euro: m[0], wert: m[1] }),
    zahl('1 € in 10-Cent-Münzen', 10, 'Münzen', { art: 'muenzen', euro: 1, wert: 10 }),
  ] });
  return a;
}

// ---------- Muster und Zuordnungen

// Eine Zahlenfolge mit Regel. ★ gleich große Schritte, ★★ wachsende Schritte, ★★★ zwei Regeln im Wechsel.
function folge(zufall, niveau, art) {
  const l = [];
  if (art === 'gleich') { const s = ganz(zufall, 3, 9) * aus(zufall, [1, 10]), a0 = ganz(zufall, 2, 30); for (let i = 0; i < 5; i += 1) l.push(a0 + i * s); return { l, regel: `immer + ${s}` }; }
  if (art === 'wachsend') { const a0 = ganz(zufall, 1, 20), d0 = ganz(zufall, 1, 4); let x = a0; for (let i = 0; i < 5; i += 1) { l.push(x); x += d0 + i; } return { l, regel: `+ ${d0}, + ${d0 + 1}, + ${d0 + 2}, … jeder Schritt 1 größer` }; }
  if (art === 'doppelt') { let x = ganz(zufall, 1, 6); for (let i = 0; i < 5; i += 1) { l.push(x); x *= 2; } return { l, regel: 'immer das Doppelte' }; }
  const p = ganz(zufall, 5, 12), q = ganz(zufall, 2, p - 1);
  let x = ganz(zufall, 10, 40);
  for (let i = 0; i < 6; i += 1) { l.push(x); x += i % 2 ? -q : p; }
  return { l, regel: `abwechselnd + ${p} und − ${q}` };
}

function muster(zufall, niveau) {
  const a = [];
  const arten = niveau === 1 ? ['gleich', 'gleich', 'doppelt'] : niveau === 2 ? ['gleich', 'wachsend', 'doppelt'] : ['wachsend', 'wechsel', 'doppelt'];
  a.push({ typ: 'muster', titel: 'Finde die Regel und setze die Folge fort.', teile: arten.map((art) => {
    const { l, regel } = folge(zufall, niveau, art), n = l.length - 1;
    return zahl(`${l.slice(0, n).join(', ')}, ?`, l[n], null, { art: 'folge', l: l.slice(0, n), regel });
  }) });
  // Zuordnung in einer Tabelle: ein Stück kostet je Euro, wie viel kosten mehrere?
  const ding = aus(zufall, [['Heft', 'Hefte'], ['Ball', 'Bälle'], ['Buch', 'Bücher']]), je = ganz(zufall, 2, 9);
  const mengen = niveau >= 3 ? [3, 6, 10] : [2, 5, 10];
  const gegeben = niveau >= 3 ? 3 : 1;
  const zeilen = [[`1 ${ding[0]}`, niveau >= 3 ? '' : `${je} €`], ...mengen.map((n) => [`${n} ${ding[1]}`, n === gegeben && niveau >= 3 ? `${n * je} €` : '?'])];
  if (niveau >= 3) zeilen.shift();
  a.push({ typ: 'muster', titel: niveau >= 3 ? `${gegeben} ${ding[1]} kosten ${gegeben * je} €. Jedes kostet gleich viel. Fülle die Tabelle.` : `1 ${ding[0]} kostet ${je} €. Fülle die Tabelle.`, bild: { art: 'tabelle', kopf: [ding[1], 'Preis'], zeilen }, teile: mengen.filter((n) => !(niveau >= 3 && n === gegeben)).map((n) => zahl(`${n} ${ding[1]}`, n * je, '€', { art: 'zuordnung', n, je, ding: ding[1], ...(niveau >= 3 ? { von: gegeben, preis: gegeben * je } : {}) })) });
  // Plättchenfiguren wachsen: Figur 1, 2, 3, … wie viele Plättchen hat Figur 6?
  const a0 = ganz(zufall, 1, 5), d = ganz(zufall, 2, niveau >= 2 ? 5 : 3), gesucht = niveau >= 2 ? aus(zufall, [6, 8, 10]) : 5;
  a.push({ typ: 'muster', titel: `Figur 1 hat ${a0} Plättchen, Figur 2 hat ${a0 + d}, Figur 3 hat ${a0 + 2 * d}. Jede Figur hat gleich viele mehr.`, teile: [
    zahl('Wie viele kommen jedes Mal dazu?', d, null, { art: 'figurSchritt', a: a0, d }),
    zahl(`Wie viele Plättchen hat Figur ${gesucht}?`, a0 + (gesucht - 1) * d, null, { art: 'figurFolge', a: a0, d, n: gesucht }),
  ] });
  return a;
}

// ---------- Lage und Wege im Plan, ebene Figuren

export const RICHTUNG = { rechts: [1, 0], links: [-1, 0], unten: [0, 1], oben: [0, -1] };
export const planFeld = (breite, x, y) => y * breite + x + 1;

// Ein Weg im Plan mit nummerierten Feldern, der im Plan bleibt.
export function weg(zufall, breite, hoehe, zuege) {
  for (let v = 0; v < 100; v += 1) {
    let x = ganz(zufall, 0, breite - 1), y = ganz(zufall, 0, hoehe - 1);
    const start = planFeld(breite, x, y), l = [];
    let ok = true;
    for (let i = 0; i < zuege; i += 1) {
      const r = aus(zufall, Object.keys(RICHTUNG).filter((k) => !l.length || RICHTUNG[k][0] !== -RICHTUNG[l.at(-1)[1]][0] || RICHTUNG[k][1] !== -RICHTUNG[l.at(-1)[1]][1]));
      const n = ganz(zufall, 1, 3), [dx, dy] = RICHTUNG[r];
      x += dx * n; y += dy * n;
      if (x < 0 || y < 0 || x >= breite || y >= hoehe) { ok = false; break; }
      l.push([n, r]);
    }
    if (ok) return { start, zuege: l, ziel: planFeld(breite, x, y) };
  }
  return { start: 1, zuege: [[2, 'rechts']], ziel: 3 };
}

const FIGUREN = [['Dreieck', 3, 0], ['Quadrat', 4, 4], ['Rechteck', 4, 4], ['Sechseck', 6, 0], ['Raute', 4, 0]];

function lage(zufall, niveau) {
  const a = [], breite = 5, hoehe = 4;
  const w = [1, 2].map(() => weg(zufall, breite, hoehe, niveau + (niveau >= 3 ? 0 : 0)));
  const text = ({ zuege }) => zuege.map(([n, r]) => `${n} nach ${r}`).join(', dann ');
  a.push({ typ: 'lage', titel: 'Im Plan hat jedes Feld eine Zahl. Geh den Weg. Auf welchem Feld landest du?', bild: { art: 'plan', breite, hoehe }, untereinander: true, teile: w.map((x) => zahl(`Start auf ${x.start}: ${text(x)}.`, x.ziel, null, { art: 'planWeg', breite, ...x })) });
  // Nachbarfelder.
  const x0 = ganz(zufall, 1, breite - 2), y0 = ganz(zufall, 1, hoehe - 2), f = planFeld(breite, x0, y0);
  const frage = niveau === 1 ? ['rechts', 'unten'] : ['oben', 'links', 'unten'];
  a.push({ typ: 'lage', titel: `Welches Feld liegt direkt neben Feld ${f}?`, bild: { art: 'plan', breite, hoehe }, teile: frage.map((r) => zahl(`${r === 'oben' ? 'darüber' : r === 'unten' ? 'darunter' : r === 'rechts' ? 'rechts' : 'links'}`, planFeld(breite, x0 + RICHTUNG[r][0], y0 + RICHTUNG[r][1]), null, { art: 'planNachbar', breite, feld: f, richtung: r })) });
  // Ebene Figuren: Ecken, Seiten, rechte Winkel.
  const fig = mische(FIGUREN, zufall).slice(0, niveau >= 2 ? 2 : 1);
  for (const [name, ecken, rechte] of fig) {
    const t = [zahl('Wie viele Ecken?', ecken, null, { art: 'ecken', name, was: 'Ecken', zahl: ecken }), zahl('Wie viele Seiten?', ecken, null, { art: 'ecken', name, was: 'Seiten', zahl: ecken })];
    if (niveau >= 2) t.push(zahl('Wie viele rechte Winkel?', rechte, null, { art: 'ecken', name, was: 'rechte Winkel', zahl: rechte }));
    a.push({ typ: 'lage', titel: `Das ist ein ${name}.`, bild: { art: 'form', name }, teile: t });
  }
  return a;
}

// ---------- Zufall: sicher, möglich, unmöglich

export const CHANCE = ['sicher', 'möglich', 'unmöglich'];
export const FARBEN = [['rot', 'rote', '#d64545'], ['blau', 'blaue', '#3b7dd8'], ['gelb', 'gelbe', '#f2c230'], ['grün', 'grüne', '#4caf50']];

function zufallTyp(zufall, niveau) {
  const a = [];
  // Ein Sack mit zwei Farben, eine dritte fehlt.
  const [f1, f2, f3] = mische(FARBEN, zufall), n1 = ganz(zufall, 2, 6), n2 = niveau === 1 ? 0 : ganz(zufall, 1, 5);
  const im = [[f1, n1], ...(n2 ? [[f2, n2]] : [])];
  const satz = (f) => `Du ziehst eine ${f[1]} Kugel.`;
  const chance = (f) => { const n = im.find(([g]) => g === f)?.[1] ?? 0; return n === 0 ? 'unmöglich' : n === n1 + n2 ? 'sicher' : 'möglich'; };
  const teile = [f1, f3, ...(n2 ? [f2] : [])].map((f) => waehle(satz(f), CHANCE, chance(f), { art: 'chance', farbe: f[1], anzahl: im.find(([g]) => g === f)?.[1] ?? 0, gesamt: n1 + n2 }));
  a.push({ typ: 'zufall', titel: `Im Sack liegen ${im.map(([f, n]) => `${n} ${f[1]}`).join(' und ')} Kugeln. Du ziehst eine, ohne hinzusehen.`, bild: { art: 'kugeln', farben: im.map(([f, n]) => [f[2], n]) }, teile: mische(teile, zufall) });
  // Ein Würfel mit 1 bis 6.
  const ereignisse = mische([
    ['Du würfelst eine 7.', 'unmöglich', 'gibt es nicht'],
    ['Du würfelst eine Zahl kleiner als 7.', 'sicher', 'sind alle'],
    [`Du würfelst eine ${ganz(zufall, 1, 6)}.`, 'möglich', 'ist eine von sechs'],
    ['Du würfelst eine gerade Zahl.', 'möglich', 'sind 2, 4 und 6'],
    ['Du würfelst eine 0.', 'unmöglich', 'gibt es nicht'],
  ], zufall).slice(0, 3);
  a.push({ typ: 'zufall', titel: 'Ein Spielwürfel hat die Augen 1 bis 6.', teile: ereignisse.map(([t, r, warum]) => waehle(t, CHANCE, r, { art: 'wuerfelChance', satz: t, warum })) });
  if (niveau >= 2) {
    // Was ist wahrscheinlicher?
    const r = ganz(zufall, 1, 7), b = aus(zufall, [r, ganz(zufall, 1, 7)]);
    const antw = r > b ? 'rot' : b > r ? 'blau' : 'gleich';
    a.push({ typ: 'zufall', titel: `Im Sack liegen ${r} rote und ${b} blaue Kugeln.`, bild: { art: 'kugeln', farben: [['#d64545', r], ['#3b7dd8', b]] }, teile: [waehle('Welche Farbe ziehst du eher?', ['rot', 'blau', 'gleich'], antw, { art: 'eher', rot: r, blau: b })] });
  }
  if (niveau >= 3) {
    // Wie viele Kugeln muss man dazulegen, damit es sicher wird? Alle anderen müssen raus.
    a.push({ typ: 'zufall', titel: `Im Sack liegen ${n1} ${f1[1]} und ${n2 || 2} ${f2[1]} Kugeln.`, teile: [zahl(`Wie viele Kugeln musst du herausnehmen, damit du sicher eine ${f1[1]} ziehst?`, n2 || 2, null, { art: 'sicherMachen', farbe: f1[1], andere: n2 || 2, farbeAndere: f2[1] })] });
  }
  return a;
}

export const WEITERE_BAUER = { geld, muster, lage, zufall: zufallTyp };
