
const FORA = (() => {
    if (typeof PRESENCIA === 'undefined' || !window.BroadcastChannel) return null;
    const RA = 0.8, FONS = 0.25;
    const canal = new BroadcastChannel('nissu-finestra'), { PHI, raig } = NUCLI, FONT = "'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace";
    let qui = null, V = null, W = 0, H = 0, pla = 1, ant = 0, t = 0, tEnv = 0, l = [], cur = null, tCur = -1e9, clic = 0, tÚs = 0, U = 1, OX = 0, OY = 0, RM = 1, segs = [], mirX = 0, mirY = 0;
    let gest = 'mira', gid = -1, g0 = 0, cops = [], presa = null, millor = null, forat = null, dret = 0, aSac = -1, cap = 0, vol = '_', punta = null, barret = [], llença = null, bAnt = '', pess = 0, curA = null, girs = [], sx = 0, ones = [];
    const ANG = { '/': Math.atan2(-2, -1), '_': Math.PI, '\\': Math.atan2(2, -1) }, LLARG = { '/': Math.sqrt(5), '_': 1, '\\': Math.sqrt(5) };
    const m = { h: 0, vh: 0, c: 0, vc: 0, dc: 0, vdc: 0, cuc: 0, vcuc: 0, b: 0, vb: 0, a: Math.atan2(-2, -1), va: 0, L: 2.2, vL: 0 }, o = { x: 0, y: 0, mida: 0, alfa: 0 };
    const molla = (c, obj, T, z, dt) => { const w = 4.6 / T, n = Math.max(1, Math.ceil(dt * w / 0.25)), h = dt / n;
        for (let i = 0; i < n; i++) { m['v' + c] += (w * w * (obj - m[c]) - 2 * z * w * m['v' + c]) * h; m[c] += m['v' + c] * h; } };
    const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suau = v => { v = lim(v); return v * v * (3 - 2 * v); }, mix = (a, b, q) => a + (b - a) * q;
    addEventListener('pointermove', e => { cur = e.target.closest && e.target.closest('.main-header a') ? null : [e.clientX, e.clientY]; tCur = performance.now(); tÚs = Date.now(); const j = PRESENCIA.marc(); curS = cur && j.fiable ? [cur[0] + j.x, cur[1] + j.y] : null; tCurS = Date.now(); }, { passive: true });
    let curS = null, tCurS = 0, curG = null, viuG = false;
    canal.addEventListener('message', e => { const d = e.data; if (d && d.de !== PRESENCIA.id && d.tc > tCurS) { curS = d.cs; tCurS = d.tc; } });
    document.documentElement.addEventListener('pointerleave', () => { cur = null; curS = null; tCurS = Date.now(); });
    let tFocus = -1e9; addEventListener('focus', () => { tFocus = Date.now(); }); addEventListener('pointerdown', e => { if (!document.hasFocus()) tFocus = Date.now(); }, true);
    addEventListener('click', e => { if (Date.now() - tFocus < 450 || !qui || m.h < 0.3 || (e.target.closest && e.target.closest('a'))) return; clic = tÚs = Date.now(); tEnv = 0; });
    const CAP = [[0, 1.8, 1, 1.8], [1, 0.9, 3, 0.9], [1, 1.35, 3, 1.35], [3, 1.8, 4, 1.8],
        [0.75, 2.2, 0.42, 2.6], [0.42, 2.6, 0.3, 3.05], [0.3, 3.05, 0.42, 3.5], [0.42, 3.5, 0.75, 3.9], [3.25, 2.2, 3.58, 2.6], [3.58, 2.6, 3.7, 3.05], [3.7, 3.05, 3.58, 3.5], [3.58, 3.5, 3.25, 3.9]];
    const ull = (ch, c) => ch === '^' ? [[c - 0.3, 3.2, c, 2.85], [c, 2.85, c + 0.3, 3.2]] : ch === '-' ? [[c - 0.3, 3.05, c + 0.3, 3.05]] : ch === '<' ? [[c + 0.25, 2.8, c - 0.2, 3.05], [c - 0.2, 3.05, c + 0.25, 3.3]] : ch === '>' ? [[c - 0.25, 2.8, c + 0.2, 3.05], [c + 0.2, 3.05, c - 0.25, 3.3]] : ch === '@' ? [[c - 0.2, 3.05, c - 0.2, 3.05, 3.2], [c + 0.1, 2.9, c + 0.1, 2.9, 1.4]] : [[c, 3.05, c, 3.05, ch === 'O' ? 3.4 : 2.4]];
    const ZETA = (x, y, s) => [[x, y, x + s, y, 1.2], [x + s, y, x, y + s * 1.4, 1.2], [x, y + s * 1.4, x + s, y + s * 1.4, 1.2]];
    function abans(W_, H_, pla_) {
        W = W_; H = H_; pla = pla_; l = []; const ara = performance.now(), dt = Math.min(0.033, (ara - ant) / 1000); t = (Date.now() % 1e8) / 1000; ant = ara;     RM = Math.hypot(W, H) / 2;
        const jo = PRESENCIA.marc(), f = jo.fiable ? PRESENCIA.finestres().filter(f => f.vista === 'about' && f.visible && f.marc && f.marc.fiable && f.extra && f.extra.vidre).sort((a, b) => a.des - b.des)[0] : null;
        if (f) { qui = f.id; V = f.extra.vidre; molla('c', lim((f.marc.x + f.marc.w / 2 - jo.x - W / 2) / (W * 0.5), -1, 1), 1.2, 1, dt); } else qui = null;
        molla('h', f ? V.h / 4 : 0, 0.9, 0.75, dt); if (!f && m.h < 0.003) { m.h = m.vh = 0; segs = []; return; }
        if (f && V.gid !== gid) { gid = V.gid; gest = V.gest; if (gest === 'pessigolles') { pess = 0; girs = []; } g0 = t; presa = null; forat = null; aSac = -1; llença = null; }
        const p = t - g0, viu = cur && ara - tCur < 4000;
        const dins = viu && ara - tCur < 150 && m.h > 0.9 && cur[0] > OX && cur[0] < OX + 4 * U && cur[1] > OY + 2.1 * U && cur[1] < OY + 4 * U;
        if (dins && curA) { const dx = cur[0] - curA[0]; if (Math.abs(dx) > 3) { const s_ = Math.sign(dx); if (sx && s_ !== sx) girs.push(t); sx = s_; } }
        if (!dins) sx = 0; curA = dins ? cur.slice() : null; girs = girs.filter(q => t - q < 1.3); pess = girs.length >= 4 ? 2 : 0;
        molla('dc', f ? -(V.dc || 0) : 0, gest === 'sacseja' ? 0.16 : 0.35, 0.8, dt); molla('cuc', f && V.cuc ? 1 : 0, 0.45, 0.9, dt);
        const amaga = m.cuc, cau = gest === 'son' ? 0.25 * suau(p / 2.5) : 0, costat = m.dc * 0.32;
        const MG = 0.3;
        const jo_ = PRESENCIA.marc(); let E = { x: 0, y: 0, w: W, h: H };
        if (jo_.fiable) { const hs = [{ x: jo_.x, y: jo_.y, w: W, h: H }, ...PRESENCIA.finestres().filter(f => f.vista === 'index' && f.visible && f.marc && f.marc.fiable).map(f => f.marc)];
            const x0 = Math.min(...hs.map(q => q.x)), x1 = Math.max(...hs.map(q => q.x + q.w)), y0 = Math.max(...hs.map(q => q.y)), y1 = Math.min(...hs.map(q => q.y + q.h));
            if (hs.length > 1 && y1 - y0 > 200) E = { x: x0 - jo_.x, y: y0 - jo_.y, w: x1 - x0, h: y1 - y0 }; }
        U = Math.min((E.h - 80) / (4.2 + MG), E.w * 0.94 / (4 + 2 * MG)); OX = lim(E.x + E.w / 2 - 2 * U + costat * U, E.x + MG * U + E.w * 0.03, E.x + E.w * 0.97 - (4 + MG) * U);
        curG = curS && jo_.fiable ? [curS[0] - jo_.x, curS[1] - jo_.y] : cur; viuG = !!curG && Date.now() - tCurS < 4000;
        cap = viuG && gest === 'mira' ? Math.round(lim((curG[0] - (OX + 2 * U)) / (E.w * 0.28), -1, 1)) : 0;
        OY = E.y + E.h - (3.9 + MG) * U - E.h * 0.02 + (1 - m.h) * 4.6 * U + amaga * 4.6 * U + cau * U + Math.sin(t * 0.8) * U * 0.02;
        const tgt = gest === 'agafa' ? (presa && punta ? punta : objectiu()) : viuG ? curG : [E.x + E.w / 2 + E.w * 0.35 * Math.sin(t * 0.37), E.y + E.h * 0.4 + E.h * 0.2 * Math.sin(t * 0.29)];
        const gx = gest === 'gira' ? (p < 1.4 ? -1 : 1) : Math.tanh((tgt[0] - OX - 2 * U) / (E.w * 0.3)), gy = gest === 'gira' ? 0 : Math.tanh((tgt[1] - OY - 3 * U) / (E.h * 0.3)), q = 1 - Math.exp(-dt / 0.12); mirX += (gx - mirX) * q; mirY += (gy - mirY) * q;
        const b = Math.floor(t / 1.7), parp = raig(b, 71) < 0.45 && t / 1.7 - b < 0.08;
        const ulls = gest === 'pessigolles' ? '^^' : gest === 'son' ? '--' : gest === 'sacseja' ? (Math.floor(p * 6) % 2 ? '@@' : 'OO') : gest === 'gira' ? (p < 1.4 ? '<<' : '>>') : gest === 'saluda' || (gest === 'cucut' && p > 1.7) ? '^^' : gest === 'desperta' ? 'OO' : parp ? '--' : '··';
        segs = CAP.map(s => [...s, 1]);
        for (let i = 0; i < 2; i++) for (const s of ull(ulls[i], 1.5 + i)) segs.push([s[0] + mirX * 0.36, s[1] + mirY * 0.32, s[2] + mirX * 0.36, s[3] + mirY * 0.32, s[4] || 1.2]);
        segs = segs.map(s => [OX + s[0] * U, OY + s[1] * U, OX + s[2] * U, OY + s[3] * U, s[4]]);
        const bc = f ? V.b : ''; molla('b', bc ? 1 : 0, 0.18, 1, dt); if (bc && ANG[bc] !== undefined) { let da = ANG[bc] - m.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; m.a += da * (1 - Math.exp(-dt / 0.06)); }
        if (bc && LLARG[bc]) m.L += (LLARG[bc] - m.L) * (1 - Math.exp(-dt / 0.06));
        const esp = [OX, OY + 4 * U], L = m.L * U * m.b;
        punta = m.b > 0.05 ? [esp[0] + Math.cos(m.a) * L, esp[1] + Math.sin(m.a) * L] : null;
        if (punta) segs.push([...esp, ...punta, 1.5]);
        if (gest === 'assenyala' || gest === 'pica' || gest === 'agafa') { const tg = objectiu(), an = Math.atan2(tg[1] - esp[1], tg[0] - esp[0]); vol = Object.keys(ANG).sort((x, y) => Math.abs(Math.atan2(Math.sin(an - ANG[x]), Math.cos(an - ANG[x]))) - Math.abs(Math.atan2(Math.sin(an - ANG[y]), Math.cos(an - ANG[y]))))[0]; }
        if (gest === 'pica' && bc === '_' && bAnt !== '_') cops.push({ x: esp[0] - U, y: esp[1], t, f: 0.7 }), ones.push({ x: esp[0] - U, y: esp[1], t });
        if (gest === 'treu') {
            if (!llença && p > 0.5) { const ch = barret.length ? barret.pop() : '·'; llença = { ch, x: OX + 2 * U, y: OY + 0.2 * U, vx: 0, vy: 0, fora: false, mida: 9 }; }
            if (llença && !llença.fora) { if (bc === '/' && punta) { llença.x += (punta[0] - llença.x) * 0.3; llença.y += (punta[1] - llença.y) * 0.3; }
                else if (bc && bc !== '/' && !llença.vol) { const tg = objectiu(); llença.vol = true; llença.vx = (tg[0] - llença.x) / 0.9; llença.vy = (tg[1] - llença.y) / 0.9 - 0.5 * 900 * 0.9; }
                if (llença.vol) { llença.vy += 900 * dt; llença.x += llença.vx * dt; llença.y += llença.vy * dt; if (llença.vy > 0 && llença.y > objectiu()[1]) { llença.fora = true; cops.push({ x: llença.x, y: llença.y, t, f: 1.2 }); ones.push({ x: llença.x, y: llença.y, t }); } } } }
        bAnt = bc;
        if (gest === 'agafa') {
            if (p > 1.25 && !presa && millor) { presa = { ...millor }; forat = [millor.x, millor.y]; barret.push(millor.ch); if (barret.length > 9) barret.shift(); }
            if (presa) { const barret = [OX + 2 * U, OY + 0.2 * U], q = suau((p - 1.7) / 0.8); presa.mà = q > 0 ? [mix(punta ? punta[0] : barret[0], barret[0], q), mix(punta ? punta[1] : barret[1], barret[1], q) - Math.sin(q * Math.PI) * U] : punta || barret; presa.e = 1 - suau((p - 2.4) / 0.3); } }
        if (gest === 'son' && p > 1.2) for (let k = 0; k < 3; k++) { const v = ((p - 1.2) * 0.45 + k / 3) % 1, s = U * (0.25 + 0.35 * v); segs.push(...ZETA(OX - (0.5 + v * 1.2) * U, OY + (0.6 - v * 1.6) * U, s)); }
        if (gest === 'sacseja') { const k = Math.floor(p * 6); if (k !== aSac && p < 1.5) { aSac = k; cops.push({ x: OX + 2 * U, y: OY + 2.8 * U, t }); } }
        cops = cops.filter(c => t - c.t < 1); ones = ones.filter(c => t - c.t < 2.2); millor = null; dret = 1e9;
    }
    function objectiu() { return curG && Date.now() - tCurS < 6000 ? curG : [OX - 1.4 * U, OY + 1.4 * U]; }
    function passa(ch, x, y, mida, alfa) {
        o.x = x; o.y = y; o.mida = mida; o.alfa = alfa; if (!qui && m.h <= 0) return o;
        const u = x - W / 2, v = y - H / 2;
        if (V && Math.abs(u) < V.r[2] * PHI / 2 + 8 && Math.abs(v) < V.r[3] * PHI / 2 + 8) l.push(ch, Math.round(u * 10) / 10, Math.round(v * 10) / 10, mida, Math.round(alfa * 100) / 100);
        if (m.h <= 0.002 || !segs.length) return o;
        if (gest === 'agafa' && !presa && punta) { const d = Math.hypot(x - punta[0], y - punta[1]); if (d < dret && alfa > 0.2) { dret = d; millor = { ch, mida, x, y }; } }
        if (forat && Math.hypot(x - forat[0], y - forat[1]) < 3) return null;
        const k = suau(m.h * 1.4 - Math.hypot(x - OX - 2 * U, y - OY - 2.5 * U) / RM * 0.4) * pla;     if (k <= 0) return o;
        for (const c of cops) { const dx = o.x - c.x, dy = o.y - c.y, d = Math.hypot(dx, dy) || 1, R = U * 3.2; if (d < R) { const w = (1 - d / R) * Math.exp(-(t - c.t) * 4) * k; o.x += dx / d * w * 60; o.y += dy / d * w * 60; } }
        for (const g of ones) { const dx = o.x - g.x, dy = o.y - g.y, dd = Math.hypot(dx, dy) || 1, T = t - g.t, w = Math.exp(-(((dd - T * 260) / 34) ** 2)) * Math.max(0, 1 - T / 2.2) * k; if (w > 0.01) { o.x += dx / dd * w * 22; o.y += dy / dd * w * 22; o.alfa = Math.min(1, o.alfa + w * 0.6); } }
        let d = 1e9, px = 0, py = 0;
        for (const s of segs) { const a = s[2] - s[0], b = s[3] - s[1], L = a * a + b * b, q0 = L ? ((o.x - s[0]) * a + (o.y - s[1]) * b) / L : 0, q = lim(q0), X = s[0] + a * q, Y = s[1] + b * q, e = Math.hypot(o.x - X, o.y - Y) / s[4] * (L && q0 !== q ? 2.6 : 1); if (e < d) { d = e; px = X; py = Y; } }
        const Ra = RA * U, w = 1 - suau((d / Ra - 0.6) / 0.4);
        if (w > 0) { const f = 1 - 0.82 * w * k; o.x = px + (o.x - px) * f; o.y = py + (o.y - py) * f; o.mida = Math.round(mida + (Math.max(mida, U * 0.105) * 1.15 - mida) * w * k); }
        o.alfa = alfa + ((w * 0.95 + (1 - w) * alfa * FONS) - alfa) * k; return o;
    }
    function despres(ctx) {
        if (llença && !llença.fora) { ctx.save(); ctx.globalAlpha = pla; ctx.fillStyle = '#fff'; ctx.font = '28px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(llença.ch, llença.x, llença.y); ctx.restore(); }
        if (presa && presa.mà && presa.e > 0.01) { ctx.save(); ctx.globalAlpha = presa.e * pla; ctx.fillStyle = '#fff'; ctx.font = Math.round(presa.mida * 3) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(presa.ch, presa.mà[0], presa.mà[1] - presa.mida); ctx.restore(); }
        const ara = performance.now(); if (qui && ara - tEnv > 30) { tEnv = ara; canal.postMessage({ a: qui, de: PRESENCIA.id, des: PRESENCIA.des, l, clic, cap, vol, pess: pess > 1.6, barret: barret.length, tÚs, cs: curS, tc: tCurS }); }
    }
    return { abans, passa, despres, estat: () => ({ h: +m.h.toFixed(2), gest, presa: presa && presa.ch, U: Math.round(U), OY: Math.round(OY) }) };
})();
