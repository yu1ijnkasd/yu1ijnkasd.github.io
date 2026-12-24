
(() => {
    const { LLEI } = NUCLI;
    window.esqueletProjectes = function (W, H, M) {
        if (!window.COS) return null;
        const { cossos, llocs, radis } = window.COS.familia(M, true), THM = LLEI.thm || NUCLI.ANGLE_AURI, TAU = Math.PI * 2;
        let q = 34, e_ = Infinity;
        for (let F = 8; F <= 120; F++) { let d = (F * THM) % TAU; d -= TAU * Math.round(d / TAU); if (Math.abs(d) < e_ - 1e-9) { e_ = Math.abs(d); q = F; } }
        const c = Math.max(1, Math.round(q * 2 / 34));
        let ABAST = 0, RREF = 0; for (let k = 0; k < llocs.length; k++) { ABAST = Math.max(ABAST, Math.abs(llocs[k].z) + radis[k] * 1.15); RREF = Math.max(RREF, radis[k]); }
        RREF = Math.max(RREF * 0.72, 0.2);
        const MESP = Math.min(W, H), UNI = MESP * 0.44 / Math.max(0.5, ABAST), DIST = MESP * 3.10, FOC = DIST, ELEV = -0.13, ce = Math.cos(ELEV), se = Math.sin(ELEV), l = [];
        cossos.forEach((C, k) => { for (const p of C) { if (p.n % q >= c) continue;
            const z = llocs[k].z + p.az, cy2 = z * ce - p.ay * se, cz2 = p.ay * ce + z * se, e = FOC / Math.max(60, DIST - cz2 * UNI);
            let a = Math.max(p.alfa * (0.34 + 0.66 * p.capa), p.alfa * 0.42); a += (1 - a) * 0.9;
            l.push({ x: W / 2 + p.ax * UNI * e, y: H / 2 - cy2 * UNI * e, ch: p.ch, m: Math.round(p.cos * (0.62 + 0.76 * p.capa) * (RREF * UNI * e / 190) * 0.80 * 1.9 * 2) / 2, a, fa: p.n * LLEI.theta }); } });
        return l;
    };
})();
