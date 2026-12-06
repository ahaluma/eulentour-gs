// Klasse 2 (docs/schule.md#klasse-2), am Hamburger Bildungsplan Mathematik Grundschule ausgerichtet: Zahlen bis
// 100, Plus und Minus mit Übergang, Ergänzen, Verdoppeln und Halbieren, das Einmaleins, Geld, Uhr, Länge, Formen,
// Tabellen und Strichlisten, Zahlenmauern und Sachaufgaben, Lage und Spiegeln, Zufall, gerade und ungerade Zahlen,
// Gewichte vergleichen. Kurze Sätze, weil das Lesen noch neu ist. Dieselbe Form
// wie js/schule/aufgaben.js. Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle, ohneDoppelte } from './bausteine.js';
import { VERGLEICH } from './einfach.js';
import { baueMauer, loeseMauer } from './mauern.js';
import { zahlwort } from './aufgaben.js';
import { RICHTUNG, planFeld, weg, CHANCE, FARBEN } from './weitere.js';
import { halbeFigur } from './raum.js';

export const maxNiveau = () => 3;

export const TYPEN = {
  zahlen100: { name: 'Zahlen bis 100', buch: 6, start: 1, braucht: [], aus: ['zaehlen20', 'vergleichen1'] },
  plus100: { name: 'Plus und Minus bis 100', buch: 12, start: 1, braucht: ['zahlen100'], aus: ['plus20'] },
  ergaenzen100: { name: 'Ergänzen und Platzhalter', buch: 18, start: 1, braucht: ['plus100'], aus: ['zerlegen'] },
  verdoppeln: { name: 'Verdoppeln und Halbieren', buch: 24, start: 1, braucht: [], aus: ['plus20'] },
  einmaleins2: { name: 'Das Einmaleins', buch: 30, start: 1, braucht: ['verdoppeln'] },
  strahl100: { name: 'Zahlenstrahl bis 100', buch: 36, start: 1, braucht: ['zahlen100'], aus: ['strahl20'] },
  geld2: { name: 'Geld: Euro und Cent', buch: 42, start: 1, braucht: ['plus100'], aus: ['geld1'] },
  uhr2: { name: 'Die Uhr', buch: 48, start: 1, braucht: [], aus: ['uhr1'] },
  laenge2: { name: 'Längen und Gewichte', buch: 54, start: 1, braucht: [] },
  formen2: { name: 'Formen und Körper', buch: 60, start: 1, braucht: [], aus: ['formen1'] },
  daten2: { name: 'Strichlisten, Diagramme und Zufall', buch: 66, start: 1, braucht: [], aus: ['daten1'] },
  muster2: { name: 'Zahlenmauern und Muster', buch: 72, start: 1, braucht: ['plus100'], aus: ['muster1'] },
  sach2: { name: 'Rechengeschichten', buch: 78, start: 1, braucht: ['plus100'], aus: ['geschichten1'] },
  lage2: { name: 'Lage und Spiegeln', buch: 84, start: 1, braucht: [], aus: ['lage1'] },
};
export const TYP_IDS = Object.keys(TYPEN);

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil', 'Jonte', 'Ben'];
const zeichen = (x, y) => (x < y ? '<' : x > y ? '>' : '=');
const rechne = (x, op, y) => zahl(`${x} ${op} ${y}`, op === '+' ? x + y : x - y, null, { art: op === '+' ? 'plus' : 'minus', x, y });

// ---------- Zahlen bis 100

function zahlen100(zufall, niveau) {
  const a = [];
  const ze = [0, 1, 2].map((i) => {
    const z = ganz(zufall, 1, 9), e = ganz(zufall, 0, 9);
    // ★★ auch andersherum (4E 7Z), ★★★ gebündelt (3Z 14E).
    if (niveau >= 3 && i === 2) { const e2 = ganz(zufall, 10, 19), z2 = ganz(zufall, 1, 8); return zahl(`${z2}Z ${e2}E`, z2 * 10 + e2, null, { art: 'zehnerEiner', z: z2, e: e2 }); }
    const text = niveau >= 2 && i === 1 ? `${e}E ${z}Z` : `${z}Z ${e}E`;
    return zahl(text, z * 10 + e, null, { art: 'zehnerEiner', z, e, dreh: niveau >= 2 && i === 1 });
  });
  a.push({ typ: 'zahlen100', titel: 'Z sind Zehner, E sind Einer. Schreibe die Zahl.', teile: ze });
  a.push({ typ: 'zahlen100', titel: 'Schreibe die Zahl.', teile: [0, 1].map((i) => { const n = i && niveau >= 2 ? ganz(zufall, 2, 9) * 10 + ganz(zufall, 1, 9) : ganz(zufall, 13, 99); return zahl(zahlwort(n), n, null, { art: 'zahlwort100', n }); }) });
  const n = ganz(zufall, 12, 88), n0 = n % 10 ? n : n + 3;
  a.push({ typ: 'zahlen100', titel: 'Bestimme die Zahl.', teile: [
    zahl(`Vorgänger von ${n}`, n - 1, null, { art: 'vor', n }),
    zahl(`Nachfolger von ${n}`, n + 1, null, { art: 'nach', n }),
    ...(niveau >= 2 ? [zahl(`größerer Nachbarzehner von ${n0}`, Math.ceil(n0 / 10) * 10, null, { art: 'zehnerGross', n: n0 })] : []),
  ] });
  const v = [0, 1, 2].map((i) => {
    const x = ganz(zufall, 11, 98);
    const y = i === 2 && niveau >= 2 ? Number(String(x).split('').reverse().join('')) || x : x + aus(zufall, [-10, 10, -1, 1, -20]);
    return waehle(`${x} ? ${Math.max(1, Math.min(100, y))}`, VERGLEICH, zeichen(x, Math.max(1, Math.min(100, y))), { art: 'vergleich', x, y: Math.max(1, Math.min(100, y)) });
  });
  a.push({ typ: 'zahlen100', titel: 'Vergleiche. Tippe <, > oder =.', teile: v });
  return a;
}

// ---------- Plus und Minus bis 100

// Zwei Zahlen: ★ ohne Übergang (34 + 5, 34 + 20), ★★ mit Übergang an einer Einerzahl (38 + 5), ★★★ zwei zweistellige
// Zahlen mit Übergang (38 + 25).
function paar100(zufall, niveau, op) {
  for (let v = 0; v < 200; v += 1) {
    const x = ganz(zufall, 12, 89), y = niveau === 3 ? ganz(zufall, 12, 59) : aus(zufall, [ganz(zufall, 2, 9), ganz(zufall, 1, 5) * 10]);
    const r = op === '+' ? x + y : x - y;
    if (r < 1 || r > 100) continue;
    const ueber = op === '+' ? (x % 10) + (y % 10) >= 10 : x % 10 < y % 10;
    if (niveau === 1 && !ueber) return [x, y];
    if (niveau >= 2 && ueber && (niveau === 3 || y < 10)) return [x, y];
  }
  return op === '+' ? [34, 5] : [47, 3];
}

function plus100(zufall, niveau) {
  const plus = [0, 1, 2, 3].map(() => rechne(...(([x, y]) => [x, '+', y])(paar100(zufall, niveau, '+'))));
  const minus = [0, 1, 2, 3].map(() => rechne(...(([x, y]) => [x, '−', y])(paar100(zufall, niveau, '−'))));
  const a = [{ typ: 'plus100', titel: 'Rechne.', teile: plus }, { typ: 'plus100', titel: 'Rechne.', teile: minus }];
  // Zehnerübergang in Schritten: erst bis zum vollen Zehner.
  const x = ganz(zufall, 2, 8) * 10 + ganz(zufall, 5, 9), y = ganz(zufall, (10 - (x % 10)) + 1, 9), bis = 10 - (x % 10);
  a.push({ typ: 'plus100', titel: `Rechne ${x} + ${y} in zwei Schritten: erst bis zum vollen Zehner.`, untereinander: true, teile: [
    zahl(`${x} + ${bis}`, x + bis, null, { art: 'plus', x, y: bis }),
    zahl(`dann + ${y - bis}`, x + y, null, { art: 'plus', x: x + bis, y: y - bis }),
  ] });
  return a;
}

// ---------- Ergänzen und Platzhalter

function ergaenzen100(zufall, niveau) {
  const a = [];
  const e = [0, 1, 2].map((i) => {
    const ziel = i === 0 || niveau >= 2 ? 100 : ganz(zufall, 3, 9) * 10;
    const x = niveau === 1 ? ziel - ganz(zufall, 1, 9) * (i === 0 ? 10 : 1) : ziel - ganz(zufall, 11, ziel - 11);
    return zahl(`${x} + ? = ${ziel}`, ziel - x, null, { art: 'ergaenzen', x, ziel });
  });
  a.push({ typ: 'ergaenzen100', titel: 'Wie viel fehlt?', teile: e });
  const p = [];
  const d = ganz(zufall, 3, niveau >= 2 ? 29 : 9), r = ganz(zufall, 20, 60);
  p.push(zahl(`? − ${d} = ${r}`, r + d, null, { art: 'umkehrMinus', d, r }));
  const x = ganz(zufall, 40, 95), w = ganz(zufall, 3, niveau >= 2 ? 29 : 9);
  p.push(zahl(`${x} − ? = ${x - w}`, w, null, { art: 'abstand', x, r: x - w }));
  const s = ganz(zufall, 12, 50), t = ganz(zufall, 3, 40);
  p.push(zahl(`? + ${t} = ${s + t}`, s, null, { art: 'platzPlus', t, s: s + t }));
  a.push({ typ: 'ergaenzen100', titel: 'Welche Zahl fehlt?', teile: p });
  // Tauschaufgabe und Umkehraufgabe: Die Zahlen gehören zusammen.
  const u = ganz(zufall, 21, 59), v = ganz(zufall, 12, 39);
  a.push({ typ: 'ergaenzen100', titel: `${u} + ${v} = ${u + v}. Die Zahlen gehören zusammen.`, teile: [
    zahl(`${v} + ${u} = ?`, u + v, null, { art: 'tauschPlus', x: u, y: v }),
    zahl(`${u + v} − ${v} = ?`, u, null, { art: 'umkehrPlus', x: u, y: v }),
  ] });
  return a;
}

// ---------- Verdoppeln und Halbieren

const GERADE = ['gerade', 'ungerade'];

function verdoppeln(zufall, niveau) {
  const d = [0, 1, 2].map((i) => { const n = niveau === 1 ? (i ? ganz(zufall, 1, 5) * 10 : ganz(zufall, 2, 9)) : niveau === 2 ? ganz(zufall, 11, 24) : ganz(zufall, 15, 49); return zahl(`das Doppelte von ${n}`, 2 * n, null, { art: 'verdoppeln', n }); });
  const h = [0, 1, 2].map((i) => { const n = niveau === 1 ? (i ? ganz(zufall, 1, 5) * 20 : ganz(zufall, 1, 9) * 2) : niveau === 2 ? ganz(zufall, 11, 44) * 2 : (i === 2 ? aus(zufall, [30, 50, 70, 90]) : ganz(zufall, 21, 49) * 2); return zahl(`die Hälfte von ${n}`, n / 2, null, { art: 'halbieren', n }); });
  return [
    { typ: 'verdoppeln', titel: 'Verdopple.', teile: d },
    { typ: 'verdoppeln', titel: 'Halbiere.', teile: h },
    { typ: 'verdoppeln', titel: 'Fast verdoppeln: Nutze das Doppelte.', teile: [0, 1].map(() => { const n = ganz(zufall, niveau >= 2 ? 12 : 3, niveau >= 2 ? 40 : 9); return zahl(`${n} + ${n + 1}`, 2 * n + 1, null, { art: 'fastDoppelt', n }); }) },
    // Gerade Zahlen lassen sich ohne Rest halbieren.
    { typ: 'verdoppeln', titel: 'Gerade oder ungerade? Tippe.', teile: [0, 1, 2].map(() => { const n = ganz(zufall, niveau === 1 ? 2 : 11, niveau === 1 ? 20 : niveau === 2 ? 60 : 99); return waehle(String(n), GERADE, n % 2 ? 'ungerade' : 'gerade', { art: 'geradeUngerade', n }); }) },
  ];
}

// ---------- Das Einmaleins

function einmaleins2(zufall, niveau) {
  const reihen = niveau === 1 ? [2, 5, 10] : niveau === 2 ? [2, 3, 4, 5, 10] : [3, 4, 6, 7, 8, 9];
  const kern = (k, y) => (k <= 5 || k === 10 ? zahl(`${k} · ${y}`, k * y, null, { art: 'kern', k, y }) : zahl(`${k} · ${y}`, k * y, null, { art: 'mal', x: k, y }));
  const m = [0, 1, 2, 3].map(() => kern(aus(zufall, reihen), ganz(zufall, 1, 10)));
  const g = [0, 1, 2].map(() => { const k = aus(zufall, reihen), y = ganz(zufall, 2, 10); return zahl(`${k * y} : ${k}`, y, null, { art: 'geteilt', x: k, y }); });
  const a = [{ typ: 'einmaleins2', titel: 'Rechne.', teile: m }, { typ: 'einmaleins2', titel: 'Teile. Denk an die Malaufgabe.', teile: g }];
  // Malaufgaben zu einem Bild: Reihen mit Punkten.
  const r = ganz(zufall, 2, 5), s = ganz(zufall, 2, 6);
  a.push({ typ: 'einmaleins2', titel: `Im Bild sind ${r} Reihen mit je ${s} Punkten.`, bild: { art: 'punkte', reihen: r, spalten: s }, teile: [zahl('Wie viele Punkte sind es?', r * s, null, { art: 'kern', k: r, y: s })] });
  if (niveau >= 2) a.push({ typ: 'einmaleins2', titel: 'Tauschaufgaben.', teile: [0, 1].map(() => { const x = ganz(zufall, 3, 9), y = ganz(zufall, 2, 9); return zahl(`${x} · ${y} = ${y} · ?`, x, null, { art: 'tausch', x, y }); }) });
  return a;
}

// ---------- Zahlenstrahl bis 100

function strahl100(zufall, niveau) {
  const schritt = niveau === 1 ? 1 : niveau === 2 ? aus(zufall, [1, 2, 5]) : aus(zufall, [2, 5]), striche = 20;
  const start = niveau === 1 ? ganz(zufall, 0, 8) * 10 : schritt === 5 ? 0 : ganz(zufall, 0, Math.floor((100 - schritt * striche) / 10)) * 10;
  const beschriftet = niveau >= 3 ? [5, 10] : [0, 10];
  const frei = mische([...Array(striche + 1).keys()].filter((i) => !beschriftet.includes(i) && i % 5 !== 0), zufall).slice(0, 3).sort((x, y) => x - y);
  const namen = ['A', 'B', 'C'];
  const b = beschriftet.map((i) => [i, start + i * schritt]);
  const a = [{ typ: 'strahl100', titel: schritt === 1 ? 'Welche Zahlen gehören zu den Pfeilen?' : 'Welche Zahlen gehören zu den Pfeilen? Wie groß ist ein Schritt?', bild: { art: 'strahl', start, schritt, striche, beschriftet: b, pfeile: frei.map((i, k) => [i, namen[k]]) },
    teile: frei.map((i, k) => zahl(`Pfeil ${namen[k]}`, start + i * schritt, null, { art: 'pfeil', start, schritt, i, beschriftet: b, name: namen[k] })) }];
  // Zählen in Schritten.
  const d = niveau === 1 ? aus(zufall, [2, 10]) : aus(zufall, [5, 3, 4]), s0 = ganz(zufall, 1, 30);
  a.push({ typ: 'strahl100', titel: 'Zähle weiter.', teile: [zahl(`${s0}, ${s0 + d}, ${s0 + 2 * d}, ?`, s0 + 3 * d, null, { art: 'reihe', a: s0 + 2 * d, d }), zahl(`${s0 + 40}, ${s0 + 40 - d}, ${s0 + 40 - 2 * d}, ?`, s0 + 40 - 3 * d, null, { art: 'reihe', a: s0 + 40 - 2 * d, d: -d })] });
  return a;
}

// ---------- Geld: Euro und Cent

const MUENZEN = [50, 20, 10, 5, 2, 1];

function geld2(zufall, niveau) {
  const a = [];
  const m = mische(MUENZEN, zufall).slice(0, niveau === 1 ? 2 : 3).sort((x, y) => y - x);
  a.push({ typ: 'geld2', titel: `Im Geldbeutel sind ${m.map((x) => `eine ${x}-Cent-Münze`).join(', ')}.`, teile: [zahl('Wie viel Cent sind es?', m.reduce((s, x) => s + x, 0), 'ct', { art: 'muenzSumme', muenzen: m })] });
  const e = ganz(zufall, 2, 9), c = niveau === 1 ? 0 : ganz(zufall, 1, 9) * 10;
  a.push({ typ: 'geld2', titel: '1 € = 100 ct.', teile: [c ? zahl(`${e} € ${c} ct = ? ct`, e * 100 + c, null, { art: 'euroCent', e, c }) : zahl(`${e} € = ? ct`, e * 100, null, { art: 'euroCent', e, c: 0 }), zahl(`${e * 100} ct = ? €`, e, null, { art: 'zurueckGr', n: e * 100, gr: '€', kl: 'ct', f: 100 })] });
  const preis = niveau === 1 ? ganz(zufall, 1, 9) * 10 : ganz(zufall, 11, 95), bezahlt = niveau === 3 ? 100 : Math.ceil((preis + 1) / 10) * 10 + (niveau === 1 ? 10 : 0);
  a.push({ typ: 'geld2', titel: `Ein Eis kostet ${preis} ct. ${aus(zufall, KINDER)} bezahlt mit ${bezahlt === 100 ? '1 €' : `${bezahlt} ct`}.`, teile: [zahl('Wie viel Rückgeld gibt es?', bezahlt - preis, 'ct', { art: 'rueck2', preis, bezahlt })] });
  if (niveau >= 2) {
    const s = [ganz(zufall, 2, 9), ganz(zufall, 2, 9)];
    a.push({ typ: 'geld2', titel: `Ein Buch kostet ${s[0]} €, ein Ball ${s[1]} €.`, teile: [zahl('Wie viel kostet beides?', s[0] + s[1], '€', { art: 'sach1', op: '+', a: s[0], b: s[1], wort: 'dazu' })] });
  }
  return a;
}

// ---------- Die Uhr

function uhr2(zufall, niveau) {
  const a = [];
  for (let i = 0; i < 2; i += 1) {
    const h = ganz(zufall, 1, 12), m = niveau === 1 ? aus(zufall, [0, 30]) : niveau === 2 ? aus(zufall, [0, 15, 30, 45]) : ganz(zufall, 1, 11) * 5;
    a.push({ typ: 'uhr2', titel: 'Lies die Uhr ab. Der kleine Zeiger zeigt die Stunde, der große die Minuten.', bild: { art: 'uhr', h, m }, teile: [
      zahl('Stunde:', h, 'Uhr', { art: 'uhrStunde', h, m }),
      zahl('Minuten danach:', m, 'min', { art: 'uhrMinute', h, m }),
    ] });
  }
  a.push({ typ: 'uhr2', titel: 'Wie viele Minuten?', teile: [
    zahl('Eine Stunde hat ? Minuten.', 60, null, { art: 'stundeMinuten', teil: 1 }),
    zahl('Eine halbe Stunde hat ? Minuten.', 30, null, { art: 'stundeMinuten', teil: 2 }),
    ...(niveau >= 2 ? [zahl('Eine Viertelstunde hat ? Minuten.', 15, null, { art: 'stundeMinuten', teil: 4 })] : []),
  ] });
  const von = ganz(zufall, 7, 16), d = niveau === 1 ? 1 : ganz(zufall, 2, 4);
  a.push({ typ: 'uhr2', titel: `Das Training beginnt um ${von} Uhr und dauert ${d} ${d === 1 ? 'Stunde' : 'Stunden'}.`, teile: [zahl('Um wie viel Uhr ist es zu Ende?', von + d, 'Uhr', { art: 'stundenDazu', von, d })] });
  return a;
}

// ---------- Zentimeter und Meter

function laenge2(zufall, niveau) {
  const a = [];
  const m = ganz(zufall, 2, 9), cm = ganz(zufall, 1, 9) * 10;
  a.push({ typ: 'laenge2', titel: '1 m = 100 cm.', teile: [
    zahl(`${m} m = ? cm`, m * 100, null, { art: 'umrechnenGr', n: m, gr: 'm', kl: 'cm', f: 100 }),
    ...(niveau >= 2 ? [zahl(`1 m ${cm} cm = ? cm`, 100 + cm, null, { art: 'gemischtGr', g: 1, r: cm, gr: 'm', kl: 'cm', f: 100 })] : []),
    zahl(`${m * 100} cm = ? m`, m, null, { art: 'zurueckGr', n: m * 100, gr: 'm', kl: 'cm', f: 100 }),
  ] });
  // Strecken zusammen und Unterschied.
  const s1 = ganz(zufall, 5, niveau >= 2 ? 45 : 15), s2 = ganz(zufall, 3, niveau >= 2 ? 35 : 9);
  a.push({ typ: 'laenge2', titel: `Ein Stift ist ${s1 + s2} cm lang, ein Radiergummi ${s2} cm.`, teile: [zahl('Wie viel länger ist der Stift?', s1, 'cm', { art: 'mehrAls', a: s1 + s2, b: s2, nameA: 'Stift', nameB: 'Radiergummi' })] });
  const l = mische([['Bleistift', 'cm'], ['Tür', 'm'], ['Daumen', 'cm'], ['Schulhof', 'm']], zufall).slice(0, 3);
  a.push({ typ: 'laenge2', titel: 'Misst man das in cm oder in m?', teile: l.map(([ding, e]) => waehle(ding, ['cm', 'm'], e, { art: 'einheitWahl', ding, e })) });
  // Gewichte vergleichen: Dinge, die weit auseinanderliegen, ★★ die Waage mit gleich schweren Würfeln.
  const p = [0, 1].map(() => { const i = ganz(zufall, 0, SCHWER.length - 3), j = ganz(zufall, i + 2, SCHWER.length - 1); return zufall() < 0.5 ? [SCHWER[i], SCHWER[j]] : [SCHWER[j], SCHWER[i]]; });
  a.push({ typ: 'laenge2', titel: 'Was ist schwerer?', teile: p.map(([x, y]) => { const schwer = SCHWER.indexOf(x) > SCHWER.indexOf(y) ? x : y; return waehle(`${x} oder ${y}`, [x, y], schwer, { art: 'schwerer', schwer, leicht: schwer === x ? y : x }); }) });
  if (niveau >= 2) {
    const li = ganz(zufall, 2, 9), re = aus(zufall, [li + ganz(zufall, 1, 6), Math.max(1, li - ganz(zufall, 1, li - 1))]);
    a.push({ typ: 'laenge2', titel: `Auf der Waage liegen links ${li} Würfel und rechts ${re} Würfel. Jeder Würfel wiegt gleich viel.`, teile: [
      waehle('Welche Seite ist schwerer?', ['links', 'rechts'], li > re ? 'links' : 'rechts', { art: 'waageSeite', li, re }),
      zahl('Wie viele Würfel musst du auf die leichtere Seite legen, damit beide gleich schwer sind?', Math.abs(li - re), null, { art: 'waageAusgleich', li, re }),
    ] });
  }
  return a;
}

// Vom Leichten zum Schweren: jedes Ding wiegt deutlich mehr als das davor.
const SCHWER = ['Feder', 'Bleistift', 'Apfel', 'Buch', 'Katze', 'Fahrrad', 'Kuh', 'Auto', 'Elefant'];

// ---------- Formen und Körper

const FORMEN2 = [['Dreieck', 3], ['Quadrat', 4], ['Rechteck', 4], ['Sechseck', 6]];

function formen2(zufall, niveau) {
  const a = [];
  const [name, ecken] = aus(zufall, FORMEN2);
  a.push({ typ: 'formen2', titel: `Das ist ein ${name}.`, bild: { art: 'form', name }, teile: [zahl('Wie viele Ecken?', ecken, null, { art: 'ecken', name, was: 'Ecken', zahl: ecken }), zahl('Wie viele Seiten?', ecken, null, { art: 'ecken', name, was: 'Seiten', zahl: ecken })] });
  const frage = mische([['Welche Form hat 3 Ecken?', 'Dreieck'], ['Welche Form hat keine Ecke?', 'Kreis'], ['Welche Form hat 4 gleich lange Seiten?', 'Quadrat']], zufall).slice(0, niveau === 1 ? 2 : 3);
  a.push({ typ: 'formen2', titel: 'Tippe die richtige Form.', teile: frage.map(([t, r]) => waehle(t, ['Dreieck', 'Quadrat', 'Kreis'], r, { art: 'formWahl', frage: t })) });
  const rollt = mische([['Kugel', 'ja'], ['Würfel', 'nein'], ['Quader', 'nein'], ['Zylinder', 'ja']], zufall).slice(0, 3);
  a.push({ typ: 'formen2', titel: 'Kann der Körper rollen?', teile: rollt.map(([k, r]) => waehle(k, ['ja', 'nein'], r, { art: 'rollt', name: k })) });
  if (niveau >= 2) a.push({ typ: 'formen2', titel: 'Denk an einen Würfel.', bild: { art: 'koerper', name: 'Würfel' }, teile: [zahl('Wie viele Flächen hat er?', 6, null, { art: 'koerperZaehlen4', name: 'Würfel', was: 'Flächen', n: 6 }), zahl('Wie viele Ecken?', 8, null, { art: 'koerperZaehlen4', name: 'Würfel', was: 'Ecken', n: 8 })] });
  return a;
}

// ---------- Strichlisten und Diagramme

export const strich = (n) => `${'||||| '.repeat(Math.floor(n / 5))}${'|'.repeat(n % 5)}`.trim();

function daten2(zufall, niveau) {
  const a = [];
  const tiere = mische(['Hunde', 'Katzen', 'Hasen', 'Fische'], zufall).slice(0, 3), n = tiere.map(() => ganz(zufall, 2, niveau === 1 ? 9 : 14));
  a.push({ typ: 'daten2', titel: 'Die Klasse hat abgestimmt: Welche Tiere mögen die Kinder am liebsten? Fünf Striche sind ein Bündel.', bild: { art: 'tabelle', kopf: ['Tier', 'Striche'], zeilen: tiere.map((t, i) => [t, strich(n[i])]) }, teile: [
    zahl(`Wie viele Kinder mögen ${tiere[0]}?`, n[0], null, { art: 'strichliste', n: n[0], tier: tiere[0] }),
    zahl('Wie viele Kinder haben abgestimmt?', n.reduce((s, x) => s + x, 0), null, { art: 'summeDaten', werte: n, namen: tiere }),
  ] });
  const tage = ['Mo', 'Di', 'Mi', 'Do'], w = tage.map(() => ganz(zufall, 1, 8));
  const [i1, i2] = [0, 1, 2, 3].sort((p, q) => w[q] - w[p]).slice(0, 2);
  a.push({ typ: 'daten2', titel: 'So viele Kinder kamen mit dem Rad.', bild: { art: 'saeulen', daten: tage.map((t, i) => [t, w[i]]), skala: 1 }, teile: [
    zahl(`Wie viele am ${tage[0]}?`, w[0], null, { art: 'ablesen', name: tage[0], wert: w[0], skala: 1 }),
    ...(niveau >= 2 && w[i1] !== w[i2] ? [zahl(`Wie viele mehr am ${tage[i1]} als am ${tage[i2]}?`, w[i1] - w[i2], null, { art: 'mehrAls', a: w[i1], b: w[i2], nameA: tage[i1], nameB: tage[i2] })] : []),
  ] });
  const h = ganz(zufall, 2, 3), p = ganz(zufall, 2, 3);
  a.push({ typ: 'daten2', titel: `${aus(zufall, KINDER)} hat ${h} Hosen und ${p} T-Shirts.`, teile: [zahl('Wie viele Paare aus Hose und T-Shirt gibt es?', h * p, null, { art: 'kombiPaare', h, p })] });
  // Zufall: Kugeln im Sack, ★★★ welche Farbe eher.
  const [f1, f2, f3] = mische(FARBEN, zufall), n1 = ganz(zufall, 2, 6), n2 = ganz(zufall, 2, 5);
  const im = [[f1, n1], [f2, n2]];
  a.push({ typ: 'daten2', titel: `Im Sack sind ${n1} ${f1[1]} und ${n2} ${f2[1]} Kugeln. Du ziehst eine, ohne hinzusehen.`, bild: { art: 'kugeln', farben: im.map(([f, k]) => [f[2], k]) },
    teile: mische([f1, f3, ...(niveau >= 2 ? [f2] : [])], zufall).map((f) => { const k = im.find(([g]) => g === f)?.[1] ?? 0; return waehle(`Du ziehst eine ${f[1]} Kugel.`, CHANCE, k ? 'möglich' : 'unmöglich', { art: 'chance', farbe: f[1], anzahl: k, gesamt: n1 + n2 }); }) });
  if (niveau >= 3) a.push({ typ: 'daten2', titel: 'Ein Spielwürfel hat die Augen 1 bis 6.', teile: mische([['Du würfelst eine 7.', 'unmöglich', 'gibt es nicht'], ['Du würfelst eine Zahl kleiner als 7.', 'sicher', 'sind alle'], [`Du würfelst eine ${ganz(zufall, 1, 6)}.`, 'möglich', 'ist eine von sechs']], zufall).map(([t, r, warum]) => waehle(t, CHANCE, r, { art: 'wuerfelChance', satz: t, warum })) });
  return a;
}

// ---------- Zahlenmauern und Muster

function muster2(zufall, niveau) {
  const a = [];
  const unten = [0, 1, 2].map(() => ganz(zufall, 2, niveau === 1 ? 15 : 25)), steine = baueMauer(unten);
  const alle = steine.flatMap((reihe, r) => reihe.map((_, i) => [r, i]));
  const versteckt = niveau === 3 ? [[0, 1], [1, 1], [2, 0]] : alle.filter(([r]) => r > 0);
  const weg = loeseMauer(steine, versteckt) ?? loeseMauer(steine, alle.filter(([r]) => r > 0));
  const namen = new Map(weg.map((s, k) => [`${s.r}-${s.i}`, 'ABC'[k]]));
  const wert = ([r, i]) => steine[r][i], name = ([r, i]) => namen.get(`${r}-${i}`) ?? null;
  a.push({ typ: 'muster2', titel: 'Zahlenmauer: Jeder Stein ist die Summe der zwei Steine darunter.', bild: { art: 'mauer', steine: steine.map((reihe, r) => reihe.map((x, i) => namen.get(`${r}-${i}`) ?? x)) },
    teile: weg.map((s) => zahl(`Stein ${namen.get(`${s.r}-${s.i}`)}`, steine[s.r][s.i], null, { art: s.wie === 'summe' ? 'mauerSumme' : 'mauerMinus', a: wert(s.aus[0]), b: wert(s.aus[1]), nameA: name(s.aus[0]), nameB: name(s.aus[1]) })) });
  // Rechendreieck innen bekannt.
  const [x, y, z] = [0, 1, 2].map(() => ganz(zufall, 3, niveau === 1 ? 20 : 40));
  a.push({ typ: 'muster2', titel: 'Rechendreieck: Außen steht die Summe der zwei Zahlen daneben.', bild: { art: 'dreieck', innen: [x, y, z], aussen: ['A', 'B', 'C'] }, teile: [
    zahl('Feld A', x + y, null, { art: 'dreieckSumme', x, y }), zahl('Feld B', y + z, null, { art: 'dreieckSumme', x: y, y: z }), zahl('Feld C', x + z, null, { art: 'dreieckSumme', x, y: z })] });
  // Päckchen: Was fällt auf?
  const s = ganz(zufall, 2, 6), d = aus(zufall, [1, 10]);
  a.push({ typ: 'muster2', titel: 'Rechne das Päckchen. Was fällt dir auf?', untereinander: true, teile: [0, 1, 2, 3].map((k) => zahl(`${s + k * d} + ${s * 2}`, s + k * d + s * 2, null, { art: 'paeckchen', x: s + k * d, y: s * 2, d, k })) });
  return a;
}

// ---------- Rechengeschichten

function sach2(zufall, niveau) {
  const k = mische(KINDER, zufall), a = [];
  const n1 = ganz(zufall, 12, niveau === 1 ? 40 : 60), n2 = ganz(zufall, 5, niveau === 1 ? 9 : 35);
  a.push({ typ: 'sach2', titel: `${k[0]} hat ${n1} Murmeln. ${k[0]} bekommt ${n2} dazu.`, teile: [zahl('Wie viele sind es jetzt?', n1 + n2, null, { art: 'sach1', op: '+', a: n1, b: n2, wort: 'dazu' })] });
  const m1 = ganz(zufall, 30, 90), m2 = ganz(zufall, 5, niveau === 1 ? 9 : 25);
  a.push({ typ: 'sach2', titel: `Im Bus sitzen ${m1} Leute. ${m2} steigen aus.`, teile: [zahl('Wie viele sitzen noch im Bus?', m1 - m2, null, { art: 'sach1', op: '−', a: m1, b: m2, wort: 'weg' })] });
  const r = ganz(zufall, 2, 5), j = aus(zufall, niveau === 1 ? [2, 5, 10] : [3, 4, 5, 6]);
  a.push({ typ: 'sach2', titel: `${r} Kinder haben je ${j} Sticker.`, teile: [zahl('Wie viele Sticker sind es zusammen?', r * j, null, { art: 'sach1', op: '·', a: r, b: j, wort: 'je' })] });
  if (niveau >= 2) {
    const g = ganz(zufall, 2, 5), je = ganz(zufall, 2, 6);
    a.push({ typ: 'sach2', titel: `${g * je} Kekse werden gerecht an ${g} Kinder verteilt.`, teile: [zahl('Wie viele bekommt jedes Kind?', je, null, { art: 'sach1', op: ':', a: g * je, b: g, wort: 'verteilt' })] });
  }
  return a;
}

// ---------- Lage und Spiegeln

// Wege im Plan (je Stern ein Zug mehr), Nachbarfelder, eine Figur an der Spiegelachse: wie viele Kästchen mit dem
// Spiegelbild, ★★ in welcher Spalte es liegt.
function lage2(zufall, niveau) {
  const a = [], breite = 5, hoehe = 4;
  const w = [0, 1].map(() => weg(zufall, breite, hoehe, niveau));
  a.push({ typ: 'lage2', titel: 'Im Plan hat jedes Feld eine Zahl. Geh den Weg. Wo landest du?', bild: { art: 'plan', breite, hoehe }, untereinander: true, teile: w.map((x) => zahl(`Start auf ${x.start}: ${x.zuege.map(([n, r]) => `${n} nach ${r}`).join(', dann ')}.`, x.ziel, null, { art: 'planWeg', breite, ...x })) });
  const x0 = ganz(zufall, 1, breite - 2), y0 = ganz(zufall, 1, hoehe - 2), f = planFeld(breite, x0, y0);
  const wo = { rechts: 'rechts', links: 'links', oben: 'darüber', unten: 'darunter' };
  a.push({ typ: 'lage2', titel: `Welches Feld liegt direkt neben Feld ${f}?`, bild: { art: 'plan', breite, hoehe, start: f }, teile: mische(Object.keys(wo), zufall).slice(0, niveau === 1 ? 2 : 3).map((r) => zahl(wo[r], planFeld(breite, x0 + RICHTUNG[r][0], y0 + RICHTUNG[r][1]), null, { art: 'planNachbar', breite, feld: f, richtung: r })) });
  const achse = 4, halb = halbeFigur(zufall, achse, 4, niveau + 2), links = Math.min(...halb.map(([x]) => x));
  a.push({ typ: 'lage2', titel: 'Die rote Linie ist die Spiegelachse. Ergänze die Figur im Kopf.', bild: { art: 'gitter', breite: 8, hoehe: 4, felder: halb, achse }, teile: [
    zahl('Wie viele Kästchen sind dann gefärbt?', 2 * halb.length, null, { art: 'spiegelKaestchen', n: halb.length }),
    ...(niveau >= 2 ? [zahl('Das Kästchen ganz links: In welcher Spalte liegt sein Spiegelbild?', 2 * achse - links, null, { art: 'spiegelSpalte', x: links + 1, achse })] : []),
  ] });
  return a;
}

const BAUER = { zahlen100, plus100, ergaenzen100, verdoppeln, einmaleins2, strahl100, geld2, uhr2, laenge2, formen2, daten2, muster2, sach2, lage2 };

export function baueSeite(typ, niveau, zufall, nr = TYPEN[typ].buch) {
  if (!BAUER[typ]) throw new Error(`Unbekannter Aufgabentyp: ${typ}`);
  const n = Math.max(1, Math.min(niveau, 3));
  return { typ, niveau: n, nr, aufgaben: ohneDoppelte(() => BAUER[typ](zufall, n).slice(0, 5)) };
}

