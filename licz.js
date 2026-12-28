// Czyta wzory wpisane przez ucznia (np. 2x*cos(x^2)) i porównuje je liczbowo. Bez eval.
const LICZ = (() => {
  const FN = {
    sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan, ctg: v => 1 / Math.tan(v), cot: v => 1 / Math.tan(v),
    arcsin: Math.asin, asin: Math.asin, arccos: Math.acos, acos: Math.acos, arctg: Math.atan, arctan: Math.atan, atan: Math.atan, arcctg: v => Math.PI / 2 - Math.atan(v),
    ln: Math.log, log: Math.log10, sqrt: Math.sqrt, exp: Math.exp, abs: Math.abs, sinh: Math.sinh, cosh: Math.cosh
  };
  const NAZWY = Object.keys(FN).sort((a, b) => b.length - a.length);
  const TEX = { tan: '\\tg', cot: '\\ctg', asin: '\\arcsin', acos: '\\arccos', arctan: '\\arctg', atan: '\\arctg', arcctg: '\\arcctg' };

  function tokeny(s) {
    s = s.replace(/−|–/g, '-').replace(/·|×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\[/g, '(').replace(/\]/g, ')').toLowerCase();
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const m = /^\d+(?:[.,]\d+)?/.exec(s.slice(i));
      if (m) { t.push({ n: parseFloat(m[0].replace(',', '.')), s: m[0] }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) {
        const r = s.slice(i), f = NAZWY.find(n => r.startsWith(n));
        if (f) { t.push({ f }); i += f.length; continue; }
        if (r.startsWith('pi')) { t.push({ v: 'pi' }); i += 2; continue; }
        if ('xyetnc'.includes(c)) { t.push({ v: c }); i++; continue; }
        throw Error('Nie znam symbolu „' + c + '”');
      }
      if ('+-*/^()|'.includes(c)) { t.push({ o: c }); i++; continue; }
      throw Error('Nie rozumiem znaku „' + c + '”');
    }
    return t;
  }

  function parsuj(s) {
    const t = tokeny(s); let p = 0, wAbs = 0;
    if (!t.length) throw Error('Wpisz odpowiedź');
    const o = c => t[p] && t[p].o === c;
    const suma = () => { let a = iloczyn(); while (o('+') || o('-')) { const c = t[p++].o; a = [c, a, iloczyn()]; } return a; };
    const poczatek = () => t[p] && (t[p].n !== undefined || t[p].v || t[p].f || o('(') || (o('|') && !wAbs));
    const iloczyn = () => {
      let a = znak();
      for (;;) {
        if (o('*') || o('/')) { const c = t[p++].o; a = [c, a, znak()]; }
        else if (poczatek()) a = ['*', a, potega()];
        else return a;
      }
    };
    const znak = () => { if (o('-')) { p++; return ['neg', znak()]; } if (o('+')) { p++; return znak(); } return potega(); };
    const potega = () => { const a = atom(); if (o('^')) { p++; return ['^', a, znak2()]; } return a; };
    const znak2 = () => { if (o('-')) { p++; return ['neg', znak2()]; } return potega(); };
    const atom = () => {
      const k = t[p];
      if (!k) throw Error('Wzór urywa się w połowie');
      if (k.n !== undefined) { p++; return ['n', k.n, k.s]; }
      if (k.v) { p++; return ['v', k.v]; }
      if (k.o === '(') { p++; const z = wAbs; wAbs = 0; const a = suma(); wAbs = z; if (!o(')')) throw Error('Brakuje nawiasu )'); p++; return ['()', a]; }
      if (k.o === '|') { p++; wAbs++; const a = suma(); wAbs--; if (!o('|')) throw Error('Brakuje drugiej kreski |'); p++; return ['f', 'abs', a]; }
      if (k.f) {
        p++; let w = null;
        if (o('^')) { p++; w = atom(); }
        let a;
        if (o('(')) { p++; const z = wAbs; wAbs = 0; a = suma(); wAbs = z; if (!o(')')) throw Error('Brakuje nawiasu )'); p++; }
        else { a = potega(); while (t[p] && (t[p].v || t[p].n !== undefined)) a = ['*', a, potega()]; }
        const f = ['f', k.f, a]; return w ? ['^', f, w] : f;
      }
      throw Error('Nie spodziewam się tu znaku „' + (k.o || '?') + '”');
    };
    const a = suma();
    if (p < t.length) throw Error('Coś zostało na końcu wzoru');
    return a;
  }

  const war = (a, z) => {
    switch (a[0]) {
      case 'n': return a[1];
      case 'v': return a[1] === 'pi' ? Math.PI : a[1] === 'e' ? Math.E : (a[1] in z ? z[a[1]] : NaN);
      case '()': return war(a[1], z);
      case 'neg': return -war(a[1], z);
      case '+': return war(a[1], z) + war(a[2], z);
      case '-': return war(a[1], z) - war(a[2], z);
      case '*': return war(a[1], z) * war(a[2], z);
      case '/': return war(a[1], z) / war(a[2], z);
      case '^': { // pierwiastki nieparzyste z liczb ujemnych, np. x^(1/3)
        const b = war(a[1], z), w = war(a[2], z);
        if (b < 0 && w % 1) { const e = a[2][0] === '()' ? a[2][1] : a[2], u = e[0] === 'neg' ? e[1] : e; if (u[0] === '/' && Math.abs(war(u[2], z)) % 2 === 1) return (war(u[1], z) % 2 ? -1 : 1) * Math.pow(-b, w); }
        return Math.pow(b, w);
      }
      case 'f': return FN[a[1]](war(a[2], z));
    }
  };

  const tex = a => {
    switch (a[0]) {
      case 'n': return a[2].replace(/[.,]/, '{,}');
      case 'v': return a[1] === 'pi' ? '\\pi ' : a[1] + ' ';
      case '()': return '\\left(' + tex(a[1]) + '\\right)';
      case 'neg': return '-' + tex(a[1]);
      case '+': case '-': return tex(a[1]) + a[0] + tex(a[2]);
      case '*': return tex(a[1]) + (/^[-\d]/.test(tex(a[2])) ? '\\cdot ' : '\\,') + tex(a[2]);
      case '/': return '\\frac{' + tex(bez(a[1])) + '}{' + tex(bez(a[2])) + '}';
      case '^': return '{' + tex(a[1]) + '}^{' + tex(bez(a[2])) + '}';
      case 'f': return a[1] === 'sqrt' ? '\\sqrt{' + tex(a[2]) + '}' : a[1] === 'abs' ? '\\left|' + tex(a[2]) + '\\right|' : (TEX[a[1]] || '\\' + a[1]) + '\\left(' + tex(a[2]) + '\\right)';
    }
  };
  const bez = a => a[0] === '()' ? a[1] : a;

  const blisko = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
  const PX = [0.13, 0.37, 0.52, 0.71, 0.88, 1.17, 1.43, 1.9, 2.3, 2.77, 3.4, 4.6, -0.23, -0.61, -1.31, -2.2, -3.7];

  // spec: "n:3/2" liczba | "f:2x" funkcja | "i:x*cos(x)" całka (sprawdza pochodną) | "z:1;3" zbiór liczb | "p:1;2" kolejność ważna
  function sprawdz(spec, txt) {
    const typ = spec[0], wz = spec.slice(2);
    if (typ === 'z' || typ === 'p') {
      const rozb = s => s.replace(/[xyab]\s*[₁₂]?\d?\s*=/gi, '').replace(/^\s*\(|\)\s*$/g, m => typ === 'p' ? '' : m).split(/;|\s+i\s+|\s+lub\s+/).filter(q => q.trim()).map(q => war(parsuj(q), {}));
      const ile = wz.split(';').length;
      if (ile > 1 && !/;/.test(txt) && txt.split(',').length === ile) txt = txt.replace(/,/g, ';'); // (2,-3) też działa
      let a = rozb(txt), b = wz.split(';').map(q => war(parsuj(q), {}));
      if (typ === 'z') { a.sort((u, v) => u - v); b.sort((u, v) => u - v); }
      return a.length === b.length && a.every((v, i) => blisko(v, b[i], 1e-4));
    }
    txt = txt.replace(/^\s*(f'?\(x\)|y'?|f'?|x)\s*=\s*/i, '');
    if (typ === 'n') {
      const s = txt.trim().toLowerCase(), nk = /^\+?(∞|oo|inf|niesk)/.test(s) ? 1 : /^[-−](∞|oo|inf|niesk)/.test(s) ? -1 : 0;
      if (wz === 'oo' || wz === '-oo') return nk === (wz === 'oo' ? 1 : -1);
      if (nk) return false;
      const a = war(parsuj(txt), {}); if (isNaN(a)) throw Error('Tu powinna wyjść liczba, bez x');
      const b = war(parsuj(wz), {});
      return blisko(a, b, /[.,]\d/.test(txt) ? 6e-3 : 1e-6);
    }
    if (typ === 'i') txt = txt.replace(/\+\s*c\s*$/i, '');
    const a = parsuj(txt), b = parsuj(wz); let ok = 0;
    for (let i = 0; i < PX.length; i++) {
      const x = PX[i], y = PX[(i * 5 + 3) % PX.length], z = { x, y, t: x };
      const vb = war(b, z); if (!isFinite(vb)) continue;
      let va;
      if (typ === 'i') { const h = 1e-4; va = (war(a, { x: x + h }) - war(a, { x: x - h })) / 2 / h; if (!isFinite(va)) continue; if (!blisko(va, vb, 2e-5)) return false; }
      else { va = war(a, z); if (!isFinite(va)) { if (x > 0) return false; continue; } if (!blisko(va, vb)) return false; }
      ok++;
    }
    if (ok < 3) throw Error('Nie mogę policzyć wartości tego wzoru');
    return true;
  }
  return { parsuj, war, tex, sprawdz };
})();
if (typeof module !== 'undefined') module.exports = LICZ;
