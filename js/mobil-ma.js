
(() => {
  const MÀ = window.MÀ = { x: 0, y: 0, viva: false, mode: 'a', kx: 0, ky: 0, gx: 0, gy: .75, gz: .66 };
  const signe = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? -1 : 1;
  const T_ZERO = 5, T_LECTURA = .06;
  let g = null, zero = null, tAnt = 0;
  let tDit = -1e9; addEventListener('touchstart', () => { tDit = performance.now(); }, { capture: true, passive: true });
  let p = null, pp = null, últim = -1e9, dir = null; const L = [];
  function toc(a, t) {
    if (p && pp) { const q = [a.x - 2 * p.x + pp.x, a.y - 2 * p.y + pp.y, a.z - 2 * p.z + pp.z], d = Math.hypot(...q); L.push([t, d]); while (L[0][0] < t - 650) L.shift();
      const n = L.filter(l => l[0] < t - 60).map(l => l[1]).sort((i, j) => i - j); if (n.length > 8 && t - últim > 260) { const llindar = Math.max(.9, 4.5 * n[n.length >> 1]);
        if (d > llindar) { últim = t; const m = Math.hypot(q[0], q[1]) || 1; dir = { x: q[0] * signe / m, y: -q[1] * signe / m, t };
          setTimeout(() => { const f = Math.max(...L.filter(l => l[0] >= t).map(l => l[1]), d); Math.abs(tDit - t) > 120 && window.copMobil && copMobil(t, +f.toFixed(1), +(f / llindar).toFixed(1), [+dir.x.toFixed(2), +dir.y.toFixed(2)]); }, 55); } } }
    pp = p; p = { x: a.x, y: a.y, z: a.z };
  }
  let gAra = null, tGir = 0; function angle(X, dt) { const d = ((screen.orientation ? screen.orientation.angle : window.orientation) || 0), n = v => ((v + 180) % 360 + 360) % 360 - 180; if (!window.TAULETA || signe > 0) return d;
    const curt = Math.min(screen.width, screen.height), estirada = innerWidth > innerHeight || innerWidth < curt * .95 && innerHeight <= curt; let v;
    if (!estirada) v = Math.abs(n(d)) === 180 ? 180 : 0; else { const w = [d, window.orientation || 0].map(n).find(q => Math.abs(q) === 90); v = w || (gAra && Math.abs(gAra) === 90 ? gAra : X < 0 ? -90 : 90); if (!w && Math.abs(X) > .35 && Math.sign(X) !== Math.sign(v)) { if (gAra === null || Math.abs(gAra) !== 90 || (tGir += dt) > .4) v = -v; } else tGir = 0; }
    if (v !== gAra) { gAra = v; tGir = 0; g = null; torna = true; } return v; }
  let torna = false;
  function lectura(e) {
    const a = e.accelerationIncludingGravity; if (!a || a.x == null) return; const t = performance.now(), dt = Math.min(.1, (t - tAnt) / 1000); tAnt = t; toc(a, e.timeStamp > t - 400 && e.timeStamp <= t ? e.timeStamp : t);
    const X = -a.x * signe / 9.81, Y = a.y * signe / 9.81, r = -angle(X, dt) * Math.PI / 180, x = X * Math.cos(r) + Y * Math.sin(r), y = -X * Math.sin(r) + Y * Math.cos(r);
    MÀ.gz += (a.z * signe / 9.81 - MÀ.gz) * (1 - Math.exp(-dt / T_LECTURA)); const T_ = window.TAULETA; MÀ.gx += ((T_ ? x : X) - MÀ.gx) * (1 - Math.exp(-dt / T_LECTURA)); MÀ.gy += ((T_ ? y : Y) - MÀ.gy) * (1 - Math.exp(-dt / T_LECTURA));
    if (torna) { torna = false; MÀ.gx = x; MÀ.gy = y; } if (!g) { g = { x, y }; zero = { x, y }; } const k = 1 - Math.exp(-dt / T_LECTURA), z = 1 - Math.exp(-dt / T_ZERO);
    g.x += (x - g.x) * k; g.y += (y - g.y) * k; zero.x += (g.x - zero.x) * z; zero.y += (g.y - zero.y) * z; MÀ.x = g.x - zero.x; MÀ.y = g.y - zero.y; MÀ.viva = true;
  }
  const escolta = () => addEventListener('devicemotion', lectura), D = window.DeviceMotionEvent;
  const diu = r => window.informeMobil && informeMobil({ permís: r });
  if (D && D.requestPermission) { let demanant = false; const QUAN = ['touchend', 'click'], fet = r => { if (!MÀ.cal || r !== 'granted' && r !== 'denied') return; MÀ.cal = false; for (const n of QUAN) removeEventListener(n, demana, true); if (r === 'granted') escolta(); };
    const demana = async () => { if (demanant || !MÀ.cal) return; demanant = true; let r; try { r = await D.requestPermission(); } catch (e) { r = e.message; } demanant = false; diu(r); fet(r); };
    MÀ.cal = true; diu('encara no'); for (const n of QUAN) addEventListener(n, demana, true); D.requestPermission().then(r => { diu(r); fet(r); }).catch(() => {}); }
  else escolta();
  const st = document.createElement('style'); st.textContent = '.invertit{position:fixed;inset:0;z-index:2147483000;pointer-events:none;display:none}.invertit.d{background:#fff;mix-blend-mode:difference}.invertit.s{background:var(--blau,#0035d4);mix-blend-mode:plus-lighter}.tocats .invertit{display:block}'; document.head.append(st);
  const posa = () => { for (const c of ['d', 's']) { const e = document.createElement('div'); e.className = 'invertit ' + c; document.body.append(e); } }; document.body ? posa() : addEventListener('DOMContentLoaded', posa);
  let tt; MÀ.cop = f => { document.documentElement.classList.add('tocats'); clearTimeout(tt); tt = setTimeout(() => document.documentElement.classList.remove('tocats'), 500); const c = dir && performance.now() - dir.t < 1500 ? dir : { x: 0, y: 1 }, v = Math.min(1, .35 + f / 15); MÀ.kx = c.x * v; MÀ.ky = c.y * v; };
  addEventListener('mobil-parella', e => { const q = e.detail, i = q.qui.indexOf(window.quiMobil); if (i >= 0) { MÀ.cop(q.f[i]); window.informeMobil && informeMobil({ tocs2: (MÀ.n = (MÀ.n || 0) + 1) }); } });
})();
