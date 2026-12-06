// Das Notenheft der Schule (docs/schule.md#notenheft-und-eltern-blick) als HTML-Text. Rein: kein DOM.
import { klasseVon, klasseVonSeite, seitenName, aktiveTypen } from './klassen.js';
import { typStand, gesamtNote, alsText, sekunden, sternStand, anzeigeVon, bewertung, SCHLUESSEL } from './noten.js';
import { heftSeiteHtml } from './heftansicht.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const sterne = (n) => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));

// Wie eine Note im Notenheft steht. Das Kind sieht sie so, wie anzeigeVon es sagt (in Klasse 1 und 2 Stufen), die
// Eltern immer die Ziffer und bei Stufen die Stufe daneben.
export function noteHtml(n, anzeige, fuerEltern = false) {
  if (anzeige !== 'stufen') return alsText(n);
  const b = bewertung(n, anzeige);
  if (fuerEltern) return n == null ? '–' : `${alsText(n)} <small class="stufe">${b.text}</small>`;
  return n == null ? '–' : `<span class="stufe" title="${b.wort}">${b.kurz}</span>`;
}
// Der Schlüssel der Stufen aus dem Notenschlüssel: „★★★ Super ab 95 %, … ↻ Noch einmal üben darunter“.
const STUFEN_TEXT = [...SCHLUESSEL.slice(0, 4).map(([ab, n]) => `${bewertung(n, 'stufen').text} ab ${Math.round(ab * 100)} %`), `${bewertung(5, 'stufen').text} darunter`].join(', ');

// Das Notenheft: Gesamtnote, Noten je Aufgabentyp, die letzten Seiten und die Rekorde der Pause. Es zeigt die Typen
// und Seiten der jetzigen Klasse; was in einer anderen Klasse geübt wurde, bleibt gespeichert und kommt beim
// Zurückwechseln wieder. fuerEltern: im Eltern-Blick, mit Ziffern auch dort, wo das Kind Stufen sieht.
export function notenheftHtml(schule, { fuerEltern = false } = {}) {
  const { TYPEN, TYP_IDS } = klasseVon(schule), k = klasseVon(schule).klasse;
  const anzeige = anzeigeVon(schule), stufen = anzeige === 'stufen', kind = stufen && !fuerEltern;
  const nh = (n) => noteHtml(n, anzeige, fuerEltern);
  const seiten = schule.seiten.filter((s) => klasseVonSeite(s) === k);
  // Rechenwege anderer Länder stehen nur da, wenn sie dran sind oder schon geübt wurden, und zählen nicht zur Gesamtnote.
  const aktiv = aktiveTypen(schule);
  const typen = TYP_IDS.map((t) => ({ t, ...typStand(schule, t) })).filter((x) => aktiv.includes(x.t) || x.seiten > 0);
  const spiel = (s, name) => {
    const x = schule.spiele[s] ?? { zeiten: [] };
    return `<tr><td>${name}</td><td>${x.best ? sekunden(x.best.ms) : '–'}</td><td>${x.gespielt ?? 0}</td><td>${x.zeiten.slice(-5).reverse().map((z) => sekunden(z.ms) + (z.mehrTipps != null ? ` (+${z.mehrTipps} Tipps)` : '')).join(' · ') || '–'}</td></tr>`;
  };
  const st = sternStand(schule), n = st.naechste;
  const sitztWenn = kind ? `Ein Sternthema sitzt, wenn es auf ${bewertung(2, anzeige).text} oder besser steht.` : `Ein Thema bekommt den vierten Stern (Stoff aus Klasse ${n}), wenn es mit Note 2 oder besser sitzt.`;
  const weg = !n ? '' : st.bereit ? `Bereit für Klasse ${n}: Alle ${st.von} Sternthemen sitzen.` : `Auf dem Weg zu Klasse ${n}: ${st.sitzt} von ${st.von} Sternthemen sitzen. ${sitztWenn}`;
  return `<div class="notenheft"><p class="gesamt">Klasse ${k} · ${kind ? 'Insgesamt' : 'Gesamtnote'} <span class="note">${nh(gesamtNote(schule))}</span></p>${weg ? `<p class="klasse4">${weg}</p>` : ''}
    <h3>Je Aufgabentyp</h3><table><tr><th>Thema</th><th>Niveau</th><th>Seiten</th><th>1. Versuch</th><th>${kind ? 'Stufe' : 'Note'}</th></tr>
    ${typen.map((x) => `<tr><td>${esc(TYPEN[x.t].name)}${TYPEN[x.t].wege ? ' <small>(andere Länder, ohne Gesamtnote)</small>' : ''}</td><td class="sterne">${sterne(x.niveau)}</td><td>${x.seiten}</td><td>${x.erste == null ? '–' : `${Math.round(x.erste * 100)} %`}</td><td class="note">${nh(x.note)}</td></tr>`).join('')}</table>
    <h3>Letzte Seiten</h3>${seiten.length ? `<table><tr><th>Tag</th><th>Seite</th><th>Thema</th><th>Punkte</th><th>${kind ? 'Stufe' : 'Note'}</th></tr>
    ${seiten.slice(-10).reverse().map((s) => `<tr><td>${s.datum.split('-').reverse().slice(0, 2).join('.')}.</td><td>${s.nr}</td><td>${esc(seitenName(s.typ))}</td><td>${String(s.punkte).replace('.', ',')} / ${s.max}</td><td class="note">${nh(s.note)}</td></tr>`).join('')}</table>` : '<p>Noch keine Seite.</p>'}
    ${schule.hefte?.length ? `<h3>Korrigierte Seiten zum Nachschauen</h3>${heftSeitenHtml(schule, { fuerEltern })}` : ''}
    <h3>Pause</h3><table><tr><th>Spiel</th><th>Rekord</th><th>Gespielt</th><th>Zuletzt</th></tr>${spiel('memory', 'Memory')}${spiel('doppelt', 'Doppelt')}</table>
    <p class="leise">${kind ? `Stufen: ${STUFEN_TEXT}. Stufe je Thema: aus den letzten fünf Seiten.` : `${stufen ? `${esc(schule.name)} sieht statt der Noten Stufen: ${STUFEN_TEXT}. ` : ''}Note je Thema: Durchschnitt der letzten fünf Seiten. Gesamtnote: Durchschnitt der Themen.`} 1. Versuch: Anteil der Antworten, die gleich beim ersten Mal stimmten (letzte fünf Seiten). Memory: in Klammern, wie viele Tipps mehr als nötig waren (nötig sind zwei je Paar).${kind ? '' : ' Notenschlüssel: ab 95 % eine 1, ab 80 % eine 2, ab 65 % eine 3, ab 50 % eine 4, ab 25 % eine 5.'}</p></div>`;
}

// Die korrigierten Seiten, neueste zuerst: im Notenheft und auf dem eigenen Knopf „Meine Seiten“ des Kindes.
export function heftSeitenHtml(schule, { fuerEltern = false } = {}) {
  const anzeige = fuerEltern ? 'noten' : anzeigeVon(schule);
  if (!schule.hefte?.length) return '<p>Noch keine korrigierte Seite. Nach der ersten Stunde liegt sie hier.</p>';
  return `<p class="leise">Antippen zum Aufklappen. Bei richtigen Antworten steht der Weg darunter, bei falschen die Hilfen und die Lösung.</p>${[...schule.hefte].reverse().map((h) => heftSeiteHtml(h, seitenName(h.typ), { anzeige })).join('')}`;
}
