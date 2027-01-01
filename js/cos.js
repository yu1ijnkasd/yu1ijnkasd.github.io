
(function (arrel) {
    "use strict";
    const { PHI, TAU, ANGLE_AURI, weyl, tinta, LLEI } = NUCLI;
    function parametres(k, obertura, ambCintura, q) {
        const rampa = w => 0.55 + w * 2.60;
        const repartit = ((q === undefined ? 0.5 : q) - 0.5) * 1.30;
        const bMax = Math.max(0.90, Math.min(obertura ? 2.10 : Math.PI,
            LLEI.betaBase + repartit + (weyl(k, 2) - 0.5) * 0.45));
        return {
            k, bMax,
            b0: obertura * (0.45 + weyl(k + 17, 4) * 0.55),
            AMP: ambCintura ? (0.35 + weyl(k + 37, 4) * 0.60)
                            * (0.45 + 0.85 * LLEI.tanca) * (obertura ? 0.45 : 1) : 0,
            ONES: [1, 2, 3][Math.floor(weyl(k + 91, 2) * 3)],
            FASE0: weyl(k + 53, 3) * TAU,
            MX: 0.15 + weyl(k + 71, 3) * 0.70,
            G1: rampa(weyl(k, 3)),
            G2: rampa(weyl(k + 133, 2)),
            gir: (weyl(k, 4) - 0.5) * 0.6
        };
    }
    function generatriu(par, PAS) {
        const rho = new Float64Array(PAS + 1), alt = new Float64Array(PAS + 1);
        for (let i = 1; i <= PAS; i++) {
            const u = i / PAS;
            const rampa = (1 - par.MX) * Math.pow(u, par.G1)
                        + par.MX * (1 - Math.pow(1 - u, par.G2));
            const b = par.b0 + (par.bMax - par.b0) * rampa
                    + par.AMP * Math.sin(TAU * par.ONES * u + par.FASE0);
            const ds = 1 / PAS;
            rho[i] = rho[i - 1] + Math.cos(b) * ds;
            alt[i] = alt[i - 1] + Math.sin(b) * ds;
        }
        let rMax = 0;
        for (let i = 1; i <= PAS; i++) if (rho[i] > rMax) rMax = rho[i];
        const TERRA = rMax * 0.46;
        if (TERRA > 0) {
            for (let i = 1; i <= PAS; i++) {
                if (rho[i] >= TERRA) continue;
                const t = Math.max(0, rho[i]) / TERRA;
                rho[i] = TERRA * Math.sqrt(t);
            }
        }
        return { rho, alt };
    }
    const NTOT = 7600;
    function angleSegur() {
        const ressona = a => {
            for (let q = 2; q <= 40; q++) {
                const d = Math.abs(a * q - TAU * Math.round(a * q / TAU));
                if (d < 0.9 / q) return true;
            }
            return false;
        };
        let e = LLEI.eps;
        for (let i = 0; i < 24 && ressona(ANGLE_AURI * (1 + e)); i++) e *= 0.5;
        return ANGLE_AURI * (1 + e);
    }
    function fesFamilia(M, silueta) {
        const PAS = 1400;
        const mare = parametres(7, 0, 1, 0.5);
        mare.bMax = 2.95 + 0.45 * LLEI.tanca;
        mare.b0 = 0.30 + 0.25 * (1 - LLEI.tanca);
        mare.AMP = 0.52 + 0.42 * LLEI.tanca;
        mare.ONES = Math.max(2, M);
        const g = generatriu(mare, PAS);
        let iPic = 0;
        for (let i = 1; i <= PAS; i++) if (g.rho[i] > g.rho[iPic]) iPic = i;
        let iFi = PAS;
        for (let i = iPic + 1; i <= PAS; i++)
            if (g.rho[i] <= 0.05 * g.rho[iPic]) { iFi = i; break; }
        let dents = LLEI.braç;
        while (dents > 8) dents = Math.max(3, Math.round(dents / PHI));
        dents = Math.max(3, dents);
        const ONDA = 0.155 / dents;
        const cand = [];
        for (let i = 2; i < iFi - 1; i++) {
            if (g.rho[i] <= g.rho[i - 1] && g.rho[i] < g.rho[i + 1]) {
                let e = i, d = i;
                while (e > 1 && g.rho[e - 1] >= g.rho[e]) e--;
                while (d < iFi - 1 && g.rho[d + 1] >= g.rho[d]) d++;
                const prom = Math.min(g.rho[e], g.rho[d]) - g.rho[i];
                cand.push({ s: i / iFi, prom });
            }
        }
        cand.sort((a, b) => b.prom - a.prom);
        const talls = cand.slice(0, M - 1).map(c => c.s);
        for (let k = 1; k < M && talls.length < M - 1; k++) {
            const u = k / M;
            if (talls.every(t => Math.abs(t - u) > 0.10)) talls.push(u);
        }
        if (silueta && M > 1) {
            talls.length = 0; const SC = new Float64Array(iFi + 1);
            for (let i = 1; i <= iFi; i++) SC[i] = SC[i - 1] + Math.max(g.rho[i], 0) * Math.abs(g.alt[i] - g.alt[i - 1]);
            for (let k = 1; k < M; k++) {
                let i = 1; while (i < iFi && SC[i] < (SC[iFi] || 1) * k / M) i++;
                const u = i / iFi, coll = cand.filter(c => Math.abs(c.s - u) < 0.04).sort((a, b) => Math.abs(a.s - u) - Math.abs(b.s - u))[0];
                talls.push(coll ? coll.s : u);
            }
        }
        talls.sort((a, b) => a - b);
        const cossos = [];
        for (let k = 0; k < M; k++) cossos.push([]);
        const THM = angleSegur();
        LLEI.thm = THM;
        const AC = new Float64Array(iFi + 1);
        for (let i = 1; i <= iFi; i++) AC[i] = AC[i - 1] + Math.max(g.rho[i], 0.02);
        const ATOT = AC[iFi] || 1;
        let cur = 1;
        for (let n = 1; n <= NTOT; n++) {
            const objectiu = ((n - 0.5) / NTOT) * ATOT;
            while (cur < iFi && AC[cur] < objectiu) cur++;
            const a0 = AC[cur - 1], a1 = AC[cur];
            const fr = a1 > a0 ? (objectiu - a0) / (a1 - a0) : 0;
            const sArea = (cur - 1 + fr) / iFi;
            const s = 0.55 * sArea + 0.45 * Math.pow(n / NTOT, LLEI.pow);
            const th = n * THM + LLEI.fase;
            const f = s * iFi, i0 = Math.floor(f), t = f - i0;
            const i1 = Math.min(iFi, i0 + 1);
            const rBrut = g.rho[i0] + (g.rho[i1] - g.rho[i0]) * t;
            const h = g.alt[i0] + (g.alt[i1] - g.alt[i0]) * t;
            let pinca = 1;
            for (let q = 0; q < talls.length; q++) {
                const d = (s - talls[q]) / 0.052;
                pinca *= 1 - 0.34 * Math.exp(-d * d);
            }
            const r = rBrut * pinca;
            const tn = tinta(n);
            const onda = ONDA * Math.sin(dents * th);
            let k = 0;
            while (k < talls.length && s > talls[k] + onda) k++;
            const lliga = (n % 34) < 2;
            cossos[k].push({ ax: r * Math.cos(th), ay: r * Math.sin(th), az: h, n, lliga,
                             ch: tn.ch, alfa: tn.alfa, cos: tn.cos, capa: tn.capa });
        }
        let rM = 0, hMin = Infinity, hMax = -Infinity;
        for (const C of cossos) for (const p of C) {
            rM = Math.max(rM, Math.hypot(p.ax, p.ay));
            hMin = Math.min(hMin, p.az); hMax = Math.max(hMax, p.az);
        }
        const esc = 1 / Math.max(rM / 0.78, (hMax - hMin) / 2.30, 1e-6);
        const hMig = (hMin + hMax) / 2;
        const llocs = [], radis = [];
        for (let k = 0; k < M; k++) {
            const C = cossos[k];
            let zc = 0;
            for (const p of C) { p.ax *= esc; p.ay *= esc; p.az = (p.az - hMig) * esc; zc += p.az; }
            zc = C.length ? zc / C.length : 0;
            let rad = 0;
            for (const p of C) {
                p.az -= zc;
                rad = Math.max(rad, Math.hypot(p.ax, p.ay, p.az));
            }
            llocs.push({ x: 0, y: 0, z: zc + (k - (M - 1) / 2) * 0.085 });
            radis.push(Math.max(rad, 0.05));
        }
        return { cossos, llocs, radis };
    }
    arrel.COS = { familia: fesFamilia, generatriu, parametres, angleSegur, NTOT };
})(typeof window !== 'undefined' ? window : globalThis);
