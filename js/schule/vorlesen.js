// Vorlesen (docs/schule.md#vorlesen): Frau Eule liest eine Aufgabe vor, für Kinder, die noch nicht sicher lesen.
// Klasse 1 hört jede Aufgabe von selbst, wenn sie im Heft erscheint; in Klasse 2 steht der Knopf „Vorlesen“ da.
// Hier wird nur der Text fürs Ohr gemacht: Rechenzeichen werden Wörter, die Lücke „?“ wird „wie viel“, die Knöpfe
// zum Wählen werden genannt. Rein: kein DOM.

const WORT = { '+': 'plus', '−': 'minus', '-': 'minus', '·': 'mal', ':': 'geteilt durch', '=': 'gleich', '<': 'kleiner als', '>': 'größer als', '€': 'Euro', ct: 'Cent', cm: 'Zentimeter', m: 'Meter', min: 'Minuten' };
const KNOPF = { '<': 'kleiner', '>': 'größer', '=': 'gleich' };

const undListe = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} oder ${l.at(-1)}` : l[0] ?? '');

// Ein Text fürs Ohr: „8 + ? = 10“ → „8 plus wie viel gleich 10“, „1Z 4E“ → „1 Zehner 4 Einer“.
export function sprechbar(text) {
  return String(text)
    .replace(/(\d+)Z\b/g, '$1 Zehner').replace(/(\d+)E\b/g, '$1 Einer')
    .replace(/<, > oder =/g, 'kleiner, größer oder gleich')
    .replace(/(^|\s)\?(?=\s|$)/g, '$1wie viel')
    .replace(/(^|\s)([<>=])(?=[,.]|$)/g, (_, v, z) => `${v}${KNOPF[z]}`)
    .replace(/(^|\s)([+−\-·:=<>])(?=\s)/g, (_, v, z) => `${v}${WORT[z]}`)
    .replace(/(\d)\s?(€|ct|cm|min|m)(?![\p{L}])/gu, (_, d, e) => `${d} ${WORT[e]}`)
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Der Satz für eine Aufgabe: Titel, dann jeder Teil. Bei Knöpfen zum Wählen sagt sie, was man tippen kann.
// Bei einer Lücke zwischen zwei Zahlen (85 ? 95) fragt sie nach dem Zeichen.
export function vorleseText(aufgabe) {
  const satz = (t) => { const s = sprechbar(t); return /[.?!:]$/.test(s) ? s : `${s}.`; };
  const teile = aufgabe.teile.map((t) => {
    // Eine nackte Rechnung („7 − 3“) bekommt ihr „gleich?“, wie sie im Heft mit dem Feld dahinter steht.
    if (t.art !== 'wahl' && /^\d+ [+−·:] \d+$/.test(t.text)) return `${sprechbar(t.text)} gleich?`;
    // Ein Satz mit Feld und Einheit dahinter („Es ist … Uhr“) fragt nach der Einheit.
    if (t.art !== 'wahl') return t.einheit && !t.text.includes('?') ? `${sprechbar(t.text.replace(/:$/, ''))} wie viel ${sprechbar(`1 ${t.einheit}`).slice(2)}?` : satz(t.text);
    const knoepfe = t.wahl.map((w) => KNOPF[w] ?? w);
    const text = /(^|\s)\?(\s|$)/.test(t.text) ? `${sprechbar(t.text.replace(/(^|\s)\?(\s|$)/, '$1Lücke$2'))}.` : satz(t.text);
    return `${text} Tippe ${undListe(knoepfe)}.`;
  });
  return [satz(aufgabe.titel), ...teile].join(' ');
}
