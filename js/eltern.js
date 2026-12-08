// Der Eltern-Blick (docs/eltern.md): eine Seitenleiste. Oben je Schulkind eine Karte mit Klasse und Gesamtnote,
// darunter „Schulkind hinzufügen“ und „Selbst üben“, ganz unten ruhig „Hilfe & Infos“ zum Aufklappen. Ein Tipp auf
// eine Karte öffnet die Seite des Kindes mit fünf Reitern: Notenheft, Profil, Themen, Tipps und Daten.
import { TIERE } from './basis/besetzung.js';
import { gross } from './basis/sprache.js';
import { notenheftHtml } from './schule/notenheft.js';
import { gesamtNote, alsText, sternStand, haengendeTypen, anzeigeVon } from './schule/noten.js';
import { SCHULALTER, klassenWahl, KLASSEN_HINWEIS, spieleElternSchule, SCHULZEIT_HINWEIS, START_TEXT } from './schule/einstieg.js';
import { KLASSEN, KLASSEN_DA, seitenName } from './schule/klassen.js';
import { SCHULZEIT, proTag, schulzeitText } from './schule/zeit.js';
import { nameVon, alterVon, geschlechtVon, figurVon, KINDER_MAX } from './kinder.js';
import { GESCHLECHT, NAME_LAENGE, sauberName, tierwahl, wahlKnoepfe, verdrahteWahl, bildVon, esc, zeigeAuswahl, zeigeAnlegen } from './startseite.js';
import { sicherungHtml, kontoHtml, kindDatenHtml, verdrahteDaten } from './elterndaten.js';
import { ratHtml } from './elternrat.js';
import { WIRKUNG, WIRKUNG_ALTER, wirkungKlasse, wirkungStart, wirkungSchulzeit, wirkungAnzeige, auswahlHtml, themenHtml } from './elternprofil.js';

export const zeichen = (pfade, breite = 2.4) => `<svg viewBox="0 0 24 24" fill="none" stroke="#5a3a22" stroke-width="${breite}" stroke-linecap="round" stroke-linejoin="round">${pfade}</svg>`;
const tiername = (t) => gross(TIERE[t].name[0].split(' ')[1]);

// Zur Startseite steht oben, sobald dahinter nicht schon die Startseite liegt: in der Stunde, im Klassenzimmer.
export function kopfHtml(r) {
  const startseite = r.laeuft || !r.$('#start .auswahl') || r.$('#start').hidden;
  return `<button class="papier zu" id="elternZu" aria-label="Schließen">${zeichen('<path d="M6 6l12 12M18 6L6 18"/>', 2.6)}</button>
      <h2>Eltern-Blick</h2><p class="leise">Die Kinder sehen davon nichts.${startseite ? ` <button class="klein" id="zurStartseite">Zur Startseite${r.laeuft ? ', die Stunde endet' : ''}</button>` : ''}</p>`;
}

// Steht dahinter die Startseite, zeigt sie die Kinder so, wie sie nach einer Änderung sind.
function frischeStartseite(r) {
  if (!r.laeuft && !r.$('#start').hidden && r.$('#start .auswahl')) zeigeAuswahl(r);
}

// Nach einer Änderung an einem Kind: Stand dahinter sein Klassenzimmer, passt es vielleicht nicht mehr. Dann kommt
// die Startseite.
export function nachAenderung(r) {
  if (r.laeuft || r.$('#start').hidden || r.$('#start .auswahl')) return;
  r.zeigeStart();
}

function oeffne(r) {
  frischeStartseite(r);
  const e = r.$('#eltern');
  e.hidden = false;
  e.classList.remove('breit');
  e.scrollTop = 0;
  return e;
}

const schliesse = (r, e) => {
  e.querySelector('#elternZu').onclick = () => { e.hidden = true; frischeStartseite(r); };
  const heim = e.querySelector('#zurStartseite');
  if (heim) heim.onclick = () => r.heimgehen();
};
const knopf = (e, id, tun) => { const k = e.querySelector(id); if (k) k.onclick = tun; };

// Sitzen alle Sternthemen und gibt es die nächste Klasse, schlägt der Eltern-Blick den Wechsel vor.
const wechselHtml = (s) => {
  const st = sternStand(s);
  return st.wechsel ? `<div class="selbst"><p><b>Bereit für Klasse ${st.naechste}.</b> Alle Sternthemen sitzen mit Note 2 oder besser. Die Noten der Klasse ${s.klasse} bleiben, zurück geht es jederzeit unter „Profil bearbeiten“.</p><div class="knoepfe"><button class="klein" id="wechsel">In Klasse ${st.naechste} wechseln</button></div></div>` : '';
};

// Hängt ein Thema (lauter Seiten mit 3 oder schlechter), hilft weiteres Üben allein nicht. Frau Eule bringt es seltener
// und pausiert die Sternseiten; die Eltern sollten es sich mit dem Kind ansehen.
const haengtHtml = (s) => haengendeTypen(s).map(({ typ, seiten }) => `<div class="selbst"><p><b>${esc(seitenName(typ))} hakt.</b> Die letzten ${seiten} Seiten dazu hatten alle eine 3 oder schlechter. Frau Eule bringt das Thema nur noch jede zweite Seite, Themen, die darauf aufbauen, warten, und Sternseiten pausieren. Steht es schon auf einem Stern, übt das Kind abwechselnd die Grundlage dazu aus der Klasse davor. Schaut euch am besten gemeinsam eine korrigierte Seite dazu an (unten im Notenheft) und rechnet ein paar Aufgaben zusammen.</p></div>`).join('');

const NEU_KLEIN = KLASSEN_DA.length === KLASSEN.length ? 'Klasse 1 bis 4' : `Klasse ${KLASSEN_DA.join(', ')} (${KLASSEN.filter((k) => !KLASSEN_DA.includes(k)).join(', ')} bald)`;

export const REITER = { notenheft: 'Notenheft', profil: 'Profil', themen: 'Themen', tipps: 'Tipps', daten: 'Daten' };

const unterzeile = (k) => `${alterVon(k) ? `${alterVon(k)} Jahre, ` : ''}Klasse ${k.schule.klasse}`;

// kind null: alle Kinder. Sonst die Seite dieses Kindes, mit bearbeiten das Formular. Der Reiter bleibt, solange es
// dasselbe Kind ist, damit „Abbrechen“ und „Speichern“ dorthin zurückführen, wo man war.
export function zeigeEltern(r, kind, bearbeiten = false, reiter = null) {
  if (kind && !r.daten.profile.includes(kind)) kind = null;
  if (kind !== r.elternKind) r.elternReiter = 'notenheft';
  if (reiter in REITER) r.elternReiter = reiter;
  r.elternKind = kind;
  const e = oeffne(r), kopf = kopfHtml(r);
  if (!kind) return zeigeUebersicht(r, e, kopf);
  if (bearbeiten) return zeigeProfilForm(r, e, kopf, kind);
  const s = kind.schule, name = esc(nameVon(kind));
  const zurueck = r.daten.profile.length > 1 || !r.laeuft ? '<button class="klein" id="alleKinder">Alle Kinder</button>' : '';
  // Jede Zeile sagt, was die Einstellung bewirkt (js/elternprofil.js).
  const zeile = (titel, wert, wirkung) => `<tr><th>${titel}</th><td>${wert}<small class="wirkt">${wirkung}</small></td></tr>`;
  const profil = [
    zeile('Name', name, WIRKUNG.name),
    s.alter ? zeile('Alter', `${s.alter} Jahre`, WIRKUNG.alter) : '',
    zeile('Klasse', s.klasse, wirkungKlasse(s.klasse)),
    s.start ? zeile('Start', START_TEXT[s.start], wirkungStart(s.start)) : '',
    zeile('Profilbild', s.figur ? tiername(s.figur) : 'noch keins, das Kind wählt es beim nächsten Start', WIRKUNG.profilbild),
    zeile('Schulzeit', `${schulzeitText(proTag(s))} pro Tag`, wirkungSchulzeit(proTag(s))),
    zeile('Was das Kind sieht', `${anzeigeVon(s) === 'stufen' ? 'Stufen (★★ Fast)' : 'Noten (1 bis 6)'} <button class="klein schalter" id="anzeige">${anzeigeVon(s) === 'stufen' ? 'Noten zeigen' : 'Stufen zeigen'}</button>`, wirkungAnzeige(s.klasse, s.anzeige)),
    zeile('Geschlecht', GESCHLECHT[geschlechtVon(kind)] ?? 'nicht gewählt', WIRKUNG.geschlecht),
    zeile('Stunden', s.stunden, WIRKUNG.stunden),
  ].join('');
  const teile = {
    notenheft: `${haengtHtml(s)}${wechselHtml(s)}${notenheftHtml(s, { fuerEltern: true })}`,
    profil: `<table class="profiltabelle">${profil}</table><button class="klein" id="bearbeiten">Profil bearbeiten</button>
      <details class="auswahl"><summary>So wählt Frau Eule die Seiten aus</summary><div class="innen">${auswahlHtml(s.klasse)}</div></details>`,
    themen: themenHtml(s),
    tipps: ratHtml(s),
    daten: `<p class="titel">Sicherung</p>${sicherungHtml(true, r.laeuft)}${kindDatenHtml(kind, r.laeuft && kind === r.profil)}`,
  };
  const jetzt = r.elternReiter;
  e.innerHTML = `${kopf}${zurueck}<div class="kindkopf">${bildVon(kind)}<div><h3>${name}</h3><small>${unterzeile(kind)}</small></div></div>
      <div class="reiter" role="tablist">${Object.entries(REITER).map(([id, titel]) => `<button role="tab" data-reiter="${id}" aria-selected="${id === jetzt}">${titel}</button>`).join('')}</div>
      ${Object.entries(teile).map(([id, html]) => `<section class="teil" data-teil="${id}" role="tabpanel"${id === jetzt ? '' : ' hidden'}>${html}</section>`).join('')}`;
  schliesse(r, e);
  const zeigeReiter = (id) => {
    r.elternReiter = id;
    for (const x of e.querySelectorAll('[data-reiter]')) x.setAttribute('aria-selected', String(x.dataset.reiter === id));
    for (const t of e.querySelectorAll('[data-teil]')) t.hidden = t.dataset.teil !== id;
  };
  for (const k of e.querySelectorAll('[data-reiter]')) k.onclick = () => zeigeReiter(k.dataset.reiter);
  // Die Knöpfe im Reiter „Tipps“ führen zum Reiter, in dem man das Genannte einstellt, oder zu „Profil bearbeiten“.
  for (const b of e.querySelectorAll('[data-gehe]')) {
    b.onclick = () => {
      if (b.dataset.gehe === 'bearbeiten') return zeigeEltern(r, kind, true);
      zeigeReiter(b.dataset.gehe);
      e.querySelector('.reiter').scrollIntoView?.({ block: 'start' });
    };
  }
  knopf(e, '#alleKinder', () => zeigeEltern(r, null));
  knopf(e, '#bearbeiten', () => zeigeEltern(r, kind, true));
  knopf(e, '#anzeige', () => { r.aendereProfil(kind, { anzeige: anzeigeVon(s) === 'stufen' ? 'noten' : 'stufen' }); zeigeEltern(r, kind); });
  for (const b of e.querySelectorAll('[data-thema]')) {
    b.onclick = () => {
      if (r.aendereThema(kind, b.dataset.thema, b.dataset.wert)) zeigeEltern(r, kind);
      else r.hinweis('Höchstens drei Themen auf „jetzt“. Stellen Sie erst eins zurück auf „normal“.');
    };
  }
  for (const b of e.querySelectorAll('[data-leichter]')) {
    b.onclick = () => {
      const neu = r.machLeichter(kind, b.dataset.leichter);
      if (neu == null) return;
      zeigeEltern(r, kind);
      r.hinweis(`„${seitenName(b.dataset.leichter)}“ steht jetzt auf ${'★'.repeat(neu)}. Gelingt dem Kind eine Seite sehr gut, steigt es wieder.`);
    };
  }
  knopf(e, '#wege', () => { r.aendereProfil(kind, { wege: !s.wege }); zeigeEltern(r, kind); });
  knopf(e, '#wechsel', () => { r.aendereProfil(kind, { klasse: sternStand(s).naechste }); zeigeEltern(r, kind); r.hinweis(`${nameVon(kind)} ist jetzt in Klasse ${s.klasse}.`); });
  verdrahteDaten(r, e, kopf, kind);
}

// Die Karte eines Kindes in der Übersicht: wer es ist, wie viele Stunden und die Gesamtnote.
function karteHtml(k, i) {
  const note = gesamtNote(k.schule);
  const satz = k.schule.stunden ? `${k.schule.stunden} ${k.schule.stunden === 1 ? 'Stunde' : 'Stunden'} geübt. Gesamtnote ${alsText(note)}.` : 'Noch keine Stunde geübt.';
  return `<button class="kindkarte" data-i="${i}"><span class="wer">${bildVon(k)}<span><b>${esc(nameVon(k))}</b><small>${unterzeile(k)}</small></span><span class="pfeil" aria-hidden="true">›</span></span>
      <span class="satz">${esc(satz)}</span></button>`;
}

const punkte = (liste) => `<ul>${liste.map(([fett, text]) => `<li><b>${fett}</b> ${text}</li>`).join('')}</ul>`;

export const UEBER = `<p>Die Eulentour Schule ist ein Übungsplatz für Mathe der Grundschule. Das Kind sitzt in einem Klassenzimmer mit zehn Mitschülern, Frau Eule ist die Lehrerin. Es löst Übungsseiten mit Ziffernblock, bekommt Hilfen, eine Korrektur und Noten.</p>
  <p>Die Aufgaben richten sich nach dem Hamburger Bildungsplan Mathematik Grundschule. Es gibt die Klassen ${KLASSEN_DA.join(', ').replace(/, (\d)$/, ' und $1')}. Starke Kinder bekommen Sternseiten aus der nächsten Klasse.</p>`;

export const GUT_ZU_WISSEN = punkte([
  ['Ton an.', 'Frau Eule und die Mitschüler sprechen. Der Ton-Knopf schaltet das ab.'],
  ['Jedes Kind tippt auf seine eigene Karte.', 'Sonst landen die Noten im falschen Notenheft.'],
  ['Schulzeit pro Tag.', 'Nach zehn Minuten Arbeit sind fünf Minuten Pause. Ist die Schulzeit des Tages um, geht es morgen weiter.'],
  ['Kleine Kinder?', 'Für Kinder von 3 bis 6 Jahren gibt es die <a href="https://ahaluma.github.io/eulentour-vs/">Eulentour Vorschule</a>.'],
]);

export const DATENSCHUTZ = `<p>Die Eulentour Schule hat kein Konto auf einem Server. Name, Alter und Noten Ihres Kindes liegen nur im Browser auf diesem Gerät. Nichts davon wird verschickt.</p>
  ${punkte([
    ['Kein Login, keine Werbung, keine Auswertung von außen.', 'Es gibt keine E-Mail-Adresse und kein Passwort.'],
    ['Die Klasse spricht mit der Stimme Ihres Geräts.', 'Die Seite nimmt dafür am liebsten eine Stimme, die auf dem Gerät selbst läuft.'],
    ['Ihr Kind sieht den Elternbereich nicht.', 'Davor steht eine kleine Rechenaufgabe. Danach bleibt der Bereich fünf Minuten offen.'],
    ['Achtung:', 'Wenn Sie die Browserdaten löschen, sind auch die Notenhefte weg. Dann hilft nur die Sicherungsdatei.'],
  ])}`;

function hilfeHtml(daten, datenOffen = false) {
  const teil = (titel, innen, offen = false) => `<details${offen ? ' open' : ''}><summary>${titel}</summary><div class="innen">${innen}</div></details>`;
  return `<h3>Hilfe &amp; Infos</h3><div class="hilfe">${teil('Über die Schule', UEBER)}${teil('Gut zu wissen', GUT_ZU_WISSEN)}${teil('Datenschutz', DATENSCHUTZ)}${teil('Sicherung und Konto', daten, datenOffen)}</div>`;
}

// Alle Kinder des Geräts als Karten, dazu Anlegen und selbst üben. Darunter ruhig Hilfe & Infos mit der
// Sicherung und dem Konto des ganzen Geräts.
function zeigeUebersicht(r, e, kopf) {
  const kinder = r.daten.profile;
  const neu = r.laeuft ? '' : kinder.length >= KINDER_MAX ? `<p class="leise">Mehr als ${KINDER_MAX} Kinder passen nicht auf ein Gerät.</p>`
    : `<div class="neu"><button class="gross" id="neuesKind">Schulkind hinzufügen<small>${NEU_KLEIN}</small></button></div>`;
  const selbst = r.laeuft ? '' : '<div class="selbst"><p><b>Probieren Sie es selbst aus.</b> Mit eigenem Notenheft, getrennt von den Kindern.</p><div class="knoepfe"><button class="klein" id="selbst">Selbst üben</button></div></div>';
  const daten = `${sicherungHtml(kinder.length > 0, r.laeuft)}${kontoHtml(kinder.length > 0, r.laeuft)}`;
  e.innerHTML = `${kopf}<h3>Schulkinder</h3>${kinder.length ? `<div class="kinderkarten">${kinder.map(karteHtml).join('')}</div>` : '<p>Noch kein Schulkind angelegt.</p>'}${neu}
      ${selbst}${hilfeHtml(daten, !kinder.length)}`;
  schliesse(r, e);
  for (const k of e.querySelectorAll('.kindkarte')) k.onclick = () => zeigeEltern(r, kinder[Number(k.dataset.i)]);
  knopf(e, '#neuesKind', () => zeigeAnlegen(r));
  knopf(e, '#selbst', () => spieleElternSchule(r));
  verdrahteDaten(r, e, kopf, null);
}

// „Profil bearbeiten“: dieselben Felder wie beim Anlegen. Gespeichert wird erst mit Speichern.
function zeigeProfilForm(r, e, kopf, kind) {
  const s = kind.schule;
  const wahl = { alter: alterVon(kind), tier: figurVon(kind), geschlecht: geschlechtVon(kind), proTag: proTag(s), klasse: s.klasse };
  const knoepfe = (art, werte, text) => wahlKnoepfe(wahl, art, werte, text);
  e.innerHTML = `${kopf}<form class="profil" autocomplete="off"><h3>Profil bearbeiten</h3>
      <label for="profilName">Name des Kindes</label><input id="profilName" maxlength="${NAME_LAENGE}" enterkeyhint="done" autocapitalize="words" spellcheck="false">
      <span class="frage">Alter</span>${knoepfe('alter', SCHULALTER, (w) => w)}<p class="leise">${WIRKUNG_ALTER}</p>
      <span class="frage">Klasse</span>${klassenWahl(wahl.klasse)}<p class="leise">Beim Wechsel bleiben Noten und Seiten der alten Klasse; zurück geht es jederzeit. ${KLASSEN_HINWEIS}</p>
      <span class="frage">Schulzeit pro Tag</span>${knoepfe('proTag', SCHULZEIT, schulzeitText)}<p class="leise">${SCHULZEIT_HINWEIS}</p>
      <span class="frage">Das Kind ist ein</span>${knoepfe('geschlecht', Object.keys(GESCHLECHT), (w) => GESCHLECHT[w])}
      <p class="leise">${WIRKUNG.geschlecht}</p>
      <span class="frage">Profilbild des Kindes</span>${tierwahl(wahl.tier)}<p class="leise">${WIRKUNG.profilbild}</p>
      <div class="knoepfe"><button class="klein" type="button" id="abbrechen">Abbrechen</button><button class="gross" id="speichern">Speichern</button></div></form>`;
  const feld = e.querySelector('#profilName'), speichern = e.querySelector('#speichern');
  feld.value = nameVon(kind);
  feld.oninput = () => { speichern.disabled = !sauberName(feld.value); };
  verdrahteWahl(e, wahl);
  schliesse(r, e);
  knopf(e, '#abbrechen', () => zeigeEltern(r, kind));
  e.querySelector('form').onsubmit = (ev) => {
    ev.preventDefault();
    if (!sauberName(feld.value)) return;
    r.aendereProfil(kind, { name: feld.value, ...wahl });
    zeigeEltern(r, kind);
  };
}
