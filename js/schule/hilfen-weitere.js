// Hilfen zu Geld, Mustern, Lage und Zufall der Klasse 3 (js/schule/weitere.js), im selben Aufbau wie
// js/schule/hilfen.js. Rein: kein DOM.
import { planFeld } from './weitere.js';

const eurocent = (ct) => `${Math.floor(ct / 100)} € ${ct % 100} ct`;
const teilVon = (ct, teil) => (teil === 'euro' ? Math.floor(ct / 100) : ct % 100);
const RICHTUNG = { rechts: [1, 0], links: [-1, 0], unten: [0, 1], oben: [0, -1] };
const ort = (breite, feld) => [(feld - 1) % breite, Math.floor((feld - 1) / breite)];
// Die Felder, über die ein Weg im Plan geht, Zug für Zug.
function wegFelder({ breite, start, zuege }) {
  let [x, y] = ort(breite, start);
  return zuege.map(([n, r]) => { x += RICHTUNG[r][0] * n; y += RICHTUNG[r][1] * n; return planFeld(breite, x, y); });
}

export const HILFEN_WEITERE = {
  euroCent: {
    h1: () => '1 Euro sind 100 Cent. Mach aus den Euro Cent und zähl die Cent dazu.',
    h2: ({ e }) => `${e} € = ${e * 100} ct.`,
    loesung: ({ e, c }, r) => `${e * 100} ct + ${c} ct = ${r}`,
    fehler: ({ e, c }, x) => (x === e * 10 + c || x === e + c ? 'Ein Euro hat 100 Cent, nicht 10.' : null),
  },
  centEuro: {
    h1: () => 'Je 100 Cent sind 1 Euro. Wie viele volle Hunderter stecken in den Cent?',
    h2: ({ n }) => `${n} ct = ${Math.floor(n / 100) * 100} ct + ${n % 100} ct.`,
    loesung: ({ n }, r) => `${Math.floor(n / 100) * 100} ct = ${r}`,
  },
  kommaCent: {
    h1: () => 'Vor dem Komma stehen die Euro, nach dem Komma die Cent, immer zwei Stellen.',
    h2: ({ ct }) => `${Math.floor(ct / 100)} € = ${Math.floor(ct / 100) * 100} ct, dazu ${ct % 100} ct.`,
    loesung: ({ ct }, r) => `${Math.floor(ct / 100) * 100} + ${ct % 100} = ${r}`,
    fehler: ({ ct }, x) => (x === Math.floor(ct / 100) * 10 + (ct % 100) ? 'Ein Euro hat 100 Cent: Hänge an die Euro zwei Nullen.' : null),
  },
  geldSumme: {
    h1: () => 'Rechne alles in Cent, zähle zusammen und mach aus je 100 Cent einen Euro.',
    h2: ({ preise }) => `${preise.map((p) => `${p} ct`).join(' + ')}.`,
    loesung: ({ preise, teil }, r) => `${preise.join(' + ')} = ${preise.reduce((s, p) => s + p, 0)} ct = ${eurocent(preise.reduce((s, p) => s + p, 0))}, also ${r}`,
  },
  geldRueck: {
    h1: () => 'Rückgeld heißt: Wie viel fehlt vom Preis bis zum Schein? Ergänze erst bis zum vollen Euro, dann bis zum Schein.',
    h2: ({ summe, schein }) => (summe % 100 ? `${eurocent(summe)} + ${100 - (summe % 100)} ct = ${Math.ceil(summe / 100)} €. Dann weiter bis ${schein} €.` : `${summe / 100} € bis ${schein} €.`),
    loesung: ({ summe, schein, teil }, r) => `${schein * 100} ct − ${summe} ct = ${schein * 100 - summe} ct = ${eurocent(schein * 100 - summe)}, also ${r}`,
  },
  muenzen: {
    h1: () => 'Rechne die Euro in Cent um. Wie oft passt der Wert der Münze hinein?',
    h2: ({ euro, wert }) => `${euro} € = ${euro * 100} ct. Rechne ${euro * 100} : ${wert}.`,
    loesung: ({ euro, wert }, r) => `${euro * 100} : ${wert} = ${r}`,
  },
  folge: {
    h1: () => 'Schau, wie es von einer Zahl zur nächsten geht: plus, minus, mal? Bleibt der Schritt gleich, wächst er, oder wechseln zwei Regeln ab?',
    h2: ({ l }) => `Die Schritte: ${l.slice(1).map((x, i) => (x - l[i] >= 0 ? `+ ${x - l[i]}` : `− ${l[i] - x}`)).join(', ')}.`,
    loesung: ({ l, regel }, r) => `Regel: ${regel}. Nach ${l.at(-1)} kommt ${r}`,
  },
  zuordnung: {
    h1: ({ von }) => (von ? 'Rechne zuerst aus, was eins kostet. Dann mal die Anzahl.' : 'Jedes kostet gleich viel: Anzahl mal Preis für eins.'),
    h2: ({ n, je, von, preis }) => (von ? `${preis} € : ${von} = ${je} € für eins.` : `Rechne ${n} · ${je}.`),
    loesung: ({ n, je }, r) => `${n} · ${je} = ${r}`,
  },
  figurSchritt: {
    h1: () => 'Vergleiche die erste mit der zweiten Figur: Wie viele Plättchen sind dazugekommen?',
    h2: ({ a, d }) => `Figur 1: ${a}, Figur 2: ${a + d}.`,
    loesung: ({ a, d }, r) => `${a + d} − ${a} = ${r}`,
  },
  figurFolge: {
    h1: () => 'Von Figur zu Figur kommen immer gleich viele dazu. Zähle weiter, Figur für Figur.',
    h2: ({ a, d }) => `Figur 3: ${a + 2 * d}, Figur 4: ${a + 3 * d}, …`,
    loesung: ({ a, d, n }, r) => `${a} + ${n - 1} · ${d} = ${r}`,
    fehler: ({ a, d, n }, x) => (x === a + n * d ? 'Fast: Bis Figur ' + n + ' sind es nur ' + (n - 1) + ' Schritte.' : x === n * d ? 'Vergiss die Plättchen von Figur 1 nicht.' : null),
  },
  planWeg: {
    h1: () => 'Leg den Finger auf den Start und geh Feld für Feld. Rechts und links bleibst du in der Reihe, oben und unten wechselst du sie.',
    h2: (w) => `Nach dem ersten Zug stehst du auf ${wegFelder(w)[0]}.${w.zuege.length > 1 ? ' Dann weiter.' : ''}`,
    loesung: (w, r) => `${w.start} → ${wegFelder(w).join(' → ')}, also ${r}`,
    bild: ({ breite, start, zuege }) => ({ art: 'plan', breite, hoehe: 4, start }),
  },
  planNachbar: {
    h1: ({ breite }) => `Rechts und links ist 1 mehr oder weniger. Eine Reihe hat ${breite} Felder: darunter und darüber ist es ${breite} mehr oder weniger.`,
    h2: ({ feld, richtung, breite }) => `${feld} ${richtung === 'rechts' || richtung === 'unten' ? '+' : '−'} ${richtung === 'rechts' || richtung === 'links' ? 1 : breite}.`,
    loesung: ({ feld, richtung, breite }, r) => `${feld} ${richtung === 'rechts' || richtung === 'unten' ? '+' : '−'} ${richtung === 'rechts' || richtung === 'links' ? 1 : breite} = ${r}`,
  },
  ecken: {
    h1: ({ was }) => (was === 'rechte Winkel' ? 'Ein rechter Winkel ist eine Ecke wie bei einem Blatt Papier. Prüfe jede Ecke.' : `Fahre mit dem Finger einmal ganz herum und zähle die ${was}.`),
    h2: ({ name, was }) => (was === 'rechte Winkel' ? `Hat ein ${name} Ecken wie ein Blatt Papier?` : `Ein ${name} hat so viele Seiten wie Ecken.`),
    loesung: ({ name, was }, r) => `${was[0].toUpperCase()}${was.slice(1)} beim ${name}: ${r}`,
  },
  chance: {
    h1: () => 'Kann es immer passieren, manchmal oder nie? Schau, welche Kugeln im Sack sind.',
    h2: ({ farbe, anzahl, gesamt }) => `Im Sack sind ${anzahl} ${farbe} von ${gesamt} Kugeln.`,
    loesung: ({ farbe, anzahl, gesamt }, r) => `${anzahl} von ${gesamt} sind ${farbe}, also ${r}`,
  },
  wuerfelChance: {
    h1: () => 'Ein Würfel hat die Augen 1, 2, 3, 4, 5 und 6. Kann das immer passieren, manchmal oder nie?',
    h2: ({ satz }) => `${satz} Welche Augen passen dazu?`,
    loesung: ({ warum }, r) => `Passende Augen: ${warum}, also ${r}`,
  },
  eher: {
    h1: () => 'Von welcher Farbe liegen mehr Kugeln im Sack? Die ziehst du eher.',
    h2: ({ rot, blau }) => `Rot: ${rot}, blau: ${blau}.`,
    loesung: ({ rot, blau }, r) => `${rot} rote, ${blau} blaue, also ${r}`,
  },
  sicherMachen: {
    h1: () => 'Damit es sicher ist, darf nur noch eine Farbe im Sack sein.',
    h2: ({ farbeAndere }) => `Alle ${farbeAndere} Kugeln müssen raus.`,
    loesung: ({ andere, farbeAndere }, r) => `${andere} ${farbeAndere} raus, also ${r}`,
  },
};
