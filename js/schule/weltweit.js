// Themen der Klasse 4 aus den Lehrplänen anderer Länder (docs/schule.md#themen-aus-anderen-ländern): Russland,
// China, Iran, USA, Japan, Frankreich und England verlangen bis zum Ende der Grundschulzeit mehr als der Hamburger
// Bildungsplan, vor allem Dezimalzahlen, Brüche als Zahlen, Winkel, Begriffe der Geometrie, Flächeneinheiten,
// Klammern, Gleichungen mit x und Sachaufgaben mit Geschwindigkeit, Preis und Menge sowie Knobelaufgaben.
// Alles auf Deutsch und in deutscher Schreibweise (Komma, ·, :). Jede Frage hat mehrere Formulierungen, wie sie in
// den Ländern üblich sind, übersetzt; der Zufall wählt eine. Antworten sind ganze Zahlen oder Knöpfe, weil der
// Ziffernblock kein Komma kennt. Rein: der Zufall kommt von außen.
import { ganz, aus, mische, zahl, waehle } from './bausteine.js';
import { VERGLEICH } from './einfach.js';

export const TYPEN_WELT = {
  dezimal: { name: 'Dezimalzahlen', buch: 104, start: 1, braucht: [], aus: ['stellen', 'geld'] },
  bruchzahlen: { name: 'Brüche vergleichen und addieren', buch: 110, start: 1, braucht: ['brueche'], aus: ['einmaleins'] },
  winkel: { name: 'Winkel', buch: 116, start: 1, braucht: [], aus: ['formen'] },
  figuren4: { name: 'Linien, Vierecke und Kreise', buch: 122, start: 1, braucht: [], aus: ['formen'] },
  flaechen4: { name: 'Flächeneinheiten', buch: 128, start: 1, braucht: ['umfang'], aus: ['formen', 'groessen'] },
  klammern: { name: 'Klammern und Punkt vor Strich', buch: 134, start: 1, braucht: [], aus: ['einmaleins', 'kopf'] },
  gleichungen: { name: 'Gleichungen mit x', buch: 140, start: 1, braucht: [], aus: ['raetsel', 'einmaleins'] },
  sachGroessen: { name: 'Sachaufgaben: Tempo, Preis und Menge', buch: 146, start: 1, braucht: [], aus: ['sach', 'einmaleins'] },
  knobeln: { name: 'Knobel-Sachaufgaben', buch: 152, start: 1, braucht: ['sachGroessen'], aus: ['sach', 'raetsel'] },
};

const KINDER = ['Malia', 'Fiete', 'Ida', 'Kerem', 'Lotta', 'Yusuf', 'Pia', 'Emil', 'Jonte', 'Ben'];
const zeichen = (x, y) => (x < y ? '<' : x > y ? '>' : '=');
// Eine von mehreren Formulierungen derselben Frage.
const sag = (zufall, liste, w) => aus(zufall, liste)(w);
const zweiKinder = (zufall) => mische(KINDER, zufall).slice(0, 2);

// Dezimalzahl aus Hundertsteln, so kurz wie möglich: 50 → 0,5, 245 → 2,45, 300 → 3.
export function komma(h) {
  const g = Math.floor(h / 100), r = h % 100;
  if (!r) return `${g}`;
  return r % 10 ? `${g},${String(r).padStart(2, '0')}` : `${g},${r / 10}`;
}

// ---------- Dezimalzahlen (Japan und China ab Klasse 3, USA, Frankreich und Iran in Klasse 4, England Year 3 bis 5)

function dezimal(zufall, niveau) {
  const a = [];
  const s = [];
  const z = ganz(zufall, 1, 9), z2 = ganz(zufall, 1, 9);
  s.push(zahl(sag(zufall, [({ z }) => `0,${z} = ? Zehntel`, ({ z }) => `Wie viele Zehntel sind 0,${z}?`, ({ z }) => `0,${z} sind ? Zehntel`], { z }), z, null, { art: 'zehntel', h: z * 10 }));
  s.push(zahl(sag(zufall, [({ z }) => `${z} Zehntel = 0,?`, ({ z }) => `${z}/10 = 0,?`], { z: z2 }), z2, null, { art: 'zehntelZiffer', z: z2 }));
  if (niveau >= 2) { const g = ganz(zufall, 1, 4), e = ganz(zufall, 1, 9); s.push(zahl(sag(zufall, [({ d }) => `${d} = ? Zehntel`, ({ d }) => `Wie viele Zehntel sind ${d}?`], { d: `${g},${e}` }), g * 10 + e, null, { art: 'zehntel', h: g * 100 + e * 10 })); }
  // Die Hundertstel sind nie 0, sonst stünde die Stelle gar nicht da.
  const x = ganz(zufall, 1, 9) * 100 + ganz(zufall, 1, 9) * 10 + ganz(zufall, 1, 9);
  s.push(niveau === 3
    ? zahl(sag(zufall, [({ d }) => `${d} = ? Hundertstel`, ({ d }) => `Wie viele Hundertstel sind ${d}?`], { d: komma(x) }), x, null, { art: 'hundertstel', h: x })
    : zahl(sag(zufall, [({ d }) => `Welche Ziffer steht in ${d} bei den Hundertsteln?`, ({ d }) => `${d}: Welche Ziffer ist an der Hundertstelstelle?`, ({ d }) => `Wie viele Hundertstel zeigt die letzte Ziffer von ${d}?`], { d: komma(x) }), x % 10, null, { art: 'hundertstelZiffer', h: x }));
  a.push({ typ: 'dezimal', titel: sag(zufall, [() => 'Nach dem Komma kommen erst die Zehntel, dann die Hundertstel.', () => 'Lies die Dezimalzahl genau. Die erste Stelle nach dem Komma sind die Zehntel.'], {}), untereinander: true, teile: s });
  // Vergleichen: die Falle 0,5 und 0,45 (längere Zahl ist nicht größer).
  const v = [];
  const z1 = ganz(zufall, 2, 8) * 10, z1b = z1 - ganz(zufall, 1, 9);
  v.push(waehle(`${komma(z1)} ? ${komma(z1b)}`, VERGLEICH, zeichen(z1, z1b), { art: 'vergleichKomma', x: z1, y: z1b }));
  const g = ganz(zufall, 1, 5) * 100 + ganz(zufall, 1, 9) * 10, g2 = g + ganz(zufall, 1, 9);
  v.push(waehle(`${komma(g)} ? ${komma(g2)}`, VERGLEICH, '<', { art: 'vergleichKomma', x: g, y: g2 }));
  const q = ganz(zufall, 1, 9) * 10;
  v.push(niveau >= 2
    ? waehle(`${komma(100 + q)} ? ${komma(100 + q / 10)}`, VERGLEICH, '>', { art: 'vergleichKomma', x: 100 + q, y: 100 + q / 10 })
    : waehle(`${komma(q)} ? ${komma(q)}0`, VERGLEICH, '=', { art: 'vergleichKomma', x: q, y: q, null: true }));
  a.push({ typ: 'dezimal', titel: sag(zufall, [() => 'Vergleiche. Tippe <, > oder =.', () => 'Welche Zahl ist größer? Tippe <, > oder =.', () => 'Setze das richtige Zeichen ein: <, > oder =.'], {}), teile: mische(v, zufall) });
  // Die größte Zahl.
  const k = ganz(zufall, 1, 8), drei = mische([k * 100 + 50, k * 100 + 9, k * 100 + 45], zufall);
  a.push({ typ: 'dezimal', titel: sag(zufall, [() => 'Welche Zahl ist am größten?', () => 'Tippe die größte Zahl an.', () => 'Ordne im Kopf. Welche Zahl ist die größte?'], {}), teile: [
    waehle(drei.map(komma).join('   '), drei.map(komma), komma(Math.max(...drei)), { art: 'groessteKomma', l: drei }),
  ] });
  // Bruch und Dezimalzahl.
  if (niveau >= 2) {
    const paare = mische([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [3, 10, 30]], zufall).slice(0, 2);
    a.push({ typ: 'dezimal', titel: sag(zufall, [() => 'Welche Dezimalzahl ist gleich viel?', () => 'Schreibe den Bruch als Dezimalzahl.', () => 'Welche Kommazahl hat denselben Wert?'], {}), teile: paare.map(([zz, n, h]) => {
      const falsch = [`${zz},${n}`, komma(h + 5 > 99 ? h - 5 : h + 5)];
      return waehle(`${zz}/${n} =`, mische([komma(h), ...falsch], zufall), komma(h), { art: 'bruchKomma', z: zz, n, h });
    }) });
  }
  // Rechnen: Zehntel plus Zehntel, ★★★ mit Hundertsteln. Falle: 0,6 + 0,7 = 0,13.
  const r = [];
  for (let i = 0; i < 2; i += 1) {
    const x1 = niveau === 3 ? ganz(zufall, 101, 499) : ganz(zufall, 2, 9) * 10, y1 = niveau === 3 ? ganz(zufall, 2, 9) * 10 : ganz(zufall, 2, 9) * 10;
    const minus = i === 1 && niveau >= 2;
    const [xx, yy] = minus ? [x1 + y1, y1] : [x1, y1], erg = minus ? xx - yy : xx + yy;
    const falsch = minus ? komma(erg + 10) : (x1 < 100 && x1 / 10 + y1 / 10 >= 10 ? `0,${x1 / 10 + y1 / 10}` : komma(erg + 1));
    const wahl = [...new Set([komma(erg), falsch, komma(erg + (erg > 10 ? -10 : 100))])];
    r.push(waehle(`${komma(xx)} ${minus ? '−' : '+'} ${komma(yy)} =`, mische(wahl, zufall), komma(erg), { art: 'plusKomma', x: xx, y: yy, op: minus ? '−' : '+' }));
  }
  a.push({ typ: 'dezimal', titel: sag(zufall, [() => 'Rechne. Zehntel zu Zehnteln, Hundertstel zu Hundertsteln.', () => 'Rechne und tippe das Ergebnis an.'], {}), teile: r });
  return a;
}

// ---------- Brüche vergleichen und addieren (USA, Japan Klasse 4, Frankreich CE2 und CM1, Iran, England Year 3 und 4)

function bruchzahlen(zufall, niveau) {
  const a = [];
  // Gleichwertige Brüche.
  const g = [];
  for (let i = 0; i < 2 + (niveau >= 2 ? 1 : 0); i += 1) {
    const n = aus(zufall, niveau === 1 ? [2, 3, 4] : [2, 3, 4, 5, 6]), z = ganz(zufall, 1, n - 1), f = ganz(zufall, 2, niveau === 1 ? 3 : 5);
    g.push(i === 2
      ? zahl(`${z * f}/${n * f} = ${z}/?`, n, null, { art: 'bruchKuerzen', z, n, f })
      : zahl(`${z}/${n} = ?/${n * f}`, z * f, null, { art: 'bruchGleichwertig', z, n, f }));
  }
  a.push({ typ: 'bruchzahlen', titel: sag(zufall, [() => 'Gleich viel, nur anders geteilt. Was fehlt?', () => 'Finde den gleichwertigen Bruch.', () => 'Mehr Stücke, dafür kleinere: Welche Zahl gehört in die Lücke?'], {}), teile: g });
  // Vergleichen: gleicher Nenner, ★★ gleicher Zähler, ★★★ gleichwertig.
  const v = [];
  const n = ganz(zufall, 5, 9), za = ganz(zufall, 1, n - 2), zb = ganz(zufall, za + 1, n - 1);
  v.push(waehle(`${zb}/${n} ? ${za}/${n}`, VERGLEICH, '>', { art: 'bruchVergleichen', za: zb, na: n, zb: za, nb: n }));
  if (niveau >= 2) { const [p, q] = mische([3, 4, 5, 6, 8, 10], zufall); v.push(waehle(`1/${p} ? 1/${q}`, VERGLEICH, zeichen(1 / p, 1 / q), { art: 'bruchVergleichen', za: 1, na: p, zb: 1, nb: q })); }
  if (niveau >= 3) { const f = ganz(zufall, 2, 4); v.push(waehle(`1/2 ? ${f}/${2 * f}`, VERGLEICH, '=', { art: 'bruchVergleichen', za: 1, na: 2, zb: f, nb: 2 * f })); }
  a.push({ typ: 'bruchzahlen', titel: sag(zufall, [() => 'Vergleiche. Tippe <, > oder =.', () => 'Welcher Bruch ist größer? Tippe <, > oder =.', () => 'Setze das richtige Zeichen ein: <, > oder =.'], {}), teile: v });
  // Gleichnamig addieren und subtrahieren, ★★★ über ein Ganzes.
  const s = [];
  const m = ganz(zufall, 5, 12), x = ganz(zufall, 1, m - 2), y = ganz(zufall, 1, m - 1 - x);
  s.push(zahl(`${x}/${m} + ${y}/${m} = ?/${m}`, x + y, null, { art: 'bruchGleichnamig', x, y, n: m, op: '+' }));
  const x2 = ganz(zufall, 3, m - 1), y2 = ganz(zufall, 1, x2 - 1);
  s.push(zahl(`${x2}/${m} − ${y2}/${m} = ?/${m}`, x2 - y2, null, { art: 'bruchGleichnamig', x: x2, y: y2, n: m, op: '−' }));
  if (niveau >= 3) { const x3 = ganz(zufall, Math.ceil(m / 2), m - 1), y3 = ganz(zufall, m - x3 + 1, m - 1); s.push(zahl(`${x3}/${m} + ${y3}/${m} = 1 Ganzes und ?/${m}`, x3 + y3 - m, null, { art: 'bruchGanzRest', x: x3, y: y3, n: m })); }
  a.push({ typ: 'bruchzahlen', titel: sag(zufall, [() => 'Gleicher Nenner: Rechne nur mit den Zählern.', () => 'Addiere und subtrahiere die Brüche.'], {}), untereinander: true, teile: s });
  // Anteil einer Menge, ★★ und ★★★ auch das Ganze aus dem Anteil (Russland Klasse 4, Frankreich CM1).
  const nn = aus(zufall, [3, 4, 5, 6]), zz = niveau === 1 ? 1 : ganz(zufall, 1, nn - 1), je = ganz(zufall, 2, 9), ganzes = nn * je;
  const [k1] = zweiKinder(zufall);
  a.push({ typ: 'bruchzahlen', titel: sag(zufall, [
    ({ k, g }) => `${k} hat ${g} Murmeln.`,
    ({ g }) => `In einer Tüte sind ${g} Bonbons.`,
    ({ g }) => `Eine Klasse sammelt ${g} Kastanien.`,
  ], { k: k1, g: ganzes }), teile: [zahl(sag(zufall, [({ b }) => `Wie viel sind ${b} davon?`, ({ b }) => `Was sind ${b} davon?`, ({ b }) => `Berechne ${b} davon.`], { b: `${zz}/${nn}` }), zz * je, null, { art: 'anteilMenge', z: zz, n: nn, g: ganzes })] });
  if (niveau >= 2) {
    const n2 = aus(zufall, [3, 4, 5]), z2 = niveau === 3 ? ganz(zufall, 2, n2 - 1) : 1, je2 = ganz(zufall, 3, 9);
    a.push({ typ: 'bruchzahlen', titel: sag(zufall, [
      ({ z, n, w }) => `${z}/${n} der Kinder einer Klasse sind ${w} Kinder.`,
      ({ z, n, w }) => `${z}/${n} des Weges sind ${w} km.`,
      ({ z, n, w }) => `${z}/${n} der Seiten eines Buches sind ${w} Seiten.`,
    ], { z: z2, n: n2, w: z2 * je2 }), teile: [zahl(sag(zufall, [() => 'Wie viel ist das Ganze?', () => 'Wie viele sind es insgesamt?', () => 'Was ist das Ganze?'], {}), n2 * je2, null, { art: 'ganzesAusAnteil', z: z2, n: n2, w: z2 * je2 })] });
  }
  return a;
}

// ---------- Winkel (USA, Japan, China, Iran Klasse 4, England Year 3 bis 5, Frankreich CM1)

const WINKELARTEN = ['spitz', 'recht', 'stumpf', 'gestreckt'];
const winkelArt = (g) => (g < 90 ? 'spitz' : g === 90 ? 'recht' : g < 180 ? 'stumpf' : 'gestreckt');
// Je Drehung: wie man sie nennt, im Wem-Fall, und wie viel Grad sie hat.
const DREHUNG = { viertel: ['eine Vierteldrehung', 'einer Vierteldrehung', 90], halb: ['eine halbe Drehung', 'einer halben Drehung', 180], dreiviertel: ['eine Dreivierteldrehung', 'einer Dreivierteldrehung', 270], ganz: ['eine ganze Drehung', 'einer ganzen Drehung', 360] };

function winkel(zufall, niveau) {
  const a = [];
  const knoepfe = niveau === 1 ? WINKELARTEN.slice(0, 3) : WINKELARTEN;
  const gs = mische([ganz(zufall, 2, 17) * 5, 90, ganz(zufall, 19, 35) * 5, ...(niveau >= 2 ? [180] : [])], zufall);
  a.push({ typ: 'winkel', titel: sag(zufall, [() => 'Welcher Winkel ist das?', () => 'Spitz, recht oder stumpf? Ordne den Winkel ein.', () => 'Ein rechter Winkel ist wie die Ecke eines Blattes. Wie heißt dieser Winkel?'], {}), teile: gs.map((g) => waehle(`${g}°`, knoepfe, winkelArt(g), { art: 'winkelArt', g })) });
  // Drehungen in Grad (England), ★ nur Viertel und halb.
  const dr = niveau === 1 ? ['viertel', 'halb'] : mische(Object.keys(DREHUNG), zufall).slice(0, 3);
  a.push({ typ: 'winkel', titel: sag(zufall, [() => 'Wie viel Grad sind das?', () => 'Du drehst dich auf der Stelle. Um wie viel Grad?'], {}), teile: dr.map((d) => zahl(sag(zufall, [({ t }) => t, ({ t }) => `${t[0].toUpperCase()}${t.slice(1)}: Wie viel Grad sind das?`, ({ w }) => `Um wie viel Grad drehst du dich bei ${w}?`], { t: DREHUNG[d][0], w: DREHUNG[d][1] }), DREHUNG[d][2], null, { art: 'drehungGrad', d, text: DREHUNG[d][0] })) });
  // Winkel der Uhrzeiger zur vollen Stunde.
  // Um 6 Uhr ist der Winkel gestreckt; den Knopf gibt es erst ab ★★.
  const h = mische([1, 2, 3, 4, 5, ...(niveau >= 2 ? [6] : []), 7, 8, 9, 10, 11], zufall).slice(0, 2);
  a.push({ typ: 'winkel', titel: sag(zufall, [() => 'Der kleine Zeiger zeigt auf die Stunde, der große auf die 12.', () => 'Volle Stunde: Der Minutenzeiger steht auf der 12.', () => 'Schau dir die Uhr zur vollen Stunde an.'], {}), teile: [
    waehle(sag(zufall, [({ h }) => `Um ${h} Uhr ist der Winkel zwischen den Zeigern …`, ({ h }) => `Die Uhr zeigt ${h} Uhr. Die beiden Zeiger bilden einen Winkel. Er ist …`], { h: h[0] }), knoepfe, winkelArt(Math.min(h[0], 12 - h[0]) * 30), { art: 'uhrWinkel', h: h[0] }),
    ...(niveau >= 2 ? [zahl(sag(zufall, [({ h }) => `Um ${h} Uhr: Wie viel Grad liegen zwischen den Zeigern?`, ({ h }) => `Wie groß ist der Winkel zwischen den Zeigern um ${h} Uhr in Grad?`], { h: h[1] }), Math.min(h[1], 12 - h[1]) * 30, null, { art: 'uhrGrad', h: h[1] })] : []),
  ] });
  // Ergänzen zum rechten oder gestreckten Winkel.
  if (niveau >= 2) {
    const ziel = niveau === 3 ? aus(zufall, [90, 180]) : 90, w1 = ganz(zufall, 2, ziel / 5 - 2) * 5;
    a.push({ typ: 'winkel', titel: sag(zufall, [
      ({ z }) => `Zwei Winkel ergeben zusammen ${z === 90 ? 'einen rechten' : 'einen gestreckten'} Winkel.`,
      ({ z }) => `Zwei Winkel liegen nebeneinander und bilden zusammen ${z}°.`,
    ], { z: ziel }), teile: [zahl(sag(zufall, [({ w }) => `Der eine hat ${w}°. Wie groß ist der andere?`, ({ w }) => `Einer misst ${w}°. Wie viel Grad hat der zweite?`], { w: w1 }), ziel - w1, null, { art: 'winkelErgaenzen', w: w1, ziel })] });
  }
  return a;
}

// ---------- Linien, Vierecke und Kreise (Japan, China, Iran, USA Klasse 3 und 4, Frankreich CM1, England Year 3)

const LINIEN = [
  ['Strecke', ['Sie hat zwei Endpunkte.', 'Sie beginnt in einem Punkt und endet in einem Punkt.']],
  ['Strahl', ['Sie hat einen Anfangspunkt und geht in einer Richtung ohne Ende weiter.', 'Sie beginnt in einem Punkt und hört nie auf.']],
  ['Gerade', ['Sie hat keinen Anfang und kein Ende.', 'Sie geht in beide Richtungen ohne Ende weiter.']],
];
const VIERECKE = [
  ['Quadrat', ['Vier gleich lange Seiten und vier rechte Winkel.', 'Alle Seiten sind gleich lang, alle Ecken sind rechte Winkel.']],
  ['Rechteck', ['Vier rechte Winkel, aber nicht alle Seiten gleich lang.', 'Gegenüberliegende Seiten sind gleich lang, alle Ecken sind rechte Winkel, es ist kein Quadrat.']],
  ['Raute', ['Vier gleich lange Seiten, aber keine rechten Winkel.', 'Alle Seiten sind gleich lang, die Ecken sind schief.']],
  ['Parallelogramm', ['Zwei Paare paralleler Seiten, keine rechten Winkel, nicht alle Seiten gleich lang.', 'Gegenüberliegende Seiten sind parallel und gleich lang, die Ecken sind schief.']],
  ['Trapez', ['Nur ein Paar paralleler Seiten.', 'Genau zwei Seiten sind parallel, die anderen zwei nicht.']],
];
const PARALLELE_PAARE = { Quadrat: 2, Rechteck: 2, Raute: 2, Parallelogramm: 2, Trapez: 1 };
const EIN = { Quadrat: 'ein', Rechteck: 'ein', Raute: 'eine', Parallelogramm: 'ein', Trapez: 'ein' };
const dreieckArt = (a, b, c) => (a === b && b === c ? 'gleichseitig' : a === b || b === c || a === c ? 'gleichschenklig' : 'unregelmäßig');

function figuren4(zufall, niveau) {
  const a = [];
  const l = mische(LINIEN, zufall).slice(0, niveau === 1 ? 2 : 3);
  a.push({ typ: 'figuren4', titel: sag(zufall, [() => 'Strecke, Strahl oder Gerade?', () => 'Welche Linie ist gemeint?', () => 'Wie heißt diese Linie: Strecke, Strahl oder Gerade?'], {}), untereinander: true, teile: l.map(([name, t]) => waehle(aus(zufall, t), LINIEN.map(([n]) => n), name, { art: 'linienArt', name })) });
  const fragen = mische([
    ['Zwei gegenüberliegende Seiten eines Rechtecks sind …', 'parallel'],
    ['Zwei Seiten eines Rechtecks, die sich in einer Ecke treffen, sind …', 'senkrecht'],
    ['Die Schienen eines geraden Gleises sind …', 'parallel'],
    ['Die Kanten an der Ecke eines Heftes sind …', 'senkrecht'],
  ], zufall).slice(0, 2);
  a.push({ typ: 'figuren4', titel: sag(zufall, [() => 'Parallel oder senkrecht zueinander?', () => 'Wie liegen die beiden Linien zueinander?', () => 'Laufen sie nebeneinander her oder treffen sie sich im rechten Winkel?'], {}), untereinander: true, teile: fragen.map(([f, w]) => waehle(f, ['parallel', 'senkrecht'], w, { art: 'lageLinien', w })) });
  const formen = niveau === 1 ? VIERECKE.slice(0, 3) : VIERECKE;
  const v = mische(formen, zufall).slice(0, 2);
  a.push({ typ: 'figuren4', titel: sag(zufall, [() => 'Welches Viereck ist gemeint?', () => 'Lies die Beschreibung. Wie heißt das Viereck?'], {}), untereinander: true, teile: v.map(([name, t]) => waehle(aus(zufall, t), formen.map(([n]) => n), name, { art: 'viereckArt', name })) });
  if (niveau >= 2) {
    const f = aus(zufall, Object.keys(PARALLELE_PAARE));
    const s = ganz(zufall, 3, 7), art = aus(zufall, ['gleichseitig', 'gleichschenklig', 'unregelmäßig']);
    const [x, y, z] = art === 'gleichseitig' ? [s, s, s] : art === 'gleichschenklig' ? [s, s, s + aus(zufall, [-2, -1, 1, 2])] : [s, s + 1, s + 2];
    a.push({ typ: 'figuren4', titel: sag(zufall, [() => 'Vierecke und Dreiecke', () => 'Eigenschaften von Figuren', () => 'Schau genau auf Seiten und Ecken.'], {}), untereinander: true, teile: [
      zahl(sag(zufall, [({ f, e }) => `Wie viele Paare paralleler Seiten hat ${e} ${f}?`, ({ f, e }) => `${e[0].toUpperCase()}${e.slice(1)} ${f}: Wie viele Seitenpaare sind parallel?`], { f, e: EIN[f] }), PARALLELE_PAARE[f], null, { art: 'parallelPaare', form: f }),
      waehle(`Ein Dreieck hat die Seiten ${mische([x, y, z], zufall).join(' cm, ')} cm. Es ist …`, ['gleichseitig', 'gleichschenklig', 'unregelmäßig'], dreieckArt(x, y, z), { art: 'dreieckArt', l: [x, y, z] }),
    ] });
  }
  const r = ganz(zufall, 2, 9), d = 2 * ganz(zufall, 2, 12);
  a.push({ typ: 'figuren4', titel: sag(zufall, [() => 'Der Kreis: Der Radius geht vom Mittelpunkt zum Rand, der Durchmesser ganz hindurch.', () => 'Ein Kreis wird mit dem Zirkel gezeichnet.'], {}), teile: [
    zahl(sag(zufall, [({ r }) => `Radius ${r} cm. Wie lang ist der Durchmesser?`, ({ r }) => `Der Radius ist ${r} cm lang. Wie lang ist der Durchmesser?`, ({ r }) => `Der Zirkel ist ${r} cm weit geöffnet. Wie breit wird der Kreis?`], { r }), 2 * r, 'cm', { art: 'kreisDurchmesser', r }),
    ...(niveau >= 2 ? [zahl(sag(zufall, [({ d }) => `Durchmesser ${d} cm. Wie lang ist der Radius?`, ({ d }) => `Ein Kreis ist ${d} cm breit. Wie weit öffnest du den Zirkel?`], { d }), d / 2, 'cm', { art: 'kreisRadius', d })] : []),
  ] });
  return a;
}

// ---------- Flächeneinheiten (Russland Klasse 3 und 4, Japan Klasse 4, USA Klasse 3 und 4, Iran, England Year 5)

const FL = ['mm²', 'cm²', 'dm²', 'm²', 'a', 'ha', 'km²'];

function flaechen4(zufall, niveau) {
  const a = [];
  const u = [];
  const paare = niveau === 1 ? [[3, 2], [2, 1]] : [[3, 2], [4, 3], [5, 4], [2, 1], [6, 5]];
  for (const [gross, klein] of mische(paare, zufall).slice(0, 3)) {
    const x = ganz(zufall, 2, 9);
    u.push(zahl(`${x} ${FL[gross]} = ? ${FL[klein]}`, x * 100, null, { art: 'flaecheUmrechnen', x, von: FL[gross], nach: FL[klein] }));
  }
  if (niveau >= 2) { const [gross, klein] = aus(zufall, paare), x = ganz(zufall, 2, 9); u.push(zahl(`${x * 100} ${FL[klein]} = ? ${FL[gross]}`, x, null, { art: 'flaecheZurueck', x, von: FL[klein], nach: FL[gross] })); }
  if (niveau >= 3) { const x = ganz(zufall, 2, 9), y = ganz(zufall, 11, 99); u.push(zahl(`${x} m² ${y} dm² = ? dm²`, x * 100 + y, null, { art: 'flaecheGemischt', x, y })); }
  a.push({ typ: 'flaechen4', titel: sag(zufall, [() => 'Rechne um.', () => 'Wandle in die andere Flächeneinheit um.'], {}), untereinander: true, teile: u });
  const l = ganz(zufall, 3, 12), b = ganz(zufall, 2, l - 1);
  // Ab ★★ ein großer Platz in Zehnern, dann auch in Ar.
  const gross = niveau >= 2, L = gross ? l * 10 : l, B = gross ? b * 10 : b;
  a.push({ typ: 'flaechen4', titel: sag(zufall, gross ? [
    ({ l, b }) => `Ein Pausenhof ist ${l} m lang und ${b} m breit.`,
    ({ l, b }) => `Ein Sportplatz ist ${l} m lang und ${b} m breit.`,
    ({ l, b }) => `Ein Feld hat die Form eines Rechtecks, ${l} m lang und ${b} m breit.`,
  ] : [
    ({ l, b }) => `Ein Zimmer ist ${l} m lang und ${b} m breit.`,
    ({ l, b }) => `Ein Beet ist ${l} m lang und ${b} m breit.`,
    ({ l, b }) => `Ein rechteckiger Teppich misst ${l} m mal ${b} m.`,
  ], { l: L, b: B }), teile: [
    zahl(sag(zufall, [() => 'Wie groß ist die Fläche in m²?', () => 'Wie viele Quadratmeter sind das?', () => 'Berechne den Flächeninhalt in m².'], {}), L * B, null, { art: 'flaecheRechteck', l: L, b: B }),
    ...(gross ? [zahl(sag(zufall, [() => 'Wie viele Ar sind das?', () => 'Gib die Fläche in Ar an.'], {}), (L * B) / 100, null, { art: 'inAr', m2: L * B })] : []),
  ] });
  if (niveau >= 2) {
    const g1 = ganz(zufall, 5, 9), g2 = ganz(zufall, 3, g1 - 1), k1 = ganz(zufall, 2, 4), k2 = ganz(zufall, 1, 3);
    const weg = niveau === 3 && zufall() < 0.5;
    a.push({ typ: 'flaechen4', titel: weg
      ? `Ein Garten ist ${g1} m lang und ${g2} m breit. Ein Teich darin ist ${k1} m lang und ${k2} m breit.`
      : `Eine Fläche besteht aus zwei Rechtecken: ${g1} m mal ${g2} m und daneben ${k1} m mal ${k2} m.`, teile: [
      zahl(weg ? 'Wie viel m² Rasen bleiben ohne den Teich?' : 'Wie groß ist die ganze Fläche in m²?', weg ? g1 * g2 - k1 * k2 : g1 * g2 + k1 * k2, null, { art: 'flaecheZusammen', g1, g2, k1, k2, weg }),
    ] });
  } else {
    const s = ganz(zufall, 3, 9), w = ganz(zufall, 2, 9);
    a.push({ typ: 'flaechen4', titel: `Ein Rechteck hat eine Fläche von ${s * w} cm². Eine Seite ist ${s} cm lang.`, teile: [zahl('Wie lang ist die andere Seite?', w, 'cm', { art: 'seiteAusFlaeche', f: s * w, s })] });
  }
  return a;
}

// ---------- Klammern und Punkt vor Strich (Russland Klasse 2 und 3, China, Japan Klasse 4, Frankreich CM1)

// Ein Ausdruck mit seinen Schritten in der richtigen Reihenfolge und dem Ergebnis, wenn man stur von links rechnet.
function ausdruck(zufall, wie) {
  const m = ganz(zufall, 2, 9), n = ganz(zufall, 2, 9), s = ganz(zufall, 2, 40);
  if (wie === 'punkt') {
    const op = aus(zufall, ['+', '−', '+:']);
    if (op === '+') return { text: `${s} + ${m} · ${n}`, schritte: [`${m} · ${n} = ${m * n}`, `${s} + ${m * n} = ${s + m * n}`], wert: s + m * n, links: (s + m) * n };
    if (op === '−') { const g = m * n + s; return { text: `${g} − ${m} · ${n}`, schritte: [`${m} · ${n} = ${m * n}`, `${g} − ${m * n} = ${s}`], wert: s, links: (g - m) * n }; }
    return { text: `${s} + ${m * n} : ${m}`, schritte: [`${m * n} : ${m} = ${n}`, `${s} + ${n} = ${s + n}`], wert: s + n, links: (s + m * n) / m };
  }
  if (wie === 'klammer') {
    const p = ganz(zufall, 2, 6), q = ganz(zufall, 1, 6);
    const op = aus(zufall, ['mal', 'minus', 'teilen']);
    if (op === 'mal') return { text: `(${p} + ${q}) · ${m}`, schritte: [`${p} + ${q} = ${p + q}`, `${p + q} · ${m} = ${(p + q) * m}`], wert: (p + q) * m, links: p + q * m };
    if (op === 'minus') { const g = q + ganz(zufall, 1, 8); return { text: `${m} · (${g + q} − ${q})`, schritte: [`${g + q} − ${q} = ${g}`, `${m} · ${g} = ${m * g}`], wert: m * g, links: m * (g + q) - q }; }
    return { text: `${(p + q) * m} : (${p} + ${q})`, schritte: [`${p} + ${q} = ${p + q}`, `${(p + q) * m} : ${p + q} = ${m}`], wert: m, links: (p + q) * m / p + q };
  }
  // beides: (a + b) · c − d : e
  const p = ganz(zufall, 2, 6), q = ganz(zufall, 1, 5), e = ganz(zufall, 2, 5), d = e * ganz(zufall, 1, 4);
  const w = (p + q) * m - d / e;
  return { text: `(${p} + ${q}) · ${m} − ${d} : ${e}`, schritte: [`${p} + ${q} = ${p + q}`, `${p + q} · ${m} = ${(p + q) * m}`, `${d} : ${e} = ${d / e}`, `${(p + q) * m} − ${d / e} = ${w}`], wert: w, links: ((p + q) * m - d) / e };
}

function klammern(zufall, niveau) {
  const a = [];
  const p = [0, 1, 2].map(() => ausdruck(zufall, 'punkt'));
  a.push({ typ: 'klammern', titel: sag(zufall, [() => 'Punkt vor Strich: Erst mal und geteilt, dann plus und minus.', () => 'Rechne. Denk an Punkt vor Strich.'], {}), teile: p.map((x) => zahl(`${x.text} = ?`, x.wert, null, { art: 'reihenfolge', wie: 'punkt', ...x })) });
  const k = [0, 1].map(() => ausdruck(zufall, 'klammer'));
  a.push({ typ: 'klammern', titel: sag(zufall, [() => 'Was in der Klammer steht, rechnest du zuerst.', () => 'Rechne. Klammern zuerst.'], {}), teile: k.map((x) => zahl(`${x.text} = ?`, x.wert, null, { art: 'reihenfolge', wie: 'klammer', ...x })) });
  // Dieselben Zahlen mit und ohne Klammer.
  const s = ganz(zufall, 2, 9), m = ganz(zufall, 2, 9), n = ganz(zufall, 2, 9);
  a.push({ typ: 'klammern', titel: sag(zufall, [() => 'Gleiche Zahlen, andere Reihenfolge. Rechne beide.', () => 'Mit und ohne Klammer: Rechne beide Aufgaben.', () => 'Was ändert die Klammer? Rechne beide.'], {}), teile: [
    zahl(`${s} + ${m} · ${n} = ?`, s + m * n, null, { art: 'reihenfolge', wie: 'punkt', text: `${s} + ${m} · ${n}`, schritte: [`${m} · ${n} = ${m * n}`, `${s} + ${m * n} = ${s + m * n}`], wert: s + m * n, links: (s + m) * n }),
    zahl(`(${s} + ${m}) · ${n} = ?`, (s + m) * n, null, { art: 'reihenfolge', wie: 'klammer', text: `(${s} + ${m}) · ${n}`, schritte: [`${s} + ${m} = ${s + m}`, `${s + m} · ${n} = ${(s + m) * n}`], wert: (s + m) * n, links: s + m * n }),
  ] });
  if (niveau >= 2) {
    const x = ganz(zufall, 2, 30), y = ganz(zufall, 2, 9), z = ganz(zufall, 2, 9);
    const l = mische([[`${x} + ${y} · ${z}`, 'mal'], [`${x * y} − ${y} : ${y}`, 'geteilt'], [`(${x} + ${y}) · ${z}`, 'plus'], [`${x} · (${y + z} − ${z})`, 'minus']], zufall).slice(0, 2);
    a.push({ typ: 'klammern', titel: sag(zufall, [() => 'Was rechnest du zuerst?', () => 'Welche Rechnung kommt als Erstes dran?', () => 'Womit fängst du an?'], {}), teile: l.map(([t, w]) => waehle(t, ['plus', 'minus', 'mal', 'geteilt'], w, { art: 'zuerst', t, w })) });
  }
  if (niveau >= 3) {
    const x = ausdruck(zufall, 'beides');
    a.push({ typ: 'klammern', titel: sag(zufall, [() => 'Klammern zuerst, dann Punkt vor Strich.', () => 'Rechne in der richtigen Reihenfolge.', () => 'Erst die Klammer, dann mal und geteilt, dann plus und minus.'], {}), teile: [zahl(`${x.text} = ?`, x.wert, null, { art: 'reihenfolge', wie: 'beides', ...x })] });
  }
  return a;
}

// ---------- Gleichungen mit x (Russland Klasse 2 bis 4, USA Klasse 3 und 4, Frankreich CM1, China Klasse 4)

// Eine Gleichung mit einem Schritt: text, Umkehraufgabe und Lösung.
function gleichung(zufall, art) {
  const a = ganz(zufall, 11, 89), x = ganz(zufall, 6, 99), m = ganz(zufall, 2, 9), q = ganz(zufall, 2, 9);
  switch (art) {
    case 'plus': return { text: `x + ${a} = ${x + a}`, umkehr: `${x + a} − ${a}`, x };
    case 'plusVorn': return { text: `${a} + x = ${x + a}`, umkehr: `${x + a} − ${a}`, x };
    case 'minus': return { text: `x − ${a} = ${x}`, umkehr: `${x} + ${a}`, x: x + a };
    case 'minusHinten': return { text: `${x + a} − x = ${a}`, umkehr: `${x + a} − ${a}`, x };
    case 'mal': return { text: `${m} · x = ${m * q}`, umkehr: `${m * q} : ${m}`, x: q };
    case 'geteilt': return { text: `x : ${m} = ${q}`, umkehr: `${q} · ${m}`, x: q * m };
    default: return { text: `${m * q} : x = ${q}`, umkehr: `${m * q} : ${q}`, x: m };
  }
}

function gleichungen(zufall, niveau) {
  const a = [];
  const p = mische(['plus', 'plusVorn', 'minus', 'minusHinten'], zufall).slice(0, 3).map((art) => gleichung(zufall, art));
  a.push({ typ: 'gleichungen', titel: sag(zufall, [() => 'Löse die Gleichung. Welche Zahl ist x?', () => 'Finde die unbekannte Zahl x.', () => 'x steht für eine Zahl. Welche?'], {}), untereinander: true, teile: p.map((g) => zahl(`${g.text}, x = ?`, g.x, null, { art: 'gleichung', glg: g.text, schritte: [`x = ${g.umkehr}`] })) });
  const m = mische(['mal', 'geteilt', 'teilen'], zufall).slice(0, niveau === 1 ? 2 : 3).map((art) => gleichung(zufall, art));
  a.push({ typ: 'gleichungen', titel: sag(zufall, [() => 'Rechne mit der Umkehraufgabe.', () => 'Welche Zahl ist x?'], {}), untereinander: true, teile: m.map((g) => zahl(`${g.text}, x = ?`, g.x, null, { art: 'gleichung', glg: g.text, schritte: [`x = ${g.umkehr}`] })) });
  if (niveau >= 2) {
    const f = ganz(zufall, 2, 9), x = ganz(zufall, 2, 12), d = ganz(zufall, 2, 20), plus = zufall() < 0.5;
    const r = plus ? f * x + d : f * x - d;
    const glg = `${f} · x ${plus ? '+' : '−'} ${d} = ${r}`;
    a.push({ typ: 'gleichungen', titel: sag(zufall, [() => 'Zwei Schritte: Rechne rückwärts.', () => 'Löse die Gleichung. Welche Zahl ist x?', () => 'Finde x. Mach die Rechnungen rückwärts.'], {}), teile: [zahl(`${glg}, x = ?`, x, null, { art: 'gleichung', glg, schritte: [`${f} · x = ${r} ${plus ? '−' : '+'} ${d} = ${f * x}`, `x = ${f * x} : ${f}`] })] });
    const [k] = zweiKinder(zufall), f2 = ganz(zufall, 2, 6), x2 = ganz(zufall, 3, 15), d2 = ganz(zufall, 2, 15);
    const ziel = f2 * x2 - d2 >= 0 ? f2 * x2 - d2 : f2 * x2 + d2, weg = f2 * x2 - d2 >= 0;
    a.push({ typ: 'gleichungen', titel: sag(zufall, [
      ({ k, f, d, z, w }) => `${k} denkt sich eine Zahl x, nimmt sie mal ${f} und ${w ? `zieht ${d} ab` : `zählt ${d} dazu`}. Heraus kommt ${z}.`,
      ({ f, d, z, w }) => `Ich denke mir eine Zahl. Mal ${f}, dann ${w ? 'minus' : 'plus'} ${d}, das ergibt ${z}.`,
    ], { k, f: f2, d: d2, z: ziel, w: weg }), teile: [zahl('Welche Zahl war es?', x2, null, { art: 'gleichung', glg: `${f2} · x ${weg ? '−' : '+'} ${d2} = ${ziel}`, schritte: [`${f2} · x = ${ziel} ${weg ? '+' : '−'} ${d2} = ${f2 * x2}`, `x = ${f2 * x2} : ${f2}`] })] });
  }
  return a;
}

// ---------- Sachaufgaben: Tempo, Preis und Menge (Russland und China Klasse 4: Geschwindigkeit, Zeit und Weg;
// Preis, Menge und Kosten; Leistung, Zeit und Arbeit)

function sachGroessen(zufall, niveau) {
  const a = [];
  const [k1, k2] = zweiKinder(zufall);
  // Weg aus Geschwindigkeit und Zeit.
  const v = ganz(zufall, 2, 9) * (niveau === 1 ? 10 : 5), t = ganz(zufall, 2, 5);
  a.push({ typ: 'sachGroessen', titel: sag(zufall, [
    ({ v, t }) => `Ein Auto fährt in jeder Stunde ${v} km. Es fährt ${t} Stunden lang.`,
    ({ v, t }) => `Ein Zug fährt mit einer Geschwindigkeit von ${v} km pro Stunde. Die Fahrt dauert ${t} Stunden.`,
    ({ v, t }) => `Ein Schiff legt jede Stunde ${v} km zurück und ist ${t} Stunden unterwegs.`,
  ], { v, t }), teile: [zahl(sag(zufall, [() => 'Wie viele Kilometer sind es zusammen?', () => 'Wie weit kommt es?', () => 'Wie viele Kilometer legt es zurück?', () => 'Wie lang ist die ganze Strecke?'], {}), v * t, 'km', { art: 'weg', v, t })] });
  // Preis, Menge, Kosten.
  const preis = ganz(zufall, 2, 9) * (niveau === 1 ? 10 : 5), n = ganz(zufall, 3, 9);
  a.push({ typ: 'sachGroessen', titel: sag(zufall, [
    ({ k, n, g }) => `${k} kauft ${n} gleiche Hefte und bezahlt zusammen ${g} Cent.`,
    ({ n, g }) => `${n} Brötchen kosten zusammen ${g} Cent.`,
    ({ n, g }) => `Für ${n} gleiche Stifte bezahlt die Lehrerin ${g} Cent.`,
  ], { k: k1, n, g: n * preis }), teile: [
    zahl(sag(zufall, [() => 'Was kostet eins davon?', () => 'Wie viel Cent kostet ein Stück?', () => 'Wie teuer ist eins?', () => 'Was ist der Preis für ein Stück?'], {}), preis, 'Cent', { art: 'preisEins', n, g: n * preis }),
    ...(niveau >= 2 ? [zahl(sag(zufall, [({ n }) => `Was kosten dann ${n} Stück?`, ({ n }) => `Wie viel muss man für ${n} Stück bezahlen?`, ({ n }) => `Wie teuer sind ${n} davon?`], { n: n + 3 }), (n + 3) * preis, 'Cent', { art: 'kostenMehr', n2: n + 3, p: preis })] : []),
  ] });
  // Leistung und Zeit.
  const l = ganz(zufall, 3, 12) * (niveau === 3 ? 10 : 1), h = ganz(zufall, 2, 6);
  const [lt, lf] = sag(zufall, [
    ({ l, h }) => [`Eine Maschine füllt in ${h} Stunden ${l * h} Flaschen, jede Stunde gleich viele.`, 'Wie viele Flaschen füllt sie in einer Stunde?'],
    ({ l, h }) => [`Ein Bäcker backt in ${h} Stunden ${l * h} Brötchen, jede Stunde gleich viele.`, 'Wie viele Brötchen backt er in einer Stunde?'],
    ({ l, h }) => [`Eine Druckerei druckt in ${h} Minuten ${l * h} Seiten, in jeder Minute gleich viele.`, 'Wie viele Seiten schafft sie in einer Minute?'],
    ({ l, h }) => [`Ein Team pflanzt in ${h} Tagen ${l * h} Bäume, jeden Tag gleich viele.`, 'Wie viele Bäume pflanzt es an einem Tag?'],
  ], { l, h });
  a.push({ typ: 'sachGroessen', titel: lt, teile: [zahl(lf, l, null, { art: 'leistung', l, h })] });
  if (niveau >= 2) {
    const v2 = ganz(zufall, 2, 9) * 10, t2 = ganz(zufall, 2, 6);
    a.push({ typ: 'sachGroessen', titel: sag(zufall, [
      ({ s, v }) => `Ein Bus muss ${s} km weit fahren. In jeder Stunde schafft er ${v} km.`,
      ({ s, v }) => `Eine Strecke ist ${s} km lang. Ein Lastwagen fährt ${v} km pro Stunde.`,
    ], { s: v2 * t2, v: v2 }), teile: [zahl(sag(zufall, [() => 'Wie viele Stunden braucht er?', () => 'Wie lange dauert die Fahrt in Stunden?', () => 'Nach wie vielen Stunden ist er am Ziel?'], {}), t2, null, { art: 'zeitAusWeg', s: v2 * t2, v: v2 })] });
  }
  if (niveau >= 3) {
    const va = ganz(zufall, 10, 20), vb = ganz(zufall, 10, 20), tt = ganz(zufall, 2, 4);
    a.push({ typ: 'sachGroessen', titel: sag(zufall, [
      ({ a, b, s, x, y }) => `${a} und ${b} wohnen ${s} km voneinander entfernt. Sie fahren gleichzeitig mit dem Fahrrad los, aufeinander zu: ${a} schafft ${x} km in der Stunde, ${b} ${y} km.`,
      ({ s, x, y }) => `Zwei Orte liegen ${s} km auseinander. Von beiden Orten fährt zur selben Zeit ein Radfahrer los, einer dem anderen entgegen. Der eine fährt ${x} km pro Stunde, der andere ${y} km pro Stunde.`,
    ], { a: k1, b: k2, s: (va + vb) * tt, x: va, y: vb }), teile: [
      zahl(sag(zufall, [() => 'Nach wie vielen Stunden treffen sie sich?', () => 'Wann begegnen sie sich? Nach wie vielen Stunden?'], {}), tt, null, { art: 'begegnung', s: (va + vb) * tt, va, vb }),
    ] });
  }
  return a;
}

// ---------- Knobel-Sachaufgaben (China: Hühner und Kaninchen, Summe und Unterschied; Japan: Bäume am Weg;
// Russland: Vielfache und Sägen)

function knobeln(zufall, niveau) {
  const a = [];
  const [k1, k2] = zweiKinder(zufall);
  // Bäume am Weg, auch am Anfang und am Ende.
  const d = aus(zufall, [2, 4, 5, 10]), stuecke = ganz(zufall, 3, 9);
  a.push({ typ: 'knobeln', titel: sag(zufall, [
    ({ l, d }) => `Ein Weg ist ${l} m lang. Alle ${d} m steht ein Baum, auch ganz am Anfang und ganz am Ende.`,
    ({ l, d }) => `An einem ${l} m langen Zaun steht alle ${d} m ein Pfosten, auch an beiden Enden.`,
  ], { l: d * stuecke, d }), teile: [zahl(sag(zufall, [() => 'Wie viele sind es?', () => 'Wie viele stehen dort insgesamt?', () => 'Zähle alle, auch an den Enden. Wie viele?'], {}), stuecke + 1, null, { art: 'baeumeWeg', l: d * stuecke, d })] });
  // Sägen: ein Schnitt weniger als Stücke.
  const st = ganz(zufall, 3, 8), min = ganz(zufall, 2, 6);
  a.push({ typ: 'knobeln', titel: sag(zufall, [
    ({ s, m }) => `Ein Brett wird in ${s} Stücke gesägt. Jeder Schnitt dauert ${m} Minuten.`,
    ({ s, m }) => `Ein Baumstamm soll in ${s} Teile zersägt werden. Für einen Schnitt braucht man ${m} Minuten.`,
  ], { s: st, m: min }), teile: [zahl(sag(zufall, [() => 'Wie viele Minuten dauert das Sägen?', () => 'Wie lange braucht man für alle Schnitte?', () => 'Nach wie vielen Minuten ist alles zersägt?'], {}), (st - 1) * min, null, { art: 'saegen', s: st, m: min })] });
  // Summe und Unterschied.
  const klein = ganz(zufall, 5, 30), mehr = ganz(zufall, 2, 12);
  a.push({ typ: 'knobeln', titel: sag(zufall, [
    ({ a, b, s, u }) => `${a} und ${b} haben zusammen ${s} Murmeln. ${a} hat ${u} mehr als ${b}.`,
    ({ a, b, s, u }) => `${a} und ${b} sammeln zusammen ${s} Kastanien. ${b} hat ${u} weniger als ${a}.`,
  ], { a: k1, b: k2, s: 2 * klein + mehr, u: mehr }), teile: [zahl(sag(zufall, [({ b }) => `Wie viele hat ${b}?`, ({ b }) => `Wie viele gehören ${b}?`], { b: k2 }), klein, null, { art: 'summeUnterschied', s: 2 * klein + mehr, u: mehr })] });
  // Vielfaches.
  const f = ganz(zufall, 2, 5), e = ganz(zufall, 3, 12);
  a.push({ typ: 'knobeln', titel: niveau === 1
    ? sag(zufall, [({ a, b, e, f }) => `${b} hat ${e} Sticker. ${a} hat ${f}-mal so viele.`, ({ a, b, e, f }) => `${b} hat ${e} Sticker, ${a} hat ${f}-mal so viele wie ${b}.`], { a: k1, b: k2, e, f })
    : sag(zufall, [({ a, b, s, f }) => `${a} und ${b} haben zusammen ${s} Sticker. ${a} hat ${f}-mal so viele wie ${b}.`, ({ a, b, s, f }) => `${a} hat ${f}-mal so viele Sticker wie ${b}. Zusammen sind es ${s}.`], { a: k1, b: k2, s: (f + 1) * e, f }), teile: [
    niveau === 1
      ? zahl(sag(zufall, [() => 'Wie viele haben beide zusammen?', () => 'Wie viele Sticker sind es insgesamt?'], {}), (f + 1) * e, null, { art: 'malSoViel', f, e })
      : zahl(sag(zufall, [({ b }) => `Wie viele hat ${b}?`, ({ b }) => `Wie viele Sticker gehören ${b}?`], { b: k2 }), e, null, { art: 'summeVielfach', f, s: (f + 1) * e }),
  ] });
  if (niveau >= 2) {
    const kopf = ganz(zufall, 8, 20), kan = ganz(zufall, 1, kopf - 1), beine = 2 * kopf + 2 * kan;
    a.push({ typ: 'knobeln', titel: sag(zufall, [
      ({ k, b }) => `Auf einem Bauernhof leben Hühner und Kaninchen. Zusammen haben sie ${k} Köpfe und ${b} Beine.`,
      ({ k, b }) => `In einem Stall sind Hühner und Kaninchen. Man zählt ${k} Köpfe und ${b} Beine.`,
    ], { k: kopf, b: beine }), teile: [zahl(sag(zufall, [() => 'Wie viele Kaninchen sind es?', () => 'Wie viele Kaninchen leben dort?', () => 'Wie viele der Tiere sind Kaninchen?'], {}), kan, null, { art: 'huehnerKaninchen', k: kopf, b: beine })] });
  }
  return a;
}

export const BAUER_WELT = { dezimal, bruchzahlen, winkel, figuren4, flaechen4, klammern, gleichungen, sachGroessen, knobeln };
