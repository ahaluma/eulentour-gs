// Hilfen zu den einfachen Teilen der Klasse 3 (js/schule/einfach.js), im selben Aufbau wie js/schule/hilfen.js:
// h1 der Weg ohne Ergebnis, h2 der erste Schritt mit den echten Zahlen, loesung endet mit dem Ergebnis. Rein.

const stellen = (n) => ({ h: Math.floor(n / 100), z: Math.floor(n / 10) % 10, e: n % 10 });
const OP_WORT = { '+': 'plus', '−': 'minus', '·': 'mal', ':': 'geteilt durch' };
const rechne = (a, op, b) => ({ '+': a + b, '−': a - b, '·': a * b, ':': a / b })[op];

// Wo zwei Zahlen sich zuerst unterscheiden, von vorn gelesen.
function ersteStelle(x, y) {
  const a = stellen(x), b = stellen(y);
  if (a.h !== b.h) return ['Hunderter', a.h, b.h];
  if (a.z !== b.z) return ['Zehner', a.z, b.z];
  return ['Einer', a.e, b.e];
}

export const HILFEN_EINFACH = {
  vergleich: {
    h1: () => 'Vergleiche von vorn: zuerst die Hunderter. Sind sie gleich, die Zehner, dann die Einer. Die Spitze zeigt immer zur kleineren Zahl.',
    h2: ({ x, y }) => { if (x === y) return `Vergleiche Stelle für Stelle: ${x} und ${y}. Gibt es einen Unterschied?`; const [st, a, b] = ersteStelle(x, y); return `Bei den ${st} steht ${a} gegen ${b}.`; },
    loesung: ({ x, y }, r) => `${x} ${r} ${y}, also ${r}`,
  },
  vergleichTerm: {
    h1: () => 'Rechne zuerst die Aufgabe links aus. Dann vergleiche die zwei Zahlen.',
    h2: ({ term }) => `Rechne ${term}.`,
    loesung: ({ term, wert, y }, r) => `${term} = ${wert}, und ${wert} ${r} ${y}, also ${r}`,
  },
  tausenderbuch: {
    h1: () => 'Im Tausenderbuch steht jede Zahl in einer Zehnerreihe: rechts daneben 1 mehr, links 1 weniger, darunter 10 mehr, darüber 10 weniger.',
    h2: ({ n, wort, d }) => `${wort[0].toUpperCase()}${wort.slice(1)} ${n} heißt: ${d > 0 ? '+' : '−'} ${Math.abs(d)}.`,
    loesung: ({ n, d }, r) => `${n} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${r}`,
    fehler: ({ n, d }, x) => (x === n - d ? 'Andersherum: Rechts und unten werden die Zahlen größer.' : x === n + 10 * Math.sign(d) && Math.abs(d) === 1 ? 'Daneben ist nur 1 mehr oder weniger, nicht 10.' : x === n + Math.sign(d) && Math.abs(d) === 10 ? 'Darunter und darüber ist es 10 mehr oder weniger, nicht 1.' : null),
  },
  schritteAlso: {
    h1: () => 'Das Ergebnis steht schon in deinem letzten Schritt.',
    h2: ({ zwischen }) => `Deine Schritte: ${zwischen.slice(0, -1).join(', ')}, …`,
    loesung: ({ x, y, op }, r) => `${x} ${op} ${y} = ${r}`,
  },
  kern: {
    h1: ({ k }) => ({ 2: 'Mal zwei heißt verdoppeln: die Zahl plus dieselbe Zahl.', 3: 'Mal drei: dreimal dieselbe Zahl zusammenzählen.', 4: 'Mal vier heißt: zweimal verdoppeln.', 5: 'Mal fünf ist die Hälfte von mal zehn.', 10: 'Mal zehn: Hänge an die Zahl eine Null an.' })[k],
    h2: ({ k, y }) => (k === 5 ? `10 · ${y} = ${10 * y}. Davon die Hälfte.` : k === 10 ? `${y} mit einer Null daran.` : k === 4 ? `${y} + ${y} = ${2 * y}. Das noch einmal verdoppeln.` : `${Array(k).fill(y).join(' + ')}.`),
    loesung: ({ k, y }, r) => `${k} · ${y} = ${r}`,
    bild: ({ k, y }) => ({ art: 'punkte', reihen: k, spalten: y }),
  },
  tausch: {
    h1: () => 'Bei Malaufgaben darfst du die Zahlen tauschen: Das Ergebnis bleibt gleich.',
    h2: ({ x, y }) => `${x} · ${y} und ${y} · ${x} sind gleich viel: ${x * y}.`,
    loesung: ({ x, y }, r) => `${x} · ${y} = ${y} · ${x} = ${x * y}, also ${r}`,
    fehler: ({ x, y }, z) => (z === x * y ? 'Gefragt ist nicht das Ergebnis, sondern die Zahl, die fehlt.' : z === y ? 'Die Zahlen werden getauscht: Was stand links vorn?' : null),
    bild: ({ x, y }) => ({ art: 'punkte', reihen: x, spalten: y }),
  },
  umkehr: {
    h1: () => 'Teilen ist die Umkehrung von Mal: Schau in die Malaufgabe davor.',
    h2: ({ x, y }) => `Welche Zahl mal ${x} ergibt ${x * y}?`,
    loesung: ({ x, y }, r) => `${r} · ${x} = ${x * y}, also ${x * y} : ${x} = ${r}`,
    fehler: ({ x }, z) => (z === x ? 'Das ist die Zahl, durch die geteilt wird. Gesucht ist die andere.' : null),
    bild: ({ x, y }) => ({ art: 'punkte', reihen: x, spalten: y }),
  },
  nachbarMal: {
    h1: ({ d }) => `Eine Reihe ${d > 0 ? 'mehr' : 'weniger'} heißt: einmal die Zahl ${d > 0 ? 'dazu' : 'weg'}.`,
    h2: ({ k, d, y }) => `${k} · ${y} = ${k * y}. Jetzt ${d > 0 ? '+' : '−'} ${y}.`,
    loesung: ({ k, d, y }, r) => `${k * y} ${d > 0 ? '+' : '−'} ${y} = ${r}`,
    fehler: ({ k, d, y }, z) => (z === k * y + d ? `Nicht ${Math.abs(d)} ${d > 0 ? 'dazu' : 'weg'}, sondern eine ganze Reihe: ${y}.` : null),
    bild: ({ k, d, y }) => ({ art: 'punkte', reihen: k + d, spalten: y }),
  },
  doppeltMal: {
    h1: () => 'Doppelt so viele Reihen geben doppelt so viel: Verdopple das Ergebnis.',
    h2: ({ k, y }) => `${k * y} + ${k * y}.`,
    loesung: ({ k, y }, r) => `${k * y} + ${k * y} = ${r}`,
  },
  sach1: {
    h1: ({ wort }) => ({ dazu: 'Es kommt etwas dazu: Rechne plus.', weg: 'Es geht etwas weg: Rechne minus.', je: 'Mehrere Reihen mit gleich vielen: Rechne mal.', verteilt: 'Gerecht verteilt heißt: Rechne geteilt.' })[wort],
    h2: ({ op, a, b }) => `Rechne ${a} ${op} ${b}.`,
    loesung: ({ op, a, b }, r) => `${a} ${op} ${b} = ${r}`,
    fehler: ({ op, a, b }, x) => {
      const andere = { '+': '−', '−': '+', '·': '+', ':': '−' }[op];
      return x === rechne(a, andere, b) ? `Lies nochmal: Hier passt ${OP_WORT[op]}, nicht ${OP_WORT[andere]}.` : null;
    },
  },
};
