// Rechenwege aus anderen Ländern (docs/schule.md#rechenwege-aus-anderen-ländern): Aufgaben, die es in der Schule
// schon gibt, die Kinder in Russland, China, Iran, den USA, Japan, Frankreich und England aber völlig anders lernen.
// Auf Deutsch übersetzt, mit dem Weg des anderen Landes: Minus über die 10 vom Zehner aus (Japan, China),
// schriftlich subtrahieren durch Ergänzen oder Erweitern (Frankreich, andere Bundesländer), die Uhrzeit, wie andere
// Länder sie sagen, schriftlich dividieren im Winkel (Russland, Frankreich, Iran) oder unter dem Haken (USA,
// England, China, Japan), der Rest anders geschrieben, schriftlich multiplizieren untereinander mit den Einern
// zuerst. Jede Frage hat mehrere gleichwertige Formulierungen; der Zufall wählt eine (sag). Rein.
// Jeder Typ hier trägt wege: true und in nach den Weg, den das Kind bei uns lernt. Er ist freiwillig: Er kommt nur,
// wenn Eltern ihn einschalten und der eigene Weg auf ★★★ steht, und zählt nie zur Gesamtnote (aktiveTypen in
// js/schule/klassen.js).
import { ganz, aus, mische, zahl, waehle, teilSchritte } from './bausteine.js';

const sag = (zufall, liste, w = {}) => aus(zufall, liste)(w);
const STELLE = ['Einer', 'Zehner', 'Hunderter', 'Tausender'];
const STUNDE = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const stundeWort = (h) => STUNDE[((h - 1) % 12) + 1];

// ---------- Klasse 1: Minus über die 10 vom Zehner aus (Japan 減加法, China 破十法)

export const TYPEN_WEGE1 = {
  zehnerWeg: { name: 'Minus über die 10: der Zehner-Weg', buch: 56, start: 1, braucht: ['plus20'], wege: true, nach: 'plus20' },
};

// 13 − 8: 13 = 10 + 3, 10 − 8 = 2, 2 + 3 = 5. Bei uns meist: 13 − 3 = 10, 10 − 5 = 5.
const ZEHNER_TITEL = [
  () => 'So rechnen Kinder in Japan und China: Nimm von der 10 weg. Dann zähl die Einer dazu.',
  () => 'Der Zehner-Weg: Erst minus von der 10, dann den Rest dazu.',
  () => 'Rechne über den Zehner: Zerlege, nimm von der 10 weg, zähl dazu.',
];

function zehnerWeg(zufall, niveau) {
  const a = [];
  const aufgabe = () => { const e = ganz(zufall, 1, 8), b = ganz(zufall, e + 1, 9); return { a: 10 + e, b, e }; };
  const schritte = ({ a: x, b, e }) => [
    zahl(sag(zufall, [() => `${x} = 10 + ?`, () => `Zerlege ${x} in 10 und ?`]), e, null, { art: 'zerlegeZehn', a: x }),
    zahl(`10 − ${b} = ?`, 10 - b, null, { art: 'zehnMinus', b }),
    zahl(`${10 - b} + ${e} = ?`, 10 - b + e, null, { art: 'restDazu', x: 10 - b, e, a: x, b }),
  ];
  const erste = aufgabe();
  a.push({ typ: 'zehnerWeg', titel: `${sag(zufall, ZEHNER_TITEL)} ${erste.a} − ${erste.b}`, bild: { art: 'zwanzig', n: erste.a, weg: erste.b, wegAb: 10 - erste.b }, teile: schritte(erste) });
  if (niveau === 1) {
    const z = aufgabe();
    a.push({ typ: 'zehnerWeg', titel: sag(zufall, [({ a: x, b }) => `Jetzt du: ${x} − ${b}`, ({ a: x, b }) => `Noch einmal mit dem Zehner-Weg: ${x} − ${b}`], z), bild: { art: 'zwanzig', n: z.a, weg: z.b, wegAb: 10 - z.b }, teile: schritte(z) });
  }
  if (niveau >= 2) {
    for (let i = 0; i < 2; i += 1) {
      const z = aufgabe();
      a.push({ typ: 'zehnerWeg', titel: sag(zufall, [() => 'Erst von der 10 weg, dann rechnen.', () => 'Nimm von der 10 weg. Wie viel bleibt?', () => 'Zehner-Weg: Was bleibt von der 10, und was ist das Ergebnis?']), teile: [
        zahl(`10 − ${z.b} = ?`, 10 - z.b, null, { art: 'zehnMinus', b: z.b }),
        zahl(`${z.a} − ${z.b} = ?`, z.a - z.b, null, { art: 'zehnerWeg', a: z.a, b: z.b }),
      ] });
    }
  }
  if (niveau >= 3) {
    // Zwei Wege, ein Ergebnis: bei uns erst bis zur 10 (13 − 3 − 5), in Japan von der 10 aus.
    const z = aufgabe();
    a.push({ typ: 'zehnerWeg', titel: sag(zufall, [({ a: x, b }) => `Zwei Wege für ${x} − ${b}. Rechne erst bis zur 10, dann weiter.`, ({ a: x, b }) => `Unser Weg für ${x} − ${b}: zuerst bis zur 10.`], z), teile: [
      zahl(`${z.a} − ${z.e} = ?`, 10, null, { art: 'bisZehn', a: z.a, e: z.e }),
      zahl(`10 − ${z.b - z.e} = ?`, 10 - z.b + z.e, null, { art: 'zehnMinus', b: z.b - z.e }),
    ] });
  }
  return a;
}

export const BAUER_WEGE1 = { zehnerWeg };

// ---------- Klasse 3: schriftlich subtrahieren durch Ergänzen oder Erweitern; die Uhrzeit, wie andere Länder sie sagen

export const TYPEN_WEGE3 = {
  minusErgaenzen: { name: 'Schriftlich subtrahieren: Ergänzen und Erweitern', buch: 172, start: 1, braucht: ['abziehen'], wege: true, nach: 'abziehen' },
  uhrWorte: { name: 'Uhrzeit: wie andere Länder sie sagen', buch: 178, start: 1, braucht: ['zeit'], wege: true, nach: 'zeit' },
};

// Die Spalten beim Erweitern, von den Einern an: unten (mit dem Übertrag), oben (mit 10 erweitert) und die Ziffer.
export function erweiternSpalten(x, y) {
  const l = [];
  let ue = 0;
  for (let st = 1, i = 0; st <= x; st *= 10, i += 1) {
    const o = Math.floor(x / st) % 10, u = Math.floor(y / st) % 10 + ue;
    const zehn = u > o;
    l.push({ stelle: STELLE[i], oben: zehn ? o + 10 : o, unten: u, ue, ziffer: (zehn ? o + 10 : o) - u });
    ue = zehn ? 1 : 0;
  }
  return l;
}
const uebergaenge = (x, y) => erweiternSpalten(x, y).filter((s) => s.oben >= 10).length;

const ERGAENZEN_TITEL = [
  () => 'Ergänze von unten nach oben. Reicht es nicht, rechne mit 10 mehr oben und schreib unten an der nächsten Stelle eine 1 dazu.',
  () => 'So rechnen viele Kinder in anderen Bundesländern und in Österreich: Wie viel fehlt von unten bis oben?',
  () => 'Ergänzungsverfahren: Was muss ich zur unteren Ziffer dazutun, um die obere zu bekommen?',
];
const ERWEITERN_TITEL = [
  () => 'So rechnen Kinder in Frankreich: Ist oben zu wenig, kommt oben 10 dazu und unten an der nächsten Stelle 1.',
  () => 'Abziehen mit Erweitern: Oben 10 mehr, dafür unten in der nächsten Spalte 1 mehr.',
  () => 'Rechne wie in Frankreich: Tausche nicht oben, sondern erweitere oben und unten.',
];

function minusErgaenzen(zufall, niveau) {
  const a = [];
  const baue = (weg) => {
    let x, y;
    // ★ einmal erweitern, ★★ zweimal, ★★★ zweimal und oben eine 0 bei den Zehnern (503 − 384). Ohne Erweitern
    // wäre der Weg derselbe wie bei uns.
    const mal = Math.min(niveau, 2);
    do { x = ganz(zufall, 400, 999); y = ganz(zufall, 102, x - 101); } while (uebergaenge(x, y) !== mal || (niveau === 3 && Math.floor(x / 10) % 10 !== 0));
    const sp = erweiternSpalten(x, y);
    const teile = sp.map((s) => (weg === 'ergaenzen'
      ? zahl(`${s.stelle}: ${s.unten} + ? = ${s.oben}`, s.ziffer, null, { art: 'ergaenzenSpalte', ...s })
      : zahl(`${s.stelle}: ${s.oben} − ${s.unten} = ?`, s.ziffer, null, { art: 'erweiternSpalte', ...s })));
    teile.push(zahl(sag(zufall, [() => `Ergebnis: ${x} − ${y} = ?`, () => `Also: ${x} − ${y} = ?`, () => `Lies das Ergebnis ab: ${x} − ${y} = ?`]), x - y, null, { art: 'erweiternErgebnis', x, y, weg }));
    return { typ: 'minusErgaenzen', titel: sag(zufall, weg === 'ergaenzen' ? ERGAENZEN_TITEL : ERWEITERN_TITEL), untereinander: true, bild: { art: 'schriftlich', zahlen: [x, y], op: '−' }, teile };
  };
  a.push(baue('ergaenzen'), baue('erweitern'), baue(aus(zufall, ['ergaenzen', 'erweitern'])));
  return a;
}

// Uhrzeiten, wie Kinder in anderen Ländern sie sagen, auf Deutsch übersetzt. h ist die Stunde davor (3 bei 3:30).
// Jede Sprechweise: das Land, wie es dort heißt, und wie viele Minuten nach h.
const SPRECHWEISEN = [
  { n: 1, land: 'In England', sagt: (h) => `„halb nach ${stundeWort(h)}“ (half past ${h})`, m: 30 },
  { n: 1, land: 'In China und Japan', sagt: (h) => `„${stundeWort(h)} Uhr halb“`, m: 30 },
  { n: 1, land: 'In den USA', sagt: (h) => `„${stundeWort(h)} dreißig“ (${h}:30)`, m: 30 },
  { n: 2, land: 'In Frankreich', sagt: (h) => `„${stundeWort(h + 1)} Uhr weniger ein Viertel“ (${h + 1} heures moins le quart)`, m: 45 },
  { n: 2, land: 'In Russland', sagt: (h) => `„ohne ein Viertel ${stundeWort(h + 1)}“`, m: 45 },
  { n: 2, land: 'In England', sagt: (h) => `„ein Viertel nach ${stundeWort(h)}“ (quarter past ${h})`, m: 15 },
  { n: 3, land: 'In Sachsen und Thüringen', sagt: (h) => `„viertel ${stundeWort(h + 1)}“`, m: 15 },
  { n: 3, land: 'In Sachsen und Bayern', sagt: (h) => `„dreiviertel ${stundeWort(h + 1)}“`, m: 45 },
  { n: 3, land: 'In Frankreich und China', sagt: (h) => `„${h + 12} Uhr 30“`, m: 30, nachmittags: true },
];
// Wie wir in Hamburg sagen.
const unsere = (h, m) => (m === 30 ? `halb ${stundeWort(h + 1)}` : m === 15 ? `Viertel nach ${stundeWort(h)}` : `Viertel vor ${stundeWort(h + 1)}`);

function uhrWorte(zufall, niveau) {
  const a = [];
  const da = mische(SPRECHWEISEN.filter((s) => s.n <= niveau), zufall).slice(0, 3);
  for (const s of da) {
    const h = ganz(zufall, 1, 10), m = s.m;
    // Knöpfe: unsere richtige Sprechweise und die zwei Verwechslungen, etwa halb drei statt halb vier.
    const wahl = mische([...new Set([unsere(h, m), unsere(h - 1 || 12, m), m === 30 ? `Viertel nach ${stundeWort(h)}` : m === 15 ? `halb ${stundeWort(h + 1)}` : `Viertel nach ${stundeWort(h + 1)}`])], zufall);
    a.push({ typ: 'uhrWorte', titel: `${s.land} sagt man ${s.sagt(h)}.`, teile: [
      zahl(sag(zufall, [() => `Wie viele Minuten nach ${h} Uhr ist das?`, () => `Der große Zeiger: Wie viele Minuten nach ${h} Uhr?`, () => `${h} Uhr und wie viele Minuten?`]), m, 'min', { art: 'uhrMinuten', h, m, land: s.land }),
      waehle(sag(zufall, [() => 'Wie sagen wir dazu?', () => 'Wie heißt das bei uns?', () => 'Welche Uhrzeit ist das bei uns?']), wahl, unsere(h, m), { art: 'uhrUnsere', h, m }),
      ...(s.nachmittags ? [waehle('Ist das vormittags oder nachmittags?', ['vormittags', 'nachmittags'], 'nachmittags', { art: 'uhrNachmittags', h })] : []),
    ] });
  }
  return a;
}

export const BAUER_WEGE3 = { minusErgaenzen, uhrWorte };

// ---------- Klasse 4: schriftlich dividieren im Winkel oder unter dem Haken, der Rest anders geschrieben;
// schriftlich multiplizieren untereinander

export const TYPEN_WEGE4 = {
  teilenWege: { name: 'Schriftlich dividieren: Winkel und Haken', buch: 104, start: 1, braucht: ['teilSchrift'], aus: ['halbschriftlich'], wege: true, nach: 'teilSchrift' },
  malWege: { name: 'Schriftlich multiplizieren: untereinander', buch: 110, start: 1, braucht: ['malSchrift'], aus: ['halbschriftlich'], wege: true, nach: 'malSchrift' },
};

const FORMEN = {
  winkel: [
    () => 'So rechnen Kinder in Russland, Frankreich und im Iran: Die Zahl steht links, der Teiler rechts im Winkel, das Ergebnis darunter.',
    () => 'Division im Winkel: links die Zahl, rechts oben der Teiler, darunter das Ergebnis.',
    () => 'In Frankreich heißt das Galgen-Verfahren: Rechne die Division im Winkel.',
  ],
  haken: [
    () => 'So rechnen Kinder in den USA, England, China und Japan: Der Teiler steht links vor dem Haken, das Ergebnis oben darüber.',
    () => 'Division unter dem Haken: Die Zahl steht unter dem Strich, der Teiler davor, das Ergebnis kommt oben hin.',
    () => 'In England heißt das Bushaltestellen-Verfahren: Rechne die Division unter dem Haken.',
  ],
};

function teilenWege(zufall, niveau) {
  const a = [];
  for (const form of mische(['winkel', 'haken'], zufall)) {
    const d = ganz(zufall, niveau === 1 ? 2 : 3, 9), q = ganz(zufall, niveau === 1 ? 112 : 213, niveau === 1 ? 499 : 1999), r = niveau >= 3 ? ganz(zufall, 1, d - 1) : 0, n = d * q + r;
    const erster = teilSchritte(n, d)[0];
    a.push({ typ: 'teilenWege', titel: sag(zufall, FORMEN[form]), bild: { art: form === 'winkel' ? 'teilenWinkel' : 'teilenHaken', n, d }, teile: [
      zahl(sag(zufall, [() => `Erster Schritt: Wie oft passt ${d} in ${erster.teil}?`, () => `${erster.teil} : ${d} = ? (der erste Schritt)`]), erster.q, null, { art: 'teilenErster', n, d }),
      zahl(r ? `Ergebnis ohne Rest: ${n} : ${d} = ? Rest …` : sag(zufall, [() => `Ergebnis: ${n} : ${d} = ?`, () => `Was steht am Ende ${form === 'winkel' ? 'unter dem Teiler' : 'über dem Haken'}?`]), q, null, { art: 'teilenWeg', n, d, form }),
    ] });
  }
  if (niveau >= 2) {
    // Der Rest, wie andere Länder ihn schreiben.
    const d = ganz(zufall, 3, 9), q = ganz(zufall, 12, 99), r = ganz(zufall, 1, d - 1), n = d * q + r;
    const art = aus(zufall, ['frankreich', 'punkte']);
    a.push(art === 'frankreich'
      ? { typ: 'teilenWege', titel: sag(zufall, [() => 'In Frankreich schreibt man die Division mit Rest als Gleichung: Zahl = Teiler · Ergebnis + Rest.', () => 'So schreiben Kinder in Frankreich den Rest: als Plus am Ende.']), teile: [
        zahl(`${n} = ${d} · ${q} + ?`, r, null, { art: 'restFrankreich', n, d, q }),
        zahl(`${n} = ${d} · ? + ${r}`, q, null, { art: 'quotientFrankreich', n, d, r }),
      ] }
      : { typ: 'teilenWege', titel: sag(zufall, [() => 'In China und Japan stehen vor dem Rest Punkte statt „Rest“.', () => 'So schreiben Kinder in China den Rest: zwei Gruppen Punkte, dann der Rest.']), teile: [
        zahl(`${n} : ${d} = ${q} …… ?`, r, null, { art: 'restPunkte', n, d, q }),
      ] });
  }
  return a;
}

const MAL_TITEL = [
  () => 'So rechnen Kinder in den USA, England, Russland, China und Japan: die Zahlen untereinander, erst mal die Einer, dann mal die Zehner, eine Zeile weiter links.',
  () => 'Untereinander multiplizieren: Fang mit den Einern an. Die zweite Zeile rückt eine Stelle nach links, dort steht eine 0.',
  () => 'Rechne wie in den USA: erst die Einer, dann die Zehner, dann beide Zeilen addieren.',
];

function malWege(zufall, niveau) {
  const a = [];
  for (let i = 0; i < 2; i += 1) {
    const x = niveau === 1 ? ganz(zufall, 12, 49) : ganz(zufall, 112, 489), y = ganz(zufall, 12, niveau === 1 ? 39 : 49);
    const e = y % 10 || 1, z = Math.floor(y / 10), yy = z * 10 + e;
    a.push({ typ: 'malWege', titel: sag(zufall, MAL_TITEL), bild: { art: 'malUntereinander', x, y: yy }, untereinander: true, teile: [
      zahl(sag(zufall, [() => `Erste Zeile: ${x} · ${e} = ?`, () => `Die Einer: ${x} · ${e} = ?`]), x * e, null, { art: 'malZeileEiner', x, e }),
      zahl(sag(zufall, [() => `Zweite Zeile: ${x} · ${z * 10} = ?`, () => `Die Zehner: ${x} · ${z * 10} = ?`]), x * z * 10, null, { art: 'malZeileZehner', x, z }),
      zahl(sag(zufall, [() => `Ergebnis: ${x} · ${yy} = ?`, () => `Beide Zeilen zusammen: ${x} · ${yy} = ?`]), x * yy, null, { art: 'malErgebnisWeg', x, y: yy }),
    ] });
  }
  if (niveau >= 3) {
    // Und bei uns? Faktoren nebeneinander, erst mit den Zehnern.
    const x = ganz(zufall, 112, 489), z = ganz(zufall, 2, 4), e = ganz(zufall, 1, 9);
    a.push({ typ: 'malWege', titel: sag(zufall, [() => `Vergleiche mit unserem Weg für ${x} · ${z}${e}.`, () => `Bei uns rechnet man ${x} · ${z}${e} andersherum.`]), teile: [
      waehle('Womit fängt man in den USA an?', ['mit den Einern', 'mit den Zehnern'], 'mit den Einern', { art: 'malAnfang', land: 'usa' }),
      waehle('Womit fangen wir an?', ['mit den Einern', 'mit den Zehnern'], 'mit den Zehnern', { art: 'malAnfang', land: 'wir' }),
      zahl(`Unsere erste Zeile: ${x} · ${z} = ?`, x * z, null, { art: 'malZeileDeutsch', x, z }),
    ] });
  }
  return a;
}

export const BAUER_WEGE4 = { teilenWege, malWege };
