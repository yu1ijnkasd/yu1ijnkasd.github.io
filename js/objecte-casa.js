
const OBJ = (() => {
    if (typeof PRESENCIA === 'undefined' || typeof NUCLI === 'undefined') return null;
    const { raig, tinta, LLEI, PHI } = NUCLI, lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suau = v => { v = lim(v); return v * v * (3 - 2 * v); };
    const TH = LLEI.thm || 2.39996, MAX_B = 88, CADA = 0.5, GOTES = 8, BASE_N = 1e7, K = 10;
    const NPET = raig((NUCLI.LLAVOR || 1) % 9973, 71) < 0.5 ? 5 : 8;
    const canal = window.BroadcastChannel ? new BroadcastChannel('nissu-finestra') : null;
    let cap = [1, 0, 0], O = null, t = 0, tAnt = 0, brots = [], ant = null, tOl = -1e9, tRu = -1e9, gir = 0, vGir = 0, cx = 0, cy = 0, vidre = null, qui = null, l = [], tEnv = 0;
    const tintes = new Map();
    const tq = (n, k) => { let p = tintes.get(n); if (!p) { const tn = tinta(n % 7600 + 1); p = { ch: tn.ch, alfa: tn.alfa, cos: tn.cos * k, capa: tn.capa, n: BASE_N + n, lliga: false }; tintes.set(n, p); } return p; };
    const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], nrm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    const crea = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    function base(D) { let u = nrm(crea(D, Math.abs(D[2]) < 0.95 ? [0, 0, 1] : [1, 0, 0])); return [u, crea(D, u)]; }
    function arrel(i, punts) {
        const nK = punts.length;
        for (let q = 0; q < 40; q++) {
            const k = (i + q * 3) % nK, P = punts[k]; if (!P || !P.length) continue;
            if (!P.zz) { let a = 1e9, b = -1e9; for (const x of P) { if (x.az < a) a = x.az; if (x.az > b) b = x.az; } P.zz = [a, b]; }
            const p = P[Math.floor((((i + 1) * 0.6180339887 + q * 0.377) % 1) * P.length)]; if (!p || p.lliga) continue;
            const u = (p.az - P.zz[0]) / (P.zz[1] - P.zz[0] || 1), r = Math.hypot(p.ax, p.ay); if (u < 0.06 || u > 0.94 || r < 0.08) continue;
            return { k, p, θ: Math.atan2(p.ay, p.ax), r, az: p.az, j: i, gir: (raig(i, 97) - 0.5) * 0.9, alça: 0.2 + raig(i, 101) * 0.35, g: 0,
                     LL: 0.12 + 0.3 * raig(i, 61), flor: raig(i, 67) < 0.55, esc: 0.75 + 0.55 * raig(i, 71) };
        }
        return null;
    }
    function tija(b, Lact) {
        const P = [[b.r * Math.cos(b.θ), b.r * Math.sin(b.θ), b.az]], D = [];
        for (let i = 0; i < K; i++) { const u = (i + 0.5) / K * Lact / b.LL, β = b.alça + (1.25 - b.alça) * suau(u * 1.1), φ = b.θ + b.gir * u * 0.6 + gir * u + 0.07 * Math.sin(t * 0.7 + b.j * 2.1) * u;
            const d = [Math.cos(φ) * Math.cos(β), Math.sin(φ) * Math.cos(β), Math.sin(β)]; D.push(d); P.push(add(P[i], d, Lact / K)); }
        D.push(D[K - 1]); return { P, D, L: Lact };
    }
    const on = (T, s) => { const x = lim(s / (T.L || 1)) * K, i = Math.min(K - 1, Math.floor(x)), f = x - i; return { p: add(T.P[i], T.D[i], f * T.L / K), d: T.D[i] }; };
    function flor(posa, C, D0, esc, obre, key, llum) {
        const D = nrm(add(add([0, 0, 0], D0, 1 - 0.75 * obre), cap, 0.75 * obre + 0.15)), [U, V] = base(D);
        const γ = 0.12 + 1.3 * obre + (llum > 0 ? 0.1 * Math.sin(t * 2.2) * llum : 0), ℓ = 0.13 * esc * (0.45 + 0.55 * obre), w = 0.03 * esc * obre;
        for (let p = 0; p < NPET; p++) { const ψ = p * 2 * Math.PI / NPET + key, rr = add(add([0, 0, 0], U, Math.cos(ψ)), V, Math.sin(ψ)), a = nrm(add(add([0, 0, 0], D, Math.cos(γ)), rr, Math.sin(γ))), tt = crea(D, rr);
            for (let i = 0; i < 4; i++) { const x = 0.3 + i * 0.235; posa(add(add(C, a, ℓ * x), D, ℓ * 0.25 * x * x * obre), tq(key * 1000 + p * 20 + i, 1), 1 + 0.5 * llum); }
            if (obre > 0.3) for (const y of [-1, 1]) posa(add(add(C, a, ℓ * 0.68), tt, w * y), tq(key * 1000 + p * 20 + 10 + (y > 0), 0.9), 1 + 0.5 * llum); }
        if (obre > 0.25) for (let k = 1; k <= 6; k++) { const ρ = 0.009 * Math.sqrt(k) * esc, a = k * TH; posa(add(add(add(C, U, ρ * Math.cos(a)), V, ρ * Math.sin(a)), D, 0.01 * esc), tq(key * 1000 + 600 + k, 0.9), 1.1 + 0.5 * llum); }
    }
    function fulla(posa, N, D, α, a, key, alça) {
        const [U, V] = base(D), r = add(add([0, 0, 0], U, Math.cos(α)), V, Math.sin(α)), dl = nrm(add(add([0, 0, 0], r, Math.cos(0.5 + alça)), D, Math.sin(0.5 + alça))), c = nrm(crea(D, r)), ℓ = 0.1 * a, w = 0.034 * a;
        for (let i = 0; i < 5; i++) { const x = (i + 0.5) / 5; for (let y = -1; y <= 1; y++) { if (i === 4 && y) continue;
            let q = add(N, dl, ℓ * x); q = add(q, c, w * Math.pow(Math.sin(Math.PI * x), 0.8) * y); q[2] -= 0.25 * ℓ * x * x * (1 - alça);
            posa(q, tq(key * 1000 + i * 3 + y + 1, 0.95), 1); } }
    }
    function abans(W, H, ob_) {
        const ara = performance.now() / 1000, dt = Math.min(0.05, ara - (tAnt || ara)); tAnt = ara; t = ara;
        const fs = PRESENCIA.finestres().filter(f => f.vista === 'about'), f = fs.filter(f => f.extra && f.extra.obj && f.extra.obj.m === 'brot').sort((a, b) => b.extra.obj.t - a.extra.obj.t)[0];
        if (f) O = f.extra.obj;
        const fv = fs.filter(f => f.visible && f.extra && f.extra.vidre)[0];
        if (canal && qui && l.length && ara * 1000 - tEnv > 60) { tEnv = ara * 1000; canal.postMessage({ a: qui, de: PRESENCIA.id, des: PRESENCIA.des, l, clic: 0, cap: 0, vol: '_', pess: false, barret: 0, tÚs: 0 }); }
        qui = fv ? fv.id : null; vidre = fv ? fv.extra.vidre.r : null; l = [];
        gir += (vGir = vGir * Math.exp(-dt * 3) + ((O && O.gi ? (O.gi % 2 ? 1 : -1) * 0.9 : 0) - gir) * dt * 9) * dt;
        return !!(O && O.fin);
    }
    function vist(ch, x, y, mida, alfa) {
        if (!vidre || alfa < 0.03) return; const u = x - cx, v = y - cy;
        if (Math.abs(u) < vidre[2] * PHI / 2 + 8 && Math.abs(v) < vidre[3] * PHI / 2 + 8 && l.length < 20000) l.push(ch, Math.round(u * 10) / 10, Math.round(v * 10) / 10, mida, Math.round(alfa * 100) / 100);
    }
    function creix(buf, projecta, punts, llocs) {
        if (buf.length) { let sx = 0, sy = 0, n = 0; for (let i = 0; i < buf.length; i += 7) { sx += buf[i].sx; sy += buf[i].sy; n++; } cx = sx / n; cy = sy / n; }
        if (!O || !O.fin || !punts.length) return;
        { const z = llocs[0] ? llocs[0].z : 0, P0 = projecta(0, 0, z), h = 0.05, g = [projecta(h, 0, z).prof - P0.prof, projecta(0, h, z).prof - P0.prof, projecta(0, 0, z + h).prof - P0.prof]; cap = nrm([-g[0], -g[1], -g[2]]); }
        const nF = Math.max(0, O.n - O.nFin), dt = Math.min(0.05, t - (creix.t || t)); creix.t = t;
        while (brots.length < Math.min(MAX_B, 1 + Math.floor(nF / CADA))) { const b = arrel(brots.length, punts); if (!b) break; brots.push(b); }
        if (ant && O.ol > ant.ol) tOl = t;
        if (ant && O.ru > ant.ru) tRu = t;
        ant = O;
        const claus = new Set(brots.map(b => b.k * 1e6 + b.p.n)), anc = new Map();
        for (const e of buf) if (e.fig >= 0 && claus.has(e.fig * 1e6 + e.p.n)) anc.set(e.fig * 1e6 + e.p.n, e);
        const llum = Math.exp(-(t - tOl) / 7), ona = t - tRu, podes = O.podes || [], N = brots.length;
        brots.forEach((b, j) => {
            const gt = lim((nF - j * CADA) / GOTES, 0, 1.6); b.g += lim(gt - b.g, -1, 0.5 * dt);
            const e = anc.get(b.k * 1e6 + b.p.n); if (!e || e.vida < 0.03 || b.g <= 0) return;
            const L0 = llocs[b.k].z, R0 = projecta(b.p.ax, b.p.ay, b.p.az + L0), dx = e.sx - R0.sx, dy = e.sy - R0.sy;
            const cops = podes.map((n, q) => [n, q]).filter(([n, q]) => (q * 7) % N === j);
            const Lact = Math.min(b.LL * Math.max(0.5, 1 - 0.2 * cops.length), b.LL * b.g), T = tija(b, Lact);
            const posa = (q, p, dim, vida = 1) => { const P = projecta(q[0], q[1], q[2] + L0);
                buf.push({ sx: P.sx + dx, sy: P.sy + dy, prof: P.prof, e: P.e, p, fig: b.k, u: e.u, dd: e.dd, vida: vida * e.vida, fx: P.sx + dx, fy: P.sy + dy, dim }); };
            const brill = s => ona > 0 && ona < 2.4 ? 1 + 1.6 * Math.exp(-((((s / b.LL) - ona / 1.6) / 0.15) ** 2)) : 1;
            for (let i = 0, s = 0; s <= Lact; i++, s += 0.018) { const { p: c, d } = on(T, s), [U, V] = base(d), a = i * TH, rb = 0.008 * (1 - 0.5 * s / b.LL);
                posa(add(add(c, U, rb * Math.cos(a)), V, rb * Math.sin(a)), tq(j * 5000 + i, 0.75), brill(s), lim((Lact - s) / 0.02 + 0.3)); }
            const alça = 0.5 * Math.max(0, 1 - Math.abs(ona - 1.2) / 2.5) * (ona > 0 ? 1 : 0), nus = Math.max(1, Math.round(b.LL / 0.11));
            for (let k = 0; k < nus; k++) { const sk = b.LL * (0.22 + 0.62 * k / nus), a = lim((Lact - sk) / 0.12); if (a <= 0) continue;
                const { p: Nn, d } = on(T, sk), α = k * TH + j;
                fulla(posa, Nn, d, α, a * (0.7 + 0.3 * b.esc), j * 50 + k + 1, alça);
                if (k === 1 && b.LL > 0.3 && b.flor) { const br = lim((b.g - 0.6) / 0.4); if (br > 0) costat(posa, Nn, d, α + Math.PI, br, j * 50 + 20 + k, llum, b.g); } }
            if (!cops.length) { const obre = Math.max(lim((b.g - 0.9) / 0.5), llum > 0.05 ? Math.min(1, llum * 1.4) * lim(b.g / 0.7) : 0);
                if (b.flor && b.g > 0.7) flor(posa, T.P[K], T.D[K - 1], b.esc, obre, j * 50 + 40, llum); }
            else cops.forEach(([n, q], c) => { const sk = Lact - 0.02 - c * 0.04; if (sk < 0.04) return; const { p: Nn, d } = on(T, sk), g = lim(0.35 + (O.n - n) / GOTES);
                for (const s of [-1, 1]) costat(posa, Nn, d, q * TH + s * 1.3, g, j * 50 + 30 + c * 2 + (s > 0), llum, g + 0.6); });
        });
    }
    function costat(posa, N, d, α, g, key, llum, gMare) {
        const [U, V] = base(d), r = add(add([0, 0, 0], U, Math.cos(α)), V, Math.sin(α)), ls = 0.12 * lim(g);
        let q = N, D = r;
        for (let i = 1, s = 0.018; s <= ls; i++, s += 0.018) { D = nrm(add(add([0, 0, 0], r, 1 - s / 0.12), [0, 0, 1], 1.4 * s / 0.12)); q = add(q, D, 0.018); posa(q, tq(key * 1000 + 900 + i, 0.7), 1); }
        if (g > 0.6) flor(posa, q, D, 0.7, Math.max(lim((gMare - 1) / 0.5), llum > 0.05 ? Math.min(1, llum * 1.4) : 0), key, llum);
    }
    return { abans, creix, vist, estat: () => ({ O, brots: brots.length, creixent: brots.filter(b => b.g > 0 && b.g < 1.6).length, gir: +gir.toFixed(2), l: l.length, c: [Math.round(cx), Math.round(cy)] }) };
})();
