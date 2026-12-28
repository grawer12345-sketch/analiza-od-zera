// Nawigacja, wyświetlanie lekcji, zadania, powtórki, egzamin i zapis postępów.
const KURS = window.KURS = { l: {}, add(id, o) { this.l[id] = o; } };
const SPIS = [
  ['m0', 'Od zera', 'Fundamenty ze szkoły, bez których reszta się sypie. Umiesz? Zrób po trzy zadania i leć dalej.', [['rachunki', 'Ułamki, potęgi, pierwiastki'], ['rownania', 'Równania i nierówności'], ['funkcje', 'Funkcje i logarytmy'], ['trygonometria', 'Trygonometria i arcus']]],
  ['m1', 'Granice', 'Co się dzieje, gdy podchodzimy dowolnie blisko. Punkty 1–4 z karty przedmiotu.', [['liczby', 'Liczby rzeczywiste i kresy'], ['ciagi', 'Ciągi i ich granice'], ['liczbae', 'Ciągi monotoniczne i liczba e'], ['granice', 'Granice funkcji i ciągłość']]],
  ['m2', 'Pochodne', 'Prędkość zmiany i wszystko, co z niej wynika. Punkty 5–10.', [['pochodne', 'Pochodna i różniczka'], ['twierdzenia', 'Rolle, Lagrange, Taylor'], ['hospital', 'Reguła de l’Hospitala'], ['ekstrema', 'Monotoniczność i ekstrema'], ['wypuklosc', 'Wypukłość i przegięcie'], ['asymptoty', 'Asymptoty i przebieg zmienności']]],
  ['m3', 'Całki', 'Pochodna puszczona wstecz. Punkty 11–13.', [['pierwotna', 'Funkcja pierwotna'], ['metody', 'Podstawienie i części'], ['wymierne', 'Wymierne, niewymierne, trygonometryczne']]],
  ['m4', 'Wiele zmiennych', 'Z linii robi się teren. Punkty 14–15.', [['wielezm', 'Pochodne cząstkowe'], ['ekstrema2', 'Ekstrema dwóch zmiennych']]],
  ['m5', 'Równania różniczkowe', 'Niewiadomą jest cała funkcja. Punkty 16–17.', [['rr1', 'Równania pierwszego rzędu'], ['rrn', 'Stałe współczynniki i drgania']]]
];
const LISTA = SPIS.flatMap(m => m[3].map(l => ({ id: l[0], t: l[1], m: m[0], mt: m[1] })));
const NR = Object.fromEntries(LISTA.map((l, i) => [l.id, i + 1]));
const ILE = { rachunki: 11, rownania: 11, funkcje: 12, trygonometria: 11, liczby: 9, ciagi: 12, liczbae: 11, granice: 14, pochodne: 14, twierdzenia: 11, hospital: 12, ekstrema: 11, wypuklosc: 9, asymptoty: 10, pierwotna: 12, metody: 13, wymierne: 14, wielezm: 13, ekstrema2: 11, rr1: 12, rrn: 13 };
const POZ = ['', 'rozgrzewka', 'poziom kolokwium', 'poziom egzaminu', 'dla matematyka'];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const w = $('#w'), start = $('#start');
const odm = (n, a, b, c) => n === 1 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;

/* ---------- zapis postępów: przeglądarka, a na claude.ai także konto ---------- */
const DZIEN = 864e5, KL = 'analiza1';
let S = { z: {}, t: {}, termin: '', terminT: 0, ost: '', ostT: 0 };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KL) || '{}') }; } catch { }
let chmura = null, tz = 0, gotowa = false;
// z: { idZadania: [umie 1|0, pudełko, termin powtórki, czas zapisu] }, t: { typTreningu: [dobrze, wszystkie] }
const scal = (a, b) => {
  const o = { ...a, z: { ...a.z }, t: { ...a.t } };
  for (const k in b.z || {}) if (!o.z[k] || b.z[k][3] > o.z[k][3]) o.z[k] = b.z[k];
  for (const k in b.t || {}) if (!o.t[k] || b.t[k][1] > o.t[k][1]) o.t[k] = b.t[k];
  if ((b.terminT || 0) > (o.terminT || 0)) { o.termin = b.termin; o.terminT = b.terminT; }
  if ((b.ostT || 0) > (o.ostT || 0)) { o.ost = b.ost; o.ostT = b.ostT; }
  return o;
};
const lokalnie = () => { try { localStorage.setItem(KL, JSON.stringify(S)); } catch { } };
const wyslij = async () => { tz = 0; if (!chmura || !gotowa) return; try { const s = await chmura.get(); if (s.exists) S = scal(S, JSON.parse(s.data().s || '{}')); await chmura.set({ s: JSON.stringify(S) }); lokalnie(); } catch { } };
const zapisz = () => { lokalnie(); licznik(); if (chmura && !tz) tz = setTimeout(wyslij, 2500); };
(async () => {
  try {
    if (!window.claude?.use) return; const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return; chmura = db.doc('data/users/' + id + '/postep');
    const s = await chmura.get(); if (s.exists) S = scal(S, JSON.parse(s.data().s || '{}')); gotowa = true; lokalnie(); licznik(); if (!start.hidden) dom(); if (Object.keys(S.z).length) tz = setTimeout(wyslij, 1500);
  } catch { chmura = null; }
})();
const umie = id => { let n = 0; for (let i = 0; i < ILE[id]; i++) if (S.z[id + '-' + i]?.[0]) n++; return n; };
const dzis = () => { const d = new Date(); d.setHours(23, 59, 59, 0); return +d; };
const doPowt = () => Object.entries(S.z).filter(([k, v]) => v[2] && v[2] <= dzis() && k.split('-')[0] in NR).sort((a, b) => a[1][2] - b[1][2]).map(e => e[0]);
const licznik = () => { const n = doPowt().length, e = $('#ile'); e.hidden = !n; e.textContent = n; };
const ocen = (id, ok) => { const p = S.z[id] || [0, 0, 0, 0], b = ok ? Math.min(5, p[1] + 1) : 0; S.z[id] = [ok ? 1 : 0, b, Date.now() + (ok ? [0, 3, 7, 16, 35, 90][b] : 1) * DZIEN, Date.now()]; zapisz(); };

/* ---------- zapis lekcji na HTML ---------- */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pam = new Map();
const tx = (s, d) => { const k = (d ? 'd' : 'i') + s; let h = pam.get(k); if (h === undefined) { try { h = katex.renderToString(s, { displayMode: !!d, throwOnError: false, strict: false }); } catch { h = `<code>${esc(s)}</code>`; } pam.set(k, h); } return h; };
// kilka wzorów w jednym rzędzie (rozdzielonych \\qquad) zawija się na wąskim ekranie
const rzad = a => { const p = a.split('\\qquad'), ok = p.length > 1 && p.every(q => q.trim() && (q.match(/(?<!\\)\{/g) || []).length === (q.match(/(?<!\\)\}/g) || []).length); return ok ? `<span class="rz">${p.map(q => tx(q.trim().replace(/,$/, ''), 1)).join('')}</span>` : tx(a, 1); };
const inl = s => { const m = []; s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, a) => { m.push(rzad(a)); return `\u0001${m.length - 1}\u0002`; }).replace(/\$([^$]+)\$/g, (_, a) => { m.push(tx(a)); return `\u0001${m.length - 1}\u0002`; }); return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\*([^*\n]+?)\*/g, '<i>$1</i>').replace(/\u0001(\d+)\u0002/g, (_, i) => m[i]); };
// długi wzór w środku zdania dostaje własny, przewijany wiersz (telefon)
const dopasuj = r => { if (innerWidth > 800) return; const q = $$('.katex', r).filter(k => !k.closest('.katex-display,table')), z = q.map(k => { const m = k.closest('p,li,h2,h3,button,div').clientWidth; return m && $$('.katex-html>.base', k).some(b => b.offsetWidth > m); }); q.forEach((k, i) => z[i] && k.classList.add('dl')); };
const RODZ = { def: 'Definicja', tw: 'Twierdzenie', prz: 'Przykład', uwaga: 'Pułapka', int: 'Intuicja', dow: 'Dowód' };
function html(src) {
  const L = src.trim().split('\n'); let o = '', i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('## ')) { o += `<h2>${inl(l.slice(3))}</h2>`; i++; continue; }
    if (l.startsWith('%% ')) { o += `<figure data-f="${l.slice(3).trim()}"></figure>`; i++; continue; }
    if (l.startsWith(':: ')) {
      const [r, t] = l.slice(3).split(' | '), b = []; i++; while (i < L.length && L[i].trim() !== '::') b.push(L[i++]); i++;
      const k = r.trim(), n = `<span>${RODZ[k]}</span>${inl(t || '')}`, s = html(b.join('\n'));
      o += k === 'dow' ? `<details class="b dow"><summary>${n}</summary><div>${s}</div></details>` : `<section class="b ${k}"><h3>${n}</h3>${s}</section>`; continue;
    }
    if (/^- /.test(l) || /^\d+\. /.test(l)) { const u = /^- /.test(l), q = []; while (i < L.length && (u ? /^- / : /^\d+\. /).test(L[i])) q.push(L[i++].replace(/^(- |\d+\. )/, '')); o += (u ? '<ul>' : '<ol>') + q.map(x => `<li>${inl(x)}</li>`).join('') + (u ? '</ul>' : '</ol>'); continue; }
    if (l.startsWith('|')) { const q = []; while (i < L.length && L[i].startsWith('|')) q.push(L[i++].replace(/^\||\|\s*$/g, '').split(' | ')); o += `<div class="scroll"><table>${q.map((r, j) => `<tr>${r.map(c => j ? `<td>${inl(c.trim())}</td>` : `<th>${inl(c.trim())}</th>`).join('')}</tr>`).join('')}</table></div>`; continue; }
    const p = []; while (i < L.length && L[i].trim() && !/^(## |%% |:: |- |\d+\. |\|)/.test(L[i])) p.push(L[i++]); o += `<p>${inl(p.join('\n'))}</p>`;
  }
  return o;
}
const zadania = {};
function rozbij(id) {
  if (zadania[id]) return zadania[id]; const out = [];
  for (const l of KURS.l[id].z.trim().split('\n')) {
    if (l.startsWith('# ')) { const [p, s] = l.slice(2).split('|').map(q => q.trim()); out.push({ id: id + '-' + out.length, l: id, p: +p, s: s || '', t: '', h: '', w: '', k: [], c: 't' }); continue; }
    const z = out[out.length - 1]; if (!z) continue;
    if (l.startsWith('? ')) { z.h = l.slice(2); z.c = 'h'; } else if (l.startsWith('= ')) { z.w = l.slice(2); z.c = 'w'; } else if (l.startsWith('> ')) { z.k.push(l.slice(2)); z.c = 'k'; } else if (z.c === 'k') z.k[z.k.length - 1] += '\n' + l; else z[z.c] += (z[z.c] ? '\n' : '') + l;
  }
  return zadania[id] = out;
}
const quizy = id => KURS.l[id].q.trim().split('\n# ').map(b => { const L = b.replace(/^# /, '').split('\n'); return { t: L[0], o: L.slice(1).filter(l => /^[+-] /.test(l)).map(l => ({ ok: l[0] === '+', t: l.slice(2) })), w: (L.find(l => l.startsWith('> ')) || '').slice(2) }; });

/* ---------- doładowywanie modułów ---------- */
const lad = {};
const plik = f => lad[f] = lad[f] || new Promise((ok, zle) => { const s = document.createElement('script'); s.src = f + '.js'; s.onload = ok; s.onerror = () => { delete lad[f]; zle(Error('Nie udało się wczytać lekcji. Sprawdź internet i spróbuj ponownie.')); }; document.head.append(s); });
const mod = id => plik(LISTA[NR[id] - 1].m);
const wszystkie = () => Promise.all(SPIS.map(m => plik(m[0])));

/* ---------- karta zadania ---------- */
const POLE = { n: 'Wpisz liczbę, np. 3/2, e^2, sqrt(3)', f: 'Wpisz wzór, np. 2x*cos(x^2)', i: 'Wpisz funkcję pierwotną', z: 'Oddziel średnikiem, np. 1; 3', p: 'Oddziel średnikiem, np. 1; 3' };
let nrPola = 0;
function karta(z, nr, op = {}) {
  const el = document.createElement('article'); el.className = 'zad'; el.id = 'z-' + z.id; const st = () => S.z[z.id] ? (S.z[z.id][0] ? 'umiem' : 'do powtórki') : '';
  el.innerHTML = `<header><b>${nr}</b><span>${POZ[z.p]}${op.skad ? ', ' + op.skad : ''}</span><i>${st()}</i></header><div class="tx">${html(z.t)}</div>`;
  let ile = 0; const od = document.createElement('div'); od.hidden = true;
  const pr = document.createElement('div'); pr.className = 'pr';
  const btn = (t, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (c) b.className = c; b.onclick = () => f(b); return b; };
  if (z.s && !op.egz) el.append(pole(z.s, () => { ocen(z.id, 1); $('header i', el).textContent = 'umiem'; }));
  const krok = () => { if (!ile) { od.hidden = false; od.innerHTML = '<ol class="kr"></ol>'; } const u = $('.kr', od); if (ile < z.k.length) { const li = document.createElement('li'); li.innerHTML = html(z.k[ile++].replace(/\$\$|\$([^$]+)\$/g, (m, a) => a ? '$\\displaystyle ' + a + '$' : m)); u.append(li); dopasuj(li); } if (ile >= z.k.length && !$('.od', od)) { const d = document.createElement('div'); d.className = 'od tx'; d.innerHTML = `<p><b>Wynik:</b> ${inl(z.w)}</p>`; od.append(d); dopasuj(d); bk.hidden = bc.hidden = true; um.hidden = pw.hidden = !!op.egz; } else bk.textContent = 'Następny krok'; };
  const bk = btn('Pokaż pierwszy krok', krok), bc = btn('Całe rozwiązanie', () => { while (!bc.hidden) krok(); });
  const um = btn('Umiem to', () => { ocen(z.id, 1); $('header i', el).textContent = 'umiem'; op.po?.(el); }, 'main'), pw = btn('Do powtórki', () => { ocen(z.id, 0); $('header i', el).textContent = 'do powtórki'; op.po?.(el); }); um.hidden = pw.hidden = true;
  if (z.h && !op.egz) pr.append(btn('Podpowiedź', b => { const d = document.createElement('div'); d.className = 'od tx'; d.innerHTML = `<p>${inl(z.h)}</p>`; pr.after(d); dopasuj(d); b.remove(); }));
  pr.append(bk, bc); el.append(pr, od); const p2 = document.createElement('div'); p2.className = 'pr'; p2.append(um, pw); el.append(p2);
  el.pokaz = () => { while (!bc.hidden) krok(); }; if (op.egz) pr.hidden = true;
  return el;
}
function pole(spec, dobrze, zle) {
  const f = document.createElement('form'), id = 'odp' + ++nrPola; f.className = 'spr';
  f.innerHTML = `<input id="${id}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${POLE[spec[0]]}" aria-label="Twoja odpowiedź"><button class="main">Sprawdź</button><output aria-live="polite"></output>`;
  const i = $('input', f), o = $('output', f); let zr = false;
  i.oninput = () => { if (zr) return; const v = i.value.trim(); if (!v || spec[0] === 'z' || spec[0] === 'p' || /oo|∞/.test(v)) { o.textContent = ''; return; } try { o.innerHTML = 'Czytam to jako ' + tx(LICZ.tex(LICZ.parsuj(v.replace(/^\s*(y|f\(x\)|x)\s*=\s*/i, '').replace(/\+\s*c\s*$/i, '')))); } catch { o.textContent = ''; } };
  f.onsubmit = e => { e.preventDefault(); if (zr) return; try { if (LICZ.sprawdz(spec, i.value)) { zr = true; i.readOnly = true; o.innerHTML = '<span class="tak">Dobrze!</span>'; dobrze?.(); } else { o.innerHTML = '<span class="nie">Jeszcze nie.</span> Sprawdź znaki i spróbuj ponownie.'; zle?.(); } } catch (x) { o.textContent = x.message + '.'; } };
  return f;
}
const POMOC = `<details class="b"><summary>Jak wpisywać odpowiedzi</summary><div><p>Potęga: <b>x^2</b>, <b>e^(3x)</b>. Ułamek: <b>(x+1)/(x-2)</b>. Pierwiastek: <b>sqrt(x)</b>, trzeciego stopnia: <b>x^(1/3)</b>.</p><p>Funkcje: <b>sin(x)</b>, <b>tg(x)</b>, <b>arctg(x)</b>, <b>ln(x)</b>. Liczba pi to <b>pi</b>, nieskończoność to <b>oo</b>, moduł to <b>|x|</b>.</p><p>Pod polem widać, jak program odczytał Twój wpis. Stałej C przy całkach nie musisz pisać.</p></div></details>`;
const naglowek = (t, p) => `<div id="gl"><div class="wrap"><h1>${t}</h1>${p ? `<p>${inl(p)}</p>` : ''}</div></div>`;

/* ---------- widoki ---------- */
function dom() {
  let raz = 0, mam = 0;
  $('#mody').innerHTML = SPIS.map(([, t, o, l]) => `<section class="mod"><div><h2>${t}</h2><p>${o}</p></div><ol class="lek">${l.map(([id, n]) => { const u = umie(id), a = ILE[id]; raz += a; mam += u; return `<li><a href="#${id}"${u === a ? ' class="full"' : ''}><em>${NR[id]}</em><span>${n}</span><small>${u ? u + ' z ' + a : a + ' zadań'}<div class="pas"><i style="width:${u / a * 100}%"></i></div></small></a></li>`; }).join('')}</ol></section>`).join('');
  $('#proc').textContent = `${mam} z ${raz} zadań`; $('#procP').style.width = mam / raz * 100 + '%';
  $('#procT').textContent = mam ? 'Tyle masz oznaczone jako „umiem”.' : 'Postęp zapisuje się sam. Zadanie zalicza dobra odpowiedź albo przycisk „Umiem to”.';
  const n = LISTA.find(l => l.id === S.ost); $('#dalej').href = '#' + (n ? n.id : 'rachunki'); $('#dalej').textContent = n ? `Wróć do lekcji ${NR[n.id]}: ${n.t}` : 'Zacznij od lekcji 1';
  $('#termin').value = S.termin || ''; tempo();
}
function tempo() {
  const e = $('#tempo'); if (!S.termin) { e.textContent = 'Wpisz datę, a policzę tempo.'; return; }
  const [y, m, d] = S.termin.split('-').map(Number), t = new Date(); t.setHours(0, 0, 0, 0); const dni = Math.round((new Date(y, m - 1, d) - t) / DZIEN), zost = LISTA.filter(l => umie(l.id) < ILE[l.id] * .6).length;
  if (dni < 0) e.textContent = 'Ten termin już minął.'; else if (!dni) e.textContent = 'To dzisiaj. Przejrzyj wzory i powodzenia!'; else if (!zost) e.textContent = `Zostało ${dni} ${odm(dni, 'dzień', 'dni', 'dni')}, a materiał masz przerobiony. Rób próbne egzaminy.`;
  else { const nauka = Math.max(1, Math.floor(dni * .8)), r = zost / nauka; e.textContent = `Zostało ${dni} ${odm(dni, 'dzień', 'dni', 'dni')} i ${zost} ${odm(zost, 'lekcja', 'lekcje', 'lekcji')}. ${r > 1 ? `Rób średnio ${r.toFixed(1).replace('.', ',')} lekcji dziennie` : `Jedna lekcja co ${Math.floor(1 / r) === 1 ? 'dzień' : Math.floor(1 / r) + ' dni'}`}, a ostatnie ${Math.max(1, dni - nauka)} ${odm(Math.max(1, dni - nauka), 'dzień', 'dni', 'dni')} zostaw na egzaminy próbne.`; }
}
$('#termin').onchange = e => { S.termin = e.target.value; S.terminT = Date.now(); zapisz(); tempo(); };

async function lekcja(id, ja) {
  await mod(id); if (ja !== bieg) return; const L = KURS.l[id], i = NR[id] - 1, inf = LISTA[i];
  w.innerHTML = naglowek(`${NR[id]}. ${inf.t}`, L.cel) + `<div class="wrap" id="tr"><div><div class="tx" id="teo">${html(L.t)}</div><h2 id="spr" style="margin-top:44px">Sprawdź, czy rozumiesz</h2><div id="qz" style="margin-top:12px"></div><h2 id="zad" style="margin:44px 0 6px">Zadania</h2><p style="color:var(--mut)">Najpierw spróbuj na kartce. Potem wpisz wynik albo odkrywaj rozwiązanie po jednym kroku.</p>${POMOC}<div id="lz"></div><div class="nav2"></div></div><aside id="bok"><h3>W tej lekcji</h3></aside></div>`;
  $$('#teo h2').forEach((h, n) => h.id = 'c' + n);
  $$('#teo h2, #spr, #zad').forEach(h => { const a = document.createElement('a'); a.href = '#' + id; a.innerHTML = h.innerHTML; a.onclick = e => { e.preventDefault(); h.scrollIntoView(); }; $('#bok').append(a); });
  quizy(id).forEach(q => { const d = document.createElement('div'); d.className = 'qz'; d.innerHTML = `<p>${inl(q.t)}</p>`; q.o.forEach(o => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>${inl(o.t)}</span>`; b.onclick = () => { if (d.dataset.k) return; if (o.ok) { b.className = 't'; d.dataset.k = 1; const p = document.createElement('div'); p.innerHTML = '<span class="tak">Dobrze.</span> ' + inl(q.w); d.append(p); } else { b.className = 'n'; b.disabled = true; } }; d.append(b); }); $('#qz').append(d); });
  const lz = $('#lz'); rozbij(id).forEach((z, n) => lz.append(karta(z, n + 1))); dopasuj(w);
  const p = LISTA[i - 1], n = LISTA[i + 1]; $('.nav2').innerHTML = (n ? `<a class="btn main" href="#${n.id}">Dalej: ${n.t}</a>` : '<a class="btn main" href="#egzamin">Czas na próbny egzamin</a>') + (p ? `<a class="btn" href="#${p.id}">Wróć: ${p.t}</a>` : '') + '<a class="btn" href="#kurs">Spis lekcji</a>';
  WYKRESY.szukaj(w); S.ost = id; S.ostT = Date.now(); zapisz(); if (n && n.m !== inf.m) setTimeout(() => plik(n.m).catch(() => { }), 1500);
}

let trTyp = 'mix', seria = 0;
function trening() {
  const g = TRENING.G, typy = Object.entries(g);
  w.innerHTML = naglowek('Trening bez końca', 'Zadania losują się bez przerwy, a odpowiedź sprawdza się sama. Wynik możesz zapisać w dowolnej równoważnej postaci.') + `<div class="wrap" id="tr"><div><div class="typy" role="group" aria-label="Rodzaj zadań"><button type="button" data-t="mix">Wszystko naraz</button>${typy.map(([k, v]) => `<button type="button" data-t="${k}">${v[0]}</button>`).join('')}</div><div id="tz"></div><div style="margin-top:28px">${POMOC}</div></div><aside id="bok"><h3>Twoja skuteczność</h3><div id="sk"></div></aside></div>`;
  const skut = () => { const l = typy.filter(([k]) => S.t[k]).map(([k, v]) => `<p style="margin:0;display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--line)"><span>${v[0]}</span><b>${S.t[k][0]}/${S.t[k][1]}</b></p>`); $('#sk').innerHTML = l.join('') || '<p>Tu pojawi się, które typy zadań już umiesz, a które trzeba docisnąć.</p>'; }; skut();
  const nast = () => {
    const id = trTyp === 'mix' ? typy[Math.floor(Math.random() * typy.length)][0] : trTyp, z = TRENING.nowe(id), b = $('#tz'); let raz = false;
    $$('.typy button').forEach(q => q.setAttribute('aria-pressed', q.dataset.t === trTyp));
    b.innerHTML = `<p style="display:flex;justify-content:space-between;gap:12px;margin:0 0 8px"><b>${g[id][0]}</b><span>Seria: <b id="ser">${seria}</b></span></p><p>${z.o}</p><div class="b prz tz tx"><p>${tx(z.t, 1)}</p></div>`;
    const licz = ok => { if (raz) return; raz = true; const t = S.t[id] || [0, 0]; S.t[id] = [t[0] + (ok ? 1 : 0), t[1] + 1]; seria = ok ? seria + 1 : 0; $('#ser').textContent = seria; zapisz(); skut(); };
    const od = document.createElement('div'), pokaz = () => { od.className = 'od tx'; od.innerHTML = `<p>${z.k.map(inl).join('</p><p>')}</p><p><b>Wynik:</b> ${tx(z.w)}</p>`; };
    const f = pole(z.s, () => { licz(true); pokaz(); nx.className = 'main'; nx.focus(); }, () => { licz(false); }); b.append(f);
    const pr = document.createElement('div'); pr.className = 'pr'; const nx = document.createElement('button'), rz = document.createElement('button'); nx.type = rz.type = 'button'; nx.textContent = 'Następne zadanie'; rz.textContent = 'Pokaż rozwiązanie'; nx.onclick = nast; rz.onclick = () => { licz(false); pokaz(); }; pr.append(rz, nx); pr.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:12px'; b.append(pr, od);
    if (matchMedia('(hover:hover)').matches) $('input', f).focus({ preventScroll: true });
  };
  $('.typy').onclick = e => { const t = e.target.closest('button'); if (t) { trTyp = t.dataset.t; seria = 0; nast(); } }; nast();
}

async function powtorki(ja) {
  await wszystkie(); if (ja !== bieg) return; const l = doPowt();
  w.innerHTML = naglowek('Powtórki', 'Zadanie wraca po 3, 7, 16, 35 i 90 dniach, a źle zrobione już następnego dnia. Tak wiedza zostaje do egzaminu, a nie do końca tygodnia.') + `<div class="wrap" id="tr"><div><div id="lz"></div></div><aside id="bok"><h3>Na dziś</h3><p class="wyn">${l.length}</p></aside></div>`;
  const b = $('#lz'); if (!l.length) { const nx = Object.values(S.z).map(v => v[2]).filter(v => v > dzis()).sort((a, c) => a - c)[0]; b.innerHTML = `<h2>${nx ? 'Na dziś czysto' : 'Jeszcze nic tu nie ma'}</h2><p style="margin-top:12px">${nx ? 'Następna powtórka: ' + new Date(nx).toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }) + '.' : 'Rozwiąż zadania w dowolnej lekcji i oznacz je przyciskiem „Umiem to” albo „Do powtórki”. Wrócą tutaj w odpowiednim dniu.'}</p><div class="nav2"><a class="btn main" href="#kurs">Spis lekcji</a><a class="btn" href="#trening">Losowe zadania</a></div>`; return; }
  l.slice(0, 20).forEach((k, n) => { const [id, i] = k.split('-'), z = rozbij(id)[i]; if (z) b.append(karta(z, n + 1, { skad: LISTA[NR[id] - 1].t, po: el => { el.style.opacity = .45; $('.wyn').textContent = doPowt().length; } })); }); dopasuj(b);
}

let egz = null, zeg = 0;
const GRUPY = [['ciagi', 'liczbae', 'granice'], ['pochodne', 'twierdzenia', 'hospital'], ['ekstrema', 'wypuklosc', 'asymptoty'], ['pierwotna', 'metody', 'wymierne'], ['wielezm', 'ekstrema2'], ['rr1', 'rrn']];
async function egzamin(ja) {
  await wszystkie(); if (ja !== bieg) return; clearInterval(zeg);
  if (!egz) {
    w.innerHTML = naglowek('Próbny egzamin', 'Sześć zadań, po jednym z każdego działu, 90 minut. Rozwiązujesz na kartce, a na końcu oceniasz się według rozwiązań.') + `<div class="wrap" id="tr"><div class="tx"><h2>Zasady</h2><ul><li>Każde zadanie jest warte 5 punktów, razem 30.</li><li>Zegar ruszy po kliknięciu. Możesz oddać wcześniej.</li><li>Rozwiązania odkryją się dopiero po oddaniu.</li><li>To układ do ćwiczeń. Prawdziwy egzamin może mieć inną liczbę zadań, czas i próg, więc zapytaj prowadzącego.</li></ul><div class="nav2"><button class="main" id="go" type="button">Losuj zadania i start</button></div></div></div>`;
    $('#go').onclick = () => { egz = { z: GRUPY.map(g => { const p = g.flatMap(id => rozbij(id).filter(z => z.p === 2 || z.p === 3)); return p[Math.floor(Math.random() * p.length)].id; }), kon: Date.now() + 90 * 6e4, od: 0, pkt: {} }; start0(); }; return;
  }
  start0();
  function start0() {
    w.innerHTML = naglowek('Próbny egzamin') + `<div class="wrap" id="tr"><div><div id="zegar"><span id="ty"></span><button type="button" id="oddaj" style="background:#131c45;color:#fff"></button></div><div id="lz"></div></div></div>`; scrollTo(0, 0);
    const b = $('#lz'), od = $('#oddaj'), k = egz.z.map((x, n) => { const [id, i] = x.split('-'), e = karta(rozbij(id)[i], n + 1, { egz: 1, skad: LISTA[NR[id] - 1].t }); b.append(e); return e; }); dopasuj(b);
    const suma = () => { const p = Object.values(egz.pkt), s = p.reduce((a, c) => a + c, 0); $('#ty').textContent = p.length < 6 ? `Oceń zadania: ${s} pkt` : `Wynik: ${s} z 30 (${Math.round(s / .3)}%)`; };
    const oceny = () => { clearInterval(zeg); od.textContent = 'Nowy egzamin'; od.onclick = () => { egz = null; egzamin(bieg); scrollTo(0, 0); }; k.forEach((e, n) => { e.pokaz(); const p = document.createElement('div'); p.className = 'pkt'; p.innerHTML = '<span>Ile punktów?</span>' + [0, 1, 2, 3, 4, 5].map(q => `<button type="button" aria-pressed="${egz.pkt[n] === q}">${q}</button>`).join(''); p.onclick = x => { const t = x.target.closest('button'); if (!t) return; egz.pkt[n] = +t.textContent; $$('button', p).forEach(y => y.setAttribute('aria-pressed', y === t)); ocen(egz.z[n], egz.pkt[n] >= 4); suma(); }; e.append(p); }); suma(); };
    if (egz.od) return oceny(); od.textContent = 'Oddaję'; od.onclick = () => { egz.od = 1; oceny(); scrollTo(0, 0); };
    const tyk = () => { const s = Math.max(0, Math.round((egz.kon - Date.now()) / 1000)), t = $('#ty'); if (!t) return clearInterval(zeg); t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) { egz.od = 1; oceny(); } }; tyk(); zeg = setInterval(tyk, 1000);
  }
}
async function wzory(ja) { await plik('wzory'); if (ja !== bieg) return; w.innerHTML = naglowek('Wzory', 'Wszystko, co trzeba mieć w głowie na egzaminie, na jednej stronie.') + `<div class="wrap" id="tr"><div class="tx">${html(KURS.l.wzory.t)}</div><aside id="bok"><h3>Działy</h3></aside></div>`; $$('.tx h2').forEach(h => { const a = document.createElement('a'); a.href = '#wzory'; a.textContent = h.textContent; a.onclick = e => { e.preventDefault(); h.scrollIntoView(); }; $('#bok').append(a); }); dopasuj(w); }

/* ---------- przełączanie widoków ---------- */
let bieg = 0;
async function idz() {
  const h = location.hash.slice(1) || 'kurs', ja = ++bieg; clearInterval(zeg); WYKRESY.czysc();
  $$('#top nav a').forEach(a => { const n = a.hash.slice(1); (n === h || n === 'kurs' && h in NR) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const d = !(h in NR) && !['trening', 'egzamin', 'powtorki', 'wzory'].includes(h); start.hidden = !d; w.hidden = d;
  document.title = h in NR ? LISTA[NR[h] - 1].t : 'Analiza I od zera'; scrollTo(0, 0);
  if (d) { w.innerHTML = ''; dom(); return; }
  try { await (h in NR ? lekcja(h, ja) : { trening, egzamin, powtorki, wzory }[h](ja)); if (ja === bieg) scrollTo(0, 0); }
  catch (e) { console.error(e); if (ja === bieg) { w.innerHTML = naglowek('Coś nie zadziałało') + `<div class="wrap" id="tr"><div><p id="blad"></p><button class="main" type="button" id="jeszcze">Spróbuj ponownie</button></div></div>`; $('#blad').textContent = e.message; $('#jeszcze').onclick = idz; } }
}
addEventListener('hashchange', idz);
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ egz, trTyp, seria }));
const ruszaj = d => { if (d) { egz = d.egz || null; trTyp = d.trTyp || 'mix'; seria = d.seria || 0; } licznik(); idz(); (window.requestIdleCallback || (f => setTimeout(f, 800)))(() => SPIS.reduce((p, m) => p.then(() => plik(m[0])), Promise.resolve()).catch(() => { })); };
hot?.ready ? hot.ready(ruszaj) : ruszaj(hot?.data);
