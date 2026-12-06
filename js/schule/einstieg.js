// Der Weg in die Schule aus dem Rahmen (js/rahmen.js): Anlegen eines Schulkinds, Start und Notenheft. Ein
// Schulkind ist ein Eintrag { schule } in daten.profile (js/kinder.js).
import { neueSchule, wechsleKlasse, STARTS } from './noten.js';
export { STARTS };
export const START_TEXT = { leicht: 'Leicht', normal: 'Normal', stark: 'Stark' };
export const START_HINWEIS = 'Wo das Kind anfängt. Leicht: alle Themen mit einem Stern, zuerst die Grundlagen. Stark: schwere Seiten von Anfang an. Danach richtet sich jedes Thema nach den Noten.';
import { KLASSEN, KLASSEN_DA, klasseDa, klasseZumAlter, STANDARD_KLASSE } from './klassen.js';
import { Schule, notenheftHtml } from './schule.js';
import { heftSeitenHtml } from './notenheft.js';
import { proTag, restHeute, SCHULZEIT, tagVon } from './zeit.js';
import { besetze, TIERE, SMILEYS, WAHL } from '../basis/besetzung.js';
import { FIG } from '../basis/figuren.js';
import { SCHULALTER } from '../kinder.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const heute = (d = new Date()) => d.toISOString().slice(0, 10);

// Für wen die Schule gedacht ist: Kinder der Grundschule, 6 bis 10 Jahre (js/kinder.js). Das Alter schlägt die Klasse vor.
export { SCHULALTER };
// Die Klassen der Schule (docs/schule.md#klassen). Klassen, die es noch nicht gibt, stehen grau mit „bald“ da.
export { KLASSEN, klasseZumAlter };
const fehlen = KLASSEN.filter((k) => !klasseDa(k));
const aufzaehlen = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : String(l[0]));
export const KLASSEN_HINWEIS = fehlen.length
  ? `Klasse ${aufzaehlen(fehlen)} ${fehlen.length > 1 ? 'kommen' : 'kommt'} bald. Bis dahin übt das Schulkind den Stoff der ${aufzaehlen(KLASSEN_DA.map((k) => `${k}.`))} Klasse. Starke Kinder bekommen Sternseiten aus der nächsten Klasse.`
  : 'Starke Kinder bekommen Sternseiten aus der nächsten Klasse. Die Klasse lässt sich später unter „Profil bearbeiten“ wechseln; die Noten bleiben.';
// Die Knöpfe der Klassenwahl. gewaehlt: die Klasse, die gedrückt ist.
export const klassenWahl = (gewaehlt = STANDARD_KLASSE) => `<div class="wahl klassen" data-art="klasse">${KLASSEN.map((k) => (klasseDa(k)
  ? `<button type="button" data-wert="${k}" aria-pressed="${k === gewaehlt}">${k}</button>`
  : `<button type="button" disabled title="Kommt bald">${k}<small>bald</small></button>`)).join('')}</div>`;
// Das Profilbild eines Schulkinds: eins der neun Tiere. Die zehn Smileys sitzen schon als Mitschüler in der Klasse.
export const SCHUL_FIGUREN = WAHL.filter((t) => !SMILEYS.includes(t));
export const SCHULZEIT_HINWEIS = 'So lange darf das Kind am Tag in die Schule, höchstens drei Stunden. Nach zehn Minuten Arbeit sind immer fünf Minuten Pause.';

// Ein neues Schulkind kommt zu den anderen Kindern dazu. Mit kind beginnt dieses Schulkind neu.
// figur ist das Profilbild (eins der Tiere, SCHUL_FIGUREN), proTag die Schulzeit des Tages in Minuten.
// klasse: die Klasse, die Eltern gewählt haben; ohne Wahl schlägt das Alter sie vor.
// start: leicht, normal oder stark (STARTS in js/schule/noten.js).
export function legeSchuleAn(r, name, jetzt = new Date(), alter = null, geschlecht = null, kind = null, { figur = null, proTag: tag = null, klasse = null, start = 'normal' } = {}) {
  const schule = neueSchule(name, { klasse: klasseDa(klasse) ? klasse : klasseZumAlter(alter), angelegt: heute(jetzt), alter, geschlecht, start });
  if (SCHUL_FIGUREN.includes(figur)) schule.figur = figur;
  if (SCHULZEIT.includes(tag)) schule.proTag = tag;
  if (kind) kind.schule = schule;
  else {
    kind = { schule };
    r.daten.profile.push(kind);
    r.gewaehlt = kind;
  }
  r.sichere();
  return schule;
}

// Wessen Notenheft gilt: das der Eltern, wenn sie selbst in der Schule spielen, sonst das des Schulkinds.
const schulkind = (r) => (r.elternSchule ? r.daten.elternSchule : r.profil.schule);

// Eltern üben selbst in der Schule (Eltern-Blick, „Selbst üben“): mit eigenem Notenheft in daten.elternSchule,
// getrennt von allen Kindern. Es entsteht beim ersten Mal.
export function spieleElternSchule(r, jetzt = new Date()) {
  r.daten.elternSchule ??= neueSchule('Eltern', { klasse: STANDARD_KLASSE, angelegt: heute(jetzt) });
  r.sichere();
  r.elternSchule = true;
  r.elternSpielen = false;
  r.$('#eltern').hidden = true;
  zeigeSchulStart(r);
}

// Der Start eines Schulkinds: weiter in die nächste Stunde oder ins Notenheft. Wer noch kein Profilbild hat,
// wählt zuerst eins: Damit sitzt das Kind im Klassenzimmer an seinem Platz.
export function zeigeSchulStart(r) {
  const s = schulkind(r), start = r.$('#start');
  if (!SCHUL_FIGUREN.includes(s.figur)) return zeigeBildWahl(r);
  r.wurzel.classList.add('schulmodus');
  // Hinter dem Start steht schon das Klassenzimmer, nicht die Welt der Eule.
  if (r.schule?.schule !== s || r.schule.figur !== s.figur) {
    r.schule?.weg();
    r.schule = neueSchuleImBild(r);
    r.schule.zeigeKlasse();
  }
  start.hidden = false;
  const eltern = Boolean(r.elternSchule), rest = eltern ? null : restHeute(s, tagVon());
  const zeit = eltern ? '' : rest > 0 ? `<p class="leise">Heute noch ${Math.ceil(rest / 60000)} Minuten Schule. Nach zehn Minuten Arbeit sind fünf Minuten Pause.</p>` : '<p class="hinweis">Die Schulzeit für heute ist um. Morgen geht es weiter.</p>';
  start.innerHTML = `<div class="tafel"><h1>${eltern ? 'Schule für Eltern' : 'Schule'}</h1><div class="schulbild">${figurBild(s.figur)}</div><p>${eltern ? 'Ihr eigenes Notenheft. Es zählt für kein Kind. ' : ''}Klasse ${s.klasse}. Heute drei Seiten Mathe.</p>${zeit}${eltern && KLASSEN_DA.length > 1 ? `${klassenWahl(s.klasse)}<p class="leise">Welche Klasse Sie üben. Jede Klasse hat ihr eigenes Notenheft.</p>` : ''}
    <button class="gross" id="los"${rest === 0 ? ' disabled' : ''}>Los geht’s, ${esc(s.name)}</button><button class="klein" id="notenheft">Notenheft</button><button class="klein" id="meineSeiten">Meine Seiten</button><button class="klein" id="bild">Anderes Bild</button>
    <button class="klein" id="startseite">Zur Startseite</button></div>`;
  // Die Klasse wechseln nur Eltern: im Eltern-Blick für ein Kind, hier für ihr eigenes Üben.
  for (const b of start.querySelectorAll('.klassen [data-wert]')) b.onclick = () => { if (wechsleKlasse(s, Number(b.dataset.wert))) r.sichere(); zeigeSchulStart(r); };
  start.querySelector('#los').onclick = () => spieleSchule(r);
  start.querySelector('#notenheft').onclick = () => zeigeNotenheft(r, () => zeigeSchulStart(r));
  start.querySelector('#meineSeiten').onclick = () => zeigeMeineSeiten(r, () => zeigeSchulStart(r));
  start.querySelector('#bild').onclick = () => zeigeBildWahl(r);
  start.querySelector('#startseite').onclick = () => { verlasseSchule(r); r.ruhebild(); r.zeigeStart(); };
  return undefined;
}

const figurBild = (t) => `<svg viewBox="-110 -256 220 262" aria-hidden="true">${FIG[t]()}</svg>`;
const tierName = (t) => TIERE[t].name[0].split(' ')[1];

// Das Profilbild wählen: eins der neun Tiere. Ohne Bild geht es nicht in die Schule.
export function zeigeBildWahl(r) {
  const s = schulkind(r), start = r.$('#start'), hatte = SCHUL_FIGUREN.includes(s.figur);
  r.wurzel.classList.add('schulmodus');
  if (r.schule?.schule !== s) {
    r.schule?.weg();
    r.schule = neueSchuleImBild(r);
    r.schule.zeigeKlasse();
  }
  start.hidden = false;
  start.innerHTML = `<div class="tafel"><h1>${hatte ? 'Anderes Bild' : 'Dein Bild'}</h1><p>${hatte ? 'Mit diesem Bild sitzt du im Klassenzimmer.' : `${esc(s.name)}, such dir ein Bild aus. Damit sitzt du im Klassenzimmer an deinem Platz.`}</p>
    <div class="wahl tiere schulbilder">${SCHUL_FIGUREN.map((t) => `<button type="button" data-wert="${t}" aria-pressed="${t === s.figur}" aria-label="${esc(tierName(t))}">${figurBild(t)}</button>`).join('')}</div>
    ${hatte ? '<button class="klein" id="zurueck">Zurück</button>' : '<button class="klein" id="startseite">Zur Startseite</button>'}</div>`;
  for (const b of start.querySelectorAll('[data-wert]')) b.onclick = () => { waehleSchulbild(r, b.dataset.wert); zeigeSchulStart(r); };
  start.querySelector('#zurueck')?.addEventListener('click', () => zeigeSchulStart(r));
  start.querySelector('#startseite')?.addEventListener('click', () => { verlasseSchule(r); r.ruhebild(); r.zeigeStart(); });
}

export function waehleSchulbild(r, figur) {
  if (!SCHUL_FIGUREN.includes(figur)) return;
  schulkind(r).figur = figur;
  r.sichere();
}

// Das Klassenzimmer hinter der Startseite räumen, wenn das Schulkind geht.
export function verlasseSchule(r) {
  r.schule?.weg();
  r.schule = null;
  r.wurzel.classList.remove('schulmodus');
}

export function zeigeNotenheft(r, zurueck) {
  const start = r.$('#start');
  start.hidden = false;
  start.innerHTML = `<div class="tafel breit"><h1>Notenheft</h1>${notenheftHtml(schulkind(r))}<button class="gross" id="zurueck">Zurück</button></div>`;
  start.querySelector('#zurueck').onclick = zurueck;
}

// Die schon geübten Seiten zum Nachschauen, ohne Notentabellen davor: der Weg des Kindes zu seinen Heftseiten.
export function zeigeMeineSeiten(r, zurueck) {
  const start = r.$('#start');
  start.hidden = false;
  start.innerHTML = `<div class="tafel breit"><h1>Meine Seiten</h1><div class="notenheft">${heftSeitenHtml(schulkind(r))}</div><button class="gross" id="zurueck">Zurück</button></div>`;
  start.querySelector('#zurueck').onclick = zurueck;
}

// Die Mitschüler und Frau Eule sprechen mit der Sprachausgabe des Rahmens, im Tempo der Sprachgruppe „schule“.
// Das Kind spricht mit der Stimme seiner Figur, nach seinem Geschlecht wie ein Junge oder ein Mädchen (js/stimmen.js).
const neueSchuleImBild = (r) => {
  const s = schulkind(r), eltern = Boolean(r.elternSchule);
  if (SCHUL_FIGUREN.includes(s.figur)) besetze(s.figur);
  if (r.sprecher) {
    r.sprecher.gruppe = 'schule';
    r.sprecher.geschlecht = s.geschlecht ?? null;
    r.sprecher.wecke();
  }
  return new Schule(r.wurzel, s, { sichere: () => r.sichere(), zufall: r.zufall, tempo: r.s.tempo, sprecher: r.sprecher, figur: s.figur ?? null, grenze: eltern ? null : proTag(s) });
};

// Eine Stunde nach der anderen, bis das Kind aufhört. Gespeichert wird nach jeder Seite und jedem Spiel.
export async function spieleSchule(r) {
  const s = schulkind(r);
  if (!SCHUL_FIGUREN.includes(s.figur)) return zeigeBildWahl(r);
  if (!r.elternSchule && restHeute(s, tagVon()) === 0) return zeigeSchulStart(r);
  r.$('#start').hidden = true;
  r.wurzel.classList.add('schulmodus');
  r.wachhalter?.wach();
  r.laeuft = true;
  r.schule?.weg();
  r.schule = neueSchuleImBild(r);
  try {
    for (;;) {
      const weiter = await r.schule.stunde();
      if (weiter === 'nochmal') continue;
      r.laeuft = false;
      r.schule.zeigeKlasse();
      r.wachhalter?.frei();
      zeigeNotenheft(r, () => zeigeSchulStart(r));
      return undefined;
    }
  } catch (fehler) {
    r.laeuft = false;
    r.hinweis(fehler.message);
  }
  return undefined;
}

// ?probe: die Schule zum Ausprobieren, auch ohne Schulkind (dann mit einem Probestand, der nicht bleibt).
export function probiereSchule(r) {
  const da = r.daten.profile.find((k) => k.schule);
  if (da) r.gewaehlt = da;
  else {
    r.gewaehlt = { schule: neueSchule('Probe', { angelegt: heute() }) };
    r.daten = { ...r.daten, profile: [...r.daten.profile, r.gewaehlt] };
    r.lager = null;
  }
  spieleSchule(r);
  return r;
}
