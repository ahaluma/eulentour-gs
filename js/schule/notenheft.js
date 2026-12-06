// Das Notenheft der Schule (docs/schule.md#notenheft-und-eltern-blick) als HTML-Text. Rein: kein DOM.
import { klasseVon, klasseVonSeite, seitenName, aktiveTypen } from './klassen.js';
import { typStand, gesamtNote, alsText, sekunden, sternStand } from './noten.js';
import { heftSeiteHtml } from './heftansicht.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const sterne = (n) => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));

// Das Notenheft: Gesamtnote, Noten je Aufgabentyp, die letzten Seiten und die Rekorde der Pause. Für das Kind und
// für die Eltern gleich. Es zeigt die Typen und Seiten der jetzigen Klasse; was in einer anderen Klasse geübt
// wurde, bleibt gespeichert und kommt beim Zurückwechseln wieder.
export function notenheftHtml(schule) {
  const { TYPEN, TYP_IDS } = klasseVon(schule), k = klasseVon(schule).klasse;
  const seiten = schule.seiten.filter((s) => klasseVonSeite(s) === k);
  // Rechenwege anderer Länder stehen nur da, wenn sie dran sind oder schon geübt wurden, und zählen nicht zur Gesamtnote.
  const aktiv = aktiveTypen(schule);
  const typen = TYP_IDS.map((t) => ({ t, ...typStand(schule, t) })).filter((x) => aktiv.includes(x.t) || x.seiten > 0);
  const spiel = (s, name) => {
    const x = schule.spiele[s] ?? { zeiten: [] };
    return `<tr><td>${name}</td><td>${x.best ? sekunden(x.best.ms) : '–'}</td><td>${x.gespielt ?? 0}</td><td>${x.zeiten.slice(-5).reverse().map((z) => sekunden(z.ms) + (z.mehrTipps != null ? ` (+${z.mehrTipps} Tipps)` : '')).join(' · ') || '–'}</td></tr>`;
  };
  const st = sternStand(schule), n = st.naechste;
  const weg = !n ? '' : st.bereit ? `Bereit für Klasse ${n}: Alle ${st.von} Sternthemen sitzen.` : `Auf dem Weg zu Klasse ${n}: ${st.sitzt} von ${st.von} Sternthemen sitzen. Ein Thema bekommt den vierten Stern (Stoff aus Klasse ${n}), wenn es mit Note 2 oder besser sitzt.`;
  return `<div class="notenheft"><p class="gesamt">Klasse ${k} · Gesamtnote <span class="note">${alsText(gesamtNote(schule))}</span></p>${weg ? `<p class="klasse4">${weg}</p>` : ''}
    <h3>Je Aufgabentyp</h3><table><tr><th>Thema</th><th>Niveau</th><th>Seiten</th><th>1. Versuch</th><th>Note</th></tr>
    ${typen.map((x) => `<tr><td>${esc(TYPEN[x.t].name)}${TYPEN[x.t].wege ? ' <small>(andere Länder, ohne Gesamtnote)</small>' : ''}</td><td class="sterne">${sterne(x.niveau)}</td><td>${x.seiten}</td><td>${x.erste == null ? '–' : `${Math.round(x.erste * 100)} %`}</td><td class="note">${alsText(x.note)}</td></tr>`).join('')}</table>
    <h3>Letzte Seiten</h3>${seiten.length ? `<table><tr><th>Tag</th><th>Seite</th><th>Thema</th><th>Punkte</th><th>Note</th></tr>
    ${seiten.slice(-10).reverse().map((s) => `<tr><td>${s.datum.split('-').reverse().slice(0, 2).join('.')}.</td><td>${s.nr}</td><td>${esc(seitenName(s.typ))}</td><td>${String(s.punkte).replace('.', ',')} / ${s.max}</td><td class="note">${s.note}</td></tr>`).join('')}</table>` : '<p>Noch keine Seite.</p>'}
    ${schule.hefte?.length ? `<h3>Korrigierte Seiten zum Nachschauen</h3>${heftSeitenHtml(schule)}` : ''}
    <h3>Pause</h3><table><tr><th>Spiel</th><th>Rekord</th><th>Gespielt</th><th>Zuletzt</th></tr>${spiel('memory', 'Memory')}${spiel('doppelt', 'Doppelt')}</table>
    <p class="leise">Note je Thema: Durchschnitt der letzten fünf Seiten. Gesamtnote: Durchschnitt der Themen. 1. Versuch: Anteil der Antworten, die gleich beim ersten Mal stimmten (letzte fünf Seiten). Memory: in Klammern, wie viele Tipps mehr als nötig waren (nötig sind zwei je Paar). Notenschlüssel: ab 95 % eine 1, ab 80 % eine 2, ab 65 % eine 3, ab 50 % eine 4, ab 25 % eine 5.</p></div>`;
}

// Die korrigierten Seiten, neueste zuerst: im Notenheft und auf dem eigenen Knopf „Meine Seiten“ des Kindes.
export function heftSeitenHtml(schule) {
  if (!schule.hefte?.length) return '<p>Noch keine korrigierte Seite. Nach der ersten Stunde liegt sie hier.</p>';
  return `<p class="leise">Antippen zum Aufklappen. Bei richtigen Antworten steht der Weg darunter, bei falschen die Hilfen und die Lösung.</p>${[...schule.hefte].reverse().map((h) => heftSeiteHtml(h, seitenName(h.typ))).join('')}`;
}
