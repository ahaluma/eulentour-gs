// Hilfen zu Klasse 4 (js/schule/klasse4.js), im selben Aufbau wie js/schule/hilfen.js: h1 der Weg ohne Ergebnis,
// h2 der erste Schritt mit den echten Zahlen, loesung endet mit dem Ergebnis. Rein: kein DOM.
import { malSchritte, teilSchritte } from './bausteine.js';

const rundeAuf = (n, g) => Math.round(n / g) * g;
const STELLE_DAVOR = { 100: 'Zehner', 1000: 'Hunderter', 10000: 'Tausender', 100000: 'Zehntausender' };
const rechne = (a, op, b) => ({ '+': a + b, '−': a - b, '·': a * b, ':': a / b })[op];
const BRUCH = { 2: 'Hälfte', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 10: 'Zehntel' };

export const HILFEN_KLASSE4 = {
  tausendKlein: {
    h1: () => 'Der kleinere Nachbartausender: Hunderter, Zehner und Einer werden 0, die Tausender bleiben.',
    h2: ({ n }) => `${n} hat ${Math.floor(n / 1000)} Tausender.`,
    loesung: ({ n }, r) => `${n} → ${r}`,
  },
  tausendGross: {
    h1: () => 'Der größere Nachbartausender ist der nächste volle Tausender nach der Zahl.',
    h2: ({ n }) => `${n} hat ${Math.floor(n / 1000)} Tausender. Einer mehr.`,
    loesung: ({ n }, r) => `${n} → ${r}`,
    fehler: ({ n }, x) => (x === Math.floor(n / 1000) * 1000 ? 'Das ist der kleinere Nachbar. Gefragt ist der größere.' : null),
  },
  rundeGross: {
    h1: ({ g }) => `Runden auf ${{ 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' }[g]}: Schau auf die Stelle rechts daneben, die ${STELLE_DAVOR[g]}. Bei 0 bis 4 abrunden, bei 5 bis 9 aufrunden.`,
    h2: ({ n, g }) => `Die Ziffer bei den ${STELLE_DAVOR[g]} ist ${Math.floor(n / (g / 10)) % 10}.`,
    loesung: ({ n, g }, r) => `${STELLE_DAVOR[g]} ${Math.floor(n / (g / 10)) % 10} → ${Math.floor(n / (g / 10)) % 10 >= 5 ? 'auf' : 'ab'}runden: ${n} ≈ ${r}`,
    fehler: ({ n, g }, x) => (x === Math.floor(n / g) * g && x !== rundeAuf(n, g) ? 'Bei 5 bis 9 wird aufgerundet.' : x === rundeAuf(n, g / 10) ? 'Das ist eine Stelle zu genau gerundet.' : null),
  },
  ueberschlagGross: {
    h1: () => 'Runde jede Zahl, dann rechne mit den gerundeten Zahlen.',
    h2: ({ x, g }) => `${x} ≈ ${rundeAuf(x, g)}. Jetzt die zweite Zahl runden.`,
    loesung: ({ x, y, op, g }, r) => `${rundeAuf(x, g)} ${op} ${rundeAuf(y, g)} = ${r}`,
    fehler: ({ x, y, op }, z) => (z === rechne(x, op, y) ? 'Das ist das genaue Ergebnis. Beim Überschlag rechnest du mit gerundeten Zahlen.' : null),
  },
  plausibel: {
    h1: () => 'Vergleiche das Ergebnis mit deinem Überschlag. Liegt es weit daneben, kann es nicht stimmen.',
    h2: ({ x, y }) => `Der Überschlag ist etwa ${rundeAuf(x, 100) + rundeAuf(y, 100)}.`,
    loesung: ({ x, y, falsch }, r) => `${x} + ${y} ist etwa ${rundeAuf(x, 100) + rundeAuf(y, 100)}, nicht ${falsch}, also ${r}`,
  },
  malNullen: {
    h1: () => 'Rechne erst ohne die Nullen. Dann hänge alle Nullen beider Zahlen an.',
    h2: ({ x, y }) => `${x} · ${y} = ${x * y}.`,
    loesung: ({ x, y, nx, ny }, r) => `${x} · ${y} = ${x * y}, dazu ${String(nx * ny).length - 1} Nullen: ${r}`,
  },
  geteiltNullen: {
    h1: () => 'Rechne erst ohne die Nullen. Die Nullen kommen hinten wieder dran.',
    h2: ({ x, y }) => `${x * y} : ${x} = ${y}.`,
    loesung: ({ x, y, n }, r) => `${x * y * n} : ${x} = ${y} · ${n} = ${r}`,
  },
  probePlus: {
    h1: () => 'Die Probe zu Minus ist Plus: Ergebnis plus die abgezogene Zahl gibt wieder die erste Zahl.',
    h2: ({ x, y }) => `Rechne ${x - y} + ${y} schriftlich.`,
    loesung: ({ x, y }, r) => `${x - y} + ${y} = ${r}`,
  },
  malSchrift: {
    h1: () => 'Von rechts: Multipliziere jede Ziffer mit der einstelligen Zahl. Schreib die Einerziffer, den Rest trägst du als Übertrag zur nächsten Stelle.',
    h2: ({ x, y }) => { const [e] = malSchritte(x, y); return `${y} · ${e.ziffer} = ${e.produkt}. Schreib ${e.schreibe}${e.uebertrag ? `, Übertrag ${e.uebertrag}` : ''}. Jetzt die Zehner.`; },
    loesung: ({ x, y }, r) => `${malSchritte(x, y).map((s) => `${y} · ${s.ziffer}${s.mitUebertrag ? ` + ${s.mitUebertrag}` : ''} = ${s.summe}`).join(', ')} → ${r}`,
    fehler: ({ x, y }, z) => {
      const ohne = malSchritte(x, y).reduce((s, p, i) => s + (p.produkt % 10) * 10 ** i, 0);
      return z === ohne ? 'Übertrag vergessen? Er kommt zur nächsten Stelle dazu.' : null;
    },
  },
  malZweistellig: {
    h1: () => 'Zerlege die zweite Zahl in Zehner und Einer. Rechne beide Teile und zähle sie zusammen.',
    h2: ({ x, y }) => `${x} · ${Math.floor(y / 10) * 10} = ${x * Math.floor(y / 10) * 10}. Jetzt ${x} · ${y % 10}.`,
    loesung: ({ x, y }, r) => `${x * Math.floor(y / 10) * 10} + ${x * (y % 10)} = ${r}`,
    fehler: ({ x, y }, z) => (z === x * Math.floor(y / 10) + x * (y % 10) ? 'Bei den Zehnern: mal Zehner heißt eine Null mehr.' : null),
  },
  ueberschlagMal: {
    h1: () => 'Runde die große Zahl auf Hunderter, dann rechne mal.',
    h2: ({ x }) => `${x} ≈ ${rundeAuf(x, 100)}.`,
    loesung: ({ x, y }, r) => `${rundeAuf(x, 100)} · ${y} = ${r}`,
    fehler: ({ x, y }, z) => (z === x * y ? 'Das ist das genaue Ergebnis. Beim Überschlag rechnest du mit der gerundeten Zahl.' : null),
  },
  teilSchrift: {
    h1: () => 'Von links: Wie oft passt die Zahl in die erste Stelle (oder die ersten zwei)? Schreib das auf, rechne den Rest aus und hol die nächste Ziffer herunter.',
    h2: ({ n, d }) => { const [s] = teilSchritte(n, d); return `${s.teil} : ${d} = ${s.q}, Rest ${s.rest}. Jetzt die nächste Ziffer herunterholen.`; },
    loesung: ({ n, d }, r) => `${teilSchritte(n, d).map((s) => `${s.teil} : ${d} = ${s.q}`).join(', ')} → ${r}`,
    fehler: ({ n, d }, z, a) => (String(z).length < String(a).length ? 'Eine Stelle fehlt: Passt die Zahl nicht hinein, schreib 0 und hol die nächste Ziffer herunter.' : null),
  },
  teilRest: {
    h1: () => 'Was am Ende übrig bleibt, ist der Rest. Er ist immer kleiner als die Zahl, durch die du teilst.',
    h2: ({ d, q }) => `${q} · ${d} = ${q * d}.`,
    loesung: ({ n, d, q }, r) => `${n} − ${q * d} = ${r}`,
  },
  probeMal: {
    h1: () => 'Die Probe zu Geteilt ist Mal.',
    h2: ({ q, d }) => `${q} · ${d}: Rechne erst ${Math.floor(q / 10) * 10} · ${d}.`,
    loesung: ({ q, d }, r) => `${Math.floor(q / 10) * 10 * d} + ${(q % 10) * d} = ${r}`,
  },
  kommaWeg: {
    h1: ({ st }) => `Vor dem Komma die große Einheit, nach dem Komma die kleine, immer ${st === 2 ? 'zwei' : 'drei'} Stellen.`,
    h2: ({ g, gr, kl, f }) => `${g} ${gr} = ${g * f} ${kl}.`,
    loesung: ({ g, r, f }, a) => `${g * f} + ${r} = ${a}`,
    fehler: ({ g, r, f }, x) => (x === Number(`${g}${r}`) && x !== g * f + r ? `Nach dem Komma stehen ${String(f).length - 1} Stellen. Ist es eine Null, schreib sie mit.` : null),
  },
  kommaGanz: {
    h1: ({ f }) => `Je ${f} sind eine große Einheit. Wie viele volle stecken darin?`,
    h2: ({ n, f }) => `${n} = ${Math.floor(n / f) * f} + ${n % f}.`,
    loesung: ({ n, f }, r) => `${Math.floor(n / f) * f} : ${f} = ${r}`,
  },
  kommaSumme: {
    h1: () => 'Schreib beide Preise in Cent und zähle zusammen.',
    h2: ({ p1, p2 }) => `${p1} ct + ${p2} ct.`,
    loesung: ({ p1, p2 }, r) => `${p1} + ${p2} = ${r}`,
  },
  kommaMinus: {
    h1: () => 'Schreib die Länge in cm, dann zieh ab.',
    h2: ({ m, cm }) => `Das Brett ist ${m * 100 + cm} cm lang.`,
    loesung: ({ m, cm, ab }, r) => `${m * 100 + cm} − ${ab} = ${r}`,
  },
  umrechnenGr: {
    h1: ({ gr, kl, f }) => `1 ${gr.replace(/e$/, '').replace(/Tag$/, 'Tag')} hat ${f} ${kl}.`,
    h2: ({ n, f }) => `Rechne ${n} · ${f}.`,
    loesung: ({ n, f }, r) => `${n} · ${f} = ${r}`,
  },
  gemischtGr: {
    h1: () => 'Erst die große Einheit umrechnen, dann die kleine dazuzählen.',
    h2: ({ g, gr, kl, f }) => `${g} ${gr} = ${g * f} ${kl}.`,
    loesung: ({ g, r, f }, a) => `${g * f} + ${r} = ${a}`,
  },
  bruchLiter: {
    h1: () => '1 l = 1000 ml. Ein halber Liter ist die Hälfte davon, ein Viertel ein Viertel davon.',
    h2: () => '1000 ml : 2 = 500 ml, 1000 ml : 4 = 250 ml.',
    loesung: ({ text }, r) => `${text} = ${r}`,
  },
  glaeser: {
    h1: () => 'Rechne den Saft in ml um. Wie oft passt ein Glas hinein?',
    h2: ({ ml, glas }) => `${ml} ml : ${glas} ml.`,
    loesung: ({ ml, glas }, r) => `${ml} : ${glas} = ${r}`,
  },
  lkwKg: {
    h1: () => 'Gleich schwere Kisten: Anzahl mal Gewicht einer Kiste.',
    h2: ({ n, je }) => `Rechne ${n} · ${je / 100}, dann zwei Nullen dran.`,
    loesung: ({ n, je }, r) => `${n} · ${je} = ${r}`,
  },
  lkwRest: {
    h1: () => '5 t = 5000 kg. Wie viel fehlt noch bis dahin?',
    h2: ({ ist }) => `${ist} + ? = 5000.`,
    loesung: ({ ist }, r) => `5000 − ${ist} = ${r}`,
  },
  bruchRest: {
    h1: () => 'Alle Stücke zusammen sind die ganze Pizza. Zieh ab, was gegessen ist.',
    h2: ({ n, k }) => `Ganz: ${n} Stücke. Gegessen: ${k}.`,
    loesung: ({ n, k }, r) => `${n} − ${k} = ${r}`,
  },
  bruchVon: {
    h1: ({ n }) => `Ein ${BRUCH[n]} heißt: durch ${{ 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf', 10: 'zehn' }[n]} teilen.`,
    h2: ({ n, wert }) => `${wert} : ${n} = ${wert / n}.`,
    loesung: ({ z, n, wert }, r) => (z === 1 ? `${wert} : ${n} = ${r}` : `${wert} : ${n} = ${wert / n}, mal ${z} = ${r}`),
    fehler: ({ z, n, wert }, x) => (z > 1 && x === wert / n ? `Das ist ein ${BRUCH[n]}. Gefragt sind ${z}.` : null),
  },
  bruchVergleich: {
    h1: () => 'Je mehr Stücke eine Pizza hat, desto kleiner ist ein Stück. Stell dir beide Teile vor.',
    h2: ({ za, na, zb, nb }) => `${za}/${na} sind ${za * (12 / na)} von 12 Stücken, ${zb}/${nb} sind ${zb * (12 / nb)} von 12.`,
    loesung: ({ za, na, zb, nb }, r) => `${za}/${na} ${r} ${zb}/${nb}, also ${r}`,
  },
  umfang: {
    h1: () => 'Der Umfang ist der ganze Rand: alle vier Seiten zusammen.',
    h2: ({ l, b }) => `${l} + ${b} + ${l} + ${b}.`,
    loesung: ({ l, b }, r) => `2 · ${l} + 2 · ${b} = ${r}`,
    fehler: ({ l, b }, x) => (x === l + b ? 'Das sind nur zwei Seiten. Ein Rechteck hat vier.' : x === l * b ? 'Das ist die Fläche. Gefragt ist der Rand.' : null),
  },
  flaeche: {
    h1: () => 'Die Fläche: so viele Reihen, wie es breit ist, in jeder so viele Quadrate, wie es lang ist.',
    h2: ({ l, b }) => `${b} Reihen mit je ${l} Quadraten.`,
    loesung: ({ l, b }, r) => `${b} · ${l} = ${r}`,
    fehler: ({ l, b }, x) => (x === 2 * (l + b) ? 'Das ist der Umfang. Gefragt ist die Fläche.' : null),
  },
  umfangQuadrat: {
    h1: () => 'Ein Quadrat hat vier gleich lange Seiten.',
    h2: ({ s }) => `${s} + ${s} + ${s} + ${s}.`,
    loesung: ({ s }, r) => `4 · ${s} = ${r}`,
  },
  vergroessern: {
    h1: ({ f = 2 }) => (f === 2 ? 'Doppelt so groß: jede Länge mal 2.' : `${f}-mal so groß: jede Länge mal ${f}.`),
    h2: ({ cm, f = 2 }) => `${Array(f).fill(cm).join(' + ')}.`,
    loesung: ({ cm, f }, r) => `${cm} · ${f} = ${r}`,
  },
  massstab: {
    h1: () => 'Der Maßstab sagt, wie viel 1 cm im Plan in echt ist. Rechne mal.',
    h2: ({ cm, m }) => `${cm} · ${m}.`,
    loesung: ({ cm, m }, r) => `${cm} · ${m} = ${r}`,
  },
  umfangRueck: {
    h1: () => 'Die Hälfte des Umfangs ist eine lange und eine kurze Seite zusammen.',
    h2: ({ u }) => `${u} : 2 = ${u / 2}.`,
    loesung: ({ u, l }, r) => `${u / 2} − ${l} = ${r}`,
  },
  koerperZaehlen4: {
    h1: ({ was }) => ({ Ecken: 'Eine Ecke ist eine Spitze, wo Kanten zusammenkommen.', Kanten: 'Eine Kante ist eine Linie, wo zwei Flächen zusammenstoßen.', Flächen: 'Zähle alle Seiten des Körpers, auch unten und hinten. Gebogene Flächen zählen auch.' })[was],
    h2: ({ name, was }) => `Stell dir ${name === 'Zylinder' ? 'eine Dose' : name === 'Kegel' ? 'eine Eistüte' : `einen ${name}`} vor und zähle die ${was} oben, unten und an der Seite.`,
    loesung: ({ name, was }, r) => `${was} beim ${name}: ${r}`,
  },
  rollt: {
    h1: () => 'Rollen kann ein Körper nur mit einer gebogenen Fläche.',
    h2: ({ name }) => `Hat ein ${name} eine gebogene Fläche?`,
    loesung: ({ name }, r) => `${name}: ${r}`,
  },
  quaderWuerfel: {
    h1: () => 'Zähle die Würfel einer Schicht: Länge mal Breite. Dann mal die Schichten.',
    h2: ({ l, b }) => `Eine Schicht: ${l} · ${b} = ${l * b}.`,
    loesung: ({ l, b, h }, r) => `${l * b} · ${h} = ${r}`,
  },
  zweiSchritte: {
    h1: ({ schritte }) => (schritte.length > 1 ? 'Zwei Schritte: Was musst du zuerst wissen? Rechne das, dann den Rest.' : 'Lies genau: Was ist gefragt? Welche Rechnung passt?'),
    h2: ({ schritte: [[a, op, b]] }) => `Zuerst: ${a} ${op} ${b} = ${rechne(a, op, b)}.`,
    loesung: ({ schritte }, r) => `${schritte.map(([a, op, b]) => `${a} ${op} ${b} = ${rechne(a, op, b)}`).join(', ')}, also ${r}`,
    fehler: ({ schritte }, x) => (schritte.length > 1 && x === rechne(...schritte[0]) ? 'Das ist erst der erste Schritt.' : null),
  },
  kombiPaare: {
    h1: () => 'Nimm die erste Hose: Zu ihr passt jeder Pulli. Dann die nächste Hose.',
    h2: ({ p }) => `Zur ersten Hose gibt es ${p} Paare.`,
    loesung: ({ h, p }, r) => `${h} · ${p} = ${r}`,
  },
  kombiZwei: {
    h1: () => 'Schreib systematisch: erst alle Paare mit der ersten Sorte, dann mit der zweiten, aber ohne doppelte.',
    h2: ({ s }) => `Mit der ersten Sorte gibt es ${s - 1} Paare, mit der zweiten noch ${s - 2} neue.`,
    loesung: ({ s }, r) => `${[...Array(s - 1).keys()].map((i) => s - 1 - i).join(' + ')} = ${r}`,
    fehler: ({ s }, x) => (x === s * (s - 1) ? 'Jedes Paar ist doppelt gezählt: Vanille und Schoko ist dasselbe wie Schoko und Vanille.' : null),
  },
  ablesenSkala: {
    h1: () => 'Zähle die Kästchen der Säule und nimm sie mal den Wert eines Kästchens (steht über dem Bild).',
    h2: ({ name, wert, skala }) => `Die Säule ${name} ist ${wert / skala} Kästchen hoch.`,
    loesung: ({ wert, skala }, r) => `${wert / skala} · ${skala} = ${r}`,
    fehler: ({ wert, skala }, x) => (x === wert / skala ? `Das sind die Kästchen. Jedes zählt ${skala}.` : null),
  },
  summeDaten: {
    h1: () => 'Lies jede Säule ab und zähle alle zusammen.',
    h2: ({ werte, namen }) => `${namen[0]}: ${werte[0]}, ${namen[1]}: ${werte[1]}, …`,
    loesung: ({ werte }, r) => `${werte.join(' + ')} = ${r}`,
  },
  eherRad: {
    h1: () => 'Zähle die roten Felder und die anderen. Was mehr Felder hat, kommt eher.',
    h2: ({ rot, felder }) => `Rot: ${rot}, nicht rot: ${felder - rot}.`,
    loesung: ({ rot, felder }, r) => `${rot} rot, ${felder - rot} nicht rot, also ${r}`,
  },
  platzMalPlus: {
    h1: () => 'Rückwärts rechnen: Zieh zuerst die Plus-Zahl ab, dann teile.',
    h2: ({ p, s }) => `${s} − ${p} = ${s - p}.`,
    loesung: ({ m, p, s }, r) => `${s - p} : ${m} = ${r}`,
    fehler: ({ m, p, s }, x) => (x === (s - p) * m || x === s / m ? 'Rückwärts: erst minus, dann geteilt.' : null),
  },
  flaecheVergroessert: {
    h1: () => 'Erst die neuen Seiten ausrechnen, dann die Fläche: lang mal breit. Die Fläche wächst in beide Richtungen.',
    h2: ({ l, b, f }) => `Neue Seiten: ${l} · ${f} = ${l * f} cm und ${b} · ${f} = ${b * f} cm.`,
    loesung: ({ l, b, f }, r) => `${l * f} · ${b * f} = ${r}`,
    fehler: ({ l, b, f }, x) => (x === l * b * f ? 'Jede Seite wird größer, nicht nur eine. Die Fläche wächst doppelt.' : x === l * b ? 'Das ist die alte Fläche.' : null),
  },
  verkleinern: {
    h1: ({ wie, f }) => `${wie[0].toUpperCase()}${wie.slice(1)}: jede Länge geteilt durch ${f}.`,
    h2: ({ cm, f }) => `${cm} : ${f}. Wie oft passt ${f} in ${cm}?`,
    loesung: ({ cm, f }, r) => `${cm} : ${f} = ${r}`,
    fehler: ({ cm, f }, x) => (x === cm * f ? 'Kleiner heißt geteilt, nicht mal.' : null),
  },
  rechnungPruefen: {
    h1: ({ op }) => `Rechne selbst nach, von rechts nach links, Stelle für Stelle. ${op === '+' ? 'Wurde der Übertrag mitgezählt?' : 'Wurde immer oben minus unten gerechnet, auch wenn oben die kleinere Ziffer steht?'}`,
    h2: ({ x, y, op }) => `Prüfe zuerst die Einer: ${x % 10} ${op} ${y % 10}${op === '−' && x % 10 < y % 10 ? ' geht nicht, also tauschen' : ''}. Dann die Zehner.`,
    loesung: ({ x, y, op, gezeigt }, r) => `${x} ${op} ${y} = ${op === '+' ? x + y : x - y}, da stand ${gezeigt}, also ${r}`,
  },
};
