// Klasse 1 (docs/schule.md#klasse-1), am Hamburger Bildungsplan Mathematik Grundschule ausgerichtet: Zählen und
// Zahlen bis 20, Zerlegen, Plus und Minus bis 10 und bis 20, Zahlenstrahl, Formen, Muster, Geld, volle Stunden,
// Rechengeschichten, Lage und Spiegeln, Daten und Zufall. Kinder in Klasse 1 lesen noch nicht sicher: Frau Eule liest jede Aufgabe vor
// (js/schule/vorlesen.js), die Sätze sind kurz, viele Aufgaben haben ein Bild (Zwanzigerfeld), eine Seite hat
// höchstens vier Aufgaben. Dieselbe Form wie js/schule/aufgaben.js. Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle, ohneDoppelte } from './bausteine.js';
import { VERGLEICH } from './einfach.js';
import { RICHTUNG, planFeld, weg, CHANCE, FARBEN } from './weitere.js';
import { halbeFigur } from './raum.js';
import { strich } from './klasse2.js';
import { TYPEN_WEGE1, BAUER_WEGE1 } from './lehrwege.js';

export const maxNiveau = () => 3;

export const TYPEN = {
  zaehlen20: { name: 'Zählen bis 20', buch: 4, start: 1, braucht: [] },
  vergleichen1: { name: 'Größer, kleiner, gleich', buch: 8, start: 1, braucht: [] },
  zerlegen: { name: 'Zahlen zerlegen', buch: 12, start: 1, braucht: [] },
  plus10: { name: 'Plus und Minus bis 10', buch: 16, start: 1, braucht: [] },
  plus20: { name: 'Plus und Minus bis 20', buch: 20, start: 1, braucht: ['plus10', 'zerlegen'] },
  strahl20: { name: 'Zahlenstrahl bis 20', buch: 24, start: 1, braucht: ['zaehlen20'] },
  formen1: { name: 'Formen', buch: 28, start: 1, braucht: [] },
  muster1: { name: 'Muster und Reihen', buch: 32, start: 1, braucht: ['zaehlen20'] },
  geld1: { name: 'Geld bis 20', buch: 36, start: 1, braucht: ['plus10'] },
  uhr1: { name: 'Volle Stunden', buch: 40, start: 1, braucht: [] },
  geschichten1: { name: 'Rechengeschichten', buch: 44, start: 1, braucht: ['plus10'] },
  lage1: { name: 'Lage und Spiegeln', buch: 48, start: 1, braucht: [] },
  daten1: { name: 'Daten und Zufall', buch: 52, start: 1, braucht: [] },
  // Rechenwege anderer Länder für Aufgaben dieser Klasse (js/schule/lehrwege.js).
  ...TYPEN_WEGE1,
};
export const TYP_IDS = Object.keys(TYPEN);

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil'];
const bis = (niveau) => (niveau === 1 ? 10 : 20);
const zeichen = (x, y) => (x < y ? '<' : x > y ? '>' : '=');

// ---------- Zählen bis 20

function zaehlen20(zufall, niveau) {
  const a = [];
  const n = ganz(zufall, niveau === 1 ? 3 : 8, bis(niveau));
  a.push({ typ: 'zaehlen20', titel: 'Wie viele blaue Plättchen sind es?', bild: { art: 'zwanzig', n, zehn: n <= 10 }, teile: [zahl('Plättchen:', n, null, { art: 'zaehlenPunkte', n })] });
  const v = ganz(zufall, 2, bis(niveau) - 1);
  a.push({ typ: 'zaehlen20', titel: 'Welche Zahl kommt davor, welche danach?', teile: [
    zahl(`vor ${v}`, v - 1, null, { art: 'vor', n: v }),
    zahl(`nach ${v}`, v + 1, null, { art: 'nach', n: v }),
  ] });
  if (niveau >= 2) {
    const e = ganz(zufall, 0, 9);
    a.push({ typ: 'zaehlen20', titel: 'Z ist ein Zehner, E sind Einer. Welche Zahl ist es?', bild: { art: 'zwanzig', n: 10 + e }, teile: [zahl(`1Z ${e}E`, 10 + e, null, { art: 'zehnerEiner', z: 1, e })] });
  }
  if (niveau === 3) {
    const r = ganz(zufall, 12, 20);
    a.push({ typ: 'zaehlen20', titel: 'Zähle rückwärts.', teile: [zahl(`${r}, ${r - 1}, ${r - 2}, ?`, r - 3, null, { art: 'reihe', a: r - 2, d: -1 })] });
  }
  return a;
}

// ---------- Größer, kleiner, gleich

function vergleichen1(zufall, niveau) {
  const a = [];
  const x = ganz(zufall, 1, 9), y = ganz(zufall, 1, 9);
  a.push({ typ: 'vergleichen1', titel: 'Oben sind blaue, unten rote Plättchen. Sind es mehr blaue?', bild: { art: 'zwanzig', n: x, reihe2: y }, teile: [
    waehle(`${x} blaue ? ${y} rote`, VERGLEICH, zeichen(x, y), { art: 'vergleich1', x, y }),
  ] });
  const v = [0, 1, 2].map((i) => {
    const p = ganz(zufall, 0, bis(niveau)), q = i === 2 ? p : ganz(zufall, 0, bis(niveau));
    return waehle(`${p} ? ${q}`, VERGLEICH, zeichen(p, q), { art: 'vergleich1', x: p, y: q });
  });
  a.push({ typ: 'vergleichen1', titel: 'Vergleiche. Tippe <, > oder =.', teile: mische(v, zufall) });
  if (niveau >= 2) {
    const l = mische([...new Set([0, 1, 2, 3].map(() => ganz(zufall, 1, bis(niveau))))], zufall);
    if (l.length >= 3) a.push({ typ: 'vergleichen1', titel: `Die Zahlen ${l.join(', ')}.`, teile: [
      zahl('Welche ist am größten?', Math.max(...l), null, { art: 'groesste1', zahlen: l, gross: true }),
      zahl('Welche ist am kleinsten?', Math.min(...l), null, { art: 'groesste1', zahlen: l, gross: false }),
    ] });
  }
  return a;
}

// ---------- Zahlen zerlegen

function zerlegen(zufall, niveau) {
  const a = [];
  const n = ganz(zufall, 4, 10), b = ganz(zufall, 1, n - 1);
  a.push({ typ: 'zerlegen', titel: `${n} Plättchen: ${b} sind blau. Wie viele sind rot?`, bild: { art: 'zwanzig', n: b, m: n - b, zehn: true }, teile: [zahl(`${n} = ${b} + ?`, n - b, null, { art: 'zerlegen1', n, a: b })] });
  const z = [0, 1, 2].map(() => { const m = niveau === 1 ? ganz(zufall, 3, 7) : ganz(zufall, 5, 10), c = ganz(zufall, 0, m); return zahl(`${m} = ${c} + ?`, m - c, null, { art: 'zerlegen1', n: m, a: c }); });
  a.push({ typ: 'zerlegen', titel: 'Zerlege.', teile: z });
  a.push({ typ: 'zerlegen', titel: 'Zusammen sind es 10.', teile: [0, 1].map(() => { const x = ganz(zufall, 1, 9); return zahl(`${x} + ? = 10`, 10 - x, null, { art: 'zehnerFreund', x }); }) });
  if (niveau === 3) { const x = ganz(zufall, 11, 19); a.push({ typ: 'zerlegen', titel: 'Bis zur 20.', teile: [zahl(`${x} + ? = 20`, 20 - x, null, { art: 'zerlegen1', n: 20, a: x })] }); }
  return a;
}

// ---------- Plus und Minus bis 10

function plus10(zufall, niveau) {
  const a = [];
  const x = ganz(zufall, 2, 6), y = ganz(zufall, 1, 10 - x);
  a.push({ typ: 'plus10', titel: `${x} blaue Plättchen, ${y} rote kommen dazu.`, bild: { art: 'zwanzig', n: x, m: y, zehn: true }, teile: [zahl(`${x} + ${y}`, x + y, null, { art: 'plus1', x, y })] });
  const p = ganz(zufall, 4, 10), q = ganz(zufall, 1, p - 1);
  a.push({ typ: 'plus10', titel: `${p} Plättchen, ${q} gehen weg.`, bild: { art: 'zwanzig', n: p, weg: q, zehn: true }, teile: [zahl(`${p} − ${q}`, p - q, null, { art: 'minus1', x: p, y: q })] });
  const r = [0, 1, 2, 3].map((i) => {
    if (i % 2 === 0) { const u = ganz(zufall, 0, 9), v = ganz(zufall, 0, 10 - u); return zahl(`${u} + ${v}`, u + v, null, { art: 'plus1', x: u, y: v }); }
    const u = ganz(zufall, 1, 10), v = ganz(zufall, 0, u); return zahl(`${u} − ${v}`, u - v, null, { art: 'minus1', x: u, y: v });
  });
  a.push({ typ: 'plus10', titel: 'Rechne.', teile: r });
  if (niveau >= 2) {
    const u = ganz(zufall, 1, 8), v = ganz(zufall, 1, 9 - u);
    a.push({ typ: 'plus10', titel: 'Welche Zahl fehlt?', teile: [
      zahl(`${u} + ? = ${u + v}`, v, null, { art: 'platzPlus1', x: u, s: u + v }),
      ...(niveau === 3 ? [zahl(`? − ${v} = ${u}`, u + v, null, { art: 'umkehrMinus', d: v, r: u })] : []),
    ] });
  }
  return a;
}

// ---------- Plus und Minus bis 20

function plus20(zufall, niveau) {
  const a = [];
  // ★ wie bis 10, nur mit einem Zehner davor (13 + 4, 18 − 5).
  const analog = [0, 1, 2].map((i) => {
    const e = ganz(zufall, 1, 8), d = ganz(zufall, 1, 9 - e);
    return i === 1 ? zahl(`${10 + e + d} − ${d}`, 10 + e, null, { art: 'minus1', x: 10 + e + d, y: d, analog: true }) : zahl(`${10 + e} + ${d}`, 10 + e + d, null, { art: 'plus1', x: 10 + e, y: d, analog: true });
  });
  a.push({ typ: 'plus20', titel: 'Rechne. Die kleine Aufgabe hilft.', teile: analog });
  // ★★ verdoppeln und fast verdoppeln.
  const v = ganz(zufall, 2, niveau === 1 ? 5 : 9);
  a.push({ typ: 'plus20', titel: 'Das Doppelte.', teile: [
    zahl(`${v} + ${v}`, 2 * v, null, { art: 'doppelt1', n: v }),
    ...(niveau >= 2 ? [zahl(`${v} + ${v + 1}`, 2 * v + 1, null, { art: 'fastDoppelt', n: v })] : []),
  ] });
  // ★★★ über die 10: erst bis 10, dann weiter.
  if (niveau >= 2) {
    const x = ganz(zufall, 6, 9), y = ganz(zufall, 11 - x, 9);
    a.push({ typ: 'plus20', titel: `Rechne über die 10. ${x} blaue, ${y} rote.`, bild: { art: 'zwanzig', n: x, m: y }, teile: [zahl(`${x} + ${y}`, x + y, null, { art: 'ueber10', x, y })] });
  }
  if (niveau === 3) {
    const t = [0, 1, 2].map((i) => {
      const x = ganz(zufall, 11, 17), y = ganz(zufall, x - 9, 9);
      if (i === 1) return zahl(`${x} − ${y}`, x - y, null, { art: 'unter10', x, y });
      const p = ganz(zufall, 5, 9), q = ganz(zufall, 11 - p, 9);
      return zahl(`${p} + ${q}`, p + q, null, { art: 'ueber10', x: p, y: q });
    });
    a.push({ typ: 'plus20', titel: 'Rechne.', teile: t });
  }
  return a;
}

// ---------- Zahlenstrahl bis 20

function strahl20(zufall, niveau) {
  const striche = niveau === 1 ? 10 : 20, beschriftet = niveau === 3 ? [5, 10, 15] : [0, 5, 10, 15, 20].filter((i) => i <= striche);
  const frei = mische([...Array(striche + 1).keys()].filter((i) => !beschriftet.includes(i) && (niveau === 3 || i !== 0)), zufall).slice(0, niveau === 1 ? 2 : 3).sort((x, y) => x - y);
  const namen = ['A', 'B', 'C'], b = beschriftet.map((i) => [i, i]);
  const a = [{ typ: 'strahl20', titel: 'Welche Zahl zeigt der Pfeil?', bild: { art: 'strahl', start: 0, schritt: 1, striche, beschriftet: b, pfeile: frei.map((i, k) => [i, namen[k]]) },
    teile: frei.map((i, k) => zahl(`Pfeil ${namen[k]}`, i, null, { art: 'pfeil', start: 0, schritt: 1, i, beschriftet: b, name: namen[k] })) }];
  const d = niveau === 3 ? 2 : 1, n = ganz(zufall, 2 * d + 1, (niveau === 1 ? 10 : 20) - 2 * d), sprung = d === 1 ? 'zwei Schritte' : 'zwei Zweiersprünge';
  a.push({ typ: 'strahl20', titel: `Du stehst auf der ${n}.`, teile: [
    zahl(`${sprung} nach vorn`, n + 2 * d, null, { art: 'springen', n, d, k: 2 }),
    zahl(`${sprung} zurück`, n - 2 * d, null, { art: 'springen', n, d: -d, k: 2 }),
  ] });
  return a;
}

// ---------- Formen

const FORMEN1 = [['Dreieck', 3], ['Quadrat', 4], ['Rechteck', 4], ['Kreis', 0]];

function formen1(zufall, niveau) {
  const a = [];
  const l = mische(FORMEN1, zufall);
  a.push({ typ: 'formen1', titel: 'Wie heißt die Form?', bild: { art: 'form', name: l[0][0] }, teile: [waehle('Das ist ein', FORMEN1.map((f) => f[0]), l[0][0], { art: 'formName', name: l[0][0] })] });
  const [name, ecken] = l.find((f) => f[1] > 0);
  a.push({ typ: 'formen1', titel: `Das ist ein ${name}.`, bild: { art: 'form', name }, teile: [zahl('Wie viele Ecken?', ecken, null, { art: 'ecken', name, was: 'Ecken', zahl: ecken })] });
  if (niveau >= 2) {
    const frage = mische([['Welche Form hat keine Ecke?', 'Kreis'], ['Welche Form hat 3 Ecken?', 'Dreieck'], ...(niveau === 3 ? [['Welche Form hat 4 gleich lange Seiten?', 'Quadrat']] : [])], zufall);
    a.push({ typ: 'formen1', titel: 'Tippe die richtige Form.', teile: frage.map(([t, r]) => waehle(t, ['Dreieck', 'Quadrat', 'Kreis'], r, { art: 'formWahl', frage: t })) });
  }
  return a;
}

// ---------- Muster und Reihen

function muster1(zufall, niveau) {
  const a = [];
  const d = niveau === 1 ? 1 : aus(zufall, [2, 2, 5]), s = ganz(zufall, 0, niveau === 1 ? 5 : 4);
  a.push({ typ: 'muster1', titel: 'Wie geht es weiter?', teile: [zahl(`${s}, ${s + d}, ${s + 2 * d}, ?`, s + 3 * d, null, { art: 'reihe', a: s + 2 * d, d })] });
  const r = ganz(zufall, niveau === 1 ? 6 : 12, niveau === 1 ? 10 : 20), e = niveau === 3 ? 2 : 1;
  a.push({ typ: 'muster1', titel: 'Wie geht es weiter?', teile: [zahl(`${r}, ${r - e}, ${r - 2 * e}, ?`, r - 3 * e, null, { art: 'reihe', a: r - 2 * e, d: -e })] });
  // Plättchenmuster: Jede Reihe hat eins mehr.
  const p = ganz(zufall, 1, 3);
  a.push({ typ: 'muster1', titel: `Reihe 1 hat ${p} Plättchen, Reihe 2 hat ${p + 1}, Reihe 3 hat ${p + 2}.`, teile: [zahl('Wie viele hat Reihe 4?', p + 3, null, { art: 'reihe', a: p + 2, d: 1 })] });
  return a;
}

// ---------- Geld bis 20

function geld1(zufall, niveau) {
  const a = [];
  const m = mische(niveau === 1 ? [1, 2, 5] : [1, 2, 5, 10], zufall).slice(0, niveau === 1 ? 2 : 3).sort((x, y) => y - x);
  a.push({ typ: 'geld1', titel: `Im Geldbeutel: ${m.map((x) => `${x} ct`).join(', ')}.`, teile: [zahl('Wie viel Cent sind es?', m.reduce((s, x) => s + x, 0), 'ct', { art: 'muenzSumme', muenzen: m })] });
  const preis = ganz(zufall, 2, niveau === 1 ? 9 : 19), hat = niveau === 1 ? 10 : 20;
  a.push({ typ: 'geld1', titel: `${aus(zufall, KINDER)} hat ${hat} €. Ein Buch kostet ${preis} €.`, teile: [zahl('Wie viel Euro bleiben?', hat - preis, '€', { art: 'sach1', op: '−', a: hat, b: preis, wort: 'weg' })] });
  if (niveau >= 2) {
    const s = [ganz(zufall, 2, 9), ganz(zufall, 2, 9)];
    a.push({ typ: 'geld1', titel: `Ein Ball kostet ${s[0]} €, ein Seil ${s[1]} €.`, teile: [zahl('Wie viel kostet beides?', s[0] + s[1], '€', { art: 'sach1', op: '+', a: s[0], b: s[1], wort: 'dazu' })] });
  }
  return a;
}

// ---------- Volle Stunden

function uhr1(zufall, niveau) {
  const a = [];
  for (let i = 0; i < (niveau === 1 ? 2 : 1); i += 1) {
    const h = ganz(zufall, 1, 12);
    a.push({ typ: 'uhr1', titel: 'Wie spät ist es? Der kleine Zeiger zeigt die Stunde.', bild: { art: 'uhr', h, m: 0 }, teile: [zahl('Es ist', h, 'Uhr', { art: 'uhrStunde', h, m: 0 })] });
  }
  if (niveau >= 2) {
    const h = ganz(zufall, 1, 11);
    a.push({ typ: 'uhr1', titel: 'So spät ist es jetzt.', bild: { art: 'uhr', h, m: 0 }, teile: [zahl('Eine Stunde später ist es', h + 1, 'Uhr', { art: 'stundenDazu', von: h, d: 1 })] });
  }
  const von = ganz(zufall, 7, 10), d = ganz(zufall, 1, niveau === 3 ? 4 : 2);
  a.push({ typ: 'uhr1', titel: `Die Schule beginnt um ${von} Uhr. ${d === 1 ? 'Eine Stunde' : `${d} Stunden`} später ist Pause.`, teile: [zahl('Um wie viel Uhr ist Pause?', von + d, 'Uhr', { art: 'stundenDazu', von, d })] });
  return a;
}

// ---------- Rechengeschichten

function geschichten1(zufall, niveau) {
  const k = mische(KINDER, zufall), a = [];
  const x = ganz(zufall, 2, 8), y = ganz(zufall, 1, bis(niveau) - x);
  a.push({ typ: 'geschichten1', titel: `${k[0]} hat ${x} Murmeln. ${k[1]} schenkt ${y} dazu.`, bild: { art: 'zwanzig', n: x, m: y, zehn: x + y <= 10 }, teile: [zahl(`Wie viele hat ${k[0]} jetzt?`, x + y, null, { art: 'sach1', op: '+', a: x, b: y, wort: 'dazu' })] });
  const p = ganz(zufall, 5, bis(niveau)), q = ganz(zufall, 1, p - 1);
  a.push({ typ: 'geschichten1', titel: `Auf dem Baum sitzen ${p} Vögel. ${q} fliegen weg.`, bild: { art: 'zwanzig', n: p, weg: q, zehn: p <= 10 }, teile: [zahl('Wie viele sitzen noch da?', p - q, null, { art: 'sach1', op: '−', a: p, b: q, wort: 'weg' })] });
  if (niveau >= 2) {
    const r = ganz(zufall, 2, 4), j = ganz(zufall, 2, niveau === 3 ? 5 : 3);
    a.push({ typ: 'geschichten1', titel: `${r} Kinder haben je ${j} Äpfel.`, bild: { art: 'punkte', reihen: r, spalten: j }, teile: [zahl('Wie viele Äpfel sind es?', r * j, null, { art: 'reihenPlus', r, j })] });
  }
  return a;
}

// ---------- Lage und Spiegeln

// Links, rechts, oben, unten im Plan mit Zahlen (die Zahl des Feldes ist die Antwort), ★★★ ein Weg mit einem Zug,
// dazu eine Figur am Spiegel: Wie viele Kästchen sind es mit dem Spiegelbild, ★★ in welcher Spalte liegt es?
const WO = { rechts: 'rechts daneben', links: 'links daneben', oben: 'darüber', unten: 'darunter' };

function lage1(zufall, niveau) {
  const a = [], breite = 4, hoehe = 4;
  const x0 = ganz(zufall, 1, 2), y0 = ganz(zufall, 1, 2), f = planFeld(breite, x0, y0);
  const richtungen = niveau === 1 ? mische(['rechts', 'links'], zufall) : mische(Object.keys(WO), zufall).slice(0, 3);
  a.push({ typ: 'lage1', titel: `Jedes Feld hat eine Zahl. Was steht neben der ${f}?`, bild: { art: 'plan', breite, hoehe, start: f }, teile: richtungen.map((r) => zahl(WO[r], planFeld(breite, x0 + RICHTUNG[r][0], y0 + RICHTUNG[r][1]), null, { art: 'lageNachbar', breite, feld: f, richtung: r })) });
  if (niveau >= 3) {
    const w = weg(zufall, breite, hoehe, 1), [[n, r]] = w.zuege;
    a.push({ typ: 'lage1', titel: `Du stehst auf der ${w.start}.`, bild: { art: 'plan', breite, hoehe, start: w.start }, teile: [zahl(`Geh ${n} nach ${r}. Wo bist du?`, w.ziel, null, { art: 'planWeg', breite, ...w })] });
  }
  const achse = 3, halb = halbeFigur(zufall, achse, 3, niveau + 1), links = Math.min(...halb.map(([x]) => x));
  a.push({ typ: 'lage1', titel: 'Die rote Linie ist ein Spiegel. Denk dir das Spiegelbild dazu.', bild: { art: 'gitter', breite: 6, hoehe: 3, felder: halb, achse }, teile: [
    zahl('Wie viele Kästchen sind es dann?', 2 * halb.length, null, { art: 'spiegelKaestchen', n: halb.length }),
    ...(niveau >= 2 ? [zahl('Das Kästchen ganz links: In welcher Spalte ist sein Spiegelbild?', 2 * achse - links, null, { art: 'spiegelSpalte', x: links + 1, achse })] : []),
  ] });
  return a;
}

// ---------- Daten und Zufall

// Strichliste und Säulen lesen, ★★ zusammen und wie viele mehr; Kugeln im Sack: sicher, möglich, unmöglich (★ nur eine
// Farbe im Sack, ★★ zwei), ★★★ welche Farbe eher.
function daten1(zufall, niveau) {
  const a = [];
  const obst = mische(['Äpfel', 'Bananen', 'Birnen', 'Kirschen'], zufall).slice(0, 3), n = obst.map(() => ganz(zufall, 1, niveau === 1 ? 5 : 6));
  a.push({ typ: 'daten1', titel: 'Welches Obst mögen die Kinder? Ein Strich ist ein Kind.', bild: { art: 'tabelle', kopf: ['Obst', 'Striche'], zeilen: obst.map((o, i) => [o, strich(n[i])]) }, teile: [
    zahl(`Wie viele mögen ${obst[0]}?`, n[0], null, { art: 'strichliste', n: n[0], tier: obst[0] }),
    ...(niveau >= 2 ? [zahl('Wie viele Kinder sind es zusammen?', n.reduce((x, y) => x + y, 0), null, { art: 'summeDaten', werte: n, namen: obst })] : []),
  ] });
  const farben = ['Rot', 'Blau', 'Gelb'], w = farben.map(() => ganz(zufall, 1, 8));
  const [i1, i2] = [0, 1, 2].sort((p, q) => w[q] - w[p]);
  a.push({ typ: 'daten1', titel: 'So viele Kinder mögen diese Farbe am liebsten.', bild: { art: 'saeulen', daten: farben.map((f, i) => [f, w[i]]), skala: 1 }, teile: [
    zahl(`Wie viele mögen ${farben[1]}?`, w[1], null, { art: 'ablesen', name: farben[1], wert: w[1], skala: 1 }),
    ...(niveau >= 2 && w[i1] !== w[i2] ? [zahl(`Wie viele mehr mögen ${farben[i1]} als ${farben[i2]}?`, w[i1] - w[i2], null, { art: 'mehrAls', a: w[i1], b: w[i2], nameA: farben[i1], nameB: farben[i2] })] : []),
  ] });
  const [f1, f2, f3] = mische(FARBEN, zufall), n1 = ganz(zufall, 2, 5), n2 = niveau === 1 ? 0 : ganz(zufall, 2, 4);
  const im = [[f1, n1], ...(n2 ? [[f2, n2]] : [])];
  const chance = (f) => { const k = im.find(([g]) => g === f)?.[1] ?? 0; return k === 0 ? 'unmöglich' : k === n1 + n2 ? 'sicher' : 'möglich'; };
  a.push({ typ: 'daten1', titel: `Im Sack sind ${im.map(([f, k]) => `${k} ${f[1]}`).join(' und ')} Kugeln. Du ziehst eine, ohne hinzusehen.`, bild: { art: 'kugeln', farben: im.map(([f, k]) => [f[2], k]) },
    teile: mische([f1, f3, ...(n2 ? [f2] : [])], zufall).map((f) => waehle(`Du ziehst eine ${f[1]} Kugel.`, CHANCE, chance(f), { art: 'chance', farbe: f[1], anzahl: im.find(([g]) => g === f)?.[1] ?? 0, gesamt: n1 + n2 })) });
  if (niveau >= 3) {
    const r = ganz(zufall, 2, 6), b = aus(zufall, [r, ganz(zufall, 2, 6)]);
    a.push({ typ: 'daten1', titel: `Im Sack sind ${r} rote und ${b} blaue Kugeln.`, bild: { art: 'kugeln', farben: [['#d64545', r], ['#3b7dd8', b]] }, teile: [waehle('Welche Farbe ziehst du eher?', ['rot', 'blau', 'gleich'], r > b ? 'rot' : b > r ? 'blau' : 'gleich', { art: 'eher', rot: r, blau: b })] });
  }
  return a;
}

const BAUER = { zaehlen20, vergleichen1, zerlegen, plus10, plus20, strahl20, formen1, muster1, geld1, uhr1, geschichten1, lage1, daten1, ...BAUER_WEGE1 };

// Höchstens vier Aufgaben je Seite: Das Vorlesen braucht Zeit.
export function baueSeite(typ, niveau, zufall, nr = TYPEN[typ].buch) {
  if (!BAUER[typ]) throw new Error(`Unbekannter Aufgabentyp: ${typ}`);
  const n = Math.max(1, Math.min(niveau, 3));
  return { typ, niveau: n, nr, aufgaben: ohneDoppelte(() => BAUER[typ](zufall, n).slice(0, 4)) };
}
