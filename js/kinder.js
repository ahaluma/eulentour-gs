// Mehrere Schulkinder je Gerät (docs/eltern.md#schulkinder). Ein Eintrag in daten.profile ist { schule }: das
// Notenheft des Kindes mit Name, Alter, Geschlecht, Profilbild und Schulzeit (js/schule/noten.js). Rein: kein DOM,
// kein Speicher.
import { istSchule } from './schule/noten.js';

export const KINDER_MAX = 6;

export const nameVon = (kind) => kind?.schule?.name ?? '';
export const alterVon = (kind) => kind?.schule?.alter ?? null;
export const geschlechtVon = (kind) => kind?.schule?.geschlecht ?? null;
export const figurVon = (kind) => kind?.schule?.figur ?? null;

// Was von einem gelesenen Eintrag brauchbar ist, oder null. Versteht auch Einträge aus dem gemeinsamen Stand der
// alten Eulentour (Vorschule und Schule in einer Seite): Ein Schulkind behält sein Notenheft; sein Lernstand bei
// der Eule gehört zur Vorschule (eulentour-vs) und fällt hier weg. Ein Kind nur der Vorschule ist kein Schulkind.
export function pruefeKind(kind) {
  return kind && typeof kind === 'object' && istSchule(kind.schule) ? { schule: kind.schule } : null;
}

// Alle Schulkinder eines gelesenen Stands. Ein Schulkind aus der Zeit mit einem Kind je Gerät (daten.schule)
// kommt als eigenes Kind dazu.
export function kinderAus(daten) {
  const alt = istSchule(daten?.schule) ? [{ schule: daten.schule }] : [];
  return [...(Array.isArray(daten?.profile) ? daten.profile : []), ...alt].map(pruefeKind).filter(Boolean).slice(0, KINDER_MAX);
}
