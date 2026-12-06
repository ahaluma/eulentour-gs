// Hilfen zu den Rechenwegen aus anderen Ländern (js/schule/lehrwege.js), im selben Aufbau wie js/schule/hilfen.js:
// h1 der Weg ohne Ergebnis (darum ohne Ziffern), h2 der erste Schritt mit den echten Zahlen, loesung endet mit dem
// Ergebnis. Rein: kein DOM.
import { teilSchritte } from './bausteine.js';
import { erweiternSpalten } from './lehrwege.js';

const STUNDE = ['zwölf', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const stundeWort = (h) => STUNDE[((h - 1) % 12) + 1];

export const HILFEN_LEHRWEGE = {
  // ---------- Minus über die 10: der Zehner-Weg
  zerlegeZehn: {
    h1: () => 'Eine Zahl zwischen zehn und zwanzig ist ein Zehner und ein paar Einer.',
    h2: ({ a }) => `${a} hat einen Zehner. Wie viele Einer noch?`,
    loesung: ({ a }, r) => `${a} = 10 + ${r}`,
    bild: ({ a }) => ({ art: 'zwanzig', n: a }),
  },
  zehnMinus: {
    h1: () => 'Nimm von den zehn Plättchen so viele weg, wie abgezogen werden.',
    h2: ({ b }) => `Zehn Plättchen, ${b} gehen weg.`,
    loesung: ({ b }, r) => `10 − ${b} = ${r}`,
    bild: ({ b }) => ({ art: 'zwanzig', n: 10, weg: b, zehn: true }),
  },
  restDazu: {
    h1: () => 'Was von der Zehn übrig ist, und die Einer von vorhin: Zähle beides zusammen.',
    h2: ({ x, e }) => `${x} von der Zehn, dazu ${e} Einer.`,
    loesung: ({ x, e }, r) => `${x} + ${e} = ${r}`,
  },
  zehnerWeg: {
    h1: () => 'Zerlege die große Zahl in zehn und Einer. Ziehe von der Zehn ab und zähle die Einer dazu.',
    h2: ({ a, b }) => `${a} = 10 + ${a - 10}. 10 − ${b} = ${10 - b}.`,
    loesung: ({ a, b }, r) => `10 − ${b} = ${10 - b}, ${10 - b} + ${a - 10} = ${r}`,
    bild: ({ a, b }) => ({ art: 'zwanzig', n: a, weg: b, wegAb: 10 - b }),
  },
  bisZehn: {
    h1: () => 'Nimm erst die Einer weg. Dann bleibt genau ein Zehner.',
    h2: ({ a, e }) => `${a} hat ${e} Einer.`,
    loesung: ({ a, e }, r) => `${a} − ${e} = ${r}`,
  },

  // ---------- Schriftlich subtrahieren: Ergänzen und Erweitern
  ergaenzenSpalte: {
    h1: () => 'Zähle von der unteren Zahl hoch bis zur oberen. Steht unten eine kleine Eins vom Übertrag, zählt sie mit.',
    h2: ({ unten, oben }) => (oben >= 10 ? `Oben ist zu wenig, darum rechnest du bis ${oben}. Von ${unten} bis ${oben}.` : `Von ${unten} bis ${oben}.`),
    loesung: ({ unten, oben }, r) => `${unten} + ${r} = ${oben}, also ${r}`,
  },
  erweiternSpalte: {
    h1: () => 'Ist oben zu wenig, kommt oben zehn dazu und unten in der nächsten Spalte eine Eins. Dann ziehst du ab.',
    h2: ({ unten, oben, ue }) => `Oben ${oben}, unten ${unten}${ue ? ' (mit der Eins vom Erweitern)' : ''}.`,
    loesung: ({ unten, oben }, r) => `${oben} − ${unten} = ${r}`,
  },
  erweiternErgebnis: {
    h1: () => 'Lies die Ziffern der Spalten von links nach rechts: erst die Hunderter, dann die Zehner, dann die Einer.',
    h2: ({ x, y }) => `Die Einer: ${erweiternSpalten(x, y)[0].ziffer}.`,
    loesung: ({ x, y }, r) => `${erweiternSpalten(x, y).map((s) => s.ziffer).reverse().join(' ')} → ${r}`,
  },

  // ---------- Uhrzeit, wie andere Länder sie sagen
  uhrMinuten: {
    h1: () => 'Halb heißt dreißig Minuten, ein Viertel sind fünfzehn Minuten, drei Viertel sind fünfundvierzig. Achte darauf, ob die Stunde davor oder danach genannt wird.',
    h2: ({ h }) => `Die Zeit liegt zwischen ${h} Uhr und ${h + 1} Uhr.`,
    loesung: ({ h }, r) => `${h} Uhr und ${r} min`,
    bild: ({ h, m }) => ({ art: 'uhr', h, m }),
  },
  uhrUnsere: {
    h1: () => 'Wir sagen „halb“ mit der nächsten Stunde: Kurz vor der nächsten Stunde ist schon halb.',
    h2: ({ h, m }) => `Es ist ${h}:${m}.`,
    loesung: ({ h, m }, r) => `${h}:${m} heißt bei uns ${r}`,
    bild: ({ h, m }) => ({ art: 'uhr', h, m }),
  },
  uhrNachmittags: {
    h1: () => 'Nach zwölf Uhr mittags zählt man weiter: dreizehn, vierzehn und so weiter.',
    h2: ({ h }) => `${h + 12} Uhr ist ${stundeWort(h)} Uhr.`,
    loesung: ({ h }, r) => `${h + 12} − 12 = ${h}, also ${r}`,
  },

  // ---------- Schriftlich dividieren: Winkel und Haken
  teilenErster: {
    h1: () => 'Fang links an. Nimm so viele Ziffern, bis der Teiler hineinpasst.',
    h2: ({ n, d }) => `Die ersten Ziffern: ${teilSchritte(n, d)[0].teil}.`,
    loesung: ({ n, d }, r) => { const s = teilSchritte(n, d)[0]; return `${s.teil} : ${d} = ${r}`; },
  },
  teilenWeg: {
    h1: ({ form }) => `Der Weg ist derselbe wie bei uns, nur steht das Ergebnis ${form === 'winkel' ? 'unter dem Teiler' : 'oben über dem Strich'}. Von links: Wie oft passt der Teiler hinein? Den Rest nimmst du mit zur nächsten Ziffer.`,
    h2: ({ n, d }) => { const [s] = teilSchritte(n, d); return `${s.teil} : ${d} = ${s.q}, Rest ${s.rest}. Jetzt die nächste Ziffer dazu.`; },
    loesung: ({ n, d }, r) => `${teilSchritte(n, d).map((s) => `${s.teil} : ${d} = ${s.q}`).join(', ')} → ${r}`,
  },
  restFrankreich: {
    h1: () => 'Rechne Teiler mal Ergebnis. Was bis zur Zahl fehlt, ist der Rest.',
    h2: ({ d, q }) => `${d} · ${q} = ${d * q}.`,
    loesung: ({ n, d, q }, r) => `${n} − ${d * q} = ${r}`,
  },
  quotientFrankreich: {
    h1: () => 'Nimm den Rest weg und teile, was übrig bleibt, durch den Teiler.',
    h2: ({ n, r }) => `${n} − ${r} = ${n - r}.`,
    loesung: ({ n, d, r }, q) => `${n - r} : ${d} = ${q}`,
  },
  restPunkte: {
    h1: () => 'Die Punkte heißen „Rest“. Rechne Teiler mal Ergebnis; was bis zur Zahl fehlt, ist der Rest.',
    h2: ({ d, q }) => `${d} · ${q} = ${d * q}.`,
    loesung: ({ n, d, q }, r) => `${n} − ${d * q} = ${r}`,
  },

  // ---------- Schriftlich multiplizieren: untereinander
  malZeileEiner: {
    h1: () => 'Die erste Zeile: die obere Zahl mal die Einer der unteren Zahl. Von rechts, den Übertrag merken.',
    h2: ({ x, e }) => `Rechne ${x} · ${e}.`,
    loesung: ({ x, e }, r) => `${x} · ${e} = ${r}`,
  },
  malZeileZehner: {
    h1: () => 'Die zweite Zeile: die obere Zahl mal die Zehner. Darum steht ganz rechts eine Null.',
    h2: ({ x, z }) => `${x} · ${z} = ${x * z}, dann die Null.`,
    loesung: ({ x, z }, r) => `${x} · ${z} = ${x * z}, mit der Null ${r}`,
  },
  malErgebnisWeg: {
    h1: () => 'Addiere die beiden Zeilen schriftlich.',
    h2: ({ x, y }) => `${x * (y % 10)} + ${x * (y - (y % 10))}.`,
    loesung: ({ x, y }, r) => `${x * (y % 10)} + ${x * (y - (y % 10))} = ${r}`,
  },
  malAnfang: {
    h1: () => 'In den USA, England, Russland, China und Japan fängt man rechts an, bei uns mit der höchsten Stelle.',
    h2: ({ land }) => (land === 'usa' ? 'Dort steht die erste Zeile ganz rechts.' : 'Bei uns rückt jede Zeile nach rechts.'),
    loesung: (w, r) => `Zuerst ${r}`,
  },
  malZeileDeutsch: {
    h1: () => 'Bei uns: erst die obere Zahl mal die Zehnerziffer, ohne Null. Die nächste Zeile rückt nach rechts.',
    h2: ({ x, z }) => `Rechne ${x} · ${z}.`,
    loesung: ({ x, z }, r) => `${x} · ${z} = ${r}`,
  },
};
