// Der Rahmen um die Schule (docs/technik.md#aufbau): Startseite mit den Schulkindern (js/startseite.js), vier
// Papierknöpfe, Vollbild, Drehen im Hochformat außer auf Elternseiten und im Heft (css/rahmen.css) und der
// Eltern-Blick als Seitenleiste (js/eltern.js). Die Schule selbst zeichnet sich in den Rahmen (js/schule/).
import { Sprecher } from './basis/sprechen.js';
import { Wachhalter } from './basis/wachbleiben.js';
import { schalter, takt, zufallMit } from './basis/werkzeug.js';
import { lade, speichere, loescheAlles, leer } from './speicher.js';
import { klassenzimmer } from './schule/bilder.js';
import { wechsleKlasse, setzeThema, machLeichter, ANZEIGEN } from './schule/noten.js';
import { zeigeSchulStart, legeSchuleAn, probiereSchule, verlasseSchule, SCHULALTER, SCHUL_FIGUREN } from './schule/einstieg.js';
import { SCHULZEIT } from './schule/zeit.js';
import { GESCHLECHT, sauberName, zeigeAuswahl, zeigeAnlegen } from './startseite.js';
import { zeigeEltern, zeichen, nachAenderung } from './eltern.js';
import { zeigeSperre } from './elternsperre.js';

const SEITE = `<div id="buehne"></div>
<button class="papier" id="ton" aria-pressed="true" aria-label="Ton an oder aus">${zeichen('<path d="M4 9v6h4l5 4V5L8 9z" fill="#5a3a22"/><path class="an" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="aus" d="M17 9l5 6M22 9l-5 6"/>')}</button>
<button class="papier" id="vollbild" aria-label="Vollbild">${zeichen('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 2.6)}</button>
<button class="papier" id="heim" aria-label="Zur Startseite">${zeichen('<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M6 10v9.5h4.5V15h3v4.5H18V10"/>')}</button>
<button class="papier" id="elternKnopf" aria-label="Eltern-Blick">${zeichen('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>')}</button>
<div id="start" hidden></div>
<aside id="eltern" hidden aria-label="Eltern-Blick"></aside>`;

// Was im Hochformat steht: der Eltern-Blick, ein Schulkind anlegen und das Heft mit den Aufgaben.
const HOCHKANT = '#eltern:not([hidden]), #start:not([hidden]) .anlegen, #heft:not([hidden])';

export class Rahmen {
  constructor(dokument = document, ort = location) {
    this.s = schalter(ort.search);
    this.probe = new URLSearchParams(ort.search).has('probe') || this.s.quer === 'schule';
    takt.tempo = this.s.tempo;
    this.zufall = zufallMit(this.s.seed ?? Date.now());
    this.lager = globalThis.localStorage;
    this.daten = lade(this.lager);
    this.baueSeite(dokument);
    this.sprecher = new Sprecher({ stumm: this.s.stumm, tempo: this.s.tempo });
    this.wachhalter = new Wachhalter(dokument.defaultView?.navigator, dokument);
    this.verdrahte();
    this.beobachteLage(dokument);
  }

  // Elternseiten und das Heft stehen im Hochformat (Klasse hochkant am Rahmen, css/rahmen.css); das Klassenzimmer
  // bleibt quer. Im Vollbild hält der Browser, wo er es kann, die passende Lage fest.
  beobachteLage(dokument) {
    const W = dokument.defaultView;
    if (!W?.MutationObserver) return;
    const pruefe = (erstes) => {
      const hoch = Boolean(this.wurzel.querySelector(HOCHKANT));
      if (!erstes && hoch === this.wurzel.classList.contains('hochkant')) return;
      this.wurzel.classList.toggle('hochkant', hoch);
      this.halteLage();
    };
    new W.MutationObserver(() => pruefe(false)).observe(this.wurzel, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    pruefe(true);
  }

  // Geht nur im Vollbild oder als installierte App; sonst lehnt der Browser ab, und CSS dreht das Bild.
  halteLage() {
    globalThis.screen?.orientation?.lock?.(this.wurzel.classList.contains('hochkant') ? 'portrait' : 'landscape').catch(() => {});
  }

  $(wahl) {
    return this.wurzel.querySelector(wahl);
  }

  // Die Seite ist leer bis auf dieses Gerüst; das Aussehen kommt aus css/rahmen.css und css/schule.css.
  baueSeite(dokument) {
    this.wurzel = dokument.createElement('div');
    this.wurzel.id = 'quer';
    this.wurzel.innerHTML = SEITE;
    dokument.body.append(this.wurzel);
  }

  verdrahte() {
    this.$('#ton').onclick = (e) => {
      this.sprecher.schalte(!this.sprecher.an);
      e.currentTarget.setAttribute('aria-pressed', String(this.sprecher.an));
    };
    this.$('#vollbild').onclick = () => this.vollbild();
    this.$('#heim').onclick = () => this.heimgehen();
    this.$('#elternKnopf').onclick = () => this.oeffneEltern(!this.elternSchule && this.wurzel.classList.contains('schulmodus') ? this.profil : null);
  }

  // Zurück zur Startseite, von überall. Läuft gerade eine Stunde, ist alles schon gespeichert (nach jeder Seite);
  // die Seite lädt neu und beginnt auf der Startseite.
  heimgehen() {
    this.$('#eltern').hidden = true;
    if (this.laeuft) {
      this.sichere();
      this.wachhalter.frei();
      return globalThis.location.reload();
    }
    this.zeigeStart();
  }

  // Vollbild und, wo es geht, die Lage festhalten (halteLage). Wo der Browser es sperrt, sagt ein Hinweis warum.
  async vollbild() {
    const d = document;
    try {
      if (d.fullscreenElement) await d.exitFullscreen();
      else {
        await d.documentElement.requestFullscreen({ navigationUI: 'hide' });
        this.halteLage();
      }
    } catch {
      this.hinweis('Vollbild ist hier gesperrt. Öffne die Seite in einem eigenen Browser-Tab, dann geht es.');
    }
  }

  hinweis(text) {
    let h = this.$('#hinweis');
    if (!h) {
      h = document.createElement('div');
      h.id = 'hinweis';
      this.wurzel.append(h);
    }
    h.textContent = text;
    h.hidden = false;
    clearTimeout(this.hinweisUhr);
    this.hinweisUhr = setTimeout(() => { h.hidden = true; }, 5000);
  }

  // Das Schulkind, das gerade gewählt ist: ein Eintrag aus daten.profile (js/kinder.js).
  get profil() {
    return this.daten.profile.includes(this.gewaehlt) ? this.gewaehlt : null;
  }

  // Im Probelauf (?probe) wird nichts gespeichert.
  sichere() {
    if (this.lager) speichere(this.daten, this.lager);
  }

  // Hinter der Startseite steht das leere Klassenzimmer.
  ruhebild() {
    this.$('#buehne').innerHTML = klassenzimmer();
  }

  // Die Startseite: nur die Schulkinder und „Eltern“. neu: gleich das Formular zum Anlegen.
  zeigeStart(neu = false) {
    this.$('#start').hidden = false;
    this.elternSchule = false;
    if (this.schule) verlasseSchule(this);
    this.ruhebild();
    if (neu) return zeigeAnlegen(this);
    return zeigeAuswahl(this);
  }

  // Ein Schulkind auf der Startseite antippen: Es kommt in sein Klassenzimmer.
  waehle(kind) {
    this.gewaehlt = kind;
    this.elternSchule = false;
    zeigeSchulStart(this);
  }

  // ---------- Eltern-Blick (js/eltern.js)

  // kind null: alle Kinder; sonst die Seite dieses Kindes.
  zeigeEltern(kind = null, bearbeiten = false, reiter = null) {
    return zeigeEltern(this, kind, bearbeiten, reiter);
  }

  // Der Weg von außen in den Eltern-Blick (Karte „Eltern“, Papierknopf): erst die Elternsperre.
  oeffneEltern(kind = null) {
    return zeigeSperre(this, () => zeigeEltern(this, kind), zeichen);
  }

  // Das Profil eines Schulkinds ändern (Eltern-Blick, „Profil bearbeiten“). Nur was sich ändert, wird angefasst.
  aendereProfil(kind, { name, alter, geschlecht, tier, proTag, klasse, wege, anzeige } = {}) {
    if (!this.daten.profile.includes(kind)) return null;
    const s = kind.schule, sauber = sauberName(name ?? '');
    if (sauber) s.name = sauber;
    if (SCHULALTER.includes(alter)) s.alter = alter;
    if (SCHULZEIT.includes(proTag)) s.proTag = proTag;
    if (SCHUL_FIGUREN.includes(tier)) s.figur = tier;
    if (GESCHLECHT[geschlecht]) s.geschlecht = geschlecht;
    // Rechenwege anderer Länder: freiwillig, aus, solange Eltern sie nicht einschalten (aktiveTypen).
    if (typeof wege === 'boolean') s.wege = wege;
    // Was das Kind statt der Noten sieht; ohne Wahl richtet es sich nach der Klasse (anzeigeVon).
    if (ANZEIGEN.includes(anzeige)) s.anzeige = anzeige;
    // Ein Klassenwechsel behält Noten und Seiten; offene Seiten der alten Klasse warten (js/schule/noten.js).
    if (klasse != null) wechsleKlasse(s, klasse);
    this.sichere();
    nachAenderung(this);
    return kind;
  }

  // Eltern steuern Themen (Reiter „Themen“): 'jetzt', 'normal' oder 'warten' je Typ. Liefert false, wenn es nicht
  // geht (ein viertes „jetzt“).
  aendereThema(kind, typ, wert) {
    if (!this.daten.profile.includes(kind) || !setzeThema(kind.schule, typ, wert)) return false;
    this.sichere();
    nachAenderung(this);
    return true;
  }

  // „Leichter“ im Reiter „Themen“: ein Stern weniger für dieses Thema. In der laufenden Stunde des Kindes bleiben die
  // offenen Seiten, die Tafel zeigt sie gerade; sonst kommt die nächste Seite schon leichter (machLeichter).
  machLeichter(kind, typ) {
    if (!this.daten.profile.includes(kind)) return null;
    const neu = machLeichter(kind.schule, typ, { offenLassen: this.laeuft && kind === this.profil });
    if (neu == null) return null;
    this.sichere();
    nachAenderung(this);
    return neu;
  }

  // Das Notenheft beginnt neu wie beim Anlegen; Name, Alter, Geschlecht, Bild und Schulzeit bleiben.
  setzeZurueck(kind, heute = new Date()) {
    if (!this.daten.profile.includes(kind)) return null;
    const alt = kind.schule;
    const neu = legeSchuleAn(this, alt.name, heute, alt.alter ?? null, alt.geschlecht ?? null, kind, { figur: alt.figur, proTag: alt.proTag, klasse: alt.klasse, start: alt.start ?? 'stark' });
    nachAenderung(this);
    return neu;
  }

  // Ein Kind vom Gerät entfernen. Die anderen bleiben.
  loescheKind(kind) {
    this.daten.profile = this.daten.profile.filter((k) => k !== kind);
    if (this.gewaehlt === kind) this.gewaehlt = null;
    this.sichere();
    nachAenderung(this);
  }

  // Konto löschen: Der Speicher ist danach leer, auch das Notenheft der Eltern.
  loescheKonto() {
    loescheAlles(this.lager);
    this.daten = leer();
    this.gewaehlt = null;
  }

  // Eine geladene Sicherung ersetzt alles. Danach kommt die Startseite mit den Kindern aus der Sicherung.
  ersetzeDaten(daten) {
    this.daten = daten;
    this.gewaehlt = null;
    this.sichere();
    if (!this.laeuft) this.zeigeStart();
  }
}

export function starte() {
  const r = new Rahmen();
  if ('serviceWorker' in navigator && !new URLSearchParams(location.search).has('ohnevorrat')) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (r.s.schnell || r.probe) globalThis.eulentour = r;
  r.ruhebild();
  if (r.probe) return probiereSchule(r);
  r.zeigeStart();
  return r;
}
