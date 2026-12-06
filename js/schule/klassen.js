// Die Klassen der Schule (docs/schule.md#klassen): Jede Klasse bringt ihre Aufgabentypen mit, in derselben Form
// wie js/schule/aufgaben.js (Klasse 3). Alles andere ist geteilt: Klassenzimmer, Lehrerin, Pause, Noten, Hilfen.
// Die Namen der Typen sind über alle Klassen eindeutig, damit niveau und seiten eines Schulkinds flach bleiben
// und ein Klassenwechsel nichts mischt. Rein.
import * as klasse3 from './aufgaben.js';
import * as klasse1 from './klasse1.js';
import * as klasse2 from './klasse2.js';
import * as klasse4 from './klasse4.js';

// Alle Klassen, die es geben soll, in der Reihenfolge der Wahl.
export const KLASSEN = [1, 2, 3, 4];

// Was eine Klasse mitbringt. stern: welche Klasse die Sternseiten vorwegnehmen. Sternseiten sind Typen dieser Klasse
// auf Niveau 4 und Typen der nächsten Klasse, die in TYPEN[t].aus ihre Vorläufer hier nennen (js/schule/noten.js).
const DA = {
  1: { klasse: 1, TYPEN: klasse1.TYPEN, TYP_IDS: klasse1.TYP_IDS, baueSeite: klasse1.baueSeite, maxNiveau: klasse1.maxNiveau, stern: 2, vorlesen: 'immer' },
  2: { klasse: 2, TYPEN: klasse2.TYPEN, TYP_IDS: klasse2.TYP_IDS, baueSeite: klasse2.baueSeite, maxNiveau: klasse2.maxNiveau, stern: 3, vorlesen: 'knopf' },
  3: { klasse: 3, TYPEN: klasse3.TYPEN, TYP_IDS: klasse3.TYP_IDS, baueSeite: klasse3.baueSeite, maxNiveau: klasse3.maxNiveau, stern: 4 },
  4: { klasse: 4, TYPEN: klasse4.TYPEN, TYP_IDS: klasse4.TYP_IDS, baueSeite: klasse4.baueSeite, maxNiveau: klasse4.maxNiveau, stern: null },
};

export const KLASSEN_DA = Object.keys(DA).map(Number);
export const klasseDa = (k) => Boolean(DA[k]);
// Ältere Stände ohne Klasse und Klassen, die es noch nicht gibt, üben Klasse 3.
export const STANDARD_KLASSE = 3;
export const klasseVon = (schule) => DA[schule?.klasse] ?? DA[STANDARD_KLASSE];
export const naechsteKlasse = (schule) => DA[klasseVon(schule).klasse + 1] ?? null;
export const klasseVonSeite = (x) => x?.klasse ?? STANDARD_KLASSE;

// Alle Typen aller Klassen, für Namen und Startniveau von Seiten aus einer anderen Klasse.
export const ALLE_TYPEN = Object.assign({}, ...Object.values(DA).map((d) => d.TYPEN));
const KLASSE_DES_TYPS = Object.fromEntries(Object.values(DA).flatMap((d) => d.TYP_IDS.map((t) => [t, d])));
export const klasseDesTyps = (typ) => KLASSE_DES_TYPS[typ] ?? null;
export const maxNiveauVon = (typ) => klasseDesTyps(typ)?.maxNiveau(typ) ?? 3;

// Rechenwege anderer Länder (TYPEN[t].wege, js/schule/lehrwege.js) sind freiwillig: Sie kommen nur, wenn Eltern sie
// im Eltern-Blick einschalten (schule.wege, Reiter „Themen“), und erst, wenn der Weg, den das Kind hier lernt (TYPEN[t].nach), auf ★★★
// steht. Wer einen schon geübt hat, behält ihn, solange der Schalter an ist. Sonst käme ein zweiter Weg, bevor der
// erste sitzt, und verwirrt eher, als dass er hilft.
export const istWeg = (typ) => Boolean(ALLE_TYPEN[typ]?.wege);
export const wegFrei = (schule, typ) => schule?.wege === true && ((schule.niveau?.[ALLE_TYPEN[typ].nach] ?? 0) >= 3 || Boolean(schule.seiten?.some((s) => s.typ === typ)));
// Die Typen, aus denen Frau Eule wählt: die der Klasse ohne die Rechenwege, die (noch) nicht dran sind. klasse:
// eine andere Klasse als die des Kindes, etwa die nächste für den Sternplatz. Rein.
export const aktiveTypen = (schule, klasse = schule?.klasse) => (DA[klasse] ?? klasseVon(schule)).TYP_IDS.filter((t) => !istWeg(t) || wegFrei(schule, t));
// Die Typen der Klasse, die in die Gesamtnote zählen: alle außer den Rechenwegen anderer Länder.
export const notenTypen = (schule) => klasseVon(schule).TYP_IDS.filter((t) => !istWeg(t));

// Der Name über einer Seite. Die Fehlerseite (js/schule/noten.js, FEHLERSEITE) hat keinen Typ aus TYPEN.
export const seitenName = (typ) => ALLE_TYPEN[typ]?.name ?? (typ === 'fehler' ? 'Aufgaben von neulich' : typ);

// Das Alter schlägt eine Klasse vor: mit 6 in die erste, mit 9 und 10 in die vierte. Gibt es sie noch nicht,
// Klasse 3.
const ALTER_KLASSE = { 6: 1, 7: 2, 8: 3, 9: 4, 10: 4 };
export const klasseZumAlter = (alter) => (klasseDa(ALTER_KLASSE[alter]) ? ALTER_KLASSE[alter] : STANDARD_KLASSE);
