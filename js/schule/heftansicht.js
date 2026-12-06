// Das Heft als HTML-Text (docs/schule.md#notenheft-und-eltern-blick): das Bild einer Aufgabe, eine Hilfe-Zeile und
// eine korrigierte Seite zum Nachschauen im Notenheft. Rein: kein DOM, nur Text.
import { zahlenstrahl, stellentafel } from './bilder.js';
import { hilfeBild } from './hilfbilder.js';
import { hilfeNach, wegNachRichtig } from './hilfen.js';
import { bewertung } from './noten.js';

export const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Die Lücke einer Aufgabe ist ein „?“ für sich, etwa „540 + ? = 600“. Ein Fragezeichen am Ende einer Frage
// („Wie viele Tage sind 3 Wochen?“) bleibt Satzzeichen. teileAnLuecke gibt [vor, nach] oder null.
const LUECKE = /(^|\s)\?(?=\s|$)/;
export function teileAnLuecke(text) {
  const m = LUECKE.exec(text);
  return m ? [text.slice(0, m.index + m[1].length), text.slice(m.index + m[0].length)] : null;
}
export const ohneLuecke = (text) => text.replace(LUECKE, '$1…');

// Lange Zahlwörter („einhundertneunundsiebzigtausenddreiundvierzig“) dürfen nach tausend, hundert und und
// umbrechen, mit Trennstrich. Sonst ragt das Wort auf dem Smartphone über das Antwortfeld.
export const zahlwortHtml = (t) => esc(t).replace(/(tausend|hundert|und)(?=\p{Ll}{3})/gu, '$1&shy;');

// Das Bild einer Aufgabe im Heft: Zahlenstrahl, Stellentafel, die schriftliche Rechnung oder ein Bild der Hilfen.
export function aufgabenBild(b) {
  if (!b) return '';
  if (b.art === 'strahl') return zahlenstrahl(b);
  if (b.art === 'tafel') return stellentafel(b);
  if (b.art !== 'schriftlich') return `<div class="aufgbild ${b.art}">${hilfeBild(b)}</div>`;
  const breite = Math.max(...b.zahlen.map((z) => String(z).length)) + 1;
  const zeile = (z, op = '') => `<div class="zeile">${(op + String(z).padStart(breite - op.length, ' ')).split('').map((c) => `<span>${c === ' ' ? '' : c}</span>`).join('')}</div>`;
  return `<div class="schriftlich">${b.zahlen.map((z, i) => zeile(z, i ? b.op ?? '+' : '')).join('')}<div class="strich"></div></div>`;
}

// Eine Hilfe-Zeile. h aus hilfeNach (stufe 1 bis 3) oder wegNachRichtig (richtig: Hilfe 1 und 2 zum Nachlesen).
export function hilfeHtml(teil, h, mehrere) {
  const kopf = mehrere ? `<b>${esc(ohneLuecke(teil.text))}</b> ` : '';
  if (h.richtig) return `<p>${kopf}<span class="marke">Richtig. So geht der Weg:</span> ${esc(h.text)}</p>${h.bild ? hilfeBild(h.bild, 2) : ''}`;
  return `<p>${kopf}<span class="marke">${['', 'Hilfe 1', 'Hilfe 2', 'Lösung'][h.stufe]}</span> ${h.fehler ? `${esc(h.fehler)} ` : ''}${esc(h.text)}${h.zusatz ? ` <em>${esc(h.zusatz)}</em>` : ''}</p>${h.stufe >= 2 ? hilfeBild(h.bild, h.stufe) : ''}`;
}

// Nach einer richtigen Antwort im Heft: Hilfe 1 und Hilfe 2 als Knöpfe, beide sofort zum Aufklappen. Was ein
// Knopf zeigt, kommt in .weg (js/schule/schule.js).
export function hilfeKnoepfeHtml(teil, mehrere) {
  const kopf = mehrere ? `<b>${esc(ohneLuecke(teil.text))}</b> ` : '';
  return `<p>${kopf}<span class="marke">Richtig.</span> <button type="button" class="hknopf" data-stufe="1">Hilfe 1</button> <button type="button" class="hknopf" data-stufe="2">Hilfe 2</button></p><div class="weg"></div>`;
}

// Das gelöste Beispiel vor Aufgabe 1 einer neuen Seite („So geht das“, seite.beispiel aus js/schule/noten.js): die
// Aufgabe mit ihren Zahlen, jede Antwort schon eingetragen, darunter Hilfe 2 und die Lösung aus denselben Vorlagen
// wie in der Korrektur (HILFEN in js/schule/hilfen.js), mit Bild, wo es eins gibt. Kein Antwortfeld, keine Punkte.
const antwortText = (t) => (Array.isArray(t.antwort) ? t.antwort.join(', ') : String(t.antwort)) + (t.einheit ? ` ${t.einheit}` : '');
export function beispielWeg(t) {
  const h2 = hilfeNach(t, 2), loesung = hilfeNach(t, 3);
  // Ohne eigene Hilfe für die Rechenart sagt Hilfe 2 nur „Lies die Aufgabe nochmal genau.“; dann reicht die Lösung.
  const weg = t.hilfe && h2?.text && !/^Lies die Aufgabe/.test(h2.text) ? h2.text : null;
  return { weg, loesung: loesung?.text ?? `Lösung: ${antwortText(t)}`, bild: loesung?.bild ?? h2?.bild ?? null };
}
export function beispielHtml(auf) {
  const teile = auf.teile.map((t) => {
    const l = teileAnLuecke(t.text), a = `<b class="antwort gut">${esc(antwortText(t))}</b>`;
    const zeile = l ? `${esc(l[0])}${a}${esc(l[1])}` : `${esc(t.text)} ${a}`;
    const { weg, loesung, bild } = beispielWeg(t);
    return `<div class="nteil"><p class="frage">${zeile}</p>${weg ? `<div class="hilfe stufe2"><p><span class="marke">So rechnest du:</span> ${esc(weg)}</p></div>` : ''}
      <div class="hilfe stufe3"><p><span class="marke">Lösung</span> ${esc(loesung)}</p>${hilfeBild(bild, 3)}</div></div>`;
  }).join('');
  return `<div class="beispiel"><p class="kopf">So geht das</p><p class="titel">${esc(auf.titel)}</p>${aufgabenBild(auf.bild)}${teile}</div>`;
}

const datum = (d) => `${d.split('-').reverse().slice(0, 2).join('.')}.`;
const zahlText = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

// Eine gespeicherte, korrigierte Seite (aus schule.hefte) zum Aufklappen: jede Aufgabe mit Antwort, Punkten und
// den Hilfen. Richtige Antworten zeigen Hilfe 1 und 2 als Weg, falsche alle Stufen bis zur Lösung.
export function heftSeiteInhalt(h) {
  return h.aufgaben.map((auf, a) => {
    const teile = auf.teile.map((t, i) => {
      const [fehl, richtig] = h.versuche[a]?.[i] ?? [3, 0], ein = h.eingaben?.[a]?.[i];
      const zeige = Array.isArray(ein) ? ein.join(', ') : ein || (richtig ? t.antwort : '–');
      const klasse = richtig ? (fehl ? 'spaet' : 'gut') : 'falsch';
      const antwort = richtig ? '' : ` <span class="richtig">richtig: ${Array.isArray(t.antwort) ? t.antwort.join(', ') : t.antwort}</span>`;
      const hilfen = richtig ? [wegNachRichtig(t)].filter(Boolean) : [1, 2, 3].map((s) => ({ ...hilfeNach(t, s, Array.isArray(ein) ? null : ein), ...(s === 2 ? { bild: null } : {}) })); // ein Bild reicht: bei der Lösung
      const mehrere = auf.teile.length > 1;
      return `<div class="nteil"><p><span class="frage">${esc(t.text)}</span> <span class="antwort ${klasse}">${esc(zeige)}${t.einheit ? ` ${esc(t.einheit)}` : ''}</span>${antwort}${fehl && richtig ? ` <small>(${fehl + 1}. Versuch)</small>` : ''}</p>
        ${hilfen.map((x) => `<div class="hilfe ${x.richtig ? 'richtig' : `stufe${x.stufe}`}">${hilfeHtml(t, x, mehrere)}</div>`).join('')}</div>`;
    }).join('');
    return `<section class="naufgabe"><p class="titel"><b>${a + 1}.</b> ${esc(auf.titel)}</p>${aufgabenBild(auf.bild)}${teile}</section>`;
  }).join('');
}

// Viele Seiten auf einmal wären zu viel HTML: Der Inhalt kommt erst beim Aufklappen (ein Hörer für das ganze
// Dokument, die Seiten merkt sich OFFEN unter ihrem Schlüssel).
const OFFEN = new Map();
let zaehler = 0;
if (typeof document !== 'undefined') {
  document.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!d?.matches?.('details.heftseite') || !d.open || d.dataset.voll) return;
    const h = OFFEN.get(d.dataset.heft);
    if (h) { d.insertAdjacentHTML('beforeend', heftSeiteInhalt(h)); d.dataset.voll = '1'; }
  }, true);
}
// anzeige: 'stufen' zeigt statt „Note 3“ die Stufe (anzeigeVon in js/schule/noten.js).
export function heftSeiteHtml(h, name, { voll = false, anzeige = 'noten' } = {}) {
  const key = `h${(zaehler += 1)}`;
  OFFEN.set(key, h);
  if (OFFEN.size > 3000) OFFEN.delete(OFFEN.keys().next().value);
  return `<details class="heftseite" data-heft="${key}"${voll ? ' data-voll="1"' : ''}><summary>${datum(h.datum)} · Seite ${h.nr} · ${esc(name)} · ${zahlText(h.punkte)} / ${h.max} · ${anzeige === 'stufen' ? bewertung(h.note, anzeige).text : `Note ${h.note}`}</summary>${voll ? heftSeiteInhalt(h) : ''}</details>`;
}
