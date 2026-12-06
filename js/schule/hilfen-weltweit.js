// Hilfen zu den Themen aus anderen Lehrplänen (js/schule/weltweit.js), im selben Aufbau wie js/schule/hilfen.js:
// h1 der Weg ohne Ergebnis (darum ohne Ziffern), h2 der erste Schritt mit den echten Zahlen, loesung endet mit dem
// Ergebnis. Rein: kein DOM.
import { komma } from './weltweit.js';

const WINKEL_GRENZEN = 'Kleiner als ein rechter Winkel ist spitz, genau ein rechter Winkel ist recht, zwischen rechtem und gestrecktem Winkel ist stumpf, eine gerade Linie ist gestreckt.';
const zehntelVon = (h) => Math.floor(h / 10);

export const HILFEN_WELTWEIT = {
  // ---------- Dezimalzahlen
  zehntel: {
    h1: () => 'Ein Ganzes sind zehn Zehntel. Zähle die Ganzen als Zehntel und nimm die Ziffer nach dem Komma dazu.',
    h2: ({ h }) => (h >= 100 ? `${Math.floor(h / 100)} Ganze sind ${Math.floor(h / 100) * 10} Zehntel.` : `Nach dem Komma steht ${zehntelVon(h)}.`),
    loesung: ({ h }, r) => `${komma(h)} = ${Math.floor(h / 100) * 10} Zehntel + ${zehntelVon(h) % 10} Zehntel = ${r}`,
  },
  zehntelZiffer: {
    h1: () => 'Die erste Stelle nach dem Komma zählt die Zehntel.',
    h2: ({ z }) => `${z} Zehntel: Die Ziffer kommt direkt hinter das Komma.`,
    loesung: ({ z }, r) => `${z} Zehntel = 0,${z}, also ${r}`,
  },
  hundertstel: {
    h1: () => 'Ein Ganzes sind hundert Hundertstel, ein Zehntel sind zehn Hundertstel. Lass einfach das Komma weg.',
    h2: ({ h }) => `${Math.floor(h / 100)} Ganze sind ${Math.floor(h / 100) * 100} Hundertstel.`,
    loesung: ({ h }, r) => `${komma(h)} → Komma weglassen → ${r}`,
  },
  hundertstelZiffer: {
    h1: () => 'Nach dem Komma: erst die Zehntel, dann die Hundertstel. Die Hundertstel stehen an der zweiten Stelle.',
    h2: ({ h }) => `Bei ${komma(h)} steht bei den Zehnteln die ${zehntelVon(h) % 10}.`,
    loesung: ({ h }, r) => `${komma(h)}: Zehntel ${zehntelVon(h) % 10}, Hundertstel ${r}`,
  },
  vergleichKomma: {
    h1: () => 'Vergleiche erst die Ganzen, dann die Zehntel, dann die Hundertstel. Eine längere Zahl ist nicht automatisch größer. Hänge, wenn nötig, eine Null an.',
    h2: ({ x, y }) => `Mit zwei Stellen nach dem Komma: ${Math.floor(x / 100)},${String(x % 100).padStart(2, '0')} und ${Math.floor(y / 100)},${String(y % 100).padStart(2, '0')}.`,
    loesung: ({ x, y }, r) => `${Math.floor(x / 100)},${String(x % 100).padStart(2, '0')} und ${Math.floor(y / 100)},${String(y % 100).padStart(2, '0')}, also ${komma(x)} ${r} ${komma(y)}, Zeichen: ${r}`,
  },
  groessteKomma: {
    h1: () => 'Die Ganzen sind gleich. Schau auf die Zehntel: Wer dort mehr hat, ist größer.',
    h2: ({ l }) => `Zehntel: ${l.map((h) => `${komma(h)} hat ${zehntelVon(h) % 10}`).join(', ')}.`,
    loesung: ({ l }, r) => `${[...l].sort((a, b) => b - a).map(komma).join(' > ')}, die größte ist ${r}`,
  },
  bruchKomma: {
    h1: () => 'Mach aus dem Bruch Zehntel oder Hundertstel, dann schreib ihn mit Komma.',
    h2: ({ z, n, h }) => `${z}/${n} = ${h}/100.`,
    loesung: ({ z, n, h }, r) => `${z}/${n} = ${h}/100 = ${r}`,
  },
  plusKomma: {
    h1: () => 'Rechne in Hundertsteln oder Zehnteln wie mit ganzen Zahlen und setze dann das Komma. Zehn Zehntel sind ein Ganzes.',
    h2: ({ x, y }) => `${komma(x)} sind ${x} Hundertstel, ${komma(y)} sind ${y} Hundertstel.`,
    loesung: ({ x, y, op }, r) => `${x} ${op} ${y} = ${op === '+' ? x + y : x - y} Hundertstel = ${r}`,
  },

  // ---------- Brüche
  bruchGleichwertig: {
    h1: () => 'Mit welcher Zahl wird der Nenner malgenommen? Mit derselben Zahl nimmst du den Zähler mal.',
    h2: ({ n, f }) => `${n} · ${f} = ${n * f}. Der Nenner wird ${f}-mal so groß.`,
    loesung: ({ z, f }, r) => `${z} · ${f} = ${r}`,
  },
  bruchKuerzen: {
    h1: () => 'Durch welche Zahl wurde der Zähler geteilt? Durch dieselbe Zahl teilst du den Nenner.',
    h2: ({ z, f }) => `${z * f} : ${f} = ${z}. Es wurde durch ${f} geteilt.`,
    loesung: ({ n, f }, r) => `${n * f} : ${f} = ${r}`,
  },
  bruchVergleichen: {
    h1: ({ na, nb, za, zb }) => (na === nb ? 'Gleicher Nenner: Gleich große Stücke. Wer mehr Stücke hat, ist größer.' : za === zb ? 'Gleicher Zähler: Je mehr Stücke ein Ganzes hat, desto kleiner ist jedes Stück.' : 'Bring beide auf denselben Nenner und vergleiche dann.'),
    h2: ({ za, na, zb, nb }) => (na === nb ? `${za} Stücke gegen ${zb} Stücke.` : za === zb ? `Ein Ganzes in ${na} Stücke oder in ${nb} Stücke geteilt: Wo ist ein Stück größer?` : `${za}/${na} = ${za * (nb / na)}/${nb}.`),
    loesung: ({ za, na, zb, nb }, r) => `${za}/${na} ${r === '=' ? 'ist gleich' : r === '>' ? 'ist größer als' : 'ist kleiner als'} ${zb}/${nb}: ${r}`,
  },
  bruchGleichnamig: {
    h1: () => 'Bei gleichem Nenner rechnest du nur mit den Zählern. Der Nenner bleibt.',
    h2: ({ x, y, op }) => `Zähler: ${x} ${op} ${y}.`,
    loesung: ({ x, y, op }, r) => `${x} ${op} ${y} = ${r}`,
  },
  bruchGanzRest: {
    h1: () => 'Addiere die Zähler. So viele Stücke, wie der Nenner sagt, sind ein Ganzes. Was übrig bleibt, gehört hinter „und“.',
    h2: ({ x, y, n }) => `${x} + ${y} = ${x + y} Stücke. Ein Ganzes sind ${n} Stücke.`,
    loesung: ({ x, y, n }, r) => `${x + y} − ${n} = ${r}`,
  },
  anteilMenge: {
    h1: () => 'Teile erst durch den Nenner, dann nimm mal den Zähler.',
    h2: ({ n, g }) => `${g} : ${n} = ${g / n}. Das ist ein Teil.`,
    loesung: ({ z, n, g }, r) => `${g} : ${n} = ${g / n}, ${g / n} · ${z} = ${r}`,
  },
  ganzesAusAnteil: {
    h1: () => 'Finde erst heraus, wie viel ein einzelner Teil ist. Dann nimm mal so viele Teile, wie das Ganze hat.',
    h2: ({ z, w }) => (z === 1 ? `Ein Teil ist ${w}.` : `${z} Teile sind ${w}, ein Teil ist ${w} : ${z} = ${w / z}.`),
    loesung: ({ z, n, w }, r) => `${w} : ${z} = ${w / z}, ${w / z} · ${n} = ${r}`,
  },

  // ---------- Winkel
  winkelArt: {
    h1: () => WINKEL_GRENZEN,
    h2: () => 'Ein rechter Winkel hat 90°, ein gestreckter 180°.',
    loesung: ({ g }, r) => `${g}° ist ${g < 90 ? 'kleiner als 90°' : g === 90 ? 'genau 90°' : g < 180 ? 'zwischen 90° und 180°' : 'genau 180°'}: ${r}`,
  },
  drehungGrad: {
    h1: () => 'Eine ganze Drehung sind dreihundertsechzig Grad, eine Vierteldrehung ist ein rechter Winkel.',
    h2: () => 'Eine Vierteldrehung sind 90°.',
    loesung: ({ d }, r) => `${{ viertel: '1', halb: '2', dreiviertel: '3', ganz: '4' }[d]} · 90° = ${r}`,
  },
  uhrWinkel: {
    h1: () => WINKEL_GRENZEN,
    h2: () => 'Um 3 Uhr bilden die Zeiger einen rechten Winkel, um 6 Uhr einen gestreckten.',
    loesung: ({ h }, r) => `${h} Uhr: ${Math.min(h, 12 - h) * 30}°, also ${r}`,
  },
  uhrGrad: {
    h1: () => 'Das Zifferblatt hat zwölf gleiche Abstände, eine ganze Runde hat dreihundertsechzig Grad. Zähle die Abstände auf dem kürzeren Weg.',
    h2: () => 'Von einer Zahl zur nächsten sind es 360° : 12 = 30°.',
    loesung: ({ h }, r) => `${Math.min(h, 12 - h)} Abstände · 30° = ${r}`,
  },
  winkelErgaenzen: {
    h1: () => 'Ziehe den bekannten Winkel vom ganzen Winkel ab.',
    h2: ({ ziel }) => `Zusammen sind es ${ziel}°.`,
    loesung: ({ w, ziel }, r) => `${ziel} − ${w} = ${r}`,
  },

  // ---------- Linien, Vierecke und Kreise
  linienArt: {
    h1: () => 'Eine Strecke hat zwei Enden, ein Strahl einen Anfang und kein Ende, eine Gerade weder Anfang noch Ende.',
    h2: () => 'Zähle die Endpunkte.',
    loesung: ({ name }, r) => `${{ Strecke: 'zwei Endpunkte', Strahl: 'ein Anfangspunkt', Gerade: 'kein Endpunkt' }[name]}: ${r}`,
  },
  lageLinien: {
    h1: () => 'Parallel heißt: immer gleich weit auseinander, sie treffen sich nie. Senkrecht heißt: Sie treffen sich in einem rechten Winkel.',
    h2: () => 'Treffen sich die beiden Linien?',
    loesung: ({ w }, r) => `${w === 'parallel' ? 'Sie treffen sich nie' : 'Sie treffen sich im rechten Winkel'}: ${r}`,
  },
  viereckArt: {
    h1: () => 'Prüfe nacheinander: Sind alle Seiten gleich lang? Gibt es rechte Winkel? Wie viele Seitenpaare sind parallel?',
    h2: ({ name }) => (['Quadrat', 'Raute'].includes(name) ? 'Alle vier Seiten sind gleich lang.' : 'Nicht alle Seiten sind gleich lang.'),
    loesung: ({ name }, r) => `${{ Quadrat: 'gleiche Seiten und rechte Winkel', Rechteck: 'rechte Winkel, Seiten verschieden', Raute: 'gleiche Seiten, keine rechten Winkel', Parallelogramm: 'zwei Paare parallel, schief', Trapez: 'nur ein Paar parallel' }[name]}: ${r}`,
  },
  parallelPaare: {
    h1: () => 'Stell dir das Viereck vor und prüfe jedes Paar gegenüberliegender Seiten: Laufen sie nebeneinander, ohne sich zu treffen?',
    h2: ({ form }) => (form === 'Trapez' ? 'Beim Trapez sind die anderen zwei Seiten schräg.' : 'Prüfe oben und unten, dann links und rechts.'),
    loesung: ({ form }, r) => `${form}: ${r}`,
  },
  dreieckArt: {
    h1: () => 'Alle drei Seiten gleich: gleichseitig. Genau zwei gleich: gleichschenklig. Alle verschieden: unregelmäßig.',
    h2: ({ l }) => `Die Seiten sind ${l.join(' cm, ')} cm. Welche sind gleich lang?`,
    loesung: ({ l }, r) => `${new Set(l).size === 1 ? 'alle gleich' : new Set(l).size === 2 ? 'zwei gleich' : 'alle verschieden'}: ${r}`,
  },
  kreisDurchmesser: {
    h1: () => 'Der Durchmesser ist doppelt so lang wie der Radius.',
    h2: ({ r }) => `${r} cm verdoppeln.`,
    loesung: ({ r }, d) => `${r} · 2 = ${d}`,
  },
  kreisRadius: {
    h1: () => 'Der Radius ist halb so lang wie der Durchmesser.',
    h2: ({ d }) => `Die Hälfte von ${d} cm.`,
    loesung: ({ d }, r) => `${d} : 2 = ${r}`,
  },

  // ---------- Flächeneinheiten
  flaecheUmrechnen: {
    h1: () => 'Bei Flächen ist jede Einheit hundertmal so groß wie die nächstkleinere. In die kleinere Einheit nimmst du mal hundert.',
    h2: ({ von, nach }) => `1 ${von} = 100 ${nach}.`,
    loesung: ({ x }, r) => `${x} · 100 = ${r}`,
  },
  flaecheZurueck: {
    h1: () => 'In die größere Einheit teilst du durch hundert.',
    h2: ({ von, nach }) => `100 ${von} = 1 ${nach}.`,
    loesung: ({ x }, r) => `${x * 100} : 100 = ${r}`,
  },
  flaecheGemischt: {
    h1: () => 'Mach aus den Quadratmetern Quadratdezimeter und zähle die übrigen dazu.',
    h2: ({ x }) => `${x} m² = ${x * 100} dm².`,
    loesung: ({ x, y }, r) => `${x * 100} + ${y} = ${r}`,
  },
  flaecheRechteck: {
    h1: () => 'Fläche eines Rechtecks: Länge mal Breite.',
    h2: ({ l, b }) => `Rechne ${l} · ${b}.`,
    loesung: ({ l, b }, r) => `${l} · ${b} = ${r}`,
  },
  inAr: {
    h1: () => 'Ein Ar ist ein Quadrat mit zehn Metern Seitenlänge, also hundert Quadratmeter.',
    h2: () => '100 m² = 1 a.',
    loesung: ({ m2 }, r) => `${m2} : 100 = ${r}`,
  },
  flaecheZusammen: {
    h1: ({ weg }) => (weg ? 'Rechne die große Fläche aus und ziehe die kleine ab.' : 'Rechne jede Fläche einzeln aus und zähle sie zusammen.'),
    h2: ({ g1, g2 }) => `${g1} · ${g2} = ${g1 * g2}.`,
    loesung: ({ g1, g2, k1, k2, weg }, r) => `${g1 * g2} ${weg ? '−' : '+'} ${k1 * k2} = ${r}`,
  },
  seiteAusFlaeche: {
    h1: () => 'Fläche ist Länge mal Breite. Welche Zahl mal die bekannte Seite ergibt die Fläche?',
    h2: ({ f, s }) => `${s} · ? = ${f}`,
    loesung: ({ f, s }, r) => `${f} : ${s} = ${r}`,
  },

  // ---------- Klammern und Punkt vor Strich
  reihenfolge: {
    h1: ({ wie }) => (wie === 'punkt' ? 'Punkt vor Strich: Rechne erst mal und geteilt, dann plus und minus.' : wie === 'klammer' ? 'Was in der Klammer steht, rechnest du zuerst.' : 'Erst die Klammer, dann mal und geteilt, zuletzt plus und minus.'),
    h2: ({ schritte }) => `Zuerst: ${schritte[0]}.`,
    loesung: ({ schritte }) => schritte.join(', '),
    fehler: ({ links }, x) => (x === links ? 'Du hast von links nach rechts gerechnet. Denk an die Reihenfolge.' : null),
  },
  zuerst: {
    h1: () => 'Klammern zuerst. Ohne Klammer kommt Punkt vor Strich: mal und geteilt vor plus und minus.',
    h2: ({ t }) => (t.includes('(') ? 'Hier gibt es eine Klammer.' : 'Hier gibt es keine Klammer.'),
    loesung: ({ t }, r) => `${t}: zuerst ${r}`,
  },

  // ---------- Gleichungen mit x
  gleichung: {
    h1: () => 'Rechne rückwärts mit der Umkehraufgabe. Plus wird minus, mal wird geteilt.',
    h2: ({ schritte }) => `${schritte[0].split(' = ').slice(0, 2).join(' = ')}`,
    loesung: ({ schritte }, r) => `${schritte.join(', ')} = ${r}`,
  },

  // ---------- Sachaufgaben: Tempo, Preis und Menge
  weg: {
    h1: () => 'Weg = Geschwindigkeit · Zeit.',
    h2: ({ v, t }) => `${v} km in jeder Stunde, ${t} Stunden lang.`,
    loesung: ({ v, t }, r) => `${v} · ${t} = ${r}`,
  },
  preisEins: {
    h1: () => 'Preis für eins = Gesamtpreis : Anzahl.',
    h2: ({ n, g }) => `Rechne ${g} : ${n}.`,
    loesung: ({ n, g }, r) => `${g} : ${n} = ${r}`,
  },
  kostenMehr: {
    h1: () => 'Kosten = Preis für eins · Anzahl.',
    h2: ({ n2, p }) => `${p} Cent für jedes, ${n2} Stück.`,
    loesung: ({ n2, p }, r) => `${p} · ${n2} = ${r}`,
  },
  leistung: {
    h1: () => 'Teile die ganze Menge gerecht auf die Zeit auf.',
    h2: ({ l, h }) => `Rechne ${l * h} : ${h}.`,
    loesung: ({ l, h }, r) => `${l * h} : ${h} = ${r}`,
  },
  zeitAusWeg: {
    h1: () => 'Zeit = Weg : Geschwindigkeit. Wie oft passt die Strecke einer Stunde in den ganzen Weg?',
    h2: ({ s, v }) => `Rechne ${s} : ${v}.`,
    loesung: ({ s, v }, r) => `${s} : ${v} = ${r}`,
  },
  begegnung: {
    h1: () => 'Beide fahren aufeinander zu. In jeder Stunde wird der Abstand um beide Strecken zusammen kleiner.',
    h2: ({ va, vb }) => `In einer Stunde: ${va} + ${vb} = ${va + vb} km näher.`,
    loesung: ({ s, va, vb }, r) => `${s} : ${va + vb} = ${r}`,
  },

  // ---------- Knobel-Sachaufgaben
  baeumeWeg: {
    h1: () => 'Zähle erst die Abstände. Weil an beiden Enden einer steht, gibt es einen mehr als Abstände.',
    h2: ({ l, d }) => `${l} : ${d} = ${l / d} Abstände.`,
    loesung: ({ l, d }, r) => `${l} : ${d} = ${l / d}, ${l / d} + 1 = ${r}`,
  },
  saegen: {
    h1: () => 'Für zwei Stücke braucht man einen Schnitt. Es gibt immer einen Schnitt weniger als Stücke.',
    h2: ({ s }) => `${s} Stücke, also ${s - 1} Schnitte.`,
    loesung: ({ s, m }, r) => `${s - 1} · ${m} = ${r}`,
  },
  summeUnterschied: {
    h1: () => 'Nimm erst den Unterschied weg. Dann haben beide gleich viel, und du teilst durch zwei.',
    h2: ({ s, u }) => `${s} − ${u} = ${s - u}.`,
    loesung: ({ s, u }, r) => `${s} − ${u} = ${s - u}, ${s - u} : 2 = ${r}`,
  },
  malSoViel: {
    h1: () => 'Rechne erst aus, wie viele das zweite Kind hat. Dann zähle beide zusammen.',
    h2: ({ f, e }) => `${f} · ${e} = ${f * e}.`,
    loesung: ({ f, e }, r) => `${f} · ${e} = ${f * e}, ${f * e} + ${e} = ${r}`,
  },
  summeVielfach: {
    h1: () => 'Stell dir Teile vor: Das kleinere Kind hat einen Teil, das andere so viele Teile, wie oft es mehr hat. Teile die Summe durch alle Teile.',
    h2: ({ f }) => `${f} Teile + 1 Teil = ${f + 1} Teile.`,
    loesung: ({ f, s }, r) => `${s} : ${f + 1} = ${r}`,
  },
  huehnerKaninchen: {
    h1: () => 'Stell dir vor, alle Tiere wären Hühner mit zwei Beinen. Jedes Kaninchen bringt zwei Beine mehr.',
    h2: ({ k }) => `Wären alle Hühner: ${k} · 2 = ${2 * k} Beine.`,
    loesung: ({ k, b }, r) => `${b} − ${2 * k} = ${b - 2 * k}, ${b - 2 * k} : 2 = ${r}`,
  },
};
