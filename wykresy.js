// Ruchome wykresy. Każda figura: zakres, suwaki, draw(p, v) rysuje i zwraca podpis.
const WYKRESY = (() => {
  const L = (x, n = 2) => { if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : 'brak'; const s = (Math.abs(x) < .5 * 10 ** -n ? 0 : x).toFixed(n); return (n ? s.replace(/\.?0+$/, '') : s).replace('.', ',').replace('-', '−'); };
  const kol = () => { const s = getComputedStyle(document.documentElement), d = document.createElement('i'); document.body.append(d); const g = n => { d.style.color = `var(--${n})`; return getComputedStyle(d).color; }; const k = { bg: g('bg'), ink: g('ink'), mut: g('mut'), a: g('link'), r: g('red'), ok: g('ok'), grid: g('grid'), line: g('line') }; d.style.color = 'light-dark(#c98a00,#ffe04a)'; k.y = getComputedStyle(d).color; d.remove(); return k; };

  function Plan(c, W, H, [a, b], [d, e], K, rowne) {
    if (rowne) { const w = (e - d) * W / H, m = (a + b) / 2; a = m - w / 2; b = m + w / 2; }
    const X = x => (x - a) / (b - a) * W, Y = y => H - (y - d) / (e - d) * H;
    const p = {
      c, W, H, K, a, b, d, e, X, Y, ix: q => a + q / W * (b - a), iy: q => d + (H - q) / H * (e - d),
      siatka(krok, opis = true) {
        c.fillStyle = K.bg; c.fillRect(0, 0, W, H);
        const st = r => { const q = 10 ** Math.floor(Math.log10(r)); return r / q > 5 ? q * 10 : r / q > 2 ? q * 5 : r / q > 1 ? q * 2 : q; };
        const sx = krok || st((b - a) / (W / 62)), sy = st((e - d) / (H / 46));
        c.lineWidth = 1; c.strokeStyle = K.grid; c.beginPath();
        for (let x = Math.ceil(a / sx) * sx; x <= b; x += sx) { c.moveTo(X(x), 0); c.lineTo(X(x), H); }
        for (let y = Math.ceil(d / sy) * sy; y <= e; y += sy) { c.moveTo(0, Y(y)); c.lineTo(W, Y(y)); }
        c.stroke(); c.strokeStyle = K.mut; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(W, Y(0)); c.moveTo(X(0), 0); c.lineTo(X(0), H); c.stroke();
        if (!opis) return;
        c.fillStyle = K.mut; c.font = '13px "Atkinson Hyperlegible Next",sans-serif'; c.textAlign = 'center';
        const y0 = Math.min(H - 6, Math.max(14, Y(0) + 15)), x0 = Math.min(W - 26, Math.max(4, X(0) + 5));
        for (let x = Math.ceil(a / sx) * sx; x <= b; x += sx) if (Math.abs(x) > sx / 9 && X(x) > 12 && X(x) < W - 12) c.fillText(L(x), X(x), y0);
        c.textAlign = 'left'; for (let y = Math.ceil(d / sy) * sy; y <= e; y += sy) if (Math.abs(y) > sy / 9 && Y(y) > 14 && Y(y) < H - 14) c.fillText(L(y), x0, Y(y) + 4);
      },
      f(g, k = K.a, w = 3, kr = [], od = a, kon = b) {
        c.strokeStyle = k; c.lineWidth = w; c.setLineDash(kr); c.lineJoin = 'round'; c.beginPath(); let on = false, py = 0;
        const s = (b - a) / W * 1.5;
        for (let x = od; x <= kon + s / 2; x += s) { const y = g(Math.min(x, kon)); if (!isFinite(y) || Math.abs(y) > 1e6) { on = false; continue; } const q = Y(y); if (on && Math.abs(q - py) > H * 1.5 && (py < 0) !== (q < 0)) on = false; on ? c.lineTo(X(x), q) : c.moveTo(X(x), q); on = true; py = q; }
        c.stroke(); c.setLineDash([]);
      },
      l(x1, y1, x2, y2, k = K.ink, w = 2, kr = []) { c.strokeStyle = k; c.lineWidth = w; c.setLineDash(kr); c.beginPath(); c.moveTo(X(x1), Y(y1)); c.lineTo(X(x2), Y(y2)); c.stroke(); c.setLineDash([]); },
      kr(x, y, k = K.r, r = 6, pusta) { c.beginPath(); c.arc(X(x), Y(y), r, 0, 7); c.fillStyle = pusta ? K.bg : k; c.fill(); if (pusta) { c.strokeStyle = k; c.lineWidth = 2.5; c.stroke(); } },
      t(s, x, y, k = K.ink, al = 'left', px = 0, py = 0) { c.font = '700 14px "Atkinson Hyperlegible Next",sans-serif'; c.textAlign = al; c.lineWidth = 4; c.strokeStyle = K.bg; const q = X(x) + px, z = Y(y) + py; c.strokeText(s, q, z); c.fillStyle = k; c.fillText(s, q, z); }
    };
    return p;
  }

  const fkt = {
    'x²': [x => x * x, x => 2 * x, x => 2], 'x³ − 3x': [x => x ** 3 - 3 * x, x => 3 * x * x - 3, x => 6 * x], 'sin x': [Math.sin, Math.cos, x => -Math.sin(x)],
    'eˣ': [Math.exp, Math.exp, Math.exp], 'ln x': [Math.log, x => x > 0 ? 1 / x : NaN, x => x > 0 ? -1 / x / x : NaN], '|x|': [Math.abs, x => x ? Math.sign(x) : NaN, () => 0], '√x': [Math.sqrt, x => .5 / Math.sqrt(x), x => -.25 * x ** -1.5], '1/x': [x => 1 / x, x => -1 / x / x, x => 2 / x ** 3]
  };
  const sil = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };

  const F = {
    przeksztalcenia: {
      x: [-6, 6], y: [-4, 5], w: { f: ['x²', '|x|', 'sin x', '√x', '1/x'] }, s: [['a', 'a', -3, 3, .1, 1], ['p', 'p', -4, 4, .5, 1], ['q', 'q', -3, 3, .5, 1]],
      draw(p, v) { p.siatka(); const g = fkt[v.f][0]; p.f(g, p.K.mut, 2, [6, 6]); p.f(x => v.a * g(x - v.p) + v.q); return `Niebieska: a·f(x − p) + q dla a = ${L(v.a)}, p = ${L(v.p)}, q = ${L(v.q)}. Przerywana: wyjściowa f(x) = ${v.f}. Parametr p przesuwa w prawo, q do góry. Parametr a rozciąga, a ujemny odbija.`; }
    },
    wykladnicza: {
      x: [-4, 6], y: [-3, 5], s: [['a', 'podstawa a', .3, 4, .05, 2]],
      draw(p, v) { p.siatka(); p.f(x => x, p.K.line, 2, [5, 5]); p.f(x => v.a ** x); if (Math.abs(v.a - 1) > .01) p.f(x => x > 0 ? Math.log(x) / Math.log(v.a) : NaN, p.K.r); p.t('aˣ', v.a > 1 ? 1 : -1, v.a > 1 ? v.a : 1 / v.a, p.K.a, 'left', 10); p.t('logₐ x', 4, v.a === 1 ? 0 : Math.log(4) / Math.log(v.a), p.K.r, 'left', 0, -10); return Math.abs(v.a - 1) < .01 ? 'Dla a = 1 funkcja wykładnicza jest stała i logarytm o tej podstawie nie istnieje.' : `Logarytm odwraca potęgowanie, więc wykresy są lustrzanymi odbiciami względem prostej y = x. ${v.a > 1 ? 'Podstawa większa od 1: obie rosną.' : 'Podstawa między 0 a 1: obie maleją.'}`; }
    },
    kolo: {
      x: [-1.5, 1.5], y: [-1.35, 1.35], rowne: 1, s: [['t', 'kąt', 0, 360, 1, 50, x => x + '°']],
      draw(p, v) {
        const t = v.t * Math.PI / 180, x = Math.cos(t), y = Math.sin(t), c = p.c; p.siatka(.5); c.strokeStyle = p.K.a; c.lineWidth = 3; c.beginPath(); c.arc(p.X(0), p.Y(0), p.X(1) - p.X(0), 0, 7); c.stroke();
        c.strokeStyle = p.K.y; c.lineWidth = 4; c.beginPath(); c.arc(p.X(0), p.Y(0), 26, 0, -t, true); c.stroke();
        p.l(0, 0, x, y, p.K.ink, 2.5); p.l(0, 0, x, 0, p.K.ok, 5); p.l(x, 0, x, y, p.K.r, 5); p.kr(x, y, p.K.ink); p.t('cos', x / 2, 0, p.K.ok, 'center', 0, y > 0 ? 20 : -10); p.t('sin', x, y / 2, p.K.r, x > 0 ? 'left' : 'right', x > 0 ? 9 : -9, 5);
        return `Kąt ${v.t}° = ${L(t)} rad. Punkt na okręgu ma współrzędne (cos, sin) = (${L(x, 3)}; ${L(y, 3)}). tg = sin/cos ${Math.abs(x) < 1e-9 ? 'nie istnieje' : '= ' + L(y / x, 3)}.`;
      }
    },
    ciag: {
      x: [0, 41], y: [-1.6, 3.2], w: { f: ['1 + (−1)ⁿ/n', '2n/(n+1)', 'sin(n)/n', '(−1)ⁿ', '√n / 2'] }, s: [['e', 'ε', .05, 1, .01, .3]],
      draw(p, v) {
        const d = { '1 + (−1)ⁿ/n': [n => 1 + (-1) ** n / n, 1], '2n/(n+1)': [n => 2 * n / (n + 1), 2], 'sin(n)/n': [n => Math.sin(n) / n, 0], '(−1)ⁿ': [n => (-1) ** n, 1], '√n / 2': [n => Math.sqrt(n) / 2, 2] }[v.f], [g, G] = d; p.siatka(5);
        p.c.fillStyle = p.K.y; p.c.globalAlpha = .28; p.c.fillRect(0, p.Y(G + v.e), p.W, p.Y(G - v.e) - p.Y(G + v.e)); p.c.globalAlpha = 1; p.l(0, G, 41, G, p.K.y, 2);
        let o = 0; for (let n = 1; n <= 40; n++) { const w = Math.abs(g(n) - G) < v.e; p.kr(n, g(n), w ? p.K.a : p.K.r, 4.5); }
        for (let n = 1; n <= 3000; n++) if (Math.abs(g(n) - G) >= v.e) o = n;
        return o > 2990 ? `Pas wokół ${L(G)} o szerokości ±${L(v.e)} nie zatrzymuje ciągu: czerwone punkty wracają w nieskończoność. Liczba ${L(G)} nie jest granicą.` : `Od n = ${o + 1} wszystkie wyrazy siedzą w pasie ±${L(v.e)} wokół ${L(G)}. Zmniejsz ε: pas się zwęzi, ale zawsze znajdzie się takie n. To znaczy „granica równa ${L(G)}”.`;
      }
    },
    liczbae: {
      x: [0, 62], y: [1.8, 3.2], s: [['n', 'n', 1, 60, 1, 8]],
      draw(p, v) { p.siatka(10); p.l(0, Math.E, 62, Math.E, p.K.y, 2.5, [8, 5]); for (let n = 1; n <= 60; n++) { p.c.globalAlpha = n <= v.n ? 1 : .18; p.kr(n, (1 + 1 / n) ** n, p.K.a, 4); p.kr(n, (1 + 1 / n) ** (n + 1), p.K.r, 4); } p.c.globalAlpha = 1; p.t('e ≈ 2,71828', 44, Math.E, p.K.ink, 'left', 0, -10); return `(1 + 1/${v.n})^${v.n} = ${L((1 + 1 / v.n) ** v.n, 5)} rośnie od dołu, a (1 + 1/${v.n})^${v.n + 1} = ${L((1 + 1 / v.n) ** (v.n + 1), 5)} maleje od góry. Obie ściskają tę samą liczbę e.`; }
    },
    sinxx: {
      x: [-8, 8], y: [-.6, 1.4], s: [['z', 'przybliżenie', 0, 6, .1, 0, x => '×' + L(2 ** x, 1)]],
      pre(v) { const k = 2 ** v.z; return { x: [-8 / k, 8 / k], y: [1 - 1.6 / k, 1 + .4 / k] }; },
      draw(p, v) { p.siatka(); p.f(x => x ? Math.sin(x) / x : NaN); p.kr(0, 1, p.K.r, 6, true); const x = p.b / 2; return `W punkcie x = 0 jest dziura (dzielenie przez zero), ale wartości obok zbliżają się do 1. Na przykład dla x = ${L(x, 3)} mamy sin x / x = ${L(Math.sin(x) / x, 5)}.`; }
    },
    ciaglosc: {
      x: [-3, 5], y: [-3, 7], s: [['a', 'a', -3, 4, .1, 1]],
      draw(p, v) { p.siatka(); const l = 4 - 1; p.f(x => x * x - 1, p.K.a, 3, [], p.a, 2); p.f(x => v.a * x + 1, p.K.r, 3, [], 2, p.b); const r = 2 * v.a + 1, ok = Math.abs(r - l) < .02; if (!ok) p.l(2, l, 2, r, p.K.y, 3, [4, 4]); p.kr(2, l, p.K.a, 6); p.kr(2, r, p.K.r, 6, !ok); return `Lewa część x² − 1 dochodzi do wysokości ${l}. Prawa ax + 1 startuje z wysokości 2a + 1 = ${L(r)}. ${ok ? 'Końce się spotkały: funkcja jest ciągła dla a = 1.' : 'Jest skok o ' + L(Math.abs(r - l)) + ', więc funkcja nie jest ciągła w x = 2.'}`; }
    },
    styczna: {
      x: [-2.5, 4], y: [-2.5, 6], w: { f: ['x²', 'x³ − 3x', 'sin x', 'eˣ', '|x|'] }, s: [['x', 'x₀', -1.5, 2, .05, .8], ['h', 'h', .001, 2, .001, 1.5, x => L(x, 3)]],
      draw(p, v) { p.siatka(); const [g, d] = fkt[v.f], y = g(v.x), y2 = g(v.x + v.h), k = (y2 - y) / v.h; p.f(g); p.f(x => y + k * (x - v.x), p.K.r, 2.5); if (v.h > .05) { p.l(v.x, y, v.x + v.h, y, p.K.mut, 1.5, [4, 4]); p.l(v.x + v.h, y, v.x + v.h, y2, p.K.mut, 1.5, [4, 4]); } p.kr(v.x + v.h, y2, p.K.r, 5); p.kr(v.x, y, p.K.ink, 6); return `Iloraz różnicowy (f(x₀+h) − f(x₀))/h = ${L(k, 4)}. ${isFinite(d(v.x)) ? `Pochodna f′(x₀) = ${L(d(v.x), 4)}. Zsuwaj h do zera: sieczna staje się styczną.` : 'W tym punkcie jest ostrze, pochodna nie istnieje.'}`; }
    },
    pochodna: {
      x: [-3.2, 3.2], y: [-4, 5], w: { f: ['x³ − 3x', 'x²', 'sin x', 'eˣ'] }, s: [['x', 'x', -3, 3, .02, -.4]],
      draw(p, v) { p.siatka(); const [g, d] = fkt[v.f], k = d(v.x); p.f(g); p.f(d, p.K.r, 3, [], p.a, v.x); p.l(v.x - .8, g(v.x) - .8 * k, v.x + .8, g(v.x) + .8 * k, p.K.y, 4); p.l(v.x, g(v.x), v.x, k, p.K.mut, 1.5, [4, 4]); p.kr(v.x, g(v.x), p.K.a); p.kr(v.x, k, p.K.r); return `Niebieska: f. Czerwona: f′, czyli zapis nachylenia. Dla x = ${L(v.x)} nachylenie wynosi ${L(k)}, więc f ${Math.abs(k) < .06 ? 'ma poziomą styczną' : k > 0 ? 'rośnie' : 'maleje'}.`; }
    },
    lagrange: {
      x: [-2.6, 2.8], y: [-4, 5], s: [['a', 'a', -2.4, 0, .05, -1.8], ['b', 'b', .2, 2.4, .05, 2.1]],
      draw(p, v) { p.siatka(); const [g, d] = fkt['x³ − 3x'], k = (g(v.b) - g(v.a)) / (v.b - v.a); p.f(g); p.l(v.a, g(v.a), v.b, g(v.b), p.K.r, 3); const q = (k + 3) / 3, c = q >= 0 ? [-Math.sqrt(q), Math.sqrt(q)].filter(x => x > v.a && x < v.b) : []; c.forEach(x => { p.l(x - 1, g(x) - k, x + 1, g(x) + k, p.K.y, 3); p.kr(x, g(x), p.K.y); }); p.kr(v.a, g(v.a), p.K.r); p.kr(v.b, g(v.b), p.K.r); return `Cięciwa ma nachylenie ${L(k)}. Twierdzenie Lagrange’a obiecuje punkt c w środku ze styczną równoległą: tutaj c = ${c.map(x => L(x)).join(' oraz ')}.`; }
    },
    taylor: {
      x: [-7, 7], y: [-3.5, 3.5], w: { f: ['sin x', 'cos x', 'eˣ', 'ln(1+x)'] }, s: [['n', 'stopień n', 0, 15, 1, 3]],
      draw(p, v) {
        const T = { 'sin x': [Math.sin, k => k % 2 ? (k % 4 === 1 ? 1 : -1) / sil(k) : 0], 'cos x': [Math.cos, k => k % 2 ? 0 : (k % 4 ? -1 : 1) / sil(k)], 'eˣ': [Math.exp, k => 1 / sil(k)], 'ln(1+x)': [x => Math.log(1 + x), k => k ? (k % 2 ? 1 : -1) / k : 0] }[v.f];
        const w = x => { let s = 0, q = 1; for (let k = 0; k <= v.n; k++) { s += T[1](k) * q; q *= x; } return s; }; p.siatka(); p.f(T[0], p.K.a, 5); p.f(w, p.K.r, 2.5); p.kr(0, T[0](0), p.K.ink, 5); return `Czerwony wielomian stopnia ${v.n} udaje niebieską funkcję. W x = 1 błąd wynosi ${L(Math.abs(w(1) - T[0](1)), 6)}. ${v.f === 'ln(1+x)' ? 'Dla x > 1 przybliżenie się psuje, choćby stopień był ogromny.' : 'Im wyższy stopień, tym dalej od zera przybliżenie trzyma.'}`;
      }
    },
    wyscig: {
      x: [0, 12], y: [0, 30], s: [['z', 'oddalenie', 0, 5, .05, 0, x => '×' + L(2 ** x, 1)]],
      pre(v) { const k = 2 ** v.z; return { x: [0, 12 * k ** .45], y: [0, 30 * k ** 2.2] }; },
      draw(p) { p.siatka(); p.f(x => Math.log(x), p.K.ok); p.f(x => x * x, p.K.a); p.f(x => x ** 3, p.K.y); p.f(Math.exp, p.K.r); const e = (g, inv, s, k, h) => { const x = Math.min(p.b * .93, inv(p.e * h)); p.t(s, x, g(x), k, 'left', 9, 0); }; e(x => x * x, Math.sqrt, 'x²', p.K.a, .8); e(x => x ** 3, Math.cbrt, 'x³', p.K.y, .62); e(Math.exp, Math.log, 'eˣ', p.K.r, .92); p.t('ln x', p.b * .9, Math.log(p.b * .9), p.K.ok, 'right', 0, -10); return 'Oddalaj widok. Logarytm przykleja się do osi, potęgi rosną coraz szybciej, a funkcja wykładnicza w końcu wyprzedza każdą z nich.'; }
    },
    pudelko: {
      x: [-.25, 3.3], y: [-2, 18], s: [['x', 'x (dm)', 0, 3, .02, .5]],
      draw(p, v) { p.siatka(); const V = x => x * (6 - 2 * x) ** 2; p.f(V, p.K.a, 3, [], 0, 3); const k = (6 - 2 * v.x) ** 2 - 4 * v.x * (6 - 2 * v.x); p.l(v.x - .4, V(v.x) - .4 * k, v.x + .4, V(v.x) + .4 * k, p.K.y, 4); p.kr(v.x, V(v.x), p.K.r); const s = Math.min(120, p.W * .28), c = p.c, x0 = p.W - s - 14, y0 = 14, u = s / 6 * v.x; c.fillStyle = p.K.bg; c.fillRect(x0 - 4, y0 - 4, s + 8, s + 8); c.fillStyle = p.K.a; c.globalAlpha = .25; c.fillRect(x0, y0 + u, s, s - 2 * u); c.fillRect(x0 + u, y0, s - 2 * u, s); c.globalAlpha = 1; c.strokeStyle = p.K.ink; c.lineWidth = 1.5; c.strokeRect(x0, y0, s, s); c.strokeStyle = p.K.r; c.setLineDash([4, 3]); c.strokeRect(x0 + u, y0 + u, s - 2 * u, s - 2 * u); c.setLineDash([]); return `Z blachy 6 × 6 dm wycinasz w rogach kwadraty o boku x = ${L(v.x)} i zaginasz ścianki. Objętość V = ${L(V(v.x))} dm³. ${Math.abs(v.x - 1) < .03 ? 'To maksimum: styczna pozioma, V′ = 0.' : 'V′ = ' + L(k) + (k > 0 ? ', warto ciąć głębiej.' : ', przesadziłeś, cofnij.')}`; }
    },
    wypuklosc: {
      x: [-3, 3], y: [-5, 5], w: { f: ['x³ − 3x', 'sin x', 'x²', 'eˣ'] }, s: [['x', 'x', -2.6, 2.6, .02, -1.2]],
      draw(p, v) { p.siatka(); const [g, d, dd] = fkt[v.f]; p.f(x => dd(x) >= 0 ? g(x) : NaN, p.K.a); p.f(x => dd(x) < 0 ? g(x) : NaN, p.K.r); const k = d(v.x), z = dd(v.x); p.l(v.x - 1.4, g(v.x) - 1.4 * k, v.x + 1.4, g(v.x) + 1.4 * k, p.K.y, 3.5); p.kr(v.x, g(v.x), p.K.ink); return Math.abs(z) < .08 ? 'f″ ≈ 0: punkt przegięcia, styczna przechodzi na drugą stronę wykresu.' : z > 0 ? `f″ = ${L(z)} > 0: funkcja wypukła (niebieska), wykres leży nad styczną, jak miska.` : `f″ = ${L(z)} < 0: funkcja wklęsła (czerwona), wykres leży pod styczną, jak kopuła.`; }
    },
    asymptoty: {
      x: [-6, 8], y: [-8, 12], s: [['z', 'oddalenie', 0, 5, .05, 0, x => '×' + L(2 ** x, 1)]],
      pre(v) { const k = 2 ** v.z; return { x: [1 - 7 * k, 1 + 7 * k], y: [2 - 10 * k, 2 + 10 * k] }; },
      draw(p) { p.siatka(); p.f(x => x + 1, p.K.r, 2, [8, 5]); p.l(1, p.d, 1, p.e, p.K.y, 2, [8, 5]); p.f(x => (x * x + 1) / (x - 1)); return 'f(x) = (x² + 1)/(x − 1). Żółta: asymptota pionowa x = 1. Czerwona: ukośna y = x + 1. Oddal widok, a wykres zleje się z prostą.'; }
    },
    rodzina: {
      x: [-3, 3], y: [-4, 5], s: [['C', 'C', -4, 4, .1, 1], ['x', 'x', -2.6, 2.6, .05, 1.2]],
      draw(p, v) { p.siatka(); const G = x => x ** 3 / 3 - x; for (let c = -5; c <= 5; c++) p.f(x => G(x) + c, p.K.line, 1.5); p.f(x => G(x) + v.C); const k = v.x * v.x - 1; for (let c = -5; c <= 5; c++) p.l(v.x - .3, G(v.x) + c - .3 * k, v.x + .3, G(v.x) + c + .3 * k, p.K.y, 2.5); p.kr(v.x, G(v.x) + v.C, p.K.r); return `Wszystkie krzywe x³/3 − x + C mają w x = ${L(v.x)} to samo nachylenie ${L(k)}, bo ich pochodna to x² − 1. Dlatego w całce nieoznaczonej zawsze stoi + C.`; }
    },
    powierzchnia: {
      h: 380, w: { f: ['x² + y²', 'x² − y²', 'x³ − 3x + y²', '4 − x² − y²', 'x·y'] }, s: [['y', 'przekrój y₀', -2, 2, .05, .6], ['x', 'x', -2, 2, .05, 1]], kat: [-.6, .5],
      draw(p, v, o) {
        const { c, W, H, K } = p, G = { 'x² + y²': [(x, y) => x * x + y * y, x => 2 * x, (x, y) => 2 * y, .3, 3.4], 'x² − y²': [(x, y) => x * x - y * y, x => 2 * x, (x, y) => -2 * y, .34, 0], 'x³ − 3x + y²': [(x, y) => x ** 3 - 3 * x + y * y, x => 3 * x * x - 3, (x, y) => 2 * y, .34, 2], '4 − x² − y²': [(x, y) => 4 - x * x - y * y, x => -2 * x, (x, y) => -2 * y, .38, 0], 'x·y': [(x, y) => x * y, (x, y) => y, (x, y) => x, .4, 0] }[v.f], [g, gx, gy, sz, sh] = G;
        c.fillStyle = K.bg; c.fillRect(0, 0, W, H); const [A, B] = o.kat, ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B), S = Math.min(W, H * 1.35) / 6.2;
        const P = (x, y, z) => { z = (z - sh) * sz; const u = x * ca - y * sa, w = x * sa + y * ca; return [W / 2 + u * S, H / 2 + (w * sb - z * cb) * S * .98, w * cb + z * sb]; };
        const N = 22, q = [], pt = []; for (let i = 0; i <= N; i++) { pt[i] = []; for (let j = 0; j <= N; j++) { const x = -2 + 4 * i / N, y = -2 + 4 * j / N; pt[i][j] = P(x, y, g(x, y)); } }
        let mn = 1e9, mx = -1e9; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const z = g(-2 + 4 * (i + .5) / N, -2 + 4 * (j + .5) / N); mn = Math.min(mn, z); mx = Math.max(mx, z); q.push([(pt[i][j][2] + pt[i + 1][j + 1][2]) / 2, i, j, z]); }
        q.sort((a, b) => a[0] - b[0]); c.lineWidth = .8;
        for (const [, i, j, z] of q) { const t = (z - mn) / (mx - mn); c.beginPath(); c.moveTo(...pt[i][j].slice(0, 2)); c.lineTo(...pt[i + 1][j].slice(0, 2)); c.lineTo(...pt[i + 1][j + 1].slice(0, 2)); c.lineTo(...pt[i][j + 1].slice(0, 2)); c.closePath(); c.fillStyle = `hsl(${228 - t * 14} 78% ${34 + t * 48}%)`; c.fill(); c.strokeStyle = '#ffffff66'; c.stroke(); }
        const lin = (f, k, w) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = P(...f(i / 60)); i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]); } c.stroke(); };
        lin(t => { const x = -2 + 4 * t; return [x, v.y, g(x, v.y)]; }, '#ffe04a', 4); const z = g(v.x, v.y), a = gx(v.x, v.y), b = gy(v.x, v.y); lin(t => { const d = (t - .5) * 1.8; return [v.x + d, v.y, z + d * a]; }, '#ff5a52', 3.5);
        const m = P(v.x, v.y, z); c.beginPath(); c.arc(m[0], m[1], 6, 0, 7); c.fillStyle = '#ff5a52'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        return `Obracaj palcem lub myszą. Żółta linia to przekrój y = ${L(v.y)}: zostaje funkcja samego x i jej pochodna to f′ₓ = ${L(a)} (czerwona styczna). W drugim kierunku f′ᵧ = ${L(b)}. ${Math.abs(a) < .08 && Math.abs(b) < .08 ? 'Obie pochodne są bliskie zera: jesteś przy punkcie krytycznym.' : ''}`;
      }
    },
    kierunki: {
      x: [-4, 4], y: [-3, 3], w: { f: ["y′ = y", "y′ = −x/y", "y′ = x", "y′ = x − y", "y′ = y(1 − y)"] }, klik: 1, st: { x0: -1, y0: .6 },
      draw(p, v) {
        const g = { "y′ = y": (x, y) => y, "y′ = −x/y": (x, y) => -x / y, "y′ = x": x => x, "y′ = x − y": (x, y) => x - y, "y′ = y(1 − y)": (x, y) => y * (1 - y) }[v.f]; p.siatka(); const r = 11, s = Math.max(26, p.W / 26); p.c.strokeStyle = p.K.a; p.c.lineWidth = 2; p.c.globalAlpha = .55; p.c.beginPath();
        for (let i = s / 2; i < p.W; i += s) for (let j = s / 2; j < p.H; j += s) { const k = g(p.ix(i), p.iy(j)) * (p.H / (p.e - p.d)) / (p.W / (p.b - p.a)); const a = Math.atan(k), q = Math.cos(a) * r, w = Math.sin(a) * r; if (isNaN(a)) continue; p.c.moveTo(i - q, j + w); p.c.lineTo(i + q, j - w); } p.c.stroke(); p.c.globalAlpha = 1;
        p.c.strokeStyle = p.K.r; p.c.lineWidth = 3.5; for (const h of [.01, -.01]) { let x = v.x0, y = v.y0; p.c.beginPath(); p.c.moveTo(p.X(x), p.Y(y)); for (let i = 0; i < 900; i++) { const k1 = g(x, y), k2 = g(x + h / 2, y + h / 2 * k1), k3 = g(x + h / 2, y + h / 2 * k2), k4 = g(x + h, y + h * k3), n = y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); if (!isFinite(n) || Math.abs(n) > 9 || (v.f === "y′ = −x/y" && (n * y <= 0 || Math.abs(n) < .02))) break; x += h; y = n; p.c.lineTo(p.X(x), p.Y(y)); } p.c.stroke(); }
        p.kr(v.x0, v.y0, p.K.ink, 7); return `Kreski mówią, z jakim nachyleniem ma iść rozwiązanie w danym miejscu. Kliknij punkt, a czerwona krzywa popłynie po kreskach. Teraz warunek początkowy: y(${L(v.x0)}) = ${L(v.y0)}.`;
      }
    },
    drgania: {
      x: [0, 20], y: [-1.3, 1.3], s: [['z', 'tłumienie ζ', 0, 2, .01, .12], ['w', 'częstość ω', .5, 3, .05, 1.6]],
      draw(p, v) {
        p.siatka(); const { z, w } = v, D = z * z - 1; let y, typ, r;
        if (Math.abs(D) < 1e-4) { y = t => (1 + w * t) * Math.exp(-w * t); typ = 'Δ = 0: jeden pierwiastek podwójny, budynek wraca najszybciej i bez kołysania.'; r = `r = ${L(-w)} (podwójny)`; }
        else if (D < 0) { const o = w * Math.sqrt(-D); y = t => Math.exp(-z * w * t) * (Math.cos(o * t) + z * w / o * Math.sin(o * t)); typ = z ? 'Δ < 0: pierwiastki zespolone, budynek kołysze się i powoli uspokaja.' : 'Brak tłumienia: kołysanie nigdy nie gaśnie.'; r = `r = ${L(-z * w)} ± ${L(o)}i`; }
        else { const q = w * Math.sqrt(D), a = -z * w + q, b = -z * w - q; y = t => (a * Math.exp(b * t) - b * Math.exp(a * t)) / (a - b); typ = 'Δ > 0: dwa pierwiastki rzeczywiste, budynek wraca do pionu bez kołysania.'; r = `r₁ = ${L(a)}, r₂ = ${L(b)}`; }
        if (z && D < 0) { const E = t => Math.exp(-z * w * t); p.f(E, p.K.y, 2, [6, 5], 0); p.f(t => -E(t), p.K.y, 2, [6, 5], 0); } p.f(y, p.K.a, 3, [], 0); p.kr(0, 1, p.K.r);
        return `Wychylenie dachu po podmuchu wiatru: y″ + 2ζω y′ + ω² y = 0. Równanie charakterystyczne daje ${r}. ${typ}`;
      }
    }
  };

  const zywe = new Set();
  function wstaw(el, nazwa) {
    const f = F[nazwa]; if (!f) { el.remove(); return; }
    const v = { ...(f.st || {}) }, o = { kat: f.kat && [...f.kat] };
    const cv = document.createElement('canvas'), st = document.createElement('div'), cap = document.createElement('figcaption'); st.className = 'st'; cap.setAttribute('aria-live', 'polite');
    for (const k in f.w || {}) { v[k] = f.w[k][0]; const l = document.createElement('label'), s = document.createElement('select'); l.append(k === 'f' ? 'Funkcja' : k); s.innerHTML = f.w[k].map(q => `<option>${q.replace('<', '&lt;')}</option>`).join(''); if (nazwa === 'kierunki') l.firstChild.data = 'Równanie'; s.onchange = () => { v[k] = s.value; rys(); }; l.append(s); st.append(l); }
    for (const [k, n, a, b, h, d, fm = x => L(x)] of f.s || []) { v[k] = d; const l = document.createElement('label'), i = document.createElement('input'), q = document.createElement('output'); Object.assign(i, { type: 'range', min: a, max: b, step: h, value: d }); q.textContent = fm(d); i.oninput = () => { v[k] = +i.value; q.textContent = fm(v[k]); rys(); }; l.append(n, i, q); st.append(l); }
    el.append(cv); if (st.children.length) el.append(st); el.append(cap);
    const c = cv.getContext('2d'); let W = 0, H = 0, K = kol(), cz = 0, P;
    const maluj = () => { cz = 0; if (!W) return; const z = f.pre ? f.pre(v) : f; P = Plan(c, W, H, z.x || [0, 1], z.y || [0, 1], K, f.rowne); c.setTransform(D, 0, 0, D, 0, 0); cap.textContent = f.draw(P, v, o); };
    let D = 1; const rys = () => { if (!cz) cz = requestAnimationFrame(maluj); };
    const rozm = () => { const w = el.clientWidth; if (!w || w === W) return; W = w; H = Math.round(Math.min(f.h || 340, W * .72)); D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; cv.style.height = H + 'px'; maluj(); };
    if (f.kat) { cv.style.cursor = 'grab'; cv.style.touchAction = 'pan-y'; let g = null; cv.onpointerdown = e => { g = [e.clientX, e.clientY, ...o.kat]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!g) return; o.kat = [g[2] + (e.clientX - g[0]) * .009, Math.max(.05, Math.min(1.45, g[3] + (e.clientY - g[1]) * .007))]; rys(); }; cv.onpointerup = cv.onpointercancel = () => g = null; }
    if (f.klik) { cv.style.cursor = 'crosshair'; cv.onclick = e => { const r = cv.getBoundingClientRect(); v.x0 = P.ix(e.clientX - r.left); v.y0 = P.iy(e.clientY - r.top); rys(); }; }
    const ro = new ResizeObserver(rozm); ro.observe(el);
    const z = { kolor() { K = kol(); rys(); }, koniec() { ro.disconnect(); cancelAnimationFrame(cz); } }; zywe.add(z); rozm();
  }
  const odswiez = () => zywe.forEach(z => z.kolor());
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', odswiez);
  const mo = new MutationObserver(odswiez); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  let io;
  return {
    F,
    czysc() { zywe.forEach(z => z.koniec()); zywe.clear(); io && io.disconnect(); },
    szukaj(root) { io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); wstaw(e.target, e.target.dataset.f); } }), { rootMargin: '500px' }); root.querySelectorAll('figure[data-f]').forEach(e => io.observe(e)); }
  };
})();
