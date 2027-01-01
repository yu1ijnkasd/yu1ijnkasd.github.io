
(() => {
  const arrel = document.documentElement, full = document.getElementById('full'), css = document.createElement('style'); css.textContent = '@media (any-hover:hover){#full .main-header li:not(:first-child) a:hover,#full #peu-t a:hover{opacity:1} #full a,#full button{transition:opacity .2s}}'; document.head.append(css);
  const R = window.RATOLÍ = { hi: false, p: null, clic: false, x: 0, y: 0, o: null, r: 0,
    pas() { const o = R.o; if (!o) return null; const t = (performance.now() - o.t) / 1000 / (o.cap > 0 ? 1.5 : 1.1); if (t >= 1) { R.o = null; return null; } const k = o.cap > 0 ? 1 - Math.pow(1 - t, 1.6) : Math.pow(1 - t, 1.6); R.r = k * o.R; o.f = Math.min(1, t * 9, (1 - t) * 3.5); return o; } };
  function ona(cap) { const x = R.x || innerWidth / 2, y = R.y || innerHeight / 2; R.o = { x, y, cap, t: performance.now(), f: 0, R: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 90 }; if (full.classList.contains('sm') && window.CASA_MÒBIL) CASA_MÒBIL.ona(x, y); }
  const desa = v => { try { v ? sessionStorage.ratolí = '1' : sessionStorage.removeItem('ratolí'); } catch (e) {} };
  const arriba = () => { if (R.hi) return; R.hi = true; desa(true); ona(1); }, marxa = () => { if (!R.hi) return; R.hi = false; desa(false); n = 0; sobre(null); ona(-1); };
  let n = 0; try { R.hi = sessionStorage.ratolí === '1'; } catch (e) {}
  const cursor = () => matchMedia('(any-hover: hover)').matches; let tenia = cursor(), tC = 0; if (!tenia && R.hi) { R.hi = false; desa(false); }
  const mira = () => { const c = cursor(); if (c === tenia) return; tenia = c; clearTimeout(tC); if (c) tC = setTimeout(arriba, 500); else marxa(); };
  const q = matchMedia('(any-hover: hover)'); if (q.addEventListener) q.addEventListener('change', mira); setInterval(mira, 1000); for (const k of ['pageshow', 'focus']) addEventListener(k, mira); document.addEventListener('visibilitychange', mira);
  const sobre = p => { R.p = p; window.SOBRE_MÒBIL && SOBRE_MÒBIL(p); };
  const punt = (x, y, id, t) => ({ identifier: id, target: t, clientX: x, clientY: y, pageX: x, pageY: y, screenX: x, screenY: y }); let mà = null, natiu = false;
  function diu(nom, t, dits, fora = []) { const e = new Event(nom, { bubbles: true, cancelable: true }); for (const k of ['touches', 'targetTouches']) Object.defineProperty(e, k, { value: dits }); Object.defineProperty(e, 'changedTouches', { value: fora.length ? fora : dits }); t.dispatchEvent(e); return e.defaultPrevented; }
  addEventListener('touchstart', e => { if (!e.isTrusted) return; sobre(null); if (mà) { const m = mà; mà = null; natiu = true; diu('touchcancel', m.t, [], [punt(m.x, m.y, 77, m.t)]); } if (roda) acaba(true); }, { capture: true, passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || natiu || !full.contains(e.target) || e.target.closest('a,button')) return; if (roda) acaba(true); mà = { t: e.target, x: e.clientX, y: e.clientY }; R.clic = true; diu('touchstart', mà.t, [punt(mà.x, mà.y, 77, mà.t)]); }, true);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; R.x = e.clientX; R.y = e.clientY; if (e.isTrusted && !R.hi && ++n > 1) arriba();
    if (mà) { if (!(e.buttons & 1)) { amunt(e, false); return; } mà.x = R.x; mà.y = R.y; diu('touchmove', mà.t, [punt(R.x, R.y, 77, mà.t)]); } else sobre(e.target.closest && e.target.closest('a,button') ? null : { x: R.x, y: R.y }); }, true);
  function amunt(e, trenca) { const m = mà; if (!m) return; mà = null; if (diu(trenca ? 'touchcancel' : 'touchend', m.t, [], [punt(m.x, m.y, 77, m.t)])) { const no = v => { v.preventDefault(); v.stopPropagation(); treu(); }, treu = () => removeEventListener('click', no, true); addEventListener('click', no, true); setTimeout(treu, 60); } R.clic = false; }
  addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && !e.button) amunt(e, false); }, true); addEventListener('pointercancel', e => { if (e.pointerType === 'mouse') amunt(e, true); }, true); addEventListener('blur', e => amunt(e, true));
  arrel.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') sobre(null); }); addEventListener('dragstart', e => { if (!e.target.closest || !e.target.closest('.t')) e.preventDefault(); });
  let roda = null, tR = 0; const QUIET = 170;
  const dits = r => r.dos ? [punt(r.x0 - r.s / 2, r.y0, 78, r.t), punt(r.x0 + r.s / 2, r.y0, 79, r.t)] : [punt(r.x, r.y, 78, r.t)];
  function acaba(trenca) { const r = roda; roda = null; clearTimeout(tR); if (!r) return; diu(trenca || !r.dos && Math.hypot(r.x - r.x0, r.y - r.y0) < 12 ? 'touchcancel' : 'touchend', r.t, [], dits(r)); }
  const comença = (e, dos) => { const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || !full.contains(t)) return false; roda = { t, dos, s: 200, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, k: 0 }; diu('touchstart', t, dits(roda)); return true; };
  addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); if (mà || window.TAPAT || e.target.closest && e.target.closest('.t,a,button') && !e.ctrlKey || full.matches('.mes-obert,.fora')) return; const u = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1, dx = e.deltaX * u, dy = e.deltaY * u, D = window.DINS_RATOLÍ ? DINS_RATOLÍ() : '', dos = e.ctrlKey ? !!D : D === 'fotos';
    if (full.classList.contains('sm') || e.ctrlKey && !D) return; if (roda && roda.dos !== dos) acaba(); if (!roda && !comença(e, dos)) return; const r = roda;
    if (dos) { r.k += e.ctrlKey ? -dy / 90 : dy / 260; r.s = 200 * 2 ** Math.max(-3, Math.min(3, r.k)); } else if (D) r.x -= (Math.abs(dx) > Math.abs(dy) ? dx : dy) * 1.6; else if (Math.abs(dx) > Math.abs(dy)) r.x -= dx; else r.y -= dy * 1.5;
    diu('touchmove', r.t, dits(r)); clearTimeout(tR); tR = setTimeout(acaba, QUIET); }, { passive: false });
  let tocant = 0; for (const k of ['touchstart', 'touchend', 'touchcancel']) addEventListener(k, e => { if (e.isTrusted) tocant = e.touches.length; }, { capture: true, passive: true });
  addEventListener('gesturestart', e => { if (tocant || !window.DINS_RATOLÍ || !DINS_RATOLÍ()) return; e.preventDefault(); if (roda) acaba(); comença({ clientX: e.clientX || R.x, clientY: e.clientY || R.y }, true); }, { passive: false });
  addEventListener('gesturechange', e => { if (tocant || !roda || !roda.dos) return; e.preventDefault(); roda.s = 200 * e.scale; diu('touchmove', roda.t, dits(roda)); }, { passive: false }); addEventListener('gestureend', () => { if (!tocant && roda && roda.dos) acaba(); });
})();
