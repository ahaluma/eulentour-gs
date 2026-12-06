// Speichert alles nur auf dem Gerät, im Browser (docs/technik.md#speicher). Kein Server, kein Konto.
import { kinderAus, bereinige } from './kinder.js';
import { istSchule } from './schule/noten.js';

// Der eigene Schlüssel. Beim allerersten Start übernimmt die Schule ihren Teil aus dem gemeinsamen Stand der alten
// Eulentour (ALT_GEMEINSAM), die Vorschule und Schule in einer Seite hatte. Der Browser trennt den Speicher nach
// Domain, nicht nach Pfad, darum liest die Seite unter /eulentour-gs/ denselben Speicher wie die alte unter /eulentour/.
export const NAME = 'eulentour-gs';
export const ALT_GEMEINSAM = 'eulentour-v3';
export const VERSION = 1;

export function leer() {
  return { version: VERSION, profile: [], elternSchule: null };
}

// Was von einem gelesenen Stand brauchbar ist. Versteht den eigenen Stand, den alten gemeinsamen (Version 3) und
// Sicherungen von beiden. Bei den Eltern zählt nur ihr Notenheft; ihr Geschlecht stand früher beim Spielstand der
// Eulenwelt und zieht mit, damit ihre Stimme gleich bleibt.
function pruefe(daten) {
  if (!daten || typeof daten !== 'object' || !Array.isArray(daten.profile)) return null;
  if (daten.version !== VERSION && daten.version !== 3) return null;
  const eltern = istSchule(daten.elternSchule) ? bereinige(daten.elternSchule) : null;
  const g = daten.eltern?.stand?.profil?.geschlecht;
  if (eltern && !eltern.geschlecht && g) eltern.geschlecht = g;
  return { ...leer(), profile: kinderAus(daten), elternSchule: eltern };
}

// Lädt den eigenen Stand. Gibt es noch keinen, übernimmt es einmal den alten gemeinsamen Stand und speichert ihn
// gleich unter dem eigenen Namen; der alte bleibt dabei unverändert. Danach wird der alte nie wieder gelesen.
export function lade(lager = globalThis.localStorage) {
  try {
    const text = lager.getItem(NAME);
    if (text != null) return pruefe(JSON.parse(text)) ?? leer();
    const daten = pruefe(JSON.parse(lager.getItem(ALT_GEMEINSAM) ?? 'null')) ?? leer();
    speichere(daten, lager);
    return daten;
  } catch {
    return leer();
  }
}

// Halbiert die gespeicherten Seiten zum Nachschauen (schule.hefte) aller Kinder, die ältesten zuerst. Liefert, ob
// etwas gekürzt wurde. Noten bleiben.
export function kuerzeHefte(daten) {
  let gekuerzt = false;
  for (const s of [...(Array.isArray(daten?.profile) ? daten.profile.map((p) => p?.schule) : []), daten?.elternSchule]) {
    const h = s?.hefte;
    if (Array.isArray(h) && h.length > 10) { h.splice(0, Math.ceil(h.length / 2)); gekuerzt = true; }
  }
  return gekuerzt;
}

export function speichere(daten, lager = globalThis.localStorage) {
  // Ist der Speicher voll, gehen zuerst die ältesten Seiten zum Nachschauen, dann wird es nochmal versucht.
  for (let versuch = 0; versuch < 6; versuch += 1) {
    try {
      lager.setItem(NAME, JSON.stringify(daten));
      return;
    } catch {
      if (!kuerzeHefte(daten)) return; // Kein Speicher: Die Schule läuft weiter, merkt sich aber nichts.
    }
  }
}

// „Konto löschen“ im Eltern-Blick: alles, was die Schule auf dem Gerät abgelegt hat, auch ihr Teil im alten
// gemeinsamen Stand. Was dort der Vorschule gehört, bleibt für eulentour-vs. Der eigene Schlüssel bleibt leer
// stehen, damit die Übernahme nicht noch einmal läuft.
export function loescheAlles(lager = globalThis.localStorage) {
  try {
    const alt = JSON.parse(lager.getItem(ALT_GEMEINSAM) ?? 'null');
    if (alt && typeof alt === 'object') {
      const vorschule = (Array.isArray(alt.profile) ? alt.profile : []).filter((k) => k?.stand).map(({ schule, ...rest }) => rest);
      if (vorschule.length || alt.eltern) lager.setItem(ALT_GEMEINSAM, JSON.stringify({ ...alt, profile: vorschule, elternSchule: null, schule: null }));
      else lager.removeItem(ALT_GEMEINSAM);
    }
  } catch {
    // Unlesbar oder gesperrt: Dann bleibt er, wie er ist.
  }
  speichere(leer(), lager);
}

// ---------- Sicherung als Datei: Der Browser kann seinen Speicher leeren (Safari nach einigen Wochen ohne
// Besuch, „Browserdaten löschen“). Eine Datei auf dem Gerät übersteht das und zieht mit auf ein neues Gerät.

export const SICHERUNG = 'eulentour-gs-sicherung';
// Sicherungen der alten Eulentour hießen so. Sie enthalten auch die Schulkinder.
const SICHERUNG_ALT = 'eulentour-sicherung';

export function sicherungText(daten, jetzt = new Date()) {
  return JSON.stringify({ art: SICHERUNG, gesichert: jetzt.toISOString(), daten });
}

// Liest eine Sicherungsdatei. null, wenn sie nicht von der Eulentour stammt oder kein Schulkind enthält.
export function leseSicherung(text) {
  try {
    const datei = JSON.parse(text);
    if (datei?.art !== SICHERUNG && datei?.art !== SICHERUNG_ALT) return null;
    const daten = pruefe(datei.daten);
    return daten?.profile.length ? daten : null;
  } catch {
    return null;
  }
}
