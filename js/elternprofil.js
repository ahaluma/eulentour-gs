// Was die Einstellungen im Profil eines Schulkinds bewirken (docs/eltern.md#was-das-profil-bewirkt): je Zeile im
// Reiter „Profil“ ein kurzer Satz und darunter „So wählt Frau Eule die Seiten aus“. Die Zahlen kommen aus den
// Konstanten, die die Schule wirklich benutzt, damit der Text nicht von der Wirkung abweicht. Rein: kein DOM.
import {
  HOCH, STABIL, STABIL_SEITEN, RUNTER, SEHR_RUNTER, DAUER_SEITEN, SCHLUESSEL, NOTE_AUS, WACKELT, FOLGE_MAX, HAENGT_AB,
  LIEGT_MAX, STERN_FENSTER, STERN_HOECHSTENS, UEBERGANG_NOTE, OFFENE_SEITEN, EINSTIEG, JETZT_MAX, bewertung,
  typStand, themaVon, fehlendeGrundlagen, anzeigeVon, alsText,
} from './schule/noten.js';
import { klasseVon, klasseDa, naechsteKlasse, klasseZumAlter, notenTypen, ALLE_TYPEN, aktiveTypen } from './schule/klassen.js';
import { ARBEIT_MS, PAUSE_MS, SCHULZEIT, schulzeitText } from './schule/zeit.js';
import { SCHULALTER } from './kinder.js';
import { MEMORY_PAARE } from './schule/spiele.js';

const gross = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const prozent = (x) => `${Math.round(x * 100)} %`;
const komma = (x) => String(x).replace('.', ',');
const minuten = (ms) => ms / 60000;
const ZAHLWORT = { 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf', 6: 'sechs' };
const zahl = (n) => ZAHLWORT[n] ?? String(n);
const aufzaehlen = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : String(l[0] ?? ''));

// Welches Alter welche Klasse vorschlägt, etwa „6 → 1, 7 → 2, 8 → 3, 9 und 10 → 4“.
export function alterKlassenText() {
  const je = new Map();
  for (const a of SCHULALTER) je.set(klasseZumAlter(a), [...(je.get(klasseZumAlter(a)) ?? []), a]);
  return [...je].map(([k, alter]) => `${aufzaehlen(alter)} → ${k}`).join(', ');
}

export const WIRKUNG_ALTER = `Schlägt beim Anlegen die Klasse vor (${alterKlassenText()}). Sonst wirkt es nirgends: Aufgaben, Tempo und Stimmen richten sich nach der Klasse. Ein anderes Alter unter „Profil bearbeiten“ ändert die Klasse nicht.`;

export const WIRKUNG_START = {
  leicht: 'Jedes Thema beginnt auf ★, und die Grundlagen-Themen kommen vor den anderen dran.',
  normal: 'Jedes Thema beginnt auf höchstens ★★, die Themen kommen in der Reihenfolge des Buchs.',
  stark: 'Jedes Thema beginnt auf dem Niveau, das das Buch für die Klasse vorsieht, die Grundlagen-Themen kommen zuletzt als Wiederholung.',
};

// Was die Klasse bewirkt: Stoff, Vorlesen, Sternseiten und der Wechsel.
export function wirkungKlasse(klasse) {
  const k = klasseVon({ klasse }), n = naechsteKlasse({ klasse });
  const vorlesen = k.vorlesen === 'immer' ? ' Frau Eule liest jede Aufgabe von selbst vor.' : k.vorlesen === 'knopf' ? ' Jede Aufgabe hat einen Knopf zum Vorlesen.' : '';
  const stern = n ? ` Sitzt ein Thema sicher, kommen Sternseiten mit Stoff aus Klasse ${n.klasse}.` : ' Sternseiten aus einer höheren Klasse gibt es hier nicht.';
  const wege = k.TYP_IDS.length - notenTypen({ klasse }).length;
  return `Bestimmt die Themen: nur Stoff der Klasse ${k.klasse}, ${notenTypen({ klasse }).length} Themen${wege ? `, dazu ${wege === 1 ? 'ein Rechenweg' : `${zahl(wege)} Rechenwege`} anderer Länder, wenn Sie sie einschalten` : ''}.${vorlesen}${stern} Ein Wechsel behält alle Noten; offene Seiten der alten Klasse warten, bis das Kind zurückwechselt.`;
}

export function wirkungStart(start) {
  return `${WIRKUNG_START[start] ?? ''} Danach richtet sich jedes Thema nur nach den Noten. Der Start gilt auch für die Themen einer neuen Klasse und bleibt beim Zurücksetzen; ändern lässt er sich nicht.`.trim();
}

export function wirkungSchulzeit(proTagMin) {
  return `Höchstens ${schulzeitText(proTagMin)} am Tag (wählbar bis ${schulzeitText(SCHULZEIT.at(-1))}). Es zählt nur die Zeit im Klassenzimmer, Pausen eingerechnet; schläft das Gerät, zählt nichts. Nach ${minuten(ARBEIT_MS)} Minuten Arbeit kommen ${minuten(PAUSE_MS)} Minuten Pause mit Memory oder Doppelt. Ist die Zeit um, endet die Stunde, Angefangenes bleibt gespeichert. Am nächsten Tag (nach der Uhr des Geräts) beginnt sie neu.`;
}

// Die Rechenwege anderer Länder einer Klasse (TYPEN[t].wege), für den Schalter im Profil.
export const wegeDerKlasse = (klasse) => klasseVon({ klasse }).TYP_IDS.filter((t) => ALLE_TYPEN[t].wege);
export function wirkungWege(klasse) {
  const l = wegeDerKlasse(klasse);
  if (!l.length) return `Klasse ${klasse} hat keine Rechenwege anderer Länder. Eingeschaltet kommen sie in einer Klasse, die welche hat, und auf Sternseiten.`;
  const namen = l.map((t) => `„${ALLE_TYPEN[t].name}“ (nach „${ALLE_TYPEN[ALLE_TYPEN[t].nach].name}“)`);
  return `Aufgaben, die es schon gibt, auf dem Weg, wie Kinder etwa in Japan, China, Frankreich, Russland oder England sie lernen. In Klasse ${klasse}: ${aufzaehlen(namen)}. Eingeschaltet kommt ein solches Thema erst, wenn der Weg, den das Kind hier lernt, auf ★★★ steht. Es zählt nie zur Gesamtnote. Ausgeschaltet kommt keins; eine Seite, die schon an der Tafel liegt, kann das Kind noch fertig machen.`;
}

// Was das Kind statt der Noten sieht (anzeigeVon in js/schule/noten.js). wahl: das Feld schule.anzeige, fehlt es, gilt
// die Klasse.
export function wirkungAnzeige(klasse, wahl) {
  const stufen = [1, 2, 3, 4, 5].map((n) => bewertung(n, 'stufen').text);
  const satz = `Stufen statt Ziffern: ${aufzaehlen([...new Set(stufen)])}. Gerechnet wird weiter mit Noten; Sie sehen im Notenheft beide.`;
  return `${satz} ${wahl ? 'Sie haben das so gewählt. ' : ''}Ohne Ihre Wahl sieht ein Kind in Klasse 1 und 2 Stufen, ab Klasse 3 Noten${wahl ? '' : `, hier also ${klasse <= 2 ? 'Stufen' : 'Noten'}`}.`;
}

export const WIRKUNG = {
  name: 'So steht das Kind auf der Startseite, auf dem Los-Knopf und im Notenheft. Auf die Aufgaben wirkt er nicht.',
  alter: WIRKUNG_ALTER,
  profilbild: 'Mit diesem Tier sitzt das Kind im Klassenzimmer an seinem Platz. Ist kein Geschlecht gewählt, klingt auch seine Stimme wie dieses Tier. Das Kind kann es selbst ändern („Anderes Bild“). Auf Aufgaben und Noten wirkt es nicht.',
  geschlecht: 'Nur für die Stimme: Sagt das Kind in der Klasse etwas, klingt es wie ein Mädchen oder ein Junge, mit einer passenden Stimme des Geräts, sonst über die Tonhöhe. Ohne Wahl klingt es wie sein Tier. Auf Aufgaben und Noten wirkt es nicht.',
  stunden: `Wie viele Stunden das Kind ganz geschafft hat. Eine Stunde zählt, wenn ${zahl(OFFENE_SEITEN)} Seiten fertig sind; endet die Schulzeit vorher, zählt sie nicht.`,
};

const punkte = (liste) => `<ul>${liste.map(([fett, text]) => `<li><b>${fett}</b> ${text}</li>`).join('')}</ul>`;
const schluessel = SCHLUESSEL.map(([ab, n]) => `ab ${prozent(ab)} eine ${n}`).join(', ');

// Wie Frau Eule aus den Noten die nächsten Seiten macht (js/schule/noten.js). klasse: die Klasse des Kindes, für die
// Sternseiten.
export function auswahlHtml(klasse) {
  const k = klasseVon({ klasse }), n = naechsteKlasse({ klasse });
  const vierter = k.TYP_IDS.some((t) => k.maxNiveau(t) === 4), sterne = vierter || n;
  const davor = klasseDa(k.klasse - 1);
  const stern = [
    vierter ? `Den vierten Stern (Stoff aus Klasse ${n?.klasse ?? k.klasse + 1}) bekommt ein Thema erst, wenn es mit Note ${UEBERGANG_NOTE} oder besser sitzt.` : '',
    n ? `Themen aus Klasse ${n.klasse} kommen, sobald ihre Vorläufer hier auf ★★★ mit Note ${UEBERGANG_NOTE} oder besser stehen.` : '',
    `Von den letzten ${zahl(STERN_FENSTER)} Seiten dürfen höchstens ${zahl(STERN_HOECHSTENS)} Sternseiten sein, damit die eigene Klasse dranbleibt.`,
    n ? `Sitzen alle Sternthemen, schlägt das Notenheft den Wechsel in Klasse ${n.klasse} vor; wechseln können nur Sie.` : '',
  ].filter(Boolean).join(' ');
  return punkte([
    [`${gross(zahl(OFFENE_SEITEN))} Seiten an der Tafel.`, `Eine normale Seite, ${sterne ? 'eine Sternseite' : 'eine zweite normale Seite (Klasse ${k.klasse} hat keine Sternseiten)'} und eine Seite mit Aufgaben, die zuletzt auch nach drei Versuchen nicht stimmten.${sterne ? ' Gibt es noch kein Sternthema, liegt statt der Sternseite eine zweite normale Seite da.' : ''} Gibt es nichts nachzuholen, bleibt der dritte Platz leer. Eine angefangene Seite bleibt liegen, bis sie fertig ist.`],
    ['Noten.', `Jede Seite bekommt eine Note: ${schluessel}, darunter eine 6.${k.klasse <= 2 ? ' Das Kind sieht in dieser Klasse statt der Ziffer eine Stufe (siehe oben).' : ''} Die Note eines Themas ist der Schnitt seiner letzten ${zahl(NOTE_AUS)} Seiten, die Gesamtnote der Schnitt der Themen ohne die Rechenwege anderer Länder.`],
    ['Niveau ★ bis ★★★.', `Ein Thema steigt nach einer Seite ab ${prozent(HOCH)} oder nach ${zahl(STABIL_SEITEN)} Seiten hintereinander ab ${prozent(STABIL)} auf demselben Niveau. Es sinkt sofort unter ${prozent(SEHR_RUNTER)}, nach zwei Seiten hintereinander unter ${prozent(RUNTER)} oder nach ${zahl(DAUER_SEITEN)} Seiten hintereinander unter ${prozent(STABIL)}.`],
    ['Welche Seite als Nächstes kommt.', `Zuerst, was wackelt (Note ${komma(WACKELT)} oder schlechter); wackelt auch eine Grundlage davon, kommt zuerst die Grundlage. Ein neues Thema kommt erst, wenn seine Grundlagen sitzen. Seine erste Seite beginnt mit einem gelösten Beispiel „So geht das“, und war sie nicht sehr gut (Note 2 oder schlechter), kommt das Thema gleich danach noch einmal, bis es ${zahl(EINSTIEG)} Seiten hat. Sonst wechseln sich Üben und Neues ab, und dasselbe Thema kommt höchstens ${zahl(FOLGE_MAX)}mal hintereinander. Sonst kommt das Thema, das am längsten nicht dran war.`],
    ['Wenn ein Thema hakt.', `Hatten die letzten ${zahl(HAENGT_AB)} Seiten eines Themas alle eine 3 oder schlechter, kommt es nicht mehr zweimal hintereinander, Themen, die darauf aufbauen, warten, und die Sternseiten pausieren. ${davor ? 'Steht es schon auf ★, übt das Kind abwechselnd eine Grundlage dazu aus der Klasse davor; sie beginnt auf ★★. ' : ''}Im Notenheft steht dann ein Hinweis für Sie.`],
    ...(sterne ? [['Sternseiten.', stern]] : []),
    ['Ihre Themen.', `Im Reiter „Themen“ nimmt „leichter“ einem Thema einen Stern; die nächste Seite dazu ist dann leichter, danach regeln wieder die Noten. Außerdem können Sie je Thema „jetzt“ (höchstens ${zahl(JETZT_MAX)}), „normal“ oder „warten“ wählen. „Jetzt“ kommt als Neues und bei der Wiederholung vor den anderen; sitzt eine Grundlage dazu noch nicht, kommt zuerst sie, an der Tafel mit „Grundlage“. „Warten“ kommt nicht, außer es ist schon geübt und wackelt; was darauf aufbaut, wartet mit. Was wackelt, kommt trotzdem zuerst.`],
    ['Rechenwege anderer Länder.', 'Nur wenn Sie sie im Reiter „Themen“ einschalten, und je Thema erst, wenn der Weg von hier auf ★★★ steht. Sie zählen nicht zur Gesamtnote.'],
    ['Liegengelassene Seiten.', `Rührt das Kind eine Seite nicht an, während ${zahl(LIEGT_MAX)} andere fertig werden, legt Frau Eule eine andere hin. Angefangene Seiten und die Seite zum Nachholen bleiben.`],
    ['Pause.', `Im Memory zählt das Notenheft die Tipps: Die Zahl in Klammern sagt, wie viele mehr als nötig waren. Nötig sind zwei je Paar, bei ${MEMORY_PAARE} Paaren also ${MEMORY_PAARE * 2}.`],
  ]);
}

// Der Reiter „Themen“ im Eltern-Blick (docs/eltern.md#themen): je Thema der Klasse in der Reihenfolge des Buchs Name,
// Niveau mit dem Knopf „leichter“ (data-leichter), Note und drei Knöpfe „jetzt“, „normal“, „warten“ (data-thema,
// data-wert; js/eltern.js verdrahtet sie).
// Die Rechenwege anderer Länder stehen als eigene Gruppe darunter, mit ihrem Schalter (#wege).
const THEMA_WORT = { jetzt: 'jetzt', normal: 'normal', warten: 'warten' };
const name = (t) => ALLE_TYPEN[t]?.name ?? t;
const sterne = (n) => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));
function themaZeile(schule, t) {
  const k = klasseVon(schule), x = typStand(schule, t), w = themaVon(schule, t), anzeige = anzeigeVon(schule);
  const nachfolger = k.TYP_IDS.filter((y) => (k.TYPEN[y].braucht ?? []).includes(t));
  const fehlt = w === 'jetzt' ? fehlendeGrundlagen(schule, t) : [];
  const hinweis = w === 'jetzt' && fehlt.length ? `Zuerst die Grundlage: ${aufzaehlen(fehlt.map((g) => `„${name(g)}“${themaVon(schule, g) === 'warten' ? ' (steht auf „warten“)' : ''}`))}.`
    : w === 'warten' && x.seiten > 0 && x.note >= WACKELT ? 'Wackelt noch: wird weiter geübt, aber nichts Neues.'
    : w === 'warten' && nachfolger.length && !(x.seiten > 0 && x.note < WACKELT) ? `Wartet mit: ${aufzaehlen(nachfolger.map((y) => `„${name(y)}“`))}.` : '';
  const note = x.note == null ? '–' : anzeige === 'stufen' ? `${alsText(x.note)} <small>${bewertung(x.note, anzeige).kurz}</small>` : alsText(x.note);
  const knoepfe = Object.entries(THEMA_WORT).map(([wert, wort]) => `<button type="button" data-thema="${t}" data-wert="${wert}" aria-pressed="${wert === w}">${wort}</button>`).join('');
  const leichter = `<button type="button" class="leichter" data-leichter="${t}"${x.niveau > 1 ? '' : ' disabled'} aria-label="${name(t)} leichter">leichter</button>`;
  return `<tr><td>${name(t)}${hinweis ? `<small class="wirkt">${hinweis}</small>` : ''}</td><td class="sterne">${sterne(x.niveau)}${leichter}</td><td>${note}</td><td><span class="dreier" role="group" aria-label="${name(t)}">${knoepfe}</span></td></tr>`;
}
export function themenHtml(schule) {
  const k = klasseVon(schule), wege = k.TYP_IDS.filter((t) => ALLE_TYPEN[t].wege), eigene = k.TYP_IDS.filter((t) => !ALLE_TYPEN[t].wege);
  const kopf = '<tr><th>Thema</th><th>Niveau</th><th>Note</th><th>Wann</th></tr>';
  const jetzt = k.TYP_IDS.filter((t) => themaVon(schule, t) === 'jetzt').length;
  const wegeTeil = wege.length ? `<p class="titel">Rechenwege anderer Länder: ${schule.wege ? 'an' : 'aus'} <button class="klein schalter" id="wege">${schule.wege ? 'Ausschalten' : 'Einschalten'}</button></p><p class="leise">${wirkungWege(k.klasse)}</p>${schule.wege ? `<table class="themen">${kopf}${wege.map((t) => themaZeile(schule, t)).join('')}</table>` : ''}` : '';
  return `<p class="leise">Was in der Schule gerade dran ist. „jetzt“ kommt als Nächstes (höchstens ${zahl(JETZT_MAX)}, gewählt: ${jetzt}), „warten“ kommt noch nicht. Frau Eule wählt weiter aus: Was wackelt, kommt zuerst, und ein Thema kommt erst, wenn seine Grundlagen sitzen. „leichter“ nimmt einem Thema einen Stern; danach regeln wieder die Noten, eine Seite ab ${prozent(HOCH)} hebt es gleich wieder.</p>
    <table class="themen">${kopf}${eigene.map((t) => themaZeile(schule, t)).join('')}</table>${wegeTeil}`;
}
