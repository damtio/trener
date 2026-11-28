#!/usr/bin/env node
// Generuje PDF z planem na 2 tygodnie (A4 poziomo, na lodówkę).
// Użycie: node plany/generuj.js plany/2026-11-30.json
// Wynik: plik .pdf (i .html do podglądu) obok pliku .json.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const wejscie = process.argv[2];
if (!wejscie) {
  console.error('Podaj plik z danymi, np.: node plany/generuj.js plany/2026-11-30.json');
  process.exit(1);
}
const dane = JSON.parse(fs.readFileSync(wejscie, 'utf8'));

const TYPY = {
  bjj:      { etykieta: 'BJJ',          klasa: 'bjj', nota: 'Mata. Po treningu 5 min rozciągania bioder i pleców.' },
  A:        { etykieta: 'Siłownia A',   klasa: 'a',   podtytul: 'dół + ciągnięcie' },
  B:        { etykieta: 'Siłownia B',   klasa: 'b',   podtytul: 'góra + moc' },
  mobility: { etykieta: 'Mobility',     klasa: 'mob' },
  wolne:    { etykieta: 'Wolne',        klasa: 'off', nota: 'Pełny odpoczynek.' },
};
const DNI = ['nd', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function kratka(dzien) {
  const t = TYPY[dzien.typ];
  if (!t) throw new Error(`Nieznany typ dnia: ${dzien.typ} (${dzien.data})`);
  const d = new Date(dzien.data + 'T12:00:00');
  const data = `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  const lista = (dzien.cwiczenia || []).map(([nazwa, serie, ciezar]) => `
      <li><span class="box"></span><span class="n">${esc(nazwa)}</span>
        <span class="s">${esc(serie)}</span>${ciezar ? `<span class="c">${esc(ciezar)}</span>` : ''}</li>`).join('');
  const nota = dzien.nota || t.nota || '';
  return `
  <div class="dzien ${t.klasa}">
    <div class="glowa">
      <div class="data"><b>${data}</b> <span>${DNI[d.getDay()]}</span></div>
      <div class="typ">${t.etykieta}${t.podtytul ? `<small>${t.podtytul}</small>` : ''}</div>
    </div>
    <div class="tresc">
      ${nota ? `<p class="nota">${esc(nota)}</p>` : ''}
      ${lista ? `<ul>${lista}</ul>` : ''}
      ${dzien.typ === 'bjj' || dzien.typ === 'wolne' ? '<div class="linie"><i></i><i></i><i></i></div>' : ''}
    </div>
    <div class="stopka">
      <span>E <em></em>/10</span><span>Z <em></em>/10</span><span class="ok">✓ <em class="sq"></em></span>
    </div>
  </div>`;
}

const tygodnie = [];
for (let i = 0; i < dane.dni.length; i += 7) tygodnie.push(dane.dni.slice(i, i + 7));

// Szerokość kolumny zależy od najbardziej „gęstego” dnia w tej kolumnie (siłownia szersza, BJJ węższe).
const WAGA = { A: 1.55, B: 1.55, mobility: 1.1, bjj: 0.82, wolne: 0.82 };
const kolumny = [0, 1, 2, 3, 4, 5, 6]
  .map((k) => Math.max(...tygodnie.map((t) => (t[k] ? WAGA[t[k].typ] || 1 : 0.78))) + 'fr')
  .join(' ');

const html = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><title>${esc(dane.tytul)} ${esc(dane.okres)}</title>
<style>
@page { size: A4 landscape; margin: 0; }
:root {
  --ink: #1d2330; --muted: #5f6675; --line: #d9dce3;
  --bjj: #2f5fb3;  --bjj-bg: #eaf0fb;
  --a: #c2562b;    --a-bg: #fcefe8;
  --b: #1f8a70;    --b-bg: #e6f5f0;
  --mob: #7a55b5;  --mob-bg: #f2ecfa;
  --off: #8a909c;  --off-bg: #f4f5f7;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; }
body { width: 297mm; height: 210mm; padding: 7mm 8mm 6mm; font-family: Inter, 'Helvetica Neue', Arial, sans-serif;
  color: var(--ink); font-size: 7.4pt; line-height: 1.25; display: flex; flex-direction: column; gap: 2.6mm;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
header { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 0.6mm solid var(--ink); padding-bottom: 1.6mm; }
header h1 { font-size: 17pt; font-weight: 800; letter-spacing: -0.02em; }
header h1 span { font-weight: 400; color: var(--muted); margin-left: 2mm; }
header .uklad { font-size: 8pt; color: var(--muted); font-weight: 500; }
.tydzien { flex: 1; display: grid; grid-template-columns: 7mm ${kolumny}; gap: 1.6mm; min-height: 0; }
.etyk { writing-mode: vertical-rl; transform: rotate(180deg); display: flex; align-items: center; justify-content: center;
  gap: 2mm; background: var(--ink); color: #fff; border-radius: 1.5mm; font-weight: 700; font-size: 8pt; }
.etyk small { font-weight: 400; opacity: .85; font-size: 7pt; }
.dzien { border: 0.3mm solid var(--line); border-radius: 1.8mm; display: flex; flex-direction: column; overflow: hidden; background: #fff; }
.glowa { padding: 1.4mm 2mm 1.2mm; color: #fff; }
.glowa .data { font-size: 7pt; opacity: .95; }
.glowa .data b { font-size: 11pt; font-weight: 800; margin-right: 1mm; }
.glowa .typ { font-size: 9.5pt; font-weight: 700; margin-top: .3mm; }
.glowa .typ small { display: block; font-size: 6.6pt; font-weight: 500; opacity: .9; }
.tresc { flex: 1; padding: 1.6mm 2mm 1mm; min-height: 0; }
.nota { color: var(--muted); font-style: italic; margin-bottom: 1.2mm; }
ul { list-style: none; display: flex; flex-direction: column; gap: 1.05mm; }
li { display: grid; grid-template-columns: 2.6mm 1fr auto; column-gap: 1.2mm; align-items: start; }
li .box { width: 2.4mm; height: 2.4mm; border: 0.25mm solid #9aa0ab; border-radius: .5mm; margin-top: .25mm; }
li .n { font-weight: 600; }
li .s { font-weight: 700; white-space: nowrap; }
li .c { grid-column: 2 / 4; color: var(--muted); font-size: 6.8pt; }
.linie { margin-top: 2mm; display: flex; flex-direction: column; gap: 4.2mm; }
.linie i { display: block; border-bottom: 0.25mm dotted #b5bac4; }
.stopka { display: flex; justify-content: space-between; align-items: center; gap: 1mm; padding: 1.1mm 1.3mm 1.3mm;
  border-top: 0.25mm dashed var(--line); font-size: 6.4pt; color: var(--muted); white-space: nowrap; }
.stopka em { display: inline-block; width: 3mm; height: 3.6mm; border-bottom: 0.3mm solid #8a909c; vertical-align: bottom; margin: 0 .3mm; }
.stopka em.sq { width: 3.2mm; height: 3.2mm; border: 0.3mm solid #8a909c; border-radius: .6mm; }
.stopka .ok { font-weight: 700; }
.bjj .glowa { background: var(--bjj); } .bjj { background: var(--bjj-bg); border-color: #c9d6f0; }
.a .glowa { background: var(--a); }     .a { border-color: #f0cdbd; }
.b .glowa { background: var(--b); }     .b { border-color: #bfe3d7; }
.mob .glowa { background: var(--mob); } .mob { background: var(--mob-bg); border-color: #dccff0; }
.off .glowa { background: var(--off); } .off { background: var(--off-bg); }
footer { display: grid; grid-template-columns: 1.05fr 1.25fr 1.6fr; gap: 3mm; border-top: 0.3mm solid var(--line); padding-top: 2mm; font-size: 6.9pt; }
footer h3 { font-size: 7.2pt; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 1mm; }
.leg { display: flex; flex-wrap: wrap; gap: 1mm 2.5mm; }
.leg span { display: inline-flex; align-items: center; gap: 1mm; }
.leg i { width: 3mm; height: 3mm; border-radius: .7mm; display: inline-block; }
.rir { display: flex; gap: 1mm; margin-top: 1mm; }
.rir div { flex: 1; text-align: center; border-radius: .8mm; padding: .6mm 0; font-weight: 700; color: #fff; }
.rir div small { display: block; font-weight: 400; font-size: 5.8pt; }
footer ul { gap: .5mm; }
footer li { display: block; padding-left: 2.4mm; position: relative; }
footer li::before { content: '•'; position: absolute; left: 0; color: var(--muted); }
</style></head><body>
<header>
  <h1>${esc(dane.tytul)}<span>${esc(dane.okres)}</span></h1>
  <div class="uklad">${esc(dane.uklad)}</div>
</header>
${tygodnie.map((dni, i) => {
  const t = (dane.tygodnie || [])[i] || { nazwa: `Tydzień ${i + 1}` };
  return `<section class="tydzien">
  <div class="etyk">${esc(t.nazwa)}${t.zasada ? ` <small>${esc(t.zasada)}</small>` : ''}</div>
  ${dni.map(kratka).join('')}
</section>`;
}).join('')}
<footer>
  <div>
    <h3>Legenda</h3>
    <div class="leg">
      <span><i style="background:var(--bjj)"></i>BJJ</span>
      <span><i style="background:var(--a)"></i>Siłownia A</span>
      <span><i style="background:var(--b)"></i>Siłownia B</span>
      <span><i style="background:var(--mob)"></i>Mobility</span>
      <span><i style="background:var(--off)"></i>Wolne</span>
    </div>
    <p style="margin-top:1.4mm;color:var(--muted)">${(dane.tygodnie || []).map((t) => `<b>${esc(t.nazwa)}:</b> ${esc(t.zasada)}, ${esc(t.opis)}`).join('<br>')}</p>
  </div>
  <div>
    <h3>RIR: ile powtórzeń zostało w zapasie</h3>
    <div class="rir">
      <div style="background:#1f8a70">4<small>lekko</small></div>
      <div style="background:#5a9e4b">3<small>pewnie</small></div>
      <div style="background:#c99a1e">2<small>ciężko</small></div>
      <div style="background:#c2562b">1<small>na granicy</small></div>
      <div style="background:#9b2c2c">0<small>nie robimy</small></div>
    </div>
    <p style="margin-top:1.2mm;color:var(--muted)">Hantle: kg na jeden hantel. Trap-bar: talerze na stronę. <b>E</b> = energia przed (1–10), <b>Z</b> = zmęczenie po (1–10), ✓ = zrobione.</p>
  </div>
  <div>
    <h3>Zasady</h3>
    <ul>${(dane.zasady || []).map((z) => `<li>${esc(z)}</li>`).join('')}
      ${dane.rozgrzewka ? `<li><b>Rozgrzewka:</b> ${esc(dane.rozgrzewka)}</li>` : ''}</ul>
  </div>
</footer>
</body></html>`;

(async () => {
  const baza = wejscie.replace(/\.json$/, '');
  fs.writeFileSync(baza + '.html', html);
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.pdf({ path: baza + '.pdf', format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
  if (process.argv.includes('--png')) {
    await page.setViewportSize({ width: 1123, height: 794 });
    await page.screenshot({ path: baza + '.png', fullPage: false });
  }
  await browser.close();
  console.log('Gotowe: ' + path.resolve(baza + '.pdf'));
})();
