// Die Startseite (docs/eltern.md#startseite): nur die Schulkinder dieses Geräts und „Eltern“. Ein Tipp auf ein Kind
// führt in sein Klassenzimmer. Alles andere, auch das Anlegen, liegt hinter „Eltern“. Dazu das Formular zum Anlegen
// und die Bausteine, die auch „Profil bearbeiten“ im Eltern-Blick nutzt.
import { TIERE } from './basis/besetzung.js';
import { FIG } from './basis/figuren.js';
import { gross } from './basis/sprache.js';
import { nameVon, figurVon, KINDER_MAX } from './kinder.js';
import { SCHULALTER, legeSchuleAn, klassenWahl, KLASSEN_HINWEIS, SCHUL_FIGUREN, SCHULZEIT_HINWEIS, klasseZumAlter, STARTS, START_TEXT, START_HINWEIS } from './schule/einstieg.js';
import { SCHULZEIT, SCHULZEIT_START, schulzeitText } from './schule/zeit.js';

export const NAME_LAENGE = 20;
// Das Geschlecht steuert, wie die Stimme des Kindes klingt (js/basis/stimmen.js).
export const GESCHLECHT = { maedchen: 'Mädchen', junge: 'Junge' };

// Der Name, wie ihn die Klasse sagt: ohne Leerraum am Rand, höchstens 20 Zeichen, nur Buchstaben, Bindestrich
// und Leerzeichen. Leer heißt: kein Anlegen. Rein.
export function sauberName(text) {
  return String(text ?? '').replace(/[^\p{L}\- ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, NAME_LAENGE).trim();
}

export const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const figurSvg = (tier) => `<svg viewBox="-110 -256 220 262" aria-hidden="true">${FIG[tier]()}</svg>`;
// Ein Kind ohne Profilbild steht auf der Startseite mit einem Fragezeichen; es wählt sein Bild beim ersten Start.
const OHNE_BILD = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#f1e6cf" stroke="#5a3a22" stroke-width="3"/><text x="24" y="33" text-anchor="middle" font-size="26" font-family="Fredoka,sans-serif" fill="#5a3a22">?</text></svg>';
export const bildVon = (kind) => (figurVon(kind) ? figurSvg(figurVon(kind)) : OHNE_BILD);

// Die neun Tiere als Profilbild zur Wahl. Die zehn Smileys sitzen schon als Mitschüler in der Klasse.
export const tierwahl = (gewaehlt) => `<div class="wahl tiere schulbilder" data-art="tier">${SCHUL_FIGUREN.map((t) => `<button type="button" data-wert="${t}" aria-pressed="${t === gewaehlt}" aria-label="${gross(TIERE[t].name[0].split(' ')[1])}">${figurSvg(t)}</button>`).join('')}</div>`;

// Knöpfe für eine Wahl. wahl hält, was gerade gewählt ist; ein Tipp ändert es und ruft danach.
export function wahlKnoepfe(wahl, art, werte, text) {
  return `<div class="wahl" data-art="${art}">${werte.map((w) => `<button type="button" data-wert="${w}" aria-pressed="${w === wahl[art]}">${text(w)}</button>`).join('')}</div>`;
}
export function verdrahteWahl(wurzel, wahl, danach = () => {}) {
  for (const k of wurzel.querySelectorAll('.wahl button:not([disabled])')) {
    k.onclick = () => {
      const art = k.parentElement.dataset.art;
      wahl[art] = /^\d+$/.test(k.dataset.wert) ? Number(k.dataset.wert) : k.dataset.wert;
      for (const g of k.parentElement.children) g.setAttribute('aria-pressed', String(g === k));
      danach(art);
    };
  }
}

// Das Alter schlägt die Klasse vor, solange die Eltern sie nicht selbst gedrückt haben.
export function klasseFolgtAlter(wurzel, wahl) {
  let selbst = false;
  return (art) => {
    if (art === 'klasse') selbst = true;
    if (art !== 'alter' || selbst) return;
    wahl.klasse = klasseZumAlter(wahl.alter);
    for (const b of wurzel.querySelectorAll('.klassen [data-wert]')) b.setAttribute('aria-pressed', String(Number(b.dataset.wert) === wahl.klasse));
  };
}

// Zwei Erwachsene als Zeichen für den Elternbereich, im Strich der Papierknöpfe.
const ELTERN_ZEICHEN = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#5a3a22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="17" cy="14" r="6"/><path d="M6 40c0-8 5-14 11-14s11 6 11 14"/><circle cx="33" cy="17" r="5"/><path d="M27 29c2-2 4-3 6-3 5 0 9 5 9 12"/></svg>`;

// Die Startseite: je Schulkind eine Karte mit seinem Bild und Namen, dazu die Karte „Eltern“.
export function zeigeAuswahl(r) {
  const start = r.$('#start'), kinder = r.daten.profile;
  start.hidden = false;
  r.wurzel.classList.remove('schulmodus');
  const karte = (k, i) => `<button class="kind" data-i="${i}"><span class="bild">${bildVon(k)}</span><b>${esc(nameVon(k))}</b><small>Klasse ${k.schule.klasse}</small></button>`;
  start.innerHTML = `<div class="tafel auswahl"><h1>Eulentour Schule</h1>
    ${kinder.length ? '<p>Wer übt heute?</p>' : '<div class="leer">Noch kein Schulkind angelegt. Eltern legen es unter „Eltern“ an.</div>'}
    <div class="kinder">${kinder.map(karte).join('')}<button class="kind eltern" id="elternKarte"><span class="bild">${ELTERN_ZEICHEN}</span><b>Eltern</b></button></div></div>`;
  for (const k of start.querySelectorAll('.kind[data-i]')) k.onclick = () => r.waehle(kinder[Number(k.dataset.i)]);
  start.querySelector('#elternKarte').onclick = () => r.oeffneEltern(null);
}

// Ein Schulkind anlegen, aus dem Eltern-Blick: Name, Geschlecht, Alter, Schulzeit pro Tag, Klasse und Profilbild.
// Danach steht es auf der Startseite; ein Tipp auf seine Karte führt ins Klassenzimmer. Abbrechen führt zurück.
export function zeigeAnlegen(r) {
  const start = r.$('#start');
  start.hidden = false;
  r.$('#eltern').hidden = true;
  if (r.daten.profile.length >= KINDER_MAX) return zeigeAuswahl(r);
  const wahl = { alter: 8, tier: null, geschlecht: null, proTag: SCHULZEIT_START, klasse: klasseZumAlter(8), start: 'normal' };
  const knoepfe = (a, werte, text) => wahlKnoepfe(wahl, a, werte, text);
  start.innerHTML = `<form class="tafel anlegen" autocomplete="off"><h1>Schulkind hinzufügen</h1>
      <p>Für Kinder der Grundschule: Mathe im Klassenzimmer, mit Noten.</p>
      <div class="zweispaltig"><div><label for="name">Name des Kindes</label><input id="name" maxlength="${NAME_LAENGE}" enterkeyhint="done" autocapitalize="words" spellcheck="false"></div>
      <div><span class="frage">Das Kind ist ein</span>${knoepfe('geschlecht', Object.keys(GESCHLECHT), (w) => GESCHLECHT[w])}</div></div>
      <span class="frage">Alter</span>${knoepfe('alter', SCHULALTER, (w) => w)}
      <span class="frage">Schulzeit pro Tag</span>${knoepfe('proTag', SCHULZEIT, schulzeitText)}<p class="leise">${SCHULZEIT_HINWEIS}</p>
      <span class="frage">Klasse</span>${klassenWahl(wahl.klasse)}<p class="leise">${KLASSEN_HINWEIS}</p>
      <span class="frage">Start</span>${knoepfe('start', STARTS, (w) => START_TEXT[w])}<p class="leise">${START_HINWEIS}</p>
      <span class="frage">Profilbild des Kindes</span>${tierwahl(wahl.tier)}<p class="leise">Damit sitzt das Kind im Klassenzimmer an seinem Platz. Die zehn Smileys sind schon die Mitschüler.</p>
      <div class="knoepfe"><button class="klein" type="button" id="abbrechen">Abbrechen</button><button class="gross" id="los" disabled>Hinzufügen</button></div></form>`;
  const feld = start.querySelector('#name'), los = start.querySelector('#los');
  // Ohne Namen und Profilbild kein Hinzufügen.
  const pruefe = () => { los.disabled = !sauberName(feld.value) || !wahl.tier; };
  feld.oninput = pruefe;
  const vorschlag = klasseFolgtAlter(start, wahl);
  verdrahteWahl(start, wahl, (art) => { vorschlag(art); pruefe(); });
  start.querySelector('#abbrechen').onclick = () => { zeigeAuswahl(r); r.zeigeEltern(null); };
  start.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const name = sauberName(feld.value);
    if (!name || !wahl.tier) return;
    legeSchuleAn(r, name, new Date(), wahl.alter, wahl.geschlecht, null, { figur: wahl.tier, proTag: wahl.proTag, klasse: wahl.klasse, start: wahl.start });
    zeigeAuswahl(r);
    r.hinweis(`${name} ist da. Ein Tipp auf die Karte, und es geht ins Klassenzimmer.`);
  };
}
