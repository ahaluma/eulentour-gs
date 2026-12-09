// Der Stand der Schule (docs/schule.md): Noten je Seite, je Aufgabentyp und gesamt, das Niveau je Typ, die Wahl
// der Seiten für die nächste Stunde und die Rekorde der Pausenspiele. Rein: Zeit und Zufall kommen von außen.
import { NIVEAUS } from './aufgaben.js';
import { frageSchluessel } from './bausteine.js';
import { klasseVon, klasseVonSeite, klasseDa, naechsteKlasse, klasseDesTyps, ALLE_TYPEN, maxNiveauVon, aktiveTypen, notenTypen } from './klassen.js';

export const VERSION_SCHULE = 1;
// So viele Seiten merkt sich das Notenheft, so viele Zeiten je Spiel.
export const SEITEN_MAX = 300, ZEITEN_MAX = 20;
// So viele korrigierte Seiten bleiben mit Aufgaben und Antworten zum Nachschauen (schule.hefte). Eine Seite braucht
// etwa 1,5 bis 2,5 KB; 1000 Seiten (bei zwei bis drei Seiten am Tag gut ein Jahr) etwa 2 MB. Wird der Speicher knapp,
// kürzt js/speicher.js die ältesten (speichereNeubau).
export const HEFTE_MAX = 1000;

// Die letzten so vielen Seiten eines Typs ergeben seine Note.
export const NOTE_AUS = 5;
// Wann das Niveau steigt oder sinkt (Anteil der Punkte einer Seite). Es steigt nach einer Seite ab HOCH oder nach
// STABIL_SEITEN Seiten hintereinander auf diesem Niveau, jede ab STABIL (Note 2): So kommt auch ein Kind weiter, das
// sicher 80 bis 89 % schafft. Es sinkt nach zwei Seiten hintereinander unter RUNTER, nach einer unter SEHR_RUNTER
// sofort und nach DAUER_SEITEN Seiten hintereinander unter STABIL (Note 3 und schlechter auf Dauer): Ein einzelner
// Ausrutscher wirft niemanden zurück, wer überfordert ist, bekommt gleich Hilfe, und wer ein Niveau zu früh erreicht
// hat, geht zurück, statt dort festzuhängen.
export const HOCH = 0.9, RUNTER = 0.6, STABIL = 0.8, STABIL_SEITEN = 3, SEHR_RUNTER = 0.4, DAUER_SEITEN = 4;

// Der Notenschlüssel: ab 95 % eine 1, ab 80 % eine 2, ab 65 % eine 3, ab 50 % eine 4, ab 25 % eine 5.
export const SCHLUESSEL = [[0.95, 1], [0.8, 2], [0.65, 3], [0.5, 4], [0.25, 5]];
export function note(punkte, max) {
  if (!max) return null;
  const anteil = punkte / max;
  return SCHLUESSEL.find(([ab]) => anteil >= ab - 1e-9)?.[1] ?? 6;
}
export const NOTENWORT = { 1: 'sehr gut', 2: 'gut', 3: 'befriedigend', 4: 'ausreichend', 5: 'mangelhaft', 6: 'ungenügend' };

// Was das Kind statt der Ziffer sieht (A51): In Klasse 1 und 2 sieht es Stufen mit Sternen und einem Wort, ab Klasse
// 3 Noten. Eltern können es im Profil umstellen (schule.anzeige); fehlt das Feld, gilt die Klasse. Gerechnet wird
// immer mit Noten: Niveau, Auswahl und Notenheft der Eltern bleiben gleich. Eine 5 ist für ein Kind in Klasse 1 eine
// Strafe, mit der es nichts anfangen kann; „Noch einmal üben“ sagt ihm, was jetzt zu tun ist.
export const ANZEIGEN = ['stufen', 'noten'];
export const anzeigeVon = (schule) => (ANZEIGEN.includes(schule?.anzeige) ? schule.anzeige : (schule?.klasse ?? 3) <= 2 ? 'stufen' : 'noten');
export const STUFEN = { 1: [3, 'Super'], 2: [3, 'Sicher'], 3: [2, 'Fast'], 4: [1, 'Weiter üben'], 5: [0, 'Noch einmal üben'], 6: [0, 'Noch einmal üben'] };
// Eine Note (auch ein Schnitt wie 2,4) so, wie das Kind sie sieht. kurz: Sterne oder Ziffer, wort: Wort dazu, text:
// beides. Bei Stufen zählt die gerundete Note; ohne Note ein Strich. Rein.
export function bewertung(n, anzeige = 'noten') {
  if (n == null) return { kurz: '–', wort: '', text: '–' };
  const r = Math.min(6, Math.max(1, Math.round(n)));
  if (anzeige !== 'stufen') return { kurz: alsText(n), wort: NOTENWORT[r], text: `${alsText(n)} ${NOTENWORT[r]}` };
  const [sterne, wort] = STUFEN[r], kurz = sterne ? '★'.repeat(sterne) : '↻';
  return { kurz, wort, text: `${kurz} ${wort}` };
}

// Ein Durchschnitt wie im Zeugnisheft: eine Stelle nach dem Komma.
export const schnitt = (noten) => (noten.length ? Math.round((noten.reduce((s, n) => s + n, 0) / noten.length) * 10) / 10 : null);
export const alsText = (n) => (n == null ? '–' : String(n).replace('.', ','));

// Wo ein Schulkind anfängt (Eltern wählen es beim Anlegen): leicht mit ★ überall und den Grundlagen zuerst, normal mit
// höchstens ★★, stark mit dem Startniveau jedes Typs. Danach passt sich jeder Typ nach den Noten an.
export const STARTS = ['leicht', 'normal', 'stark'];
export const startNiveau = (start, niveau) => (start === 'leicht' ? 1 : start === 'normal' ? Math.min(niveau, 2) : niveau);

export function neueSchule(name, { klasse = 3, angelegt, alter = null, geschlecht = null, start = 'normal' } = {}) {
  const k = klasseVon({ klasse }), s = STARTS.includes(start) ? start : 'normal';
  return {
    version: VERSION_SCHULE, name, klasse: k.klasse, angelegt, start: s, ...(alter ? { alter } : {}), ...(geschlecht ? { geschlecht } : {}),
    niveau: Object.fromEntries(k.TYP_IDS.map((t) => [t, startNiveau(s, k.TYPEN[t].start)])),
    seiten: [], stunden: 0,
    spiele: { memory: { zeiten: [] }, doppelt: { zeiten: [] } },
    leihen: {}, // wer sich etwas leihen wollte und was er bekam: { Fiete: { ja: 1, nein: 0, zuletzt: "ja" } }
  };
}

export const istSchule = (s) => Boolean(s && typeof s === 'object' && s.version === VERSION_SCHULE && typeof s.name === 'string' && s.name && Array.isArray(s.seiten));

// Was die Seiten eines Typs bisher ergeben. reihe: an welcher Stelle in schule.seiten seine letzte Seite steht (-1:
// noch nie). Danach richtet sich „am längsten nicht geübt“: Das Datum allein reicht nicht, weil an einem Tag viele
// Seiten fertig werden und sonst immer der Typ gewönne, der im Buch vorn steht.
export function typStand(schule, typ) {
  const seiten = schule.seiten.filter((s) => s.typ === typ);
  const letzte = seiten.slice(-NOTE_AUS);
  const mitErste = letzte.filter((s) => s.erste != null);
  return { seiten: seiten.length, note: schnitt(letzte.map((s) => s.note)), erste: mitErste.length ? mitErste.reduce((a, s) => a + s.erste, 0) / mitErste.length : null, niveau: schule.niveau[typ] ?? startNiveau(schule.start, ALLE_TYPEN[typ]?.start ?? 1), zuletzt: seiten.at(-1)?.datum ?? null, reihe: schule.seiten.findLastIndex((s) => s.typ === typ) };
}

// Am längsten nicht geübt zuerst, bei Gleichstand (beide nie) in der Reihenfolge des Buchs.
const nachReihe = (a, b) => a.reihe - b.reihe || a.i - b.i;

// Die Gesamtnote: der Durchschnitt der Noten aller geübten Typen. So zählt jeder Typ gleich viel, egal wie oft
// er dran war. Rechenwege anderer Länder zählen nicht: Sie sind freiwillig (aktiveTypen).
export function gesamtNote(schule) {
  return schnitt(notenTypen(schule).map((t) => typStand(schule, t).note).filter((n) => n != null));
}

// Ab dieser Note wackelt ein Typ: Er wird zuerst geübt, und nichts Neues baut auf ihm auf, bis er sitzt.
export const WACKELT = 2.5;

// Eltern steuern Themen (A69, Reiter „Themen“ im Eltern-Blick): schule.themen = { [typ]: 'jetzt' | 'warten' }, fehlt
// ein Typ, gilt er als 'normal'. Frau Eule wählt weiter aus, die Grundlagen (braucht) gelten weiter:
//   jetzt: kommt als Neues vor allen anderen und bei der Wiederholung vor „am längsten nicht geübt“, bis es auf ★★★
//          mit Note 2 oder besser steht. Sitzt eine
//          Grundlage dazu noch nicht, kommt zuerst sie, an der Tafel mit „Grundlage“. Höchstens JETZT_MAX Typen.
//   warten: kommt nicht neu und nicht zur Wiederholung, außer es ist schon geübt und wackelt (dann wird weiter
//          geübt, aber nichts Neues mehr). Was darauf aufbaut, wartet von selbst, solange es nicht sitzt.
export const THEMEN = ['jetzt', 'normal', 'warten'];
export const JETZT_MAX = 3;
export const themaVon = (schule, typ) => (THEMEN.includes(schule?.themen?.[typ]) ? schule.themen[typ] : 'normal');
// Die Typen, aus denen Frau Eule wählt: aktiveTypen (ohne Rechenwege, die nicht dran sind) ohne die, die warten.
export function planbareTypen(schule, klasse = schule?.klasse) {
  return aktiveTypen(schule, klasse).filter((t) => {
    if (themaVon(schule, t) !== 'warten') return true;
    const x = typStand(schule, t);
    return x.seiten > 0 && x.note >= WACKELT;
  });
}
// Setzt das Thema eines Typs der Klasse. Ein viertes 'jetzt' wird abgewiesen. Liefert true, wenn es gilt. Rein.
export function setzeThema(schule, typ, wert) {
  if (!THEMEN.includes(wert) || !klasseVon(schule).TYP_IDS.includes(typ)) return false;
  const jetzt = Object.entries(schule.themen ?? {}).filter(([t, w]) => w === 'jetzt' && t !== typ && klasseVon(schule).TYP_IDS.includes(t));
  if (wert === 'jetzt' && jetzt.length >= JETZT_MAX) return false;
  schule.themen ??= {};
  if (wert === 'normal') delete schule.themen[typ];
  else schule.themen[typ] = wert;
  return true;
}
// „Leichter“ im Reiter „Themen“: Eltern senken das Niveau eines Themas der Klasse um einen Stern, etwa wenn das Kind
// sagt, es sei zu schwer. Danach regeln wieder die Noten (verbucheSeite): Eine Seite ab HOCH hebt es gleich wieder.
// Unberührte offene Seiten des Themas gehen weg, damit die nächste schon leichter ist; angefangene bleiben, das Kind
// macht sie fertig. offenLassen: während einer laufenden Stunde bleiben alle offenen Seiten, die Tafel zeigt sie
// gerade. Liefert das neue Niveau oder null, wenn es nicht leichter geht. Rein.
export function machLeichter(schule, typ, { offenLassen = false } = {}) {
  if (!klasseVon(schule).TYP_IDS.includes(typ)) return null;
  const alt = typStand(schule, typ).niveau;
  if (alt <= NIVEAUS[0]) return null;
  schule.niveau[typ] = alt - 1;
  if (!offenLassen && schule.offen) schule.offen = schule.offen.filter((x) => x.typ !== typ || angefangen(x));
  return alt - 1;
}

// Die Grundlagen eines Typs, die noch nicht sitzen, tiefste zuerst (über braucht, nur Typen dieser Klasse).
export function fehlendeGrundlagen(schule, typ, tiefe = 0) {
  const { TYPEN } = klasseVon(schule);
  const sitzt = (t) => { const x = typStand(schule, t); return x.seiten > 0 && x.note < WACKELT; };
  return (TYPEN[typ]?.braucht ?? []).filter((t) => TYPEN[t] && !sitzt(t)).flatMap((t) => [...(tiefe < 5 ? fehlendeGrundlagen(schule, t, tiefe + 1) : []), t]).filter((t, i, l) => l.indexOf(t) === i);
}

// Die zwei Seiten der Stunde in der besten Reihenfolge: erst üben, dann Neues.
//   1. Seite: Was wackelt (schlechteste Note ab 2,5). Wackelt auch eine Grundlage davon, kommt zuerst die
//      Grundlage dran, denn dort liegt meist der Fehler (schriftlich minus wackelt, weil Minus im Kopf wackelt).
//      Wackelt nichts: der am längsten nicht geübte Typ, damit nichts einschläft.
//   2. Seite: Neues in der Reihenfolge des Buchs, aber nur, wenn alle Grundlagen (TYPEN[t].braucht) sitzen.
//      Gibt es nichts Neues: der nächste am längsten nicht geübte Typ.
//   Themen auf „jetzt“ (themaVon) gehen beim Neuen und beim Wiederholen vor, danach ihre Grundlagen, die noch nicht
//   geübt sind (grundlage: der Typ auf „jetzt“, für die Tafel). Themen auf „warten“ fehlen (planbareTypen).
// Liefert [{ typ, warum, grundlage? }], warum ist 'neu', 'ueben' oder 'wiederholen'. Rein.
export function planeSeiten(schule) {
  const { TYPEN } = klasseVon(schule), TYP_IDS = planbareTypen(schule);
  const stand = Object.fromEntries(TYP_IDS.map((t, i) => [t, { t, i, ...typStand(schule, t) }]));
  // Ein Typ, der nicht zur Wahl steht (wartet), zählt als Grundlage trotzdem mit seinem Stand.
  const st = (t) => stand[t] ?? { t, i: 99, ...typStand(schule, t) };
  const alle = Object.values(stand), geuebt = alle.filter((s) => s.seiten > 0);
  const wackelt = (s) => s.seiten > 0 && s.note >= WACKELT;
  const sitzt = (t) => st(t).seiten > 0 && st(t).note < WACKELT;
  const bereit = (s) => (TYPEN[s.t].braucht ?? []).every(sitzt);
  const jetzt = TYP_IDS.filter((t) => themaVon(schule, t) === 'jetzt');
  // Bei der Wiederholung geht „jetzt“ nur vor, bis das Thema oben sitzt (★★★, Note 2 oder besser). Sonst käme es
  // jede zweite Seite, solange die Eltern es nicht zurückstellen.
  const oben = (s) => (schule.niveau[s.t] ?? 0) >= 3 && s.note != null && s.note <= 2;
  const vorn = (s) => (jetzt.includes(s.t) && !oben(s) ? 0 : 1);
  const lange = (l) => [...l].sort((a, b) => vorn(a) - vorn(b) || nachReihe(a, b));
  // Für welchen Typ auf „jetzt“ ein Typ eine fehlende Grundlage ist.
  const fuer = Object.fromEntries(jetzt.flatMap((j) => fehlendeGrundlagen(schule, j).map((g) => [g, j])));
  // Die tiefste wackelnde Grundlage eines Typs.
  const grundlage = (s, tiefe = 0) => {
    const g = (TYPEN[s.t].braucht ?? []).map(st).filter((x) => stand[x.t] && wackelt(x)).sort((a, b) => b.note - a.note || a.i - b.i)[0];
    return g && tiefe < 5 ? grundlage(g, tiefe + 1) : s;
  };
  const schwach = alle.filter(wackelt).sort((a, b) => b.note - a.note || a.i - b.i)[0];
  // Neues kommt in der Reihenfolge des Buchs. Wer „leicht“ startet, bekommt die Grundlagen (einfach) zuerst; wer
  // „stark“ startet oder einen Stand von früher hat, bekommt sie zuletzt, als Wiederholung.
  const rang = (s) => (TYPEN[s.t].einfach ? (schule.start === 'leicht' ? 0 : schule.start === 'normal' ? 1 : 2) : 1);
  const zuerst = (s) => (jetzt.includes(s.t) ? 0 : fuer[s.t] ? 1 : 2);
  const neu = alle.filter((s) => s.seiten === 0 && bereit(s)).sort((a, b) => zuerst(a) - zuerst(b) || rang(a) - rang(b) || a.i - b.i);
  const alsNeu = (s) => ({ typ: s.t, warum: 'neu', ...(fuer[s.t] ? { grundlage: fuer[s.t] } : {}) });
  let erste;
  if (schwach) erste = { typ: grundlage(schwach).t, warum: 'ueben' };
  else if (!geuebt.length) erste = neu[0] ? alsNeu(neu[0]) : { typ: alle[0].t, warum: 'neu' };
  else erste = { typ: lange(geuebt)[0].t, warum: 'wiederholen' };
  const neuRest = neu.filter((s) => s.t !== erste.typ);
  const zweite = neuRest.length
    ? alsNeu(neuRest[0])
    : { typ: lange(alle.filter((s) => s.t !== erste.typ && (s.seiten > 0 || bereit(s))))[0].t, warum: 'wiederholen' };
  if (stand[zweite.typ].seiten > 0 && wackelt(stand[zweite.typ])) zweite.warum = 'ueben';
  // Höchstens eine Sternseite (Niveau 4) je Stunde: Die zweite wird dann Übung aus Klasse 3.
  const stern = (t) => (schule.niveau[t] ?? 0) >= 4;
  if (stern(erste.typ) && stern(zweite.typ)) {
    const ersatz = lange(alle.filter((s) => s.t !== erste.typ && !stern(s.t) && (s.seiten > 0 || bereit(s))))[0];
    if (ersatz) return [erste, { typ: ersatz.t, warum: ersatz.seiten ? 'wiederholen' : 'neu' }];
  }
  return [erste, zweite];
}

// Drei Plätze für offene Seiten (schule.offen), in dieser Reihenfolge an der Tafel: eine normale Seite aus
// Klasse 3, eine Sternseite (Niveau 4, Stoff aus Klasse 4) und eine Fehlerseite mit den Aufgaben, die zuletzt auch
// nach drei Abgaben nicht stimmten. Eine Seite geht erst aus dem Heft, wenn sie ganz abgearbeitet ist: jede Antwort
// grün im ersten Versuch oder nach den drei Abgaben erledigt. Dann legt Frau Eule sofort eine neue auf denselben
// Platz. Eine angefangene Seite bleibt mit allen Antworten liegen, auch über Pause, Stundenende und Schulschluss.
//   Gibt es noch keinen Typ auf Niveau 4, liegt auf dem Sternplatz eine zweite normale Seite.
//   Gibt es keine Aufgabe zum Nachholen, bleibt der Fehlerplatz leer, bis wieder eine dazukommt.
export const PLAETZE = ['normal', 'stern', 'fehler'];
export const OFFENE_SEITEN = PLAETZE.length;
const istStern = (niveau) => (niveau ?? 0) >= 4;
// Eine Sternseite: Niveau 4 dieser Klasse oder ein Typ der nächsten Klasse (stern: true).
export const istSternseite = (seite) => Boolean(seite?.stern) || istStern(seite?.niveau);
// Eine Fehlerseite hat keinen Typ aus TYPEN: Ihre Aufgaben kommen aus verschiedenen Seiten.
export const FEHLERSEITE = 'fehler';
// So viele Aufgaben stehen höchstens auf einer Fehlerseite (wie auf jeder Seite).
export const FEHLER_MAX = 5;

// Ein Thema hängt, wenn seine letzten HAENGT_AB Seiten alle eine 3 oder schlechter hatten: Üben allein hilft dann
// nicht mehr. Frau Eule bringt es nur noch jede zweite Seite, der Sternplatz pausiert, und im Eltern-Blick steht ein
// Hinweis (haengendeTypen). Nur Typen dieser Klasse; liefert [{ typ, seiten }], seiten: wie viele zuletzt hintereinander
// eine 3 oder schlechter hatten. Rein.
export const HAENGT_AB = 6;
export function haengendeTypen(schule) {
  return planbareTypen(schule).flatMap((typ) => {
    const noten = schule.seiten.filter((s) => s.typ === typ).map((s) => s.note);
    let n = 0;
    while (n < noten.length && noten[noten.length - 1 - n] >= 3) n += 1;
    return n >= HAENGT_AB ? [{ typ, seiten: n }] : [];
  });
}

// Ein neues Thema kommt gleich danach noch einmal (A52): Hat der Typ der letzten normalen Seite weniger als EINSTIEG
// fertige Seiten und war sie nicht sehr gut (Note 2 oder schlechter), ist er die nächste normale Seite, auch gegen
// das Abwechseln von Üben und Neuem. Sonst käme die zweite Seite erst nach Tagen, wenn das Beispiel vergessen ist.
export const EINSTIEG = 2;

// Derselbe Typ kommt auf dem normalen Platz höchstens so oft hintereinander, ein hängender nur einmal. So blockiert
// ein schwaches Thema nicht alle anderen.
export const FOLGE_MAX = 2;

// Die Brücke: Hängt ein Typ und steht schon auf ★, hilft leichter nicht mehr. Dann kommt jedes zweite Mal statt seiner
// ein Vorläufer aus der Klasse davor (TYPEN[t].aus), der am längsten nicht geübte, als Grundlage (warum 'grundlage').
// Er beginnt auf ★★ und passt sich nach den Noten an. Liefert { typ, warum } oder null. Rein.
const vorlaeufer = (schule, t) => (ALLE_TYPEN[t]?.aus ?? []).filter((v) => (klasseDesTyps(v)?.klasse ?? 99) < schule.klasse);
// Typen mit Brücke: hängend, auf ★ und mit Vorläufern. Liefert { vorläufer: hängender Typ }.
function brueckenKette(schule) {
  const k = {};
  for (const { typ } of haengendeTypen(schule)) if ((schule.niveau[typ] ?? NIVEAUS[0]) <= NIVEAUS[0]) for (const v of vorlaeufer(schule, typ)) k[v] = typ;
  return k;
}
export function bruecke(schule, plan, belegt = new Set()) {
  const t = plan.typ, vor = vorlaeufer(schule, t).filter((v) => !belegt.has(v));
  if (!vor.length || (schule.niveau[t] ?? NIVEAUS[0]) > NIVEAUS[0] || !haengendeTypen(schule).some((h) => h.typ === t)) return null;
  // Abwechseln: War von Typ und Vorläufern zuletzt der Typ selbst dran, kommt jetzt ein Vorläufer.
  const zuletzt = schule.seiten.findLast((x) => klasseVonSeite(x) === schule.klasse && (x.typ === t || vor.includes(x.typ)));
  if (zuletzt && zuletzt.typ !== t) return null;
  const v = vor.map((typ, i) => ({ t: typ, i, ...typStand(schule, typ) })).sort(nachReihe)[0];
  return { typ: v.t, warum: 'grundlage' };
}

// Die normale Seite, die Frau Eule zu den offenen dazulegt: aus planeSeiten der beste Typ, der noch nicht offen liegt,
// keine Sternseite ist und nicht schon zu oft hintereinander kam. Üben oder Wiederholen und Neues wechseln sich ab: War
// die letzte normale Seite nicht neu, kommt Neues zuerst, wenn es welches gibt. Sonst bekäme ein Kind mit freiem
// Sternplatz nur noch Wiederholungen auf dem einen normalen Platz, und neue Themen kämen nie. Passt keiner, der am
// längsten nicht geübte Typ, der erlaubt ist. Liefert { typ, warum }. Rein.
export function planeNaechste(schule, offen = []) {
  const { TYPEN } = klasseVon(schule), TYP_IDS = planbareTypen(schule);
  // Ein Typ mit Brücke und seine Vorläufer zählen wie ein Typ: höchstens einer davon liegt offen, und eine Seite
  // der Grundlage zählt im Verlauf für ihn.
  const kette = brueckenKette(schule), als = (t) => kette[t] ?? t;
  const belegt = new Set(offen.flatMap((s) => [s.typ, als(s.typ)]));
  // Die bisherigen normalen Seiten dieser Klasse, älteste zuerst.
  const verlauf = schule.seiten.filter((s) => klasseVonSeite(s) === schule.klasse && (TYPEN[s.typ] || kette[s.typ]) && !istStern(s.niveau)).map((s) => als(s.typ));
  const letzter = verlauf.at(-1);
  const folge = haengendeTypen(schule).some((h) => h.typ === letzter) ? 1 : FOLGE_MAX;
  const zuOft = letzter && verlauf.length >= folge && verlauf.slice(-folge).every((t) => t === letzter) ? letzter : null;
  const erlaubt = (t) => !belegt.has(t) && !istStern(schule.niveau[t]);
  const passt = (t) => erlaubt(t) && t !== zuOft;
  if (letzter && TYP_IDS.includes(letzter) && passt(letzter)) {
    const x = typStand(schule, letzter), zuletzt = schule.seiten.findLast((s) => s.typ === letzter);
    if (x.seiten < EINSTIEG && zuletzt?.note >= 2) return { typ: letzter, warum: 'ueben' };
  }
  const plan = planeSeiten(schule).filter((p) => passt(p.typ));
  const warNeu = letzter != null && verlauf.filter((t) => t === letzter).length === 1;
  const geplant = (!warNeu && plan.find((p) => p.warum === 'neu')) || plan[0];
  if (geplant) return bruecke(schule, geplant, belegt) ?? geplant;
  const stand = TYP_IDS.map((t, i) => ({ t, i, ...typStand(schule, t) }));
  const sitzt = (t) => { const x = typStand(schule, t); return x.seiten > 0 && x.note < WACKELT; };
  const moeglich = (ok) => stand.filter((s) => ok(s.t) && (s.seiten > 0 || (TYPEN[s.t].braucht ?? []).every(sitzt)));
  const liste = [moeglich(passt), moeglich(erlaubt), stand.filter((x) => !belegt.has(x.t))].find((l) => l.length);
  const s = liste.sort(nachReihe)[0];
  return { typ: s.t, warum: !s.seiten ? 'neu' : s.note >= WACKELT ? 'ueben' : 'wiederholen' };
}

// Der Übergang in die nächste Klasse (docs/schule.md#übergang-in-die-nächste-klasse). Ein Typ der nächsten Klasse
// nennt in TYPEN[t].aus seine Vorläufer in dieser Klasse. Er ist für den Sternplatz frei, wenn jeder Vorläufer auf
// ★★★ steht und mit Note 2 oder besser sitzt, und wenn die Grundlagen in der nächsten Klasse (braucht) schon geübt
// sind und sitzen. So geht ein starkes Kind Thema für Thema weiter; ein schwächeres bleibt bei seiner Klasse.
export const UEBERGANG_NOTE = 2;
export function sternTypen(schule) {
  const k = klasseVon(schule), n = naechsteKlasse(schule);
  const eigene = planbareTypen(schule).filter((t) => k.maxNiveau(t) === 4);
  if (!n) return { eigene, naechste: [], frei: eigene.filter((t) => istStern(schule.niveau[t])) };
  const oben = (t) => (schule.niveau[t] ?? 0) >= 3 && (typStand(schule, t).note ?? 6) <= UEBERGANG_NOTE;
  const sitzt = (t) => { const x = typStand(schule, t); return x.seiten > 0 && x.note < WACKELT; };
  const naechste = aktiveTypen(schule, n.klasse).filter((t) => (n.TYPEN[t].aus ?? []).length);
  const frei = naechste.filter((t) => typStand(schule, t).seiten > 0 || (n.TYPEN[t].aus.every(oben) && (n.TYPEN[t].braucht ?? []).every(sitzt)));
  return { eigene, naechste, frei: [...eigene.filter((t) => istStern(schule.niveau[t])), ...frei] };
}

// Die Sternseite: ein Typ auf Niveau 4 dieser Klasse oder ein freier Typ der nächsten Klasse, der nicht schon offen
// liegt. Was dort wackelt, kommt zuerst (schlechteste Note), dann ein neuer Typ in der Reihenfolge des Buchs, sonst der
// am längsten nicht geübte. Hängt ein Thema dieser Klasse (haengendeTypen), pausiert der Sternplatz: Erst das
// Fundament, dort liegt dann eine zweite normale Seite. Ebenso, wenn zuletzt zu viele Sternseiten fertig wurden
// (zuVieleSterne). Liefert { typ, warum } oder null, wenn nichts frei ist. Rein.
// Höchstens so viele der letzten STERN_FENSTER fertigen Seiten dürfen Sternseiten sein, sonst kommt auf den
// Sternplatz eine normale Seite. So bleibt die eigene Klasse dran, auch wenn ein Kind immer die Sternseite nimmt.
export const STERN_FENSTER = 6, STERN_HOECHSTENS = 3;
const warStern = (s) => s.niveau >= 4 || (klasseDesTyps(s.typ)?.klasse ?? 0) > klasseVonSeite(s);
export const zuVieleSterne = (schule) => schule.seiten.slice(-STERN_FENSTER).filter(warStern).length > STERN_HOECHSTENS;

export function planeStern(schule, offen = []) {
  if (haengendeTypen(schule).length || zuVieleSterne(schule)) return null;
  const belegt = new Set(offen.map((s) => s.typ));
  const l = sternTypen(schule).frei.filter((t) => !belegt.has(t)).map((t, i) => ({ t, i, ...typStand(schule, t) }));
  if (!l.length) return null;
  const wackelt = l.filter((s) => s.note != null && s.note >= WACKELT).sort((a, b) => b.note - a.note || a.i - b.i)[0];
  if (wackelt) return { typ: wackelt.t, warum: 'ueben' };
  const neu = l.find((s) => !s.seiten && klasseDesTyps(s.t) !== klasseVon(schule));
  if (neu) return { typ: neu.t, warum: 'neu' };
  const s = l.sort(nachReihe)[0];
  return { typ: s.t, warum: 'wiederholen' };
}

// Die Aufgaben zum Nachholen: aus den korrigierten Seiten (schule.hefte), die neuesten zuerst, jede Aufgabe, in der
// ein Teil auch nach der dritten Abgabe nicht stimmte und die noch auf keiner Fehlerseite stand. Auch die Aufgaben
// einer Fehlerseite zählen: Stimmt eine dort wieder nicht, kommt sie noch einmal. Liefert höchstens max Einträge
// { heft, a, auch } (heft: der Eintrag in schule.hefte, a: Index der Aufgabe, auch: dieselbe Aufgabe von anderen
// Seiten, die mit ihr nachgeholt ist). Wie auf jeder Seite steht keine Frage doppelt: Eine Aufgabe, die genau so schon
// dabei ist, kommt nur einmal; eine, die nur eine Frage mit einer anderen teilt, wartet auf die nächste Fehlerseite. Rein.
export function sammleFehler(schule, max = FEHLER_MAX) {
  const l = [], ganze = new Map(), fragen = new Set();
  for (const heft of [...(schule.hefte ?? [])].reverse()) {
    for (const [a, teile] of (heft.versuche ?? []).entries()) {
      const aufgabe = heft.aufgaben?.[a];
      if (heft.nachgeholt?.includes(a) || !aufgabe || klasseVonSeite(heft) !== schule.klasse) continue;
      if (!teile.some(([, richtig]) => !richtig)) continue;
      const ganz = JSON.stringify(aufgabe);
      if (ganze.has(ganz)) { ganze.get(ganz).auch.push({ heft, a }); continue; }
      if (l.length >= max) return l;
      const neu = aufgabe.teile.map((t) => frageSchluessel(aufgabe, t));
      if (neu.some((f) => fragen.has(f))) continue;
      const eintrag = { heft, a, auch: [] };
      l.push(eintrag);
      ganze.set(ganz, eintrag);
      for (const f of neu) fragen.add(f);
    }
  }
  return l;
}

// Baut die Fehlerseite aus sammleFehler und merkt an den Heftseiten, welche Aufgaben jetzt nachgeholt werden.
// Die Aufgaben sind genau die von damals, mit denselben Zahlen. null, wenn es nichts nachzuholen gibt.
function baueFehlerseite(schule, offen) {
  const fehler = sammleFehler(schule);
  if (!fehler.length) return null;
  for (const { heft, a } of fehler.flatMap((f) => [f, ...f.auch])) (heft.nachgeholt ??= []).push(a);
  // Die Seitenzahl: hinten im Übungsteil ab Seite 401, jede Fehlerseite eine neue.
  let nr = 401 + (schule.hefte ?? []).filter((h) => h.typ === FEHLERSEITE).length;
  while (offen.some((o) => o.nr === nr)) nr += 1;
  // Das Niveau zeigt nur die Sterne im Heft; über 3 geht es nicht, sonst hielte das Spiel sie für eine Sternseite.
  const niveau = Math.min(3, Math.max(...fehler.map(({ heft }) => heft.niveau ?? 1)));
  return { typ: FEHLERSEITE, klasse: schule.klasse, niveau, nr, aufgaben: fehler.map(({ heft, a }) => structuredClone(heft.aufgaben[a])), warum: 'fehler' };
}

// Eine normale Seite (oder Sternseite) bauen und gleich mit ihren Aufgaben speichern. Ein Typ der nächsten Klasse
// wird mit deren Bauer gebaut und ist eine Sternseite. Er beginnt auf ★, egal wo die nächste Klasse ihn starten
// lässt, und geht nicht über ★★★: Sein viertes Niveau wäre Stoff aus der übernächsten Klasse.
function baueTypSeite(schule, offen, { typ, warum, grundlage }, zufall) {
  const k = klasseDesTyps(typ) ?? klasseVon(schule), hoeher = k.klasse > klasseVon(schule).klasse;
  if (hoeher) schule.niveau[typ] = Math.min(NIVEAUS.at(-1), schule.niveau[typ] ?? NIVEAUS[0]);
  // Eine Grundlage aus der Klasse davor (bruecke) beginnt auf ★★.
  if (k.klasse < klasseVon(schule).klasse) schule.niveau[typ] ??= 2;
  let nr = seitenNummer(schule, typ, hoeher);
  while (offen.some((o) => o.nr === nr)) nr += 1;
  const niveau = schule.niveau[typ] ?? k.TYPEN[typ].start;
  // grundlage: der Typ auf „jetzt“, für den diese Seite eine Grundlage ist (planeSeiten); an der Tafel „Grundlage“.
  const seite = { ...k.baueSeite(typ, niveau, zufall, nr), klasse: klasseVon(schule).klasse, warum, ...(hoeher ? { stern: true } : {}), ...(grundlage ? { grundlage } : {}) };
  // Ein Thema, das das Kind noch nie hatte, beginnt mit einem gelösten Beispiel „So geht das“ (A52): eine Aufgabe
  // desselben Typs und Niveaus mit eigenen Zahlen, die das Heft mit Hilfe 2 und Lösung vorrechnet (js/schule/schule.js).
  if (warum === 'neu' && typStand(schule, typ).seiten === 0) seite.beispiel = k.baueSeite(typ, niveau, zufall, nr).aufgaben[0];
  return seite;
}

// Offene Seiten von vorher (zwei Seiten ohne Platz) bekommen einen: die Sternseite den Sternplatz, die anderen
// zuerst den normalen Platz, dann den Sternplatz, wo dann eine normale Seite liegt.
function gibPlaetze(offen) {
  const frei = (p) => !offen.some((s) => s.platz === p);
  for (const s of offen) if (!s.platz && s.typ === FEHLERSEITE && frei('fehler')) s.platz = 'fehler';
  for (const s of offen) if (!s.platz && istSternseite(s) && frei('stern')) s.platz = 'stern';
  for (const s of offen) if (!s.platz) s.platz = frei('normal') ? 'normal' : frei('stern') ? 'stern' : 'fehler';
}

// Ob ein Kind an einer offenen Seite schon etwas getan hat: eine Antwort getippt oder abgegeben.
export const angefangen = (s) => Boolean(s?.stand?.some((a) => a.some((st) => st.erledigt || st.fehlversuche)) || s?.eingaben?.some((a) => a.some((e) => e.length)));

// Eine unberührte Seite, neben der schon LIEGT_MAX andere Seiten fertig wurden, tauscht Frau Eule aus: Sonst bliebe ihr
// Thema belegt, solange das Kind sie liegen lässt (etwa wenn es immer die erste Seite nimmt), und was darauf aufbaut,
// käme nie. Angefangene Seiten und die Fehlerseite bleiben. Gezählt wird mit schule.fertig (alle fertigen Seiten) und
// seite.gelegt (der Stand von schule.fertig, als die Seite dazukam).
export const LIEGT_MAX = 6;
const fertigBisher = (schule) => schule.fertig ?? schule.seiten.length;
function raeumeLiegengebliebene(schule, offen) {
  const fertig = fertigBisher(schule);
  for (const s of offen) s.gelegt ??= fertig;
  const weg = offen.filter((s) => s.platz !== 'fehler' && !angefangen(s) && fertig - s.gelegt >= LIEGT_MAX);
  for (const s of weg) offen.splice(offen.indexOf(s), 1);
  return weg;
}

// Füllt die freien Plätze der offenen Seiten. Jede neue Seite wird gleich gebaut, damit sie mit ihren Aufgaben
// gespeichert ist und ein Kind, das sie anfängt, später genau dort weitermacht. Eine liegengebliebene Seite
// (raeumeLiegengebliebene) wird ersetzt, auf ihrem Platz aber nicht durch denselben Typ: Er ist dann für den anderen
// Platz frei. Liefert die neu dazugelegten Seiten (für die Tafel). schule.offen bleibt in der Reihenfolge von PLAETZE.
export function fuelleSeiten(schule, zufall) {
  const offen = (schule.offen ??= []);
  gibPlaetze(offen);
  const weg = raeumeLiegengebliebene(schule, offen);
  const neu = [];
  for (const platz of PLAETZE) {
    if (offen.some((s) => s.platz === platz)) continue;
    let seite = null;
    const belegt = [...offen, ...weg.filter((s) => s.platz === platz)];
    if (platz === 'fehler') seite = baueFehlerseite(schule, offen);
    else seite = baueTypSeite(schule, offen, (platz === 'stern' && planeStern(schule, belegt)) || planeNaechste(schule, belegt), zufall);
    if (!seite) continue;
    seite.platz = platz;
    seite.gelegt = fertigBisher(schule);
    offen.push(seite);
    neu.push(seite);
  }
  offen.sort((a, b) => PLAETZE.indexOf(a.platz) - PLAETZE.indexOf(b.platz));
  return neu;
}

// Eine ganz abgearbeitete Seite geht aus den offenen Seiten. Mit verbucheSeite und verbucheHeft danach fuelleSeiten.
export function legeWeg(schule, seite) {
  schule.offen = (schule.offen ?? []).filter((s) => s !== seite);
}

// Nur die Typen der zwei Seiten (für ältere Aufrufer). zufall bleibt für die Form, die Wahl ist fest.
export const waehleSeiten = (schule) => planeSeiten(schule).map((s) => s.typ);

// Die Seitenzahl im Buch: Kapitel des Typs, weiter hinten auf höherem Niveau, abwechselnd links und rechts.
// Sternseiten (Niveau 4 oder aus der nächsten Klasse) stehen hinten im Buch, ab Seite 200.
export const seitenNummer = (schule, typ, stern = false) => (stern || (schule.niveau[typ] ?? 1) >= 4 ? 200 + ALLE_TYPEN[typ].buch : ALLE_TYPEN[typ].buch + ((schule.niveau[typ] ?? 1) - 1) * 2) + (typStand(schule, typ).seiten % 2);

// Wie weit das Kind für die nächste Klasse ist: Sternthemen, die sitzen (Note 2 oder besser). Sternthemen sind die
// Typen mit Niveau 4 dieser Klasse und die Typen der nächsten Klasse mit Vorläufern hier. naechste: die Klasse, in die
// es geht; null ohne Sternthemen (Klasse 4).
export function sternStand(schule) {
  const k = klasseVon(schule), { eigene, naechste } = sternTypen(schule), typen = [...eigene, ...naechste];
  const sitzt = typen.filter((t) => (eigene.includes(t) ? (schule.niveau[t] ?? 0) >= 4 : typStand(schule, t).seiten > 0) && (typStand(schule, t).note ?? 6) <= UEBERGANG_NOTE);
  return { naechste: typen.length ? k.stern : null, von: typen.length, sitzt: sitzt.length, bereit: typen.length > 0 && sitzt.length === typen.length, wechsel: typen.length > 0 && sitzt.length === typen.length && klasseDa(k.stern) };
}
export const klasse4Stand = sternStand;

// Eltern wechseln die Klasse (Profil bearbeiten). Noten, Niveaus und korrigierte Seiten bleiben, wie sie sind:
// Die Typen jeder Klasse haben eigene Namen, das Notenheft zeigt die Typen der jetzigen Klasse. Die offenen Seiten
// der alten Klasse warten in schule.geparkt, bis das Kind zurückwechselt. Liefert true, wenn sich etwas geändert hat.
export function wechsleKlasse(schule, klasse) {
  if (!klasseDa(klasse) || klasse === schule.klasse) return false;
  const geparkt = (schule.geparkt ??= {});
  if (schule.offen?.length) geparkt[schule.klasse] = schule.offen;
  schule.offen = geparkt[klasse] ?? [];
  delete geparkt[klasse];
  schule.klasse = klasse;
  const k = klasseVon(schule);
  for (const t of k.TYP_IDS) schule.niveau[t] ??= startNiveau(schule.start, k.TYPEN[t].start);
  return true;
}

// Eine fertige Seite ins Notenheft. Danach steigt oder sinkt das Niveau des Typs.
export function verbucheSeite(schule, { typ, nr, niveau, punkte, max, erste }, datum) {
  const n = note(punkte, max);
  schule.fertig = fertigBisher(schule) + 1;
  schule.seiten.push({ typ, klasse: schule.klasse, nr, niveau, punkte, max, note: n, datum, ...(erste != null ? { erste: Math.round(erste * 100) / 100 } : {}) });
  if (schule.seiten.length > SEITEN_MAX) schule.seiten.splice(0, schule.seiten.length - SEITEN_MAX);
  // Eine Fehlerseite steht im Notenheft, ändert aber kein Niveau: Ihre Aufgaben gehören zu verschiedenen Typen.
  if (!ALLE_TYPEN[typ]) return n;
  const anteil = punkte / max, alt = schule.niveau[typ] ?? ALLE_TYPEN[typ].start;
  // Auf Niveau 4 (Vorgriff auf Klasse 4) geht es nur, wenn der Typ insgesamt sitzt (Note 2 oder besser).
  const darfVorgriff = alt < 3 || (typStand(schule, typ).note ?? 6) <= 2;
  // Ein Typ einer höheren Klasse (Sternseite) bleibt bis ★★★, sein Niveau 4 käme aus der übernächsten Klasse.
  const oben = (klasseDesTyps(typ)?.klasse ?? schule.klasse) > schule.klasse ? NIVEAUS.at(-1) : maxNiveauVon(typ);
  // Die letzten Seiten dieses Typs, solange sie auf dem jetzigen Niveau waren, neueste zuletzt.
  const alle = schule.seiten.filter((x) => x.typ === typ), hier = [];
  for (let i = alle.length - 1; i >= 0 && alle[i].niveau === alt; i -= 1) hier.unshift(alle[i].punkte / alle[i].max);
  const folge = (k, ok) => hier.length >= k && hier.slice(-k).every(ok);
  const stabil = folge(STABIL_SEITEN, (x) => x >= STABIL);
  const schwach = anteil < SEHR_RUNTER || folge(2, (x) => x < RUNTER) || folge(DAUER_SEITEN, (x) => x < STABIL);
  if ((anteil >= HOCH || stabil) && darfVorgriff) schule.niveau[typ] = Math.min(oben, alt + 1);
  else if (schwach) schule.niveau[typ] = Math.max(NIVEAUS[0], alt - 1);
  return n;
}

// Eine korrigierte Seite mit Aufgaben, Antworten und Versuchen ins Heft legen. w aus werteVersuche mit eingaben.
export function verbucheHeft(schule, seite, w, note_, datum) {
  const versuche = w.aufgaben.map((a) => a.teile.map((t) => [t.fehlversuche, t.richtig ? 1 : 0]));
  (schule.hefte ??= []).push({ typ: seite.typ, klasse: schule.klasse, nr: seite.nr, niveau: seite.niveau, datum, note: note_, punkte: w.punkte, max: w.max, aufgaben: seite.aufgaben, eingaben: w.eingaben, versuche });
  if (schule.hefte.length > HEFTE_MAX) schule.hefte.splice(0, schule.hefte.length - HEFTE_MAX);
}

// Ein Pausenspiel. ms: Zeit bis zum Ende, fehler: Fehlversuche (Memory: Züge ohne Paar). Memory bringt dazu
// tipps (alle Tipps auf Karten) und mehrTipps (wie viele über dem Minimum von zwei je Paar).
export function verbucheSpiel(schule, spiel, { ms, fehler, zuege, tipps, mehrTipps }, datum) {
  const s = (schule.spiele[spiel] ??= { zeiten: [] });
  const vorher = s.best ?? null, rekord = vorher == null || ms < vorher.ms;
  if (rekord) s.best = { ms, fehler, datum };
  s.zeiten.push({ ms, fehler, ...(zuege != null ? { zuege } : {}), ...(tipps != null ? { tipps, mehrTipps } : {}), datum });
  if (s.zeiten.length > ZEITEN_MAX) s.zeiten.splice(0, s.zeiten.length - ZEITEN_MAX);
  s.gespielt = (s.gespielt ?? 0) + 1;
  return { rekord, vorher };
}

export const sekunden = (ms) => `${(Math.round(ms / 100) / 10).toFixed(1).replace('.', ',')} s`;
