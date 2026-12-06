// Der Bericht (docs/technik.md#bericht): wie Frau Eule fünf feste, lernende Kinder über 100 Tage je Klasse begleitet.
// Aufruf: npm run bericht, oder mit Auswahl: npm run bericht -- --klasse 2 --kind schwach --tage 60 --kurz
// --wege schaltet die Rechenwege anderer Länder ein, wie Eltern im Profil.
// Ausgabe als Markdown, damit ein Pull Request ihn vorher und nachher zeigen kann. Nur Node, keine Pakete.
import { KLASSEN_DA, klasseVon, ALLE_TYPEN, notenTypen } from '../js/schule/klassen.js';
import { KINDER, simuliereKind, typZahlen, schlechtJeWoche, schweresThema } from './sim.mjs';

const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : null; };
const klassen = arg('klasse') ? [Number(arg('klasse'))] : KLASSEN_DA;
const kinder = arg('kind') ? [arg('kind')] : Object.keys(KINDER);
const tage = Number(arg('tage') ?? 100), kurz = process.argv.includes('--kurz'), wege = process.argv.includes('--wege');
for (const k of kinder) if (!KINDER[k]) throw new Error(`Kein Kind „${k}“. Es gibt: ${Object.keys(KINDER).join(', ')}`);

const prozent = (x) => (x == null ? '–' : `${Math.round(x * 100)} %`);
const sterne = (n) => (n ? '★'.repeat(n) : '–');
const zeile = (zellen) => `| ${zellen.join(' | ')} |`;

const aus = [`# Bericht: ${tage} Tage, 6 Seiten am Tag, Rechenwege anderer Länder ${wege ? 'an' : 'aus'}`, ''];
aus.push('Kinder: stark (85 % zu Beginn), normal (65 %), schwach (45 %), einThema (65 %, ein Thema 35 %), ersteSeite (65 %, nimmt immer die erste Seite). Alle lernen mit jeder Seite dazu (`LERNEN` in `scripts/sim.mjs`).', '');

for (const klasse of klassen) {
  const { TYP_IDS } = klasseVon({ klasse });
  const r = Object.fromEntries(kinder.map((k) => [k, simuliereKind(k, klasse, { tage, wege })]));
  aus.push(`## Klasse ${klasse}`, '');
  if (kinder.includes('einThema')) aus.push(`Das schwere Thema von einThema: ${ALLE_TYPEN[schweresThema(klasse)].name}.`, '');
  // Je Kind eine Zeile mit dem Wichtigsten.
  aus.push(zeile(['Kind', 'Seiten mit 5 oder 6', 'schlechteste Woche', 'längste Folge', 'Themen auf ★★★', 'nie gesehen', 'Sternseiten']), zeile(Array(7).fill('---')));
  for (const k of kinder) {
    const x = r[k], wochen = schlechtJeWoche(x);
    // Gezählt werden die Themen der Gesamtnote, ohne Rechenwege anderer Länder.
    const zaehlen = notenTypen(x.s), oben = zaehlen.filter((t) => (x.s.niveau[t] ?? 0) >= 3).length;
    aus.push(zeile([k, prozent(x.log.filter((l) => l.note >= 5).length / x.log.length), prozent(Math.max(...wochen)), String(x.laengsterLauf), `${oben} von ${zaehlen.length}`, x.nie.length ? x.nie.join(', ') : '–', String(x.log.filter((l) => l.stern).length)]));
  }
  aus.push('');
  if (kurz) continue;
  // Je Typ: Seiten · erster Tag · Niveau am Ende · Anteil 5 und 6 · Seiten bis ★★★.
  aus.push('Je Thema: Seiten · erster Tag · Niveau am Ende · Anteil 5 und 6 · Seiten bis ★★★', '');
  aus.push(zeile(['Thema', ...kinder]), zeile(Array(kinder.length + 1).fill('---')));
  for (const t of TYP_IDS) {
    aus.push(zeile([`${ALLE_TYPEN[t].name} (\`${t}\`)`, ...kinder.map((k) => {
      const z = typZahlen(r[k], t);
      return z.seiten ? `${z.seiten} · T${z.ersterTag} · ${sterne(z.niveau)} · ${prozent(z.schlecht)} · ${z.bisDrei ?? '–'}` : '–';
    })]));
  }
  aus.push('');
}
console.log(aus.join('\n'));
