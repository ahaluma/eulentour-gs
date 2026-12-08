// Der Reiter „Tipps“ im Eltern-Blick (docs/eltern.md#tipps): Was Eltern in typischen Lagen einstellen können, etwa
// „Das Kind sagt, die Aufgaben sind zu schwer“. Je Lage drei Teile: was Frau Eule schon von selbst tut, was Sie
// ändern können (mit Knöpfen zum passenden Reiter), und was sich heute nicht einstellen lässt. Darunter eine Tabelle,
// welcher Regler worauf wirkt. Die Zahlen kommen aus den Konstanten der Schule, die Sätze passen sich an Klasse und
// Stand des Kindes an. Rein: kein DOM. Knöpfe tragen data-gehe (ein Reiter oder „bearbeiten“), js/eltern.js
// verdrahtet sie.
import {
  HOCH, STABIL, STABIL_SEITEN, RUNTER, SEHR_RUNTER, DAUER_SEITEN, WACKELT, HAENGT_AB, UEBERGANG_NOTE, JETZT_MAX,
  haengendeTypen, anzeigeVon, typStand, themaVon,
} from './schule/noten.js';
import { klasseVon, klasseDa, naechsteKlasse, notenTypen, seitenName } from './schule/klassen.js';
import { ARBEIT_MS, PAUSE_MS, SCHULZEIT, schulzeitText, proTag } from './schule/zeit.js';
import { wegeDerKlasse } from './elternprofil.js';

const prozent = (x) => `${Math.round(x * 100)} %`;
const komma = (x) => String(x).replace('.', ',');
const ZAHLWORT = { 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf', 6: 'sechs' };
const zahl = (n) => ZAHLWORT[n] ?? String(n);
const aufzaehlen = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : String(l[0] ?? ''));
const START_WORT = { leicht: 'Leicht', normal: 'Normal', stark: 'Stark' };

export const GEHE = { notenheft: 'Notenheft', profil: 'Profil', themen: 'Themen', daten: 'Daten', bearbeiten: 'Profil bearbeiten' };
const gehe = (ziel) => `<button type="button" class="klein" data-gehe="${ziel}">${ziel === 'bearbeiten' ? GEHE[ziel] : `Zu „${GEHE[ziel]}“`}</button>`;

// Die Regeln, nach denen das Niveau eines Themas von selbst steigt und sinkt (js/schule/noten.js).
export const SINKT = `Das Niveau eines Themas sinkt von selbst: nach einer Seite unter ${prozent(SEHR_RUNTER)}, nach zwei Seiten hintereinander unter ${prozent(RUNTER)} oder nach ${zahl(DAUER_SEITEN)} Seiten hintereinander unter ${prozent(STABIL)}.`;
const HOCH_SATZ = `danach regeln wieder die Noten, und eine Seite ab ${prozent(HOCH)} hebt es gleich wieder.`;
export const STEIGT = `Das Niveau eines Themas steigt von selbst: nach einer Seite ab ${prozent(HOCH)} oder nach ${zahl(STABIL_SEITEN)} Seiten hintereinander ab ${prozent(STABIL)}.`;

// Die Themen, die gerade wackeln, schlechteste zuerst, für die Sätze zu „zu schwer“.
function wackelnde(schule) {
  return notenTypen(schule).map((t) => ({ t, x: typStand(schule, t) })).filter(({ x }) => x.seiten > 0 && x.note >= WACKELT)
    .sort((a, b) => b.x.note - a.x.note).map(({ t }) => t);
}
const namen = (typen) => aufzaehlen(typen.map((t) => `„${seitenName(t)}“`));

// Die Lagen. frage: wie Eltern es hören; schon, tun, fehlt: Listen von Sätzen (leere fallen weg).
export function lagen(schule) {
  const k = klasseVon(schule), davor = klasseDa(k.klasse - 1) ? k.klasse - 1 : null, n = naechsteKlasse(schule);
  const stufen = anzeigeVon(schule) === 'stufen', wege = wegeDerKlasse(k.klasse), start = START_WORT[schule.start];
  const haengt = haengendeTypen(schule).map((h) => h.typ), wackelt = wackelnde(schule);
  const jetzt = k.TYP_IDS.filter((t) => themaVon(schule, t) === 'jetzt');
  return [
    {
      id: 'schwer', frage: 'Das Kind sagt: „Die Aufgaben sind zu schwer.“',
      schon: [
        SINKT,
        `Was wackelt (Note ${komma(WACKELT)} oder schlechter), kommt zuerst wieder dran; wackelt auch eine Grundlage davon, kommt zuerst die Grundlage.`,
        'Nach jeder falschen Abgabe kommt Hilfe 1, dann Hilfe 2, nach dem dritten Versuch die Lösung. Ein neues Thema beginnt mit einem gelösten Beispiel „So geht das“.',
        `Hatten die letzten ${zahl(HAENGT_AB)} Seiten eines Themas alle eine 3 oder schlechter, pausieren die Sternseiten, und im Notenheft steht ein Hinweis für Sie.`,
      ],
      tun: [
        [`Erst nachsehen, was schwer ist. ${wackelt.length ? `Gerade wackelt ${namen(wackelt.slice(0, 3))}.` : 'Gerade wackelt kein Thema.'} Ist es eine Sternseite (Stoff der nächsten Klasse), ist sie absichtlich schwerer und darf schiefgehen.`, 'notenheft'],
        [`Ein Thema leichter machen: Im Reiter „Themen“ nimmt „leichter“ dem Thema einen Stern. Die nächste Seite dazu ist dann leichter; ${HOCH_SATZ}`, 'themen'],
        [`Neues bremsen: Stellen Sie im Reiter „Themen“ die neuen, noch nicht geübten Themen auf „warten“. Dann übt das Kind, was es schon angefangen hat, bis es sitzt. Ein Thema, das schon wackelt, kommt trotzdem weiter.`, 'themen'],
        [`Grundlage zuerst: Stellen Sie die Grundlage eines schweren Themas auf „jetzt“ (höchstens ${zahl(JETZT_MAX)}). Welche das ist, sagt der Reiter, sobald Sie das schwere Thema selbst auf „jetzt“ stellen.`, 'themen'],
        davor ? [`Eine Klasse zurück: In „Profil bearbeiten“ Klasse ${davor} wählen. Alle Noten bleiben, offene Seiten der Klasse ${k.klasse} warten, zurück geht es jederzeit. Das ist der größte Schritt; nehmen Sie ihn, wenn fast alles schwer ist, nicht nur ein Thema.`, 'bearbeiten'] : null,
        stufen ? null : ['Liegt es eher an den Noten als an den Aufgaben, zeigen Sie dem Kind Stufen statt Ziffern („Was das Kind sieht“). Die Aufgaben bleiben dieselben.', 'profil'],
        schule.wege && wege.length ? ['Rechenwege anderer Länder ausschalten: Ein zweiter Weg für dieselbe Rechnung kann verwirren.', 'themen'] : null,
        ['Setzen Sie sich zu einer korrigierten Seite dazu (unten im Notenheft) und rechnen Sie zwei, drei Aufgaben gemeinsam. Oft fehlt nur ein Schritt.', null],
      ],
      fehlt: [
        `Der Start („${start ?? 'Normal'}“) lässt sich nach dem Anlegen nicht auf „Leicht“ stellen. „Notenheft zurücksetzen“ hilft dabei nicht: Es beginnt wieder mit demselben Start, und alle Noten sind weg.`,
      ],
    },
    {
      id: 'leicht', frage: 'Das Kind sagt: „Das ist zu leicht, langweilig.“',
      schon: [
        STEIGT,
        n ? `Steht ein Thema auf ★★★ mit Note ${UEBERGANG_NOTE} oder besser, kommen Sternseiten mit Stoff aus Klasse ${n.klasse}. Sitzen alle Sternthemen, schlägt das Notenheft den Wechsel vor.` : 'Klasse 4 hat keine Sternseiten aus einer höheren Klasse; dafür steigt jedes Thema bis ★★★.',
      ],
      tun: [
        [`Neues zuerst: Stellen Sie bis zu ${zahl(JETZT_MAX)} Themen, die noch nicht dran waren, auf „jetzt“. Sie kommen als Nächstes${jetzt.length ? ` (gerade auf „jetzt“: ${namen(jetzt)})` : ''}.`, 'themen'],
        n ? [`Eine Klasse vor: In „Profil bearbeiten“ Klasse ${n.klasse} wählen, auch ohne den Vorschlag im Notenheft. Noten bleiben, zurück geht es jederzeit.`, 'bearbeiten'] : null,
        wege.length && !schule.wege ? ['Rechenwege anderer Länder einschalten: dieselben Rechnungen auf einem neuen Weg. Sie kommen erst, wenn der Weg von hier auf ★★★ steht.', 'themen'] : null,
        ['Mehrere Seiten mit sehr guten Noten sind kein Fehler: Ein Thema muss erst sitzen, bevor das nächste kommt. Ein Blick ins Notenheft zeigt, ob die Niveaus schon steigen.', 'notenheft'],
      ],
      fehlt: [
        'Das Niveau eines Themas lässt sich nicht von Hand erhöhen (nur senken, mit „leichter“), und der Start lässt sich nachträglich nicht auf „Stark“ stellen.',
      ],
    },
    {
      id: 'thema', frage: 'Ein bestimmtes Thema klappt einfach nicht.',
      schon: [
        `Ein Thema „hakt“, wenn die letzten ${zahl(HAENGT_AB)} Seiten alle eine 3 oder schlechter hatten. Dann kommt es nur noch jede zweite Seite, Themen, die darauf aufbauen, warten, und Sternseiten pausieren.${davor ? ` Steht es schon auf ★, übt das Kind abwechselnd die Grundlage dazu aus Klasse ${davor}.` : ''}`,
        haengt.length ? `Gerade hakt ${namen(haengt)}.` : 'Gerade hakt kein Thema.',
      ],
      tun: [
        ['Schauen Sie sich gemeinsam eine korrigierte Seite dazu an: Wo steht Rot, welche Hilfe kam? Die Hilfen nennen oft den typischen Fehler („Übertrag vergessen?“).', 'notenheft'],
        ['Stellen Sie das Thema auf „jetzt“: Fehlt ihm eine Grundlage, kommt zuerst sie, an der Tafel mit „Grundlage“.', 'themen'],
        ['Steht es noch über ★, nimmt „leichter“ im Reiter „Themen“ ihm einen Stern.', 'themen'],
        ['Auf „warten“ stellen hilft bei einem schon geübten, wackelnden Thema nicht: Es kommt trotzdem, nur nichts Neues dazu.', null],
      ],
      fehlt: [],
    },
    {
      id: 'schule', frage: 'In der Schule ist gerade etwas anderes dran.',
      schon: ['Ohne Ihre Wahl kommen die Themen in der Reihenfolge des Buchs, jedes erst, wenn seine Grundlagen sitzen.'],
      tun: [
        [`Was die Klasse gerade hat, auf „jetzt“ (höchstens ${zahl(JETZT_MAX)}). Was dort noch nicht dran war, auf „warten“; was darauf aufbaut, wartet mit.`, 'themen'],
        ['Ist die Schule eine ganze Klasse weiter oder zurück, stellen Sie die Klasse um.', 'bearbeiten'],
      ],
      fehlt: [],
    },
    {
      id: 'noten', frage: 'Das Kind ist wegen der Noten traurig oder will nicht mehr.',
      schon: ['Frau Eule sagt bei Stufen Sätze ohne Notenwörter. Eine schlechte Seite wirft niemanden weit zurück; meist kommt danach etwas Leichteres.'],
      tun: [
        [stufen ? 'Das Kind sieht schon Stufen statt Ziffern. Sie sehen im Notenheft beide.' : 'Zeigen Sie Stufen statt Ziffern („Was das Kind sieht“), etwa „★★ Fast“ statt einer 3. Gerechnet wird weiter mit Noten.', stufen ? null : 'profil'],
        ['Kürzere Schulzeit pro Tag kann helfen: lieber jeden Tag ein bisschen.', 'bearbeiten'],
        ['Liegt es an einem Thema, siehe „Ein bestimmtes Thema klappt einfach nicht“.', null],
      ],
      fehlt: [],
    },
    {
      id: 'zeit', frage: 'Das Kind übt zu lange oder zu kurz.',
      schon: [`Nach ${ARBEIT_MS / 60000} Minuten Arbeit kommen ${PAUSE_MS / 60000} Minuten Pause mit einem Spiel. Ist die Schulzeit des Tages um, endet die Stunde; Angefangenes bleibt.`],
      tun: [[`Schulzeit pro Tag in „Profil bearbeiten“: ${schulzeitText(SCHULZEIT[0])} bis ${schulzeitText(SCHULZEIT.at(-1))}. Gerade sind es ${schulzeitText(proTag(schule))}.`, 'bearbeiten']],
      fehlt: ['Die Länge von Arbeit und Pause und die Zahl der Aufgaben auf einer Seite lassen sich nicht einstellen.'],
    },
    {
      id: 'lesen', frage: 'Das Kind versteht die Aufgaben nicht, weil es noch langsam liest.',
      schon: [k.vorlesen === 'immer' ? 'In Klasse 1 liest Frau Eule jede Aufgabe von selbst vor.' : k.vorlesen === 'knopf' ? 'In Klasse 2 hat jede Aufgabe einen Knopf zum Vorlesen.' : `In Klasse ${k.klasse} liest Frau Eule die Aufgaben nicht vor; Klasse 1 liest jede Aufgabe vor, Klasse 2 auf Knopfdruck.`],
      tun: [['Ton anlassen und lauter stellen. Das gelöste Beispiel „So geht das“ zeigt, was gemeint ist, über den Knopf „?“ vor Aufgabe 1.', null]],
      fehlt: [k.vorlesen ? '' : `Einen Vorleseknopf für Klasse ${k.klasse} gibt es nicht.`],
    },
  ].map((l) => ({ ...l, tun: l.tun.filter(Boolean), fehlt: l.fehlt.filter(Boolean) }));
}

// Welcher Regler worauf wirkt: [Regler, wo, wirkt auf den Verlauf].
export const REGLER = [
  ['Klasse', 'bearbeiten', 'Welcher Stoff überhaupt kommt. Der größte Hebel für „zu schwer“ oder „zu leicht“. Noten bleiben, zurück geht es jederzeit.'],
  ['Themen: leichter', 'themen', 'Ein Stern weniger für ein Thema, die nächste Seite dazu ist leichter. Danach regeln wieder die Noten.'],
  ['Themen: jetzt', 'themen', `Bis zu ${zahl(JETZT_MAX)} Themen kommen vor den anderen, fehlende Grundlagen zuerst. Ändert die Reihenfolge, nicht die Schwierigkeit.`],
  ['Themen: warten', 'themen', 'Ein Thema und was darauf aufbaut, kommt noch nicht. Bremst Neues; was wackelt, wird trotzdem geübt.'],
  ['Rechenwege anderer Länder', 'themen', 'Zusätzliche Themen, erst ab ★★★ beim Weg von hier. Nie in der Gesamtnote.'],
  ['Schulzeit pro Tag', 'bearbeiten', 'Wie lange am Tag. Ändert nicht, was kommt, nur wie viel.'],
  ['Was das Kind sieht', 'profil', 'Stufen oder Ziffern. Nur die Anzeige, Aufgaben und Niveau bleiben gleich.'],
  ['Start', null, 'Nur beim Anlegen: wo jedes Thema beginnt (Leicht ★, Normal höchstens ★★, Stark nach Buch). Danach zählen nur die Noten.'],
  ['Notenheft zurücksetzen', 'daten', 'Alles von vorn mit demselben Start. Alle Noten sind weg.'],
];
export const VON_SELBST = 'Das Niveau steigen und sinken lassen (senken können Sie es zusätzlich mit „leichter“), welche Seite als Nächstes kommt, Sternseiten, Hilfen und der Notenschlüssel. Das regelt Frau Eule aus den Noten (Reiter „Profil“, „So wählt Frau Eule die Seiten aus“).';

const liste = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
function lageHtml(l, offen) {
  const tun = l.tun.map(([satz, ziel]) => `${satz}${ziel ? ` ${gehe(ziel)}` : ''}`);
  return `<details class="lage" data-lage="${l.id}"${offen ? ' open' : ''}><summary>${l.frage}</summary><div class="innen">
    <p class="titel">Was Frau Eule schon von selbst tut</p>${liste(l.schon)}
    <p class="titel">Was Sie ändern können</p>${liste(tun)}
    ${l.fehlt.length ? `<p class="titel">Was sich nicht einstellen lässt</p>${liste(l.fehlt)}` : ''}</div></details>`;
}

export function ratHtml(schule) {
  const regler = REGLER.map(([name, ziel, was]) => `<tr><th>${name}</th><td>${was}${ziel ? ` ${gehe(ziel)}` : ''}</td></tr>`).join('');
  return `<p class="leise">Was tun, wenn das Kind etwas sagt? Tippen Sie auf eine Lage. Frau Eule passt vieles schon von selbst an; hier steht, was Sie zusätzlich einstellen können.</p>
    <div class="lagen">${lagen(schule).map((l, i) => lageHtml(l, i === 0)).join('')}</div>
    <p class="titel">Welcher Regler worauf wirkt</p><table class="profiltabelle">${regler}</table>
    <p class="leise">Von selbst, ohne Regler: ${VON_SELBST}</p>`;
}

