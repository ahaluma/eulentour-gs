// Die einfachen Teile der Klasse 3 (docs/schule.md#aufgabentypen): Vergleichen und Zählen bis 1000, Plus und Minus
// Schritt für Schritt, die Einmaleins-Reihen und Sachaufgaben mit einem Schritt. Sie sind das Fundament, auf dem die
// schwereren Typen aufbauen, und der Anfang für Kinder, die mit „leicht“ starten. Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle, stellenTeile } from './bausteine.js';

// Die Sprünge eines Rechenstrichs: Hunderter, Zehner, Einer ohne Nullen (wie spruenge in js/schule/hilfen.js).
const spruenge = (y) => stellenTeile(y);

export const VERGLEICH = ['<', '>', '='];
const zeichen = (x, y) => (x < y ? '<' : x > y ? '>' : '=');

// ---------- Zahlen bis 1000 vergleichen, zählen, im Tausenderbuch

function vergleichPaar(zufall, niveau, i) {
  const h = ganz(zufall, 1, 9);
  if (niveau === 1) {
    // Verschiedene Hunderter, oder gleiche Hunderter mit verschiedenen Zehnern.
    const x = h * 100 + ganz(zufall, 0, 99), y = i % 2 ? h * 100 + ((Math.floor((x % 100) / 10) + ganz(zufall, 1, 8)) % 10) * 10 + ganz(zufall, 0, 9) : ganz(zufall, 1, 9) * 100 + ganz(zufall, 0, 99);
    return [x, y === x ? y + 1 : y];
  }
  // Gleiche Hunderter, vertauschte Ziffern (472 und 427) oder eine Zahl gleich.
  const z = ganz(zufall, 1, 9), e = ganz(zufall, 0, 9);
  const x = h * 100 + z * 10 + e;
  if (i === 3) return [x, x];
  const y = i % 2 ? h * 100 + e * 10 + z : h * 100 + z * 10 + ((e + ganz(zufall, 1, 9)) % 10);
  return [x, y];
}

function ordnen(zufall, niveau) {
  const a = [];
  // Vergleichen. Auf ★★★ steht links eine Rechnung, rechts eine Zahl.
  const v = [];
  for (let i = 0; i < 4; i += 1) {
    if (niveau >= 3 && i >= 2) {
      const h = ganz(zufall, 2, 8) * 100, z = ganz(zufall, 1, 9) * 10, plus = i === 2, wert = plus ? h + z : h - z;
      const y = aus(zufall, [wert, wert + 10, wert - 10]);
      const term = plus ? `${h} + ${z}` : `${h} − ${z}`;
      v.push(waehle(`${term} ? ${y}`, VERGLEICH, zeichen(wert, y), { art: 'vergleichTerm', term, wert, y }));
    } else {
      const [x, y] = vergleichPaar(zufall, niveau, i);
      v.push(waehle(`${x} ? ${y}`, VERGLEICH, zeichen(x, y), { art: 'vergleich', x, y }));
    }
  }
  a.push({ typ: 'ordnen', titel: 'Vergleiche. Tippe <, > oder =.', teile: mische(v, zufall) });
  // In Schritten weiterzählen.
  const schritte = niveau === 1 ? [10, 100, 10] : niveau === 2 ? [50, -10, 20] : [25, -50, 250];
  a.push({ typ: 'ordnen', titel: 'Zähle in Schritten weiter.', teile: schritte.map((d) => {
    const start = d > 0 ? ganz(zufall, 1, 5) * 100 + (Math.abs(d) < 100 ? ganz(zufall, 0, 9) * 10 : ganz(zufall, 0, 9)) : ganz(zufall, 5, 9) * 100 + ganz(zufall, 0, 9) * 10;
    const l = [0, 1, 2].map((k) => start + k * d);
    return zahl(`${l.join(', ')}, ?`, start + 3 * d, null, { art: 'reihe', a: l[2], d });
  }) });
  // Im Tausenderbuch steht jede Hunderterseite in Zehnerreihen: rechts +1, links −1, darunter +10, darüber −10.
  const richt = niveau === 1 ? ['rechts', 'unter', 'links'] : ['unter', 'ueber', 'links', 'rechts'];
  a.push({ typ: 'ordnen', titel: 'Im Tausenderbuch: Welche Zahl steht dort?', teile: richt.map((r) => {
    const z = ganz(zufall, 1, 8), e = niveau >= 3 && r === 'rechts' ? 9 : niveau >= 3 && r === 'links' ? 0 : ganz(zufall, 1, 8);
    const n = ganz(zufall, 1, 9) * 100 + z * 10 + e;
    const d = { rechts: 1, links: -1, unter: 10, ueber: -10 }[r];
    const wort = { rechts: 'rechts neben', links: 'links neben', unter: 'unter', ueber: 'über' }[r];
    return zahl(`${wort} ${n}`, n + d, null, { art: 'tausenderbuch', n, wort, d });
  }) });
  if (niveau >= 2) {
    // Kleinste und größte Zahl aus einer Reihe.
    const h = ganz(zufall, 2, 8), l = mische([h * 100 + ganz(zufall, 10, 99), h * 100 + ganz(zufall, 0, 9), (h + 1) * 100 + ganz(zufall, 0, 9), (h - 1) * 100 + ganz(zufall, 90, 99)], zufall);
    const u = [...new Set(l)];
    a.push({ typ: 'ordnen', titel: `Die Zahlen: ${u.join(', ')}`, teile: [
      zahl('Die kleinste Zahl', Math.min(...u), null, { art: 'kleinsteVon', zahlen: u }),
      zahl('Die größte Zahl', Math.max(...u), null, { art: 'groessteVon', zahlen: u }),
    ] });
  }
  return a;
}

// ---------- Plus und Minus Schritt für Schritt (halbschriftlich)

// Zwei Zahlen mit oder ohne Übergang. stufe 1: kein Übergang, 2: Übergang bei den Einern, 3: auch bei den Zehnern.
function paar(zufall, niveau, op) {
  for (let v = 0; v < 200; v += 1) {
    const x = ganz(zufall, 120, 760), y = ganz(zufall, 101, 239);
    const [xe, ye, xz, yz] = [x % 10, y % 10, Math.floor(x / 10) % 10, Math.floor(y / 10) % 10];
    const ue = op === '+' ? xe + ye >= 10 : xe < ye, uz = op === '+' ? xz + yz >= 10 : xz < yz;
    if (op === '−' && y >= x) continue;
    if (op === '+' && x + y > 999) continue;
    if (y % 10 === 0 || Math.floor(y / 10) % 10 === 0) continue;
    if (niveau === 1 && !ue && !uz) return [x, y];
    if (niveau === 2 && ue && !uz) return [x, y];
    if (niveau >= 3 && ue && uz) return [x, y];
  }
  return op === '+' ? [345, 231] : [587, 362];
}

function schrittAufgabe(zufall, niveau, op) {
  const [x, y] = paar(zufall, niveau, op);
  const art = op === '+' ? 'plus' : 'minus', rechne = (p, q) => (op === '+' ? p + q : p - q);
  const teile = [];
  let jetzt = x;
  // Nur der erste Schritt nennt die Startzahl; danach rechnet das Kind mit seinem eigenen Ergebnis weiter, sonst
  // stünde das Ergebnis des Schritts davor schon in der Aufgabe.
  for (const d of spruenge(y)) {
    teile.push(zahl(jetzt === x ? `${x} ${op} ${d}` : `dann ${op} ${d}`, rechne(jetzt, d), null, { art, x: jetzt, y: d }));
    jetzt = rechne(jetzt, d);
  }
  teile.push(zahl(`Also: ${x} ${op} ${y} = ?`, jetzt, null, { art: 'schritteAlso', x, y, op, zwischen: teile.map((t) => t.antwort) }));
  return { typ: 'schritte', titel: `Rechne ${x} ${op} ${y} Schritt für Schritt: erst die Hunderter, dann die Zehner, dann die Einer.`, untereinander: true, teile };
}

function schritte(zufall, niveau) {
  const a = [schrittAufgabe(zufall, niveau, '+'), schrittAufgabe(zufall, niveau, '−'), schrittAufgabe(zufall, Math.max(1, niveau - 1), '+')];
  // Ergänzen bis zum nächsten Hunderter, der Anfang von jedem Übergang.
  const e = [];
  for (let i = 0; i < 3; i += 1) {
    const ziel = ganz(zufall, 2, 9) * 100, x = ziel - (niveau === 1 ? ganz(zufall, 1, 9) * 10 : ganz(zufall, 11, 89));
    e.push(zahl(`${x} + ? = ${ziel}`, ziel - x, null, { art: 'ergaenzen', x, ziel }));
  }
  a.push({ typ: 'schritte', titel: 'Ergänze bis zum vollen Hunderter.', teile: e });
  return a;
}

// ---------- Einmaleins-Reihen: Kernaufgaben, Tauschaufgaben, Umkehraufgaben, Nachbaraufgaben

function reihen(zufall, niveau) {
  const a = [];
  const kern = niveau === 1 ? [2, 5, 10, 2] : [2, 5, 10, aus(zufall, [3, 4])];
  a.push({ typ: 'reihen', titel: 'Kernaufgaben. Rechne.', teile: kern.map((k) => { const y = ganz(zufall, 2, 9); return zahl(`${k} · ${y}`, k * y, null, { art: 'kern', k, y }); }) });
  const t = [];
  for (let i = 0; i < 3; i += 1) {
    const x = ganz(zufall, 3, 9), y = ganz(zufall, 2, 9);
    t.push(zahl(`${x} · ${y} = ${y} · ?`, x, null, { art: 'tausch', x, y }));
  }
  a.push({ typ: 'reihen', titel: 'Tauschaufgaben. Welche Zahl fehlt?', teile: t });
  const u = [];
  for (let i = 0; i < 3; i += 1) {
    const x = ganz(zufall, 2, niveau === 1 ? 5 : 9), y = ganz(zufall, 2, 9);
    u.push(zahl(`${y} · ${x} = ${x * y}, also ${x * y} : ${x} = ?`, y, null, { art: 'umkehr', x, y }));
  }
  a.push({ typ: 'reihen', titel: 'Umkehraufgaben. Die Malaufgabe hilft beim Teilen.', untereinander: true, teile: u });
  if (niveau >= 2) {
    // Nachbaraufgaben: von 5 · 7 zu 6 · 7 oder 4 · 7, von 10 · 7 zu 9 · 7.
    const n = [];
    for (const [k, d] of [[5, 1], [10, -1], [5, -1]]) {
      const y = ganz(zufall, 3, 9);
      n.push(zahl(`${k} · ${y} = ${k * y}. Wie viel ist ${k + d} · ${y}?`, (k + d) * y, null, { art: 'nachbarMal', k, d, y }));
    }
    a.push({ typ: 'reihen', titel: 'Nachbaraufgaben. Nutze die leichte Aufgabe.', untereinander: true, teile: n });
  }
  if (niveau >= 3) {
    const d = [];
    for (let i = 0; i < 2; i += 1) {
      const k = aus(zufall, [2, 3, 4]), y = ganz(zufall, 3, 9);
      d.push(zahl(`${k} · ${y} = ${k * y}. Wie viel ist ${2 * k} · ${y}?`, 2 * k * y, null, { art: 'doppeltMal', k, y }));
    }
    a.push({ typ: 'reihen', titel: 'Verdoppeln. Doppelt so viele Reihen, doppelt so viel.', untereinander: true, teile: d });
  }
  return a;
}

// ---------- Sachaufgaben mit einem Schritt: kurz, eine Rechnung, keine Angabe zu viel

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil', 'Jonte', 'Ben'];

function sachEinfach(zufall, niveau) {
  const k = mische(KINDER, zufall), gross = niveau >= 3 ? 10 : 1;
  const a = [];
  const p1 = ganz(zufall, 12, 48) * gross, p2 = ganz(zufall, 11, 39) * gross;
  a.push({ typ: 'sachEinfach', titel: `${k[0]} hat ${p1} Sammelkarten. ${k[0]} bekommt ${p2} dazu.`, teile: [zahl(`Wie viele Karten hat ${k[0]} jetzt?`, p1 + p2, null, { art: 'sach1', op: '+', a: p1, b: p2, wort: 'dazu' })] });
  const m1 = ganz(zufall, 40, 99) * gross, m2 = ganz(zufall, 11, 39) * gross;
  a.push({ typ: 'sachEinfach', titel: `In der Bücherei stehen ${m1} Bücher im Regal. Die Kinder leihen ${m2} aus.`, teile: [zahl('Wie viele Bücher stehen noch im Regal?', m1 - m2, null, { art: 'sach1', op: '−', a: m1, b: m2, wort: 'weg' })] });
  const r = ganz(zufall, 3, 9), j = ganz(zufall, 3, niveau >= 2 ? 9 : 5);
  a.push({ typ: 'sachEinfach', titel: `Im Klassenzimmer stehen ${r} Tischreihen. In jeder Reihe sitzen ${j} Kinder.`, teile: [zahl('Wie viele Kinder sind es?', r * j, null, { art: 'sach1', op: '·', a: r, b: j, wort: 'je' })] });
  const g = ganz(zufall, 2, niveau >= 2 ? 9 : 5), je = ganz(zufall, 3, 9);
  a.push({ typ: 'sachEinfach', titel: `${g * je} Äpfel werden gerecht an ${g} Kinder verteilt.`, teile: [zahl('Wie viele Äpfel bekommt jedes Kind?', je, null, { art: 'sach1', op: ':', a: g * je, b: g, wort: 'verteilt' })] });
  return mische(a, zufall);
}

export const EINFACH_BAUER = { ordnen, schritte, reihen, sachEinfach };
