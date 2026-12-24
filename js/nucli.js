
const NUCLI = (() => {
    const PHI = 1.6180339887498949;
    const TAU = Math.PI * 2;
    const ANGLE_AURI = Math.PI * (3 - Math.sqrt(5));
    const PLASTIC = 1.3247179572447460;
    const FIBS = [2, 3, 5, 8, 13, 21];
    let LLAVOR = (Date.now() % 9973) + 1;
    function weyl(n, k) {
        const x = (LLAVOR + n) * Math.pow(PHI, k);
        return x - Math.floor(x);
    }
    const ALIENS = [
        Math.sqrt(2) - 1, Math.sqrt(3) - 1, Math.sqrt(5) - 2, Math.sqrt(7) - 2,
        Math.sqrt(11) - 3, Math.sqrt(13) - 3, Math.sqrt(6) - 2, Math.sqrt(10) - 3,
        Math.sqrt(14) - 3, Math.sqrt(15) - 3, Math.sqrt(17) - 4, Math.sqrt(19) - 4
    ];
    function raig(n, k) {
        const x = (LLAVOR + n) * ALIENS[((k % ALIENS.length) + ALIENS.length) % ALIENS.length];
        return x - Math.floor(x);
    }
    function w1(i) { const x = i / PHI; return x - Math.floor(x); }
    function w2(i) { const x = i / PLASTIC; return x - Math.floor(x); }
    function w3(i) { const x = i / (PLASTIC * PLASTIC); return x - Math.floor(x); }
    function suau(x) { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); }
    const CAPES = 250;
    const PES_FIB = (() => {
        const fib = [1, 1, 2, 3, 5, 8, 13, 21, 34], z = [];
        let lo = 0, hi = fib.length - 1;
        while (lo <= hi) { z.push(fib[lo++]); if (lo <= hi) z.push(fib[hi--]); }
        return z;
    })();
    const LIM = (() => {
        const tot = PES_FIB.reduce((a, b) => a + b, 0);
        let ac = 0; const zb = [0];
        PES_FIB.forEach(w => { ac += w / tot; zb.push(ac); });
        return { ub: PES_FIB.map((_, i) => i / PES_FIB.length).concat([1]), zb };
    })();
    function respira(u) {
        const { ub, zb } = LIM;
        let i = 0;
        while (i < ub.length - 2 && u >= ub[i + 1]) i++;
        const t = (u - ub[i]) / (ub[i + 1] - ub[i]);
        return { valor: zb[i] + t * (zb[i + 1] - zb[i]), pes: PES_FIB[i] };
    }
    const RANG = { heavy: [0.60, 1.00], mid: [0.30, 0.75], light: [0.00, 0.40] };
    function calibre(pes) {
        if (pes <= 3) return 'heavy';
        if (pes >= 13) return 'light';
        return 'mid';
    }
    function tinta(n) {
        const u = (n / PHI) % 1;
        const { valor, pes } = respira(u);
        const cal = calibre(pes);
        let ch, alfa, cos;
        if (cal === 'heavy') { ch = (n % 23 === 0) ? '*' : '@'; alfa = 1.00; cos = 14; }
        else if (cal === 'light') { ch = '%'; alfa = 0.45; cos = 12.5; }
        else { ch = '#'; alfa = 0.65 + weyl(n, 3) * 0.35; cos = 14; }
        const [lo, hi] = RANG[cal];
        const { valor: v2 } = respira(u);
        const capa = Math.min(CAPES - 1, Math.floor((lo + v2 * (hi - lo)) * CAPES));
        return { ch, alfa, cos, capa: capa / (CAPES - 1) };
    }
    const LLEI = {};
    function sorteigLlei() {
        LLEI.eps = (raig(0, 1) * 2 - 1) * 0.045;
        LLEI.pow = 0.46 + raig(0, 2) * 0.12;
        LLEI.fase = raig(0, 3) * TAU;
        LLEI.theta = ANGLE_AURI * (1 + LLEI.eps);
        let dMin = Infinity, fDom = 5;
        for (const F of FIBS) {
            const d = Math.abs(LLEI.theta * F - TAU * Math.round(LLEI.theta * F / TAU));
            if (d < dMin) { dMin = d; fDom = F; }
        }
        LLEI.delta = dMin;
        LLEI.braç = fDom;
        LLEI.tanca = 1 - Math.min(1, dMin / 0.42);
        LLEI.betaBase = 2.15 + 0.85 * LLEI.tanca;
        LLEI.gamBase = 0.55 + 1.00 * (LLEI.pow - 0.46) / 0.12;
    }
    function nou() {
        LLAVOR = (Date.now() % 9973) + 1;
        sorteigLlei();
    }
    function sembra(n) {
        LLAVOR = Math.max(1, Math.floor(+n) || 1);
        sorteigLlei();
    }
    sorteigLlei();
    return {
        PHI, TAU, ANGLE_AURI, PLASTIC, FIBS,
        weyl, raig, w1, w2, w3, suau,
        CAPES, PES_FIB, respira, RANG, calibre, tinta,
        LLEI, sorteigLlei, nou, sembra,
        get LLAVOR() { return LLAVOR; }
    };
})();
