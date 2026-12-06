// Klasse 4 (docs/schule.md#klasse-4), am Hamburger Bildungsplan Mathematik Grundschule ausgerichtet: Zahlen bis
// zur Million, schriftlich rechnen in allen vier Grundrechenarten, Größen mit Komma, Hohlmaße, Zeitspannen,
// Brüche im Alltag, Umfang und Maßstab, Körper, Sachaufgaben mit zwei Schritten, Daten und Chancen, funktionale
// Zusammenhänge. Dieselbe Form wie js/schule/aufgaben.js. Jeder Typ nennt in aus seine Vorläufer in Klasse 3: Sitzen
// sie dort auf ★★★, kommt er als Sternseite (js/schule/noten.js, sternTypen). Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle, ohneDoppelte } from './bausteine.js';
export { malSchritte, teilSchritte } from './bausteine.js';
import { zahlwortGross } from './vorgriff.js';
import { VERGLEICH } from './einfach.js';
import { CHANCE } from './weitere.js';
import { KOERPER, halbeFigur } from './raum.js';
import { TYPEN_WELT, BAUER_WELT } from './weltweit.js';

export const NIVEAUS = [1, 2, 3];
export const maxNiveau = () => 3;

export const TYPEN = {
  millionen: { name: 'Zahlen bis zur Million', buch: 8, start: 1, braucht: [], aus: ['stellen'] },
  runden4: { name: 'Runden und Überschlagen', buch: 14, start: 1, braucht: ['millionen'], aus: ['nachbarn'] },
  kopf4: { name: 'Kopfrechnen mit großen Zahlen', buch: 20, start: 1, braucht: ['millionen'], aus: ['kopf', 'glatt'] },
  addSub4: { name: 'Schriftlich addieren und subtrahieren', buch: 26, start: 1, braucht: ['kopf4'], aus: ['schriftlich', 'abziehen'] },
  malSchrift: { name: 'Schriftlich multiplizieren', buch: 32, start: 1, braucht: ['kopf4'], aus: ['halbschriftlich'] },
  teilSchrift: { name: 'Schriftlich dividieren', buch: 38, start: 1, braucht: ['malSchrift'], aus: ['halbschriftlich', 'einmaleins'] },
  kommaGroessen: { name: 'Größen mit Komma', buch: 44, start: 1, braucht: [], aus: ['groessen', 'geld'] },
  hohlmasse: { name: 'Liter, Milliliter und Tonnen', buch: 50, start: 1, braucht: [], aus: ['groessen'] },
  zeit4: { name: 'Zeitspannen', buch: 56, start: 1, braucht: [], aus: ['zeit'] },
  brueche: { name: 'Brüche im Alltag', buch: 62, start: 1, braucht: [], aus: ['einmaleins', 'zeit'] },
  umfang: { name: 'Umfang, Fläche und Maßstab', buch: 68, start: 1, braucht: [], aus: ['formen'] },
  koerper4: { name: 'Körper und Netze', buch: 74, start: 1, braucht: [], aus: ['koerper'] },
  sach4: { name: 'Sachaufgaben mit zwei Schritten', buch: 80, start: 1, braucht: ['kopf4'], aus: ['sach'] },
  daten4: { name: 'Daten, Kombinieren und Chancen', buch: 86, start: 1, braucht: [], aus: ['daten', 'alle', 'zufall'] },
  muster4: { name: 'Regeln, Tabellen und Platzhalter', buch: 92, start: 1, braucht: [], aus: ['muster', 'raetsel'] },
  spiegeln4: { name: 'Spiegeln, Vergrößern, Verkleinern', buch: 98, start: 1, braucht: [], aus: ['formen'] },
  // Themen, die andere Länder bis Klasse 4 verlangen (js/schule/weltweit.js), hinten im Buch.
  ...TYPEN_WELT,
};
export const TYP_IDS = Object.keys(TYPEN);

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil', 'Jonte', 'Ben'];
const zeichen = (x, y) => (x < y ? '<' : x > y ? '>' : '=');
const ST = [['HT', 100000], ['ZT', 10000], ['T', 1000], ['H', 100], ['Z', 10], ['E', 1]];

// ---------- Zahlen bis zur Million

function millionen(zufall, niveau) {
  const a = [], gross = niveau === 1 ? 99999 : 999999;
  const t = [];
  for (let i = 0; i < 3; i += 1) {
    const z = ST.map(([, w], k) => (niveau === 1 && k === 0 ? 0 : ganz(zufall, k === (niveau === 1 ? 1 : 0) ? 1 : 0, 9)));
    if (niveau >= 2 && i === 2) z[ganz(zufall, 2, 4)] = 0;
    const reihe = ST.map(([s], k) => [z[k], s]).filter(([n]) => n > 0);
    const reiheText = niveau >= 3 && i === 1 ? mische(reihe, zufall) : reihe;
    t.push(zahl(reiheText.map(([n, s]) => `${n}${s}`).join(' '), z.reduce((s, n, k) => s + n * ST[k][1], 0), null, { art: 'stellenGross', reihe }));
  }
  a.push({ typ: 'millionen', titel: 'Schreibe die Zahl. HT = Hunderttausender, ZT = Zehntausender, T = Tausender.', untereinander: true, teile: t });
  const w = [0, 1].map((i) => { const n = i ? ganz(zufall, 101, Math.floor(gross / 1000)) * 1000 + ganz(zufall, 1, 99) : ganz(zufall, 11, 99) * 1000 + ganz(zufall, 101, 999); return zahl(zahlwortGross(n), n, null, { art: 'zahlwortGross', n }); });
  a.push({ typ: 'millionen', titel: 'Schreibe die Zahl.', teile: w });
  // Nachbarn und Vergleichen.
  const n = ganz(zufall, 10, Math.floor(gross / 1000)) * 1000 + aus(zufall, [0, ganz(zufall, 1, 999)]), m = n % 1000 ? n : n + 437;
  a.push({ typ: 'millionen', titel: 'Bestimme die Zahl.', teile: [
    zahl(`Vorgänger von ${Math.floor(m / 1000) * 1000}`, Math.floor(m / 1000) * 1000 - 1, null, { art: 'vor', n: Math.floor(m / 1000) * 1000 }),
    zahl(`kleinerer Nachbartausender von ${m}`, Math.floor(m / 1000) * 1000, null, { art: 'tausendKlein', n: m }),
    zahl(`größerer Nachbartausender von ${m}`, Math.ceil(m / 1000) * 1000, null, { art: 'tausendGross', n: m }),
  ] });
  const v = [];
  for (let i = 0; i < 3; i += 1) {
    const x = ganz(zufall, 10000, gross - 1000), y = i === 2 && niveau >= 2 ? x : x + aus(zufall, [-1000, 1000, -10, 10, 9000]);
    v.push(waehle(`${x} ? ${y}`, VERGLEICH, zeichen(x, y), { art: 'vergleich', x, y }));
  }
  a.push({ typ: 'millionen', titel: 'Vergleiche. Tippe <, > oder =.', teile: v });
  return a;
}

// ---------- Runden und Überschlagen

const rundeAuf = (n, g) => Math.round(n / g) * g;
const G_NAME = { 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };

function runden4(zufall, niveau) {
  const a = [];
  const gs = niveau === 1 ? [1000, 1000, 100] : niveau === 2 ? [1000, 10000, 100] : [10000, 100000, 1000];
  a.push({ typ: 'runden4', titel: 'Runde. Bei 5 wird aufgerundet.', teile: gs.map((g) => { const n = ganz(zufall, g * 2, Math.min(999999, g * 99)) + (g === 100 ? 0 : ganz(zufall, 0, 9)); return zahl(`Runde ${n} auf ${G_NAME[g]}.`, rundeAuf(n, g), null, { art: 'rundeGross', n, g, name: G_NAME[g] }); }) });
  // Überschlag: auf Tausender runden und rechnen.
  const u = [];
  for (const op of ['+', '−', '+']) {
    const x = ganz(zufall, 32000, 88000), y = ganz(zufall, 3100, 29000);
    const r = op === '+' ? rundeAuf(x, 1000) + rundeAuf(y, 1000) : rundeAuf(x, 1000) - rundeAuf(y, 1000);
    u.push(zahl(`Überschlag für ${x} ${op} ${y}`, r, null, { art: 'ueberschlagGross', x, y, op, g: 1000 }));
  }
  a.push({ typ: 'runden4', titel: 'Überschlage: Runde beide Zahlen auf Tausender und rechne.', untereinander: true, teile: u });
  if (niveau >= 2) {
    // Passt das Ergebnis? Überschlag als Kontrolle.
    const x = ganz(zufall, 210, 890) * 10, y = ganz(zufall, 31, 79) * 10, falsch = x + y * 10;
    a.push({ typ: 'runden4', titel: `Fiete rechnet ${x} + ${y} = ${falsch}.`, teile: [
      zahl('Überschlag auf Hunderter', rundeAuf(x, 100) + rundeAuf(y, 100), null, { art: 'ueberschlagGross', x, y, op: '+', g: 100 }),
      waehle('Kann Fietes Ergebnis stimmen?', ['ja', 'nein'], 'nein', { art: 'plausibel', x, y, falsch }),
    ] });
  }
  return a;
}

// ---------- Kopfrechnen mit großen Zahlen

function kopf4(zufall, niveau) {
  const a = [];
  const f = niveau === 1 ? 100 : 1000;
  const p = [];
  for (let i = 0; i < 3; i += 1) {
    const op = i === 1 ? '−' : '+';
    const x = ganz(zufall, op === '−' ? 41 : 11, op === '−' ? 99 : 59) * f, y = ganz(zufall, 11, 39) * f / (niveau >= 3 ? 10 : 1);
    p.push(zahl(`${x} ${op} ${y}`, op === '+' ? x + y : x - y, null, { art: 'plusGross', x, y, op }));
  }
  a.push({ typ: 'kopf4', titel: 'Rechne im Kopf.', teile: p });
  const m = [];
  for (let i = 0; i < 4; i += 1) {
    const x = ganz(zufall, 2, 9), y = ganz(zufall, 2, 9), nx = aus(zufall, [10, 100]), ny = niveau === 1 ? 1 : aus(zufall, [1, 10, 100]);
    if (i % 2) m.push(zahl(`${x * y * nx * ny} : ${x}`, y * nx * ny, null, { art: 'geteiltNullen', x, y, n: nx * ny }));
    else m.push(zahl(`${x * nx} · ${y * ny}`, x * y * nx * ny, null, { art: 'malNullen', x, y, nx, ny }));
  }
  a.push({ typ: 'kopf4', titel: 'Rechne mit den Nullen: erst ohne, dann die Nullen dazu.', teile: m });
  const zielE = niveau >= 3 ? 100000 : 10000;
  const e = [0, 1].map(() => { const x = ganz(zufall, 11, 89) * (zielE / 100) + (niveau >= 2 ? ganz(zufall, 1, 9) * (zielE / 1000) : 0); return zahl(`${x} + ? = ${zielE}`, zielE - x, null, { art: 'ergaenzenGross', x, ziel: zielE }); });
  a.push({ typ: 'kopf4', titel: `Ergänze bis ${zielE}.`, teile: e });
  return a;
}

// ---------- Schriftlich addieren und subtrahieren

function addSub4(zufall, niveau) {
  const a = [], max = niveau === 1 ? 9999 : 99999, lo = niveau === 1 ? 1200 : 12000;
  for (let i = 0; i < 2; i += 1) {
    const anzahl = niveau >= 3 && i === 1 ? 3 : 2;
    let zahlen;
    do zahlen = Array.from({ length: anzahl }, () => ganz(zufall, lo, Math.floor(max / anzahl))); while (zahlen.reduce((s, x) => s + x, 0) > max);
    a.push({ typ: 'addSub4', titel: 'Rechne schriftlich.', bild: { art: 'schriftlich', zahlen }, teile: [zahl(zahlen.join(' + '), zahlen.reduce((s, x) => s + x, 0), null, { art: 'schriftlich', zahlen })] });
  }
  for (let i = 0; i < 2; i += 1) {
    // ★★ und ★★★: statt der ersten Minusaufgabe einen Rechenfehler finden.
    if (niveau >= 2 && i === 0) { a.push(fehlerFinden(zufall, lo, max)); continue; }
    const x = niveau >= 3 && i === 1 ? ganz(zufall, 2, 9) * (max + 1) / 10 + ganz(zufall, 1, 9) : ganz(zufall, Math.floor(max / 3), max);
    const y = ganz(zufall, lo / 2, x - lo / 4);
    a.push({ typ: 'addSub4', titel: 'Rechne schriftlich. Immer oben minus unten.', bild: { art: 'schriftlich', zahlen: [x, y], op: '−' }, teile: [zahl(`${x} − ${y}`, x - y, null, { art: 'abziehen', x, y })] });
  }
  // Probe: Minus mit Plus prüfen.
  const x = ganz(zufall, lo, max), y = ganz(zufall, lo / 4, x - 100);
  a.push({ typ: 'addSub4', titel: `Mach die Probe: ${x} − ${y} = ${x - y}. Rechne andersherum.`, teile: [zahl(`${x - y} + ${y}`, x, null, { art: 'probePlus', x, y })] });
  return a;
}

// Rechenfehler finden und berichtigen: Ein Kind hat schriftlich gerechnet und dabei meist einen typischen Fehler
// gemacht (Übertrag vergessen, beim Minus die kleinere Ziffer von der größeren abgezogen). Etwa jede vierte Rechnung
// stimmt, damit „falsch“ nicht immer passt.
const STELLEN = [1, 10, 100, 1000, 10000, 100000];
export function typischerFehler(x, y, op) {
  const ziffer = (z, st) => Math.floor(z / st) % 10;
  const f = STELLEN.reduce((s, st) => s + (op === '+' ? (ziffer(x, st) + ziffer(y, st)) % 10 : Math.abs(ziffer(x, st) - ziffer(y, st))) * st, 0);
  const richtig = op === '+' ? x + y : x - y;
  return f !== richtig ? f : richtig + 10;
}
function fehlerFinden(zufall, lo, max) {
  const op = aus(zufall, ['+', '−']);
  const x = op === '+' ? ganz(zufall, lo, Math.floor(max / 2)) : ganz(zufall, Math.floor(max / 2), max), y = ganz(zufall, lo / 2, op === '+' ? Math.floor(max / 2) : x - lo / 4);
  const richtig = op === '+' ? x + y : x - y, stimmt = zufall() < 0.25, gezeigt = stimmt ? richtig : typischerFehler(x, y, op);
  return { typ: 'addSub4', titel: `${aus(zufall, KINDER)} hat schriftlich gerechnet: ${x} ${op} ${y} = ${gezeigt}.`, bild: { art: 'schriftlich', zahlen: [x, y], ...(op === '−' ? { op } : {}) }, teile: [
    waehle('Stimmt das?', ['stimmt', 'falsch'], stimmt ? 'stimmt' : 'falsch', { art: 'rechnungPruefen', x, y, op, gezeigt }),
    zahl('Richtig ist:', richtig, null, op === '+' ? { art: 'schriftlich', zahlen: [x, y] } : { art: 'abziehen', x, y }),
  ] };
}

// ---------- Schriftlich multiplizieren

function malSchrift(zufall, niveau) {
  const a = [];
  for (let i = 0; i < 4; i += 1) {
    const zweistellig = niveau >= 3 && i >= 2;
    const x = zweistellig ? ganz(zufall, 120, 480) : ganz(zufall, niveau === 1 ? 102 : 1021, niveau === 1 ? 499 : 2499);
    const y = zweistellig ? ganz(zufall, 12, 29) : ganz(zufall, 3, 9);
    a.push({ typ: 'malSchrift', titel: zweistellig ? 'Rechne schriftlich: erst mit den Zehnern, dann mit den Einern, dann addieren.' : 'Rechne schriftlich. Von rechts, den Übertrag merken.', teile: [zahl(`${x} · ${y}`, x * y, null, zweistellig ? { art: 'malZweistellig', x, y } : { art: 'malSchrift', x, y })] });
  }
  if (niveau >= 2) {
    const x = ganz(zufall, 210, 890), y = ganz(zufall, 3, 9);
    a.push({ typ: 'malSchrift', titel: 'Überschlage zuerst: Runde die große Zahl auf Hunderter.', teile: [zahl(`Überschlag für ${x} · ${y}`, rundeAuf(x, 100) * y, null, { art: 'ueberschlagMal', x, y })] });
  }
  return a.slice(0, 5);
}

// ---------- Schriftlich dividieren

function teilSchrift(zufall, niveau) {
  const a = [];
  for (let i = 0; i < 4; i += 1) {
    const d = ganz(zufall, niveau === 1 ? 2 : 3, 9), q = ganz(zufall, niveau === 1 ? 112 : 213, niveau === 1 ? 499 : 1999);
    const r = niveau >= 3 && i >= 2 ? ganz(zufall, 1, d - 1) : 0, n = d * q + r;
    const teile = [zahl(`${n} : ${d}`, q, null, { art: 'teilSchrift', n, d })];
    if (r) { teile[0].text = `${n} : ${d} = ? Rest …`; teile.push(zahl(`${n} : ${d} = ${q} Rest ?`, r, null, { art: 'teilRest', n, d, q })); }
    a.push({ typ: 'teilSchrift', titel: r ? 'Rechne schriftlich. Es bleibt ein Rest.' : 'Rechne schriftlich. Von links: Wie oft passt die Zahl hinein?', teile });
  }
  const d = ganz(zufall, 3, 9), q = ganz(zufall, 21, 99);
  a.push({ typ: 'teilSchrift', titel: `Mach die Probe: ${d * q} : ${d} = ${q}. Rechne andersherum.`, teile: [zahl(`${q} · ${d}`, q * d, null, { art: 'probeMal', q, d })] });
  return a;
}

// ---------- Größen mit Komma

const KOMMA = [
  ['€', 'ct', 100, 2], ['m', 'cm', 100, 2], ['kg', 'g', 1000, 3], ['km', 'm', 1000, 3],
];
const mitKomma = (ganzTeil, rest, stellen) => `${ganzTeil},${String(rest).padStart(stellen, '0')}`;

function kommaGroessen(zufall, niveau) {
  const a = [];
  const arten = niveau === 1 ? KOMMA.slice(0, 2) : KOMMA;
  a.push({ typ: 'kommaGroessen', titel: 'Schreibe ohne Komma, in der kleineren Einheit.', teile: mische(arten, zufall).slice(0, 3).map(([gr, kl, f, st]) => {
    // ★★★ mit einer Null hinter dem Komma (2,05 m, 1,050 kg), sonst ganz beliebig.
    const g = ganz(zufall, 1, 9), rr = niveau >= 3 ? ganz(zufall, 1, 9) * (st === 3 ? 10 : 1) : ganz(zufall, 11, f - 1);
    return zahl(`${mitKomma(g, rr, st)} ${gr} = ? ${kl}`, g * f + rr, null, { art: 'kommaWeg', g, r: rr, gr, kl, f, st });
  }) });
  // Zurück: Wie viele ganze Einheiten?
  const [gr, kl, f] = aus(zufall, arten), n = ganz(zufall, 2, 9) * f + ganz(zufall, 1, f - 1);
  a.push({ typ: 'kommaGroessen', titel: `${n} ${kl} sind wie viel ${gr}?`, teile: [zahl(`${n} ${kl} = ? ${gr} und ${n % f} ${kl}`, Math.floor(n / f), null, { art: 'kommaGanz', n, gr, kl, f })] });
  // Sachaufgabe mit Komma: zusammenzählen in der kleinen Einheit.
  const p1 = ganz(zufall, 1, 4) * 100 + ganz(zufall, 1, 19) * 5, p2 = ganz(zufall, 1, 4) * 100 + ganz(zufall, 1, 19) * 5, k = aus(zufall, KINDER);
  a.push({ typ: 'kommaGroessen', titel: `${k} kauft ein Heft für ${mitKomma(Math.floor(p1 / 100), p1 % 100, 2)} € und Stifte für ${mitKomma(Math.floor(p2 / 100), p2 % 100, 2)} €.`, teile: [zahl('Wie viel Cent sind das zusammen?', p1 + p2, 'ct', { art: 'kommaSumme', p1, p2 })] });
  // Dezimeter: zwischen Meter und Zentimeter, ★★ auch zurück.
  const dm = ganz(zufall, 2, 9), mm = ganz(zufall, 2, 9), cmDm = ganz(zufall, 2, 9) * 10;
  a.push({ typ: 'kommaGroessen', titel: '1 m = 10 dm. 1 dm = 10 cm.', teile: [
    zahl(`${dm} dm = ? cm`, dm * 10, null, { art: 'umrechnenGr', n: dm, gr: 'dm', kl: 'cm', f: 10 }),
    zahl(`${mm} m = ? dm`, mm * 10, null, { art: 'umrechnenGr', n: mm, gr: 'm', kl: 'dm', f: 10 }),
    ...(niveau >= 2 ? [zahl(`${cmDm} cm = ? dm`, cmDm / 10, null, { art: 'zurueckGr', n: cmDm, gr: 'dm', kl: 'cm', f: 10 })] : []),
  ] });
  if (niveau >= 2) {
    const m = ganz(zufall, 1, 9), cm = ganz(zufall, 1, 9) * 10, ab = ganz(zufall, 11, 49);
    a.push({ typ: 'kommaGroessen', titel: `Ein Brett ist ${mitKomma(m, cm, 2)} m lang. ${aus(zufall, KINDER)} sägt ${ab} cm ab.`, teile: [zahl('Wie lang ist es danach in cm?', m * 100 + cm - ab, 'cm', { art: 'kommaMinus', m, cm, ab })] });
  }
  return a;
}

// ---------- Liter, Milliliter und Tonnen

function hohlmasse(zufall, niveau) {
  const a = [];
  const l1 = ganz(zufall, 2, 9), ml1 = ganz(zufall, 1, 9) * (niveau >= 2 ? 50 : 100);
  a.push({ typ: 'hohlmasse', titel: '1 l = 1000 ml und 1 t = 1000 kg. Rechne um.', teile: [
    zahl(`${l1} l = ? ml`, l1 * 1000, null, { art: 'umrechnenGr', n: l1, gr: 'l', kl: 'ml', f: 1000 }),
    zahl(`${l1} l ${ml1} ml = ? ml`, l1 * 1000 + ml1, null, { art: 'gemischtGr', g: l1, r: ml1, gr: 'l', kl: 'ml', f: 1000 }),
    zahl(`${l1 + 1} t = ? kg`, (l1 + 1) * 1000, null, { art: 'umrechnenGr', n: l1 + 1, gr: 't', kl: 'kg', f: 1000 }),
  ] });
  const b = aus(zufall, [['½ l', 500], ['¼ l', 250], ['¾ l', 750]]);
  a.push({ typ: 'hohlmasse', titel: 'Brüche von einem Liter.', teile: [zahl(`${b[0]} = ? ml`, b[1], null, { art: 'bruchLiter', text: b[0], ml: b[1] })] });
  // Gläser füllen.
  const glas = aus(zufall, [200, 250, 125]), liter = aus(zufall, [1, 2, 3]);
  a.push({ typ: 'hohlmasse', titel: `Aus einer Flasche mit ${liter} l Saft werden Gläser mit je ${glas} ml gefüllt.`, teile: [zahl('Wie viele Gläser werden voll?', (liter * 1000) / glas, null, { art: 'glaeser', ml: liter * 1000, glas })] });
  if (niveau >= 2) {
    const kg = ganz(zufall, 2, 9) * 100, anzahl = ganz(zufall, 3, 9);
    a.push({ typ: 'hohlmasse', titel: `Ein Lastwagen darf 5 t laden. Eine Kiste wiegt ${kg} kg. Er lädt ${anzahl} Kisten.`, teile: [
      zahl('Wie viel kg sind das?', kg * anzahl, 'kg', { art: 'lkwKg', n: anzahl, je: kg }),
      zahl('Wie viel kg darf er noch laden?', 5000 - kg * anzahl, 'kg', { art: 'lkwRest', ist: kg * anzahl, ziel: 5000 }),
    ].filter((t) => t.antwort >= 0) });
  }
  return a;
}

// ---------- Zeitspannen

const uhr = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')} Uhr`;

function zeit4(zufall, niveau) {
  const a = [];
  a.push({ typ: 'zeit4', titel: '1 h = 60 min, 1 min = 60 s, 1 Tag = 24 h. Rechne um.', teile: [
    (() => { const h = ganz(zufall, 2, 5); return zahl(`${h} h = ? min`, h * 60, null, { art: 'umrechnenGr', n: h, gr: 'h', kl: 'min', f: 60 }); })(),
    (() => { const m = ganz(zufall, 2, 9), s = niveau >= 2 ? ganz(zufall, 1, 5) * 10 : 0; return s ? zahl(`${m} min ${s} s = ? s`, m * 60 + s, null, { art: 'gemischtGr', g: m, r: s, gr: 'min', kl: 's', f: 60 }) : zahl(`${m} min = ? s`, m * 60, null, { art: 'umrechnenGr', n: m, gr: 'min', kl: 's', f: 60 }); })(),
    (() => { const t = ganz(zufall, 2, 4); return zahl(`${t} Tage = ? h`, t * 24, null, { art: 'umrechnenGr', n: t, gr: 'Tage', kl: 'h', f: 24 }); })(),
  ] });
  // Dauer über volle Stunden hinweg.
  const von = ganz(zufall, 7, 15) * 60 + ganz(zufall, 1, 11) * 5, d = niveau === 1 ? ganz(zufall, 7, 15) * 5 : ganz(zufall, 13, 40) * 5;
  a.push({ typ: 'zeit4', titel: `Der Ausflug geht von ${uhr(von)} bis ${uhr(von + d)}.`, teile: [zahl('Wie viele Minuten dauert er?', d, 'min', { art: 'dauer', von, bis: von + d })] });
  const v2 = ganz(zufall, 8, 14) * 60 + ganz(zufall, 0, 11) * 5, d2 = ganz(zufall, 9, 30) * 5;
  a.push({ typ: 'zeit4', titel: `Ein Film beginnt um ${uhr(v2)} und dauert ${d2} Minuten.`, teile: [
    zahl('Um wie viel Uhr ist er zu Ende? Stunde:', Math.floor((v2 + d2) / 60), null, { art: 'endeStunde', von: v2, d: d2 }),
    zahl('Minuten:', (v2 + d2) % 60, null, { art: 'endeMinute', von: v2, d: d2 }),
  ] });
  if (niveau >= 3) {
    const j = ganz(zufall, 2, 5);
    a.push({ typ: 'zeit4', titel: 'Ein Jahr hat 12 Monate und 365 Tage (im Schaltjahr 366).', teile: [zahl(`${j} Jahre = ? Monate`, j * 12, null, { art: 'umrechnenGr', n: j, gr: 'Jahre', kl: 'Monate', f: 12 })] });
  }
  return a;
}

// ---------- Brüche im Alltag

const BRUCH = { 2: 'Hälfte', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 10: 'Zehntel' };

function brueche(zufall, niveau) {
  const a = [];
  // Wie viele Teile sind gefärbt?
  const n = aus(zufall, niveau === 1 ? [2, 4] : [3, 4, 5, 8]), k = ganz(zufall, 1, n - 1);
  a.push({ typ: 'brueche', titel: `Eine Pizza ist in ${n} gleich große Stücke geteilt. ${k} ${k === 1 ? 'Stück ist' : 'Stücke sind'} gegessen.`, bild: { art: 'pizza', n, k }, teile: [
    zahl('Wie viele Stücke sind noch da?', n - k, null, { art: 'bruchRest', n, k }),
  ] });
  // Bruchteile von Größen.
  const g = [['von 1 h', 60, 'min'], ['von 1 kg', 1000, 'g'], ['von 1 m', 100, 'cm'], ['von 20 €', 20, '€'], ['von 1 l', 1000, 'ml']];
  const t = mische(g, zufall).slice(0, 3).map(([von, wert, e]) => {
    const [z, nn] = niveau === 1 ? aus(zufall, [[1, 2], [1, 4]]) : aus(zufall, [[1, 2], [1, 4], [3, 4], ...(wert % 10 === 0 ? [[1, 10]] : [])]);
    const text = `${z === 1 ? 'ein' : 'drei'} ${BRUCH[nn] === 'Hälfte' ? 'halb' : BRUCH[nn]} ${von}`;
    return zahl(`${z === 1 && nn === 2 ? `die Hälfte ${von}` : text} = ? ${e}`, (wert / nn) * z, null, { art: 'bruchVon', z, n: nn, wert, e });
  });
  a.push({ typ: 'brueche', titel: 'Wie viel ist das?', teile: t });
  if (niveau >= 2) {
    const v = [[[1, 2], [1, 4]], [[3, 4], [1, 2]], [[2, 4], [1, 2]]].map(([[za, na], [zb, nb]]) => waehle(`${za}/${na} ? ${zb}/${nb}`, VERGLEICH, zeichen(za / na, zb / nb), { art: 'bruchVergleich', za, na, zb, nb }));
    a.push({ typ: 'brueche', titel: 'Vergleiche die Bruchteile. Denk an eine Pizza.', teile: mische(v, zufall) });
  }
  return a;
}

// ---------- Umfang, Fläche und Maßstab

function umfang(zufall, niveau) {
  const a = [];
  const l = ganz(zufall, 3, 9), b = ganz(zufall, 2, l - 1);
  a.push({ typ: 'umfang', titel: `Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, bild: { art: 'rechteck', l, b }, teile: [
    zahl('Umfang: Wie lang ist der Rand?', 2 * (l + b), 'cm', { art: 'umfang', l, b }),
    zahl('Fläche: Wie viele Zentimeterquadrate passen hinein?', l * b, 'cm²', { art: 'flaeche', l, b }),
  ] });
  const s = ganz(zufall, 3, 9);
  a.push({ typ: 'umfang', titel: `Ein Quadrat hat ${s} cm lange Seiten.`, teile: [zahl('Wie groß ist der Umfang?', 4 * s, 'cm', { art: 'umfangQuadrat', s })] });
  // Maßstab.
  const m = niveau === 1 ? 2 : aus(zufall, [10, 100]), cm = ganz(zufall, 2, 9);
  if (niveau === 1) a.push({ typ: 'umfang', titel: `Ein Bild wird doppelt so groß gezeichnet. Eine Linie ist ${cm} cm lang.`, teile: [zahl('Wie lang ist sie danach?', 2 * cm, 'cm', { art: 'vergroessern', cm, f: 2 })] });
  else a.push({ typ: 'umfang', titel: `Im Plan ist der Maßstab 1 : ${m}. 1 cm im Plan sind ${m} cm in echt.`, teile: [zahl(`Im Plan ${cm} cm. Wie viele cm in echt?`, cm * m, 'cm', { art: 'massstab', cm, m })] });
  if (niveau >= 3) {
    const p = ganz(zufall, 3, 8) * 2, l2 = ganz(zufall, 1, p / 2 - 1);
    a.push({ typ: 'umfang', titel: `Ein Rechteck hat ${p * 2} cm Umfang. Eine Seite ist ${l2} cm lang.`, teile: [zahl('Wie lang ist die andere Seite?', p - l2, 'cm', { art: 'umfangRueck', u: p * 2, l: l2 })] });
  }
  return a;
}

// ---------- Körper und Netze

const KOERPER4 = { ...KOERPER, Zylinder: [0, 2, 3], Kegel: [1, 1, 2] };

function koerper4(zufall, niveau) {
  const a = [];
  const namen = niveau === 1 ? ['Würfel', 'Quader', 'Pyramide'] : ['Pyramide', 'Prisma', 'Zylinder', 'Kegel'];
  const name = aus(zufall, namen), [ecken, kanten, flaechen] = KOERPER4[name];
  a.push({ typ: 'koerper4', titel: `Denk an ${{ Würfel: 'einen Würfel', Quader: 'einen Quader', Pyramide: 'eine Pyramide', Prisma: 'ein Prisma', Zylinder: 'einen Zylinder (wie eine Dose)', Kegel: 'einen Kegel (wie eine Eistüte)' }[name]}.`, ...(KOERPER[name] ? { bild: { art: 'koerper', name } } : {}), teile: [
    zahl('Wie viele Ecken?', ecken, null, { art: 'koerperZaehlen4', name, was: 'Ecken', n: ecken }),
    zahl('Wie viele Kanten?', kanten, null, { art: 'koerperZaehlen4', name, was: 'Kanten', n: kanten }),
    zahl('Wie viele Flächen?', flaechen, null, { art: 'koerperZaehlen4', name, was: 'Flächen', n: flaechen }),
  ] });
  const rollt = mische([['Kugel', 'ja'], ['Würfel', 'nein'], ['Zylinder', 'ja'], ['Quader', 'nein'], ['Pyramide', 'nein']], zufall).slice(0, 3);
  a.push({ typ: 'koerper4', titel: 'Kann der Körper rollen?', teile: rollt.map(([k, r]) => waehle(`${k}`, ['ja', 'nein'], r, { art: 'rollt', name: k })) });
  // Würfelbauten: wie viele Würfel?
  const l = ganz(zufall, 2, 4), b = ganz(zufall, 2, 3), h = niveau >= 2 ? ganz(zufall, 2, 3) : 1;
  a.push({ typ: 'koerper4', titel: `Ein Quader aus kleinen Würfeln: ${l} lang, ${b} breit${h > 1 ? `, ${h} hoch` : ', 1 hoch'}.`, teile: [zahl('Wie viele Würfel sind es?', l * b * h, null, { art: 'quaderWuerfel', l, b, h })] });
  return a;
}

// ---------- Sachaufgaben mit zwei Schritten

function sach4(zufall, niveau) {
  const a = [], k = mische(KINDER, zufall), f = niveau >= 3 ? 10 : 1;
  const preis = ganz(zufall, 3, 9) * f, n = ganz(zufall, 3, 8), schein = [50, 100, 200, 500, 1000].find((x) => x > preis * n);
  a.push({ typ: 'sach4', titel: `${k[0]} kauft ${n} Bücher für je ${preis} €. ${k[0]} bezahlt mit ${schein} €.`, teile: [zahl('Wie viel Rückgeld gibt es?', schein - n * preis, '€', { art: 'zweiSchritte', schritte: [[n, '·', preis], [schein, '−', n * preis]] })] });
  const kinder = ganz(zufall, 20, 28), bus = ganz(zufall, 2, 4), je = ganz(zufall, 3, 8) * f;
  a.push({ typ: 'sach4', titel: `${bus} Klassen mit je ${kinder} Kindern fahren ins Museum. Der Eintritt kostet ${je} € je Kind.`, teile: [
    zahl('Wie viele Kinder sind es?', bus * kinder, null, { art: 'zweiSchritte', schritte: [[bus, '·', kinder]] }),
    zahl('Wie viel Eintritt kostet es zusammen?', bus * kinder * je, '€', { art: 'zweiSchritte', schritte: [[bus, '·', kinder], [bus * kinder, '·', je]] }),
  ] });
  const gesamt = ganz(zufall, 120, 480), weg1 = ganz(zufall, 20, 60), rest = gesamt - weg1, tage = aus(zufall, [2, 4, 5].filter((t) => rest % t === 0)) ?? 1;
  if (tage > 1) a.push({ typ: 'sach4', titel: `Ein Buch hat ${gesamt} Seiten. ${k[1]} hat schon ${weg1} gelesen. Den Rest liest ${k[1]} in ${tage} Tagen, jeden Tag gleich viel.`, teile: [zahl('Wie viele Seiten am Tag?', rest / tage, null, { art: 'zweiSchritte', schritte: [[gesamt, '−', weg1], [rest, ':', tage]] })] });
  if (niveau >= 2) {
    const km = ganz(zufall, 12, 45), tage2 = ganz(zufall, 3, 6);
    a.push({ typ: 'sach4', titel: `${k[2]} fährt jeden Tag ${km} km mit dem Rad hin und genauso weit zurück. Das macht ${k[2]} an ${tage2} Tagen. Das Rad ist rot.`, teile: [zahl('Wie viele km sind es zusammen?', km * 2 * tage2, 'km', { art: 'zweiSchritte', schritte: [[km, '·', 2], [km * 2, '·', tage2]] })] });
  }
  return a;
}

// ---------- Daten, Kombinieren und Chancen

function daten4(zufall, niveau) {
  const a = [];
  // Kombinieren: Hosen und Pullis, Eis mit Sorten.
  const h = ganz(zufall, 2, 4), p = ganz(zufall, 2, 4);
  a.push({ typ: 'daten4', titel: `${aus(zufall, KINDER)} hat ${h} Hosen und ${p} Pullis.`, teile: [zahl('Wie viele verschiedene Paare aus Hose und Pulli gibt es?', h * p, null, { art: 'kombiPaare', h, p })] });
  if (niveau >= 2) {
    const s = ganz(zufall, 3, 5);
    a.push({ typ: 'daten4', titel: `Es gibt ${s} Eissorten. Du nimmst zwei verschiedene Kugeln, die Reihenfolge ist egal.`, teile: [zahl('Wie viele Möglichkeiten gibt es?', (s * (s - 1)) / 2, null, { art: 'kombiZwei', s })] });
  }
  // Diagramm mit großer Skala.
  const skala = niveau === 1 ? 10 : niveau === 2 ? 50 : 100, namen = ['Mo', 'Di', 'Mi', 'Do'], werte = namen.map(() => ganz(zufall, 1, 8) * skala);
  a.push({ typ: 'daten4', titel: `Besucher im Schwimmbad. Ein Kästchen sind ${skala} Besucher.`, bild: { art: 'saeulen', daten: namen.map((n, i) => [n, werte[i]]), skala }, teile: [
    zahl(`Wie viele Besucher am ${namen[0]}?`, werte[0], null, { art: 'ablesenSkala', name: namen[0], wert: werte[0], skala }),
    zahl('Wie viele an allen Tagen zusammen?', werte.reduce((s, w) => s + w, 0), null, { art: 'summeDaten', werte, namen }),
  ] });
  // Chancen: Glücksrad.
  const felder = niveau === 1 ? 4 : 8, rot = ganz(zufall, 0, felder);
  const chance = rot === 0 ? 'unmöglich' : rot === felder ? 'sicher' : 'möglich';
  a.push({ typ: 'daten4', titel: `Ein Glücksrad hat ${felder} gleich große Felder. ${rot} davon sind rot.`, teile: [
    waehle('Der Zeiger bleibt auf Rot stehen.', CHANCE, chance, { art: 'chance', farbe: 'rot', anzahl: rot, gesamt: felder }),
    ...(niveau >= 2 && rot > 0 && rot < felder ? [waehle('Was ist wahrscheinlicher?', ['rot', 'nicht rot', 'gleich'], rot * 2 > felder ? 'rot' : rot * 2 < felder ? 'nicht rot' : 'gleich', { art: 'eherRad', rot, felder })] : []),
  ] });
  return a;
}

// ---------- Regeln, Tabellen und Platzhalter

function muster4(zufall, niveau) {
  const a = [];
  // Platzhalter: 3 · ? + 5 = 26.
  const t = [];
  for (let i = 0; i < 3; i += 1) {
    const x = ganz(zufall, 2, 9), m = ganz(zufall, 3, 9), p = ganz(zufall, 2, 30);
    t.push(i === 0 || niveau === 1 ? zahl(`${m} · ? = ${m * x}`, x, null, { art: 'malFehlt', x: m, p: m * x }) : zahl(`${m} · ? + ${p} = ${m * x + p}`, x, null, { art: 'platzMalPlus', m, p, s: m * x + p }));
  }
  a.push({ typ: 'muster4', titel: 'Welche Zahl gehört in die Lücke?', teile: t });
  // Tabelle mit Regel: Zeit und Weg.
  const kmh = ganz(zufall, 3, 9) * (niveau >= 2 ? 10 : 1);
  a.push({ typ: 'muster4', titel: `Ein Zug fährt in jeder Stunde ${kmh} km.`, bild: { art: 'tabelle', kopf: ['Stunden', 'km'], zeilen: [['1', String(kmh)], ['2', '?'], ['5', '?'], ['10', '?']] }, teile: [2, 5, 10].map((h) => zahl(`${h} Stunden`, h * kmh, 'km', { art: 'zuordnung', n: h, je: kmh, ding: 'Stunden' })) });
  // Zahlenfolgen größer.
  const s = ganz(zufall, 2, 9) * 250, st = ganz(zufall, 1, 9) * 1000;
  a.push({ typ: 'muster4', titel: 'Setze die Folge fort.', teile: [
    zahl(`${st}, ${st + s}, ${st + 2 * s}, ?`, st + 3 * s, null, { art: 'reihe', a: st + 2 * s, d: s }),
    zahl(`${3 * 2 ** 3}, ${3 * 2 ** 4}, ${3 * 2 ** 5}, ?`, 3 * 2 ** 6, null, { art: 'folge', l: [24, 48, 96], regel: 'immer das Doppelte' }),
  ] });
  return a;
}

// ---------- Spiegeln, Vergrößern, Verkleinern

// Eine Figur an der Spiegelachse ergänzen (Kästchen und Spalte des Spiegelbilds), ein Rechteck k-mal so groß zeichnen
// (★★★ auch die Fläche), eine Linie verkleinern (★★★ auf ein Viertel oder Zehntel).
const KLEINER = { 2: 'halb so groß', 4: 'ein Viertel so groß', 10: 'ein Zehntel so groß' };

function spiegeln4(zufall, niveau) {
  const a = [], achse = 6, halb = halbeFigur(zufall, achse, 6, niveau * 2 + 3), links = Math.min(...halb.map(([x]) => x));
  a.push({ typ: 'spiegeln4', titel: 'Die rote Linie ist die Spiegelachse. Ergänze die Figur im Kopf.', bild: { art: 'gitter', breite: 12, hoehe: 6, felder: halb, achse }, teile: [
    zahl('Wie viele Kästchen sind dann gefärbt?', 2 * halb.length, null, { art: 'spiegelKaestchen', n: halb.length }),
    zahl('Das Kästchen ganz links: In welcher Spalte liegt sein Spiegelbild?', 2 * achse - links, null, { art: 'spiegelSpalte', x: links + 1, achse }),
  ] });
  const l = ganz(zufall, 3, 6), b = ganz(zufall, 2, l - 1), k = niveau === 1 ? 2 : niveau === 2 ? 3 : aus(zufall, [2, 3, 4]);
  a.push({ typ: 'spiegeln4', titel: `Ein Rechteck ist ${l} cm lang und ${b} cm breit. Zeichne es ${k === 2 ? 'doppelt' : `${k}-mal`} so groß.`, bild: { art: 'rechteck', l, b }, teile: [
    zahl('Wie lang wird die lange Seite?', l * k, 'cm', { art: 'vergroessern', cm: l, f: k }),
    zahl('Wie lang wird die kurze Seite?', b * k, 'cm', { art: 'vergroessern', cm: b, f: k }),
    ...(niveau >= 3 ? [zahl('Wie viele Zentimeterquadrate hat die Fläche jetzt?', l * k * b * k, 'cm²', { art: 'flaecheVergroessert', l, b, f: k })] : []),
  ] });
  const f = niveau === 3 ? aus(zufall, [4, 10]) : 2, q = ganz(zufall, 3, niveau === 1 ? 9 : 15), cm = f * (q === f ? q + 1 : q);
  a.push({ typ: 'spiegeln4', titel: `Ein Bild wird ${KLEINER[f]} gezeichnet. Eine Linie ist ${cm} cm lang.`, teile: [zahl('Wie lang ist sie danach?', cm / f, 'cm', { art: 'verkleinern', cm, f, wie: KLEINER[f] })] });
  return a;
}

const BAUER = { millionen, runden4, kopf4, addSub4, malSchrift, teilSchrift, kommaGroessen, hohlmasse, zeit4, brueche, umfang, koerper4, sach4, daten4, muster4, spiegeln4, ...BAUER_WELT };

export function baueSeite(typ, niveau, zufall, nr = TYPEN[typ].buch) {
  if (!BAUER[typ]) throw new Error(`Unbekannter Aufgabentyp: ${typ}`);
  const n = Math.max(1, Math.min(niveau, 3));
  return { typ, niveau: n, nr, aufgaben: ohneDoppelte(() => BAUER[typ](zufall, n).slice(0, 5)) };
}
