// Hilfen der Klasse 2 (js/schule/klasse2.js), im selben Aufbau wie js/schule/hilfen.js: Hilfe 1 sagt, wie man
// denkt, Hilfe 2 den ersten Schritt, die Lösung den ganzen Weg. Kurze Sätze. Rein: kein DOM.

const zehner = (n) => Math.floor(n / 10) * 10;

export const HILFEN_KLASSE2 = {
  zehnerEiner: {
    h1: ({ dreh }) => `Ein Zehner ist zehn, ein Einer ist eins. Die Zehner kommen nach vorn.${dreh ? ' Achtung: Hier stehen die Einer zuerst.' : ''}`,
    h2: ({ z, e }) => `${z} Z = ${z * 10}, dazu ${e} E.`,
    loesung: ({ z, e }, a) => `${z * 10} + ${e} = ${a}`,
    fehler: ({ z, e, dreh }, x) => (dreh && x === e * 10 + z ? 'Die Zehner kommen nach vorn, auch wenn sie hinten stehen.' : e >= 10 && x === Number(`${z}${e}`) ? `${e} Einer sind mehr als ein Zehner. Bündle zuerst.` : null),
    bild: ({ z, e }) => ({ art: 'bloecke', h: 0, z, e }),
  },
  zahlwort100: {
    h1: () => 'Bei Zahlwörtern hörst du die Einer zuerst: „dreiundvierzig“ heißt drei und vierzig. Die Zehner schreibst du aber vorn.',
    h2: ({ n }) => (n % 10 && n > 20 ? `Die Zehner: ${zehner(n)}. Die Einer: ${n % 10}.` : 'Das Wort hat nur einen Teil. Welche Zahl ist es?'),
    loesung: ({ n }, a) => (n % 10 && n > 20 ? `${zehner(n)} + ${n % 10} = ${a}` : `Die Zahl ist ${a}`),
    fehler: ({ n }, x) => (n > 20 && n % 10 && x === (n % 10) * 10 + Math.floor(n / 10) ? 'Zahlendreher: Die Zehner kommen nach vorn.' : null),
  },
  platzPlus: {
    h1: () => 'Welche Zahl plus die zweite Zahl ergibt das Ergebnis? Rechne rückwärts mit minus.',
    h2: ({ t, s }) => `? + ${t} = ${s} heißt: ${s} − ${t} = ?`,
    loesung: ({ t, s }, a) => `${s} − ${t} = ${a}`,
    fehler: ({ t, s }, x) => (x === s + t ? 'Andersherum: Die Zahl ist kleiner als das Ergebnis. Rechne minus.' : null),
  },
  tauschPlus: {
    h1: () => 'Bei Plusaufgaben darfst du die Zahlen tauschen. Das Ergebnis bleibt gleich.',
    h2: ({ x, y }) => `${y} + ${x} ist dieselbe Aufgabe wie ${x} + ${y}. Schau oben.`,
    loesung: ({ x, y }, a) => `${y} + ${x} = ${x} + ${y} = ${a}`,
  },
  umkehrPlus: {
    h1: () => 'Minus ist die Umkehraufgabe von plus. Nimmst du eine Zahl wieder weg, bleibt die andere übrig.',
    h2: ({ x, y }) => `Oben steht ${x} + ${y}. Jetzt nimmst du ${y} wieder weg.`,
    loesung: ({ x, y }, a) => `${x + y} − ${y} = ${a}`,
  },
  verdoppeln: {
    h1: () => 'Das Doppelte heißt: die Zahl plus dieselbe Zahl. Verdopple erst die Zehner, dann die Einer.',
    h2: ({ n }) => (n >= 10 ? `${zehner(n)} + ${zehner(n)} = ${2 * zehner(n)}. Jetzt ${n % 10} + ${n % 10}.` : `Rechne ${n} + ${n}.`),
    loesung: ({ n }, a) => (n >= 10 && n % 10 ? `${2 * zehner(n)} + ${2 * (n % 10)} = ${a}` : `${n} + ${n} = ${a}`),
    fehler: ({ n }, x) => (x === n / 2 ? 'Das ist die Hälfte. Das Doppelte ist mehr.' : null),
    bild: ({ n }) => (n <= 10 ? { art: 'punkte', reihen: 2, spalten: n } : null),
  },
  halbieren: {
    h1: () => 'Die Hälfte heißt: in zwei gleiche Teile teilen. Halbiere erst die Zehner, dann die Einer.',
    h2: ({ n }) => (n >= 20 && (zehner(n) / 10) % 2 === 0 ? `Die Hälfte von ${zehner(n)} ist ${zehner(n) / 2}. Jetzt die Hälfte von ${n % 10}.` : n >= 20 ? `Zerlege ${n} in zwei Zahlen, die du gut halbieren kannst: ${zehner(n) - 10} und ${n - zehner(n) + 10}.` : `Welche Zahl plus dieselbe Zahl ergibt ${n}?`),
    loesung: ({ n }, a) => `${a} + ${a} = ${n}, also ${a}`,
    fehler: ({ n }, x) => (x === 2 * n ? 'Das ist das Doppelte. Die Hälfte ist weniger.' : null),
  },
  fastDoppelt: {
    h1: () => 'Die zweite Zahl ist eins größer. Rechne das Doppelte der ersten Zahl und dann eins dazu.',
    h2: ({ n }) => `${n} + ${n} = ${2 * n}.`,
    loesung: ({ n }, a) => `${n} + ${n} + 1 = ${a}`,
  },
  muenzSumme: {
    h1: () => 'Fang mit der größten Münze an und zähle die anderen dazu.',
    h2: ({ muenzen }) => `${muenzen[0]} ct, dann ${muenzen[1]} ct dazu.`,
    loesung: ({ muenzen }, a) => `${muenzen.join(' + ')} = ${a}`,
  },
  zurueckGr: {
    h1: ({ gr, kl, f }) => `1 ${gr} sind ${f} ${kl}. Wie oft passen ${f} hinein?`,
    h2: ({ n, f }) => `${f}, ${2 * f}, ${3 * f}, … zähle bis ${n}.`,
    loesung: ({ n, f }, a) => `${n} : ${f} = ${a}`,
    fehler: ({ n, gr, kl }, x) => (x === n / 10 ? `1 ${gr} hat 100 ${kl}, nicht 10.` : null),
  },
  rueck2: {
    h1: () => 'Rückgeld: Zähle vom Preis aus hoch, bis du beim bezahlten Geld bist.',
    h2: ({ preis, bezahlt }) => (preis % 10 ? `Von ${preis} ct bis ${Math.ceil(preis / 10) * 10} ct, dann weiter bis ${bezahlt} ct.` : `Von ${preis} ct in Zehnerschritten bis ${bezahlt} ct.`),
    loesung: ({ preis, bezahlt }, a) => `${bezahlt} − ${preis} = ${a}`,
    fehler: ({ preis, bezahlt }, x) => (x === preis || x === bezahlt ? 'Gefragt ist, was übrig bleibt: Rechne minus.' : null),
  },
  stundeMinuten: {
    h1: ({ teil }) => (teil === 1 ? 'Der große Zeiger geht einmal ganz herum. Zähle in Fünferschritten bei jeder Zahl.' : teil === 2 ? 'Eine halbe Stunde: Der große Zeiger geht von oben bis ganz nach unten.' : 'Eine Viertelstunde: Der große Zeiger geht von oben bis zur 3.'),
    h2: ({ teil }) => (teil === 1 ? 'Zwölf Zahlen, bei jeder fünf Minuten: 5, 10, 15, …' : teil === 2 ? 'Die halbe Stunde ist die Hälfte von einer Stunde.' : 'Eine Viertelstunde ist die Hälfte von einer halben Stunde.'),
    loesung: ({ teil }, a) => (teil === 1 ? `12 · 5 = ${a}` : `${60 / teil * 2} : 2 = ${a}`),
  },
  stundenDazu: {
    h1: () => 'Zähle die Stunden von der Anfangszeit aus weiter.',
    h2: ({ von }) => `Es beginnt um ${von} Uhr. Eine Stunde später ist es ${von + 1} Uhr.`,
    loesung: ({ von, d }, a) => `${von} + ${d} = ${a}`,
  },
  einheitWahl: {
    h1: () => 'Kleine Dinge misst man in Zentimetern, große in Metern. Ein Meter ist ungefähr ein großer Schritt.',
    h2: ({ ding }) => `Ist ${ding === 'Schulhof' ? 'der' : ding === 'Tür' ? 'die' : 'der'} ${ding} kürzer oder länger als ein großer Schritt?`,
    loesung: ({ ding }, a) => `${ding}: ${a}`,
  },
  formWahl: {
    h1: () => 'Zähle bei jeder Form die Ecken und schau dir die Seiten an.',
    h2: () => 'Ein Dreieck hat drei Ecken, ein Kreis keine, ein Quadrat vier gleich lange Seiten.',
    loesung: (_, a) => `Die Form ist: ${a}`,
  },
  strichliste: {
    h1: () => 'Zähle erst die Bündel in Fünferschritten, dann die einzelnen Striche dazu.',
    h2: ({ n }) => (n >= 5 ? `${Math.floor(n / 5)} Bündel sind ${Math.floor(n / 5) * 5}. Dazu ${n % 5} Striche.` : 'Es gibt kein Bündel. Zähle die Striche.'),
    loesung: ({ n }, a) => (n >= 5 ? `${Math.floor(n / 5) * 5} + ${n % 5} = ${a}` : `Striche: ${a}`),
  },
  paeckchen: {
    h1: ({ d }) => `Die erste Zahl wird immer um ${d} größer. Dann wird auch das Ergebnis immer um ${d} größer.`,
    h2: ({ x, y, k, d }) => (k ? `Das Ergebnis davor war ${x - d + y}. Jetzt ${d} mehr.` : `Rechne ${x} + ${y}.`),
    loesung: ({ x, y }, a) => `${x} + ${y} = ${a}`,
  },
  geradeUngerade: {
    h1: () => 'Gerade Zahlen kann man ohne Rest halbieren. Dafür reicht ein Blick auf die Einer.',
    h2: ({ n }) => `Die Einerziffer von ${n} ist ${n % 10}. Gerade Einer sind 0, 2, 4, 6 und 8.`,
    loesung: ({ n }, r) => `${n % 10} Einer, also ${r}`,
  },
  schwerer: {
    h1: () => 'Stell dir vor, du hebst beides hoch. Was zieht mehr an den Armen?',
    h2: ({ schwer, leicht }) => `Kannst du ${leicht} mit einer Hand tragen? Und ${schwer}?`,
    loesung: ({ schwer, leicht }, r) => `${schwer} wiegt mehr als ${leicht}, also ${r}`,
  },
  waageSeite: {
    h1: () => 'Alle Würfel wiegen gleich viel. Die Seite mit mehr Würfeln ist schwerer und geht nach unten.',
    h2: ({ li, re }) => `Links ${li}, rechts ${re}. Wo sind mehr?`,
    loesung: ({ li, re }, r) => `${li} ${li > re ? '>' : '<'} ${re}, also ${r}`,
  },
  waageAusgleich: {
    h1: () => 'Gleich schwer heißt: auf beiden Seiten gleich viele Würfel. Wie viele fehlen auf der Seite mit weniger?',
    h2: ({ li, re }) => `Von ${Math.min(li, re)} bis ${Math.max(li, re)}: Zähle weiter.`,
    loesung: ({ li, re }, r) => `${Math.max(li, re)} − ${Math.min(li, re)} = ${r}`,
    fehler: ({ li, re }, x) => (x === li || x === re ? 'Das ist nur eine Seite. Gefragt ist, wie viele fehlen.' : null),
  },
};
