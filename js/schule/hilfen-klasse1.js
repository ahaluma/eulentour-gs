// Hilfen der Klasse 1 (js/schule/klasse1.js), im selben Aufbau wie js/schule/hilfen.js. Ganz kurze Sätze, weil
// Frau Eule sie vorliest. Die Bilder sind das Zwanzigerfeld (js/schule/aufgbilder.js). Rein: kein DOM.

const feld = (n, m = 0, weg = 0) => ({ art: 'zwanzig', n, m, weg, zehn: n + m <= 10 });

export const HILFEN_KLASSE1 = {
  zaehlenPunkte: {
    h1: () => 'Eine volle Reihe hat zehn. Nach fünf ist eine Lücke. Zähle in Fünfern.',
    h2: ({ n }) => (n > 10 ? 'Die obere Reihe ist voll: 10. Zähle unten weiter: 11, 12, …' : n > 5 ? 'Bis zur Lücke sind es 5. Zähle weiter: 6, 7, …' : 'Zeige auf jedes Plättchen und zähle.'),
    loesung: ({ n }, a) => (n > 10 ? `10 + ${n - 10} = ${a}` : n > 5 ? `5 + ${n - 5} = ${a}` : `Gezählt: ${a}`),
  },
  vergleich1: {
    h1: () => 'Die Spitze zeigt immer zur kleineren Zahl. Der Mund ist offen zur größeren.',
    h2: ({ x, y }) => (x === y ? `Schau genau: ${x} und ${y}.` : `Welche Zahl kommt beim Zählen später: ${x} oder ${y}?`),
    loesung: ({ x, y }, r) => `${x} ${r} ${y}, also ${r}`,
  },
  groesste1: {
    h1: ({ gross }) => (gross ? 'Die größte Zahl kommt beim Zählen zuletzt.' : 'Die kleinste Zahl kommt beim Zählen zuerst.'),
    h2: ({ zahlen }) => `Ordne: ${[...zahlen].sort((p, q) => p - q).slice(1, -1).join(', ')} liegen in der Mitte.`,
    loesung: ({ zahlen, gross }, a) => `${[...zahlen].sort((p, q) => p - q).join(' < ')}, also ${a}`,
  },
  zerlegen1: {
    h1: () => 'Wie viele fehlen noch bis zur ganzen Zahl? Zähle von der kleinen Zahl weiter.',
    h2: ({ n, a }) => `Von ${a} bis ${n}: Zähle mit den Fingern.`,
    loesung: ({ n, a }, r) => `${a} + ${r} = ${n}, also ${r}`,
    fehler: ({ n, a }, x) => (x === n + a ? 'Nicht zusammenzählen: Die ganze Zahl ist schon da. Wie viel fehlt?' : null),
    bild: ({ n, a }) => (n <= 20 ? feld(a, n - a) : null),
  },
  zehnerFreund: {
    h1: () => 'Zusammen zehn: Das sind die verliebten Zahlen. Eine Reihe im Zwanzigerfeld ist dann voll.',
    h2: ({ x }) => `${x} Plättchen liegen. Wie viele Plätze sind in der Reihe noch leer?`,
    loesung: ({ x }, r) => `${x} + ${r} = 10, also ${r}`,
    bild: ({ x }) => feld(x, 0),
  },
  plus1: {
    h1: ({ analog }) => (analog ? 'Rechne erst die kleine Aufgabe ohne den Zehner. Der Zehner bleibt.' : 'Plus heißt dazu. Zähle von der ersten Zahl weiter.'),
    h2: ({ x, y, analog }) => (analog ? `${x - 10} + ${y} = ${x - 10 + y}. Jetzt den Zehner davor.` : `Du hast ${x}. Zähle ${y} weiter.`),
    loesung: ({ x, y }, r) => `${x} + ${y} = ${r}`,
    fehler: ({ x, y }, z) => (z === x - y ? 'Plus heißt dazu, nicht weg.' : null),
    bild: ({ x, y, analog }) => (analog ? null : feld(x, y)),
  },
  minus1: {
    h1: ({ analog }) => (analog ? 'Rechne erst die kleine Aufgabe ohne den Zehner. Der Zehner bleibt.' : 'Minus heißt weg. Zähle von der ersten Zahl zurück.'),
    h2: ({ x, y, analog }) => (analog ? `${x - 10} − ${y} = ${x - 10 - y}. Jetzt den Zehner davor.` : `Du hast ${x}. ${y} gehen weg.`),
    loesung: ({ x, y }, r) => `${x} − ${y} = ${r}`,
    fehler: ({ x, y }, z) => (z === x + y ? 'Minus heißt weg, nicht dazu.' : null),
    bild: ({ x, y, analog }) => (analog ? null : feld(x, 0, y)),
  },
  platzPlus1: {
    h1: () => 'Wie viele kommen dazu? Zähle von der ersten Zahl bis zum Ergebnis.',
    h2: ({ x, s }) => `Von ${x} bis ${s}: Zähle mit.`,
    loesung: ({ x, s }, r) => `${x} + ${r} = ${s}, also ${r}`,
    bild: ({ x, s }) => feld(x, s - x),
  },
  doppelt1: {
    h1: () => 'Zweimal dieselbe Zahl: Das ist das Doppelte. Denk an deine Hände.',
    h2: ({ n }) => (n === 5 ? 'Zwei Hände mit allen Fingern.' : `Eine Reihe mit ${n}, darunter noch einmal ${n}.`),
    loesung: ({ n }, r) => `${n} + ${n} = ${r}`,
    bild: ({ n }) => ({ art: 'zwanzig', n, reihe2: n }),
  },
  ueber10: {
    h1: () => 'Rechne erst bis zur Zehn. Dann rechne den Rest dazu.',
    h2: ({ x, y }) => `${x} + ${10 - x} = 10. Von ${y} sind noch ${y - (10 - x)} übrig.`,
    loesung: ({ x, y }, r) => `${x} + ${10 - x} = 10, 10 + ${y - (10 - x)} = ${r}`,
    fehler: ({ x, y }, z) => (z === x + y - 10 ? 'Fast: Vergiss den Zehner nicht.' : null),
    bild: ({ x, y }) => feld(x, y),
  },
  unter10: {
    h1: () => 'Rechne erst zurück bis zur Zehn. Dann nimm den Rest weg.',
    h2: ({ x, y }) => `${x} − ${x - 10} = 10. Von ${y} musst du noch ${y - (x - 10)} wegnehmen.`,
    loesung: ({ x, y }, r) => `${x} − ${x - 10} = 10, 10 − ${y - (x - 10)} = ${r}`,
    bild: ({ x, y }) => feld(x, 0, y),
  },
  formName: {
    h1: () => 'Zähle die Ecken. Ein Kreis hat keine Ecke.',
    h2: ({ name }) => ({ Dreieck: 'Die Form hat drei Ecken.', Quadrat: 'Vier Ecken, alle Seiten gleich lang.', Rechteck: 'Vier Ecken, zwei Seiten sind länger.', Kreis: 'Die Form ist rund.' })[name],
    loesung: (_, a) => `Das ist ein ${a}`,
  },
  springen: {
    h1: ({ d }) => (d > 0 ? 'Nach vorn heißt: Die Zahlen werden größer.' : 'Zurück heißt: Die Zahlen werden kleiner.'),
    h2: ({ n, d }) => `Erster Sprung: ${n} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${n + d}.`,
    loesung: ({ n, d }, r) => `${n}, ${n + d}, ${r}`,
  },
  reihenPlus: {
    h1: () => 'Jedes Kind hat gleich viele. Zähle alle zusammen.',
    h2: ({ r, j }) => `${Array(r).fill(j).join(' + ')}.`,
    loesung: ({ r, j }, a) => `${Array(r).fill(j).join(' + ')} = ${a}`,
    bild: ({ r, j }) => ({ art: 'punkte', reihen: r, spalten: j }),
  },
  lageNachbar: {
    h1: ({ feld, richtung }) => `Leg den Finger auf die ${feld}. Geh ein Feld ${richtung === 'oben' ? 'nach oben' : richtung === 'unten' ? 'nach unten' : `nach ${richtung}`}.`,
    h2: ({ richtung, breite }) => (richtung === 'rechts' || richtung === 'links' ? 'Nach rechts wird die Zahl um 1 größer, nach links um 1 kleiner.' : `Nach unten wird die Zahl um ${breite} größer, nach oben um ${breite} kleiner.`),
    loesung: ({ feld, richtung, breite }, r) => `${feld} ${richtung === 'rechts' || richtung === 'unten' ? '+' : '−'} ${richtung === 'rechts' || richtung === 'links' ? 1 : breite} = ${r}`,
    fehler: ({ feld, richtung }, x) => ((richtung === 'rechts' && x === feld - 1) || (richtung === 'links' && x === feld + 1) ? 'Andersherum: Schau, welche Seite rechts und welche links ist.' : null),
  },
};
