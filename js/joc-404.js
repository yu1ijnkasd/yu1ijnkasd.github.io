
window.EINES404 = function (J) {
    "use strict";
    const AMB_FULL = /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg/.test(navigator.userAgent), SIGNES = '@#%*·x', fulls = new Map(); let dF = 0;
    const full = cos => { const c = document.createElement('canvas'), w = Math.ceil(cos * 1.4 * dF) + 2, g = c.getContext('2d'); c.width = w * SIGNES.length; c.height = w;
        g.font = cos * dF + 'px ' + EINES404.LLETRA; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; [...SIGNES].forEach((s, i) => g.fillText(s, (i + 0.5) * w, w / 2)); return { c, w, m: w / dF }; };
    J.vist = [0, 0];
    J.cosAra = 0;
    J.signe = (ch, x, y, cos, alfa) => {
        if (alfa < 0.02) return; const vx = x - J.vist[0], vy = y - J.vist[1], g = J.ctx; if (vx < -80 || vy < -20 || vx > innerWidth + 80 || vy > innerHeight + 20) return;
        cos = Math.round(cos * 2) / 2; g.globalAlpha = Math.min(1, alfa);
        if (AMB_FULL) { const i = ch.length === 1 ? SIGNES.indexOf(ch) : -1; if (i >= 0) {
            if (dF !== J.d) { dF = J.d; fulls.clear(); } let f = fulls.get(cos); if (!f) fulls.set(cos, f = full(cos));
            g.drawImage(f.c, i * f.w, 0, f.w, f.w, x - f.m / 2, y - f.m / 2, f.m, f.m); return; } }
        if (cos !== J.cosAra) { J.cosAra = cos; g.font = cos + 'px ' + EINES404.LLETRA; } g.fillText(ch, x, y);
    };
    J.xatu = (x, y, posa, ulls) => {
        while (J.gest && J.t >= J.gest.fins) J.gest = J.gest.seg || null;
        if (J.gest) { posa = J.gest.posa; ulls = null; }
        J.ctx.globalAlpha = 1; J.ctx.font = '21px ' + EINES404.LLETRA; J.ctx.textAlign = 'left';
        const w = J.ctx.measureText('M').width, parpella = NUCLI.raig(Math.floor(J.t / 0.22), 3) < 0.08;
        XatuEngine.poseRows(posa || 'normal').forEach((f, i) => { f = f.replace('(··)', parpella ? '(-·)' : '(' + (ulls || '··') + ')');
            J.ctx.fillText(f, x - 6 * w, y + (i - 2.5) * 25.2); });
        J.ctx.textAlign = 'center'; J.cosAra = 0;
    };
    return J;
};
EINES404.LLETRA = "'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace";
window.JOC404 = async function (joc) {
    "use strict";
    const $ = s => document.querySelector(s), LLETRA = EINES404.LLETRA;
    const cv = $('#camp'), ctx = cv.getContext('2d'), diu = $('#diu'), text = $('main');
    const QUIET = matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { await document.fonts.load('21px ' + LLETRA); } catch (e) {}
    const J = { ctx, QUIET, estat: 'demo', punts: 0, t: 0, W: 0, H: 0, cx: 0, cy: 0, R: 0, gest: null, mx: innerWidth / 2, my: innerHeight / 2 };
    function mida() {
        const d = J.d = Math.min(2, devicePixelRatio || 1); J.W = innerWidth; J.H = innerHeight;
        cv.width = J.W * d; cv.height = J.H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
        const nav = 96, R0 = Math.min(J.W / 2, (J.H - nav) / 2) - 16;
        const estret = J.W / 2 - R0 < 40 + 31 * 7.2; text.classList.toggle('dalt', estret);
        const dalt = estret ? text.getBoundingClientRect().bottom + 12 : nav;
        J.R = Math.max(90, Math.min(J.W / 2, (J.H - dalt) / 2) - 16); J.cx = J.W / 2; J.cy = dalt + (J.H - dalt) / 2;
    }
    EINES404(J);
    J.fes = (...g) => { let fins = J.t, cap = null, cua = null; for (const [posa, s] of g) { fins += s; const n = { posa, fins }; cua ? cua.seg = n : cap = n; cua = n; } J.gest = cap; };
    const diuAra = () => { const s = joc.textos(J); if (diu.textContent !== s) diu.textContent = s; };
    J.perd = () => { J.estat = 'fi'; J.tFi = J.t; J.fes(['jumpShock', 0.5], ['dizzy', 1.4], ['suspicious', 2]);
        try { const k = 'nissu-404-' + joc.nom; J.record = Math.max(+localStorage.getItem(k) || 0, J.punts); localStorage.setItem(k, J.record); } catch (e) { J.record = J.punts; } diuAra(); };
    J.suma = () => { J.punts++; if (NUCLI.FIBS.includes(J.punts) || [34, 55, 89, 144].includes(J.punts)) J.fes(['celebrate', 0.45], ['happy', 0.25]); else J.fes(['happy', 0.18]); diuAra(); };
    J.juga = () => { if (J.estat !== 'joc') clic(null, true); };
    function clic(e, si) {
        if (joc.abans && joc.abans(J, e)) return;
        if (joc.botons && J.estat !== 'joc' && !si) { if (joc.fora) joc.fora(J, e); return; }
        if (J.estat === 'fi' && J.t - J.tFi < 0.6) return;
        if (J.estat !== 'joc') { if (J.estat === 'fi') joc.nova ? joc.nova(J) : NUCLI.nou(); J.estat = 'joc'; J.punts = 0; J.gest = null; joc.inicia(J); diuAra(); return; }
        if (joc.clic) joc.clic(J); diuAra();
    }
    addEventListener(joc.gest || 'pointerdown', e => { if (e.button || e.target.closest('a,button')) return; e.preventDefault(); clic(e); });
    addEventListener('pointermove', e => { J.mx = e.clientX; J.my = e.clientY; });
    addEventListener('keydown', e => {
        if (!joc.tecla || J.estat === 'fi' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !/^[\p{L}\d]$/u.test(e.key)) return;
        e.preventDefault(); if (J.estat === 'demo') clic(); else { joc.tecla(J, e.key.normalize('NFD')[0].toLowerCase()); diuAra(); }
    });
    addEventListener('keydown', e => { if (e.repeat || e.target.closest('a,button') || (e.key !== ' ' && e.key !== 'Enter')) return; e.preventDefault(); clic(e, true); });
    addEventListener('resize', () => { mida(); joc.canvia && joc.canvia(J); });
    mida(); joc.demo(J); diuAra(); mida();
    let ant = performance.now();
    (function cicle(ara) {
        const dt = Math.min(0.04, Math.max(0, (ara - ant) / 1000)); ant = ara; J.t += dt;
        if (J.estat === 'joc' || (J.estat === 'demo' && (!QUIET || J.explica))) joc.pas(J, dt);
        ctx.globalAlpha = 1; J.cosAra = 0; ctx.clearRect(0, 0, J.W, J.H); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        joc.pinta(J, dt); requestAnimationFrame(cicle);
    })(ant);
    return J;
};
