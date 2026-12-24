
(() => {
    const DURS = { home: 950, projectes: 1050, about: 300 }, SALT = 0.88, { LLEI, tinta, suau } = NUCLI;
    let surt = null;
    const desa = (k, v) => { const p = () => sessionStorage.setItem(k, JSON.stringify(v)); try { p(); } catch (e) { try { Object.keys(sessionStorage).filter(q => q.startsWith('relleu-')).forEach(q => sessionStorage.removeItem(q)); p(); } catch (e2) {} } };
    function captura(J) {
        const l = [], signe = J.signe, xatu = J.xatu; let ell_ = null;
        J.signe = (ch, x, y, cos, a) => { x -= meu[0]; y -= meu[1]; if (ch.length === 1 && a > 0.03 && x > -20 && y > -20 && x < innerWidth + 20 && y < innerHeight + 20) l.push({ x, y, ch, m: Math.round(cos * 2) / 2, a: Math.min(1, a) }); };
        J.xatu = (x, y, posa, ulls) => { const t = J.ctx.getTransform(); ell_ = { x: t.e / J.d - meu[0], y: t.f / J.d - meu[1], gir, posa: J.gest ? J.gest.posa : posa || 'normal' }; };
        J.ctx.save(); try { pintaTot(J, 0); } finally { J.ctx.restore(); J.signe = signe; J.xatu = xatu; J.cosAra = 0; }
        return { l, ell: ell_ };
    }
    function objectius(desti, cx, cy) {
        const W = innerWidth, H = innerHeight, l = [];
        if (desti === 'projectes') return esqueletProjectes(W, H, 3).filter(p => p.x > -20 && p.x < W + 20 && p.y > -20 && p.y < H + 20).map(p => ({ ...p, r: Math.hypot(p.x - cx, p.y - cy) }));
        const N = 7600, c = Math.hypot(W, H) / 2 / 0.48 / Math.pow(N, LLEI.pow);
        for (let n = 1; n <= N; n++) { const r = c * Math.pow(n, LLEI.pow), a = n * LLEI.theta + LLEI.fase, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
            if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const t = tinta(n); l.push({ x, y, ch: t.ch, m: Math.round(t.cos * 0.7 * 2) / 2, a: t.alfa, r }); }
        return l;
    }
    function quiets(J, font) {
        const a = aparta; let net; aparta = (x, y) => [x, y]; try { net = captura(J).l; } finally { aparta = a; }
        const igual = net.length === font.length; return font.map((o, i) => ({ x: o.x, y: o.y, ch: o.ch, m: o.m, a: o.a, r: 0, o, seu: true, net: igual ? net[i] : null }));
    }
    function foco(font, e) {
        const prop = (x, y, R) => font.filter(o => Math.hypot(o.x - x, o.y - y) < R); if (e && prop(e.x, e.y, 110).length > 40) return [e.x, e.y];
        let m = null; for (let i = 0; i < font.length; i += Math.ceil(font.length / 200)) { const l = prop(font[i].x, font[i].y, 60); if (!m || l.length > m.length) m = l; }
        return m ? [m.reduce((s, o) => s + o.x, 0) / m.length, m.reduce((s, o) => s + o.y, 0) / m.length] : [innerWidth / 2, innerHeight / 2];
    }
    function comenca(J, desti, adreça) {
        const { l: font, ell: x_ } = captura(J), W = innerWidth, H = innerHeight, sol = Z.length < 2, li = document.querySelector('.main-header .nav-brand'), alNav = desti !== 'about';
        const [cx, cy] = alNav ? [W / 2, H / 2] : foco(font, x_), cap = alNav ? objectius(desti, cx, cy) : quiets(J, font);
        font.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
        if (alNav) for (const o of font) { let m = null, dm = 1e18; for (const p of cap) { if (p.o) continue; const d = (p.x - o.x) ** 2 + (p.y - o.y) ** 2; if (d < dm) { dm = d; m = p; } } if (m) { m.o = o; m.seu = true; } }
        const sobren = alNav && cap.length < font.length ? font.filter(o => !cap.some(p => p.o === o)) : [], mostra_ = font.length > 500 ? font.filter((_, i) => i % Math.ceil(font.length / 500) === 0) : font, rM = Math.max(1, ...cap.map(p => p.r));
        for (const p of cap) { if (!p.o) { let dm = 1e18; for (const o of mostra_) { const d = (p.x - o.x) ** 2 + (p.y - o.y) ** 2; if (d < dm) { dm = d; p.o = o; } } p.o = p.o || { x: cx, y: cy, ch: p.ch, m: p.m, a: 0 }; } p.q = p.seu ? 0 : 0.42 * p.r / rM; }
        cap.sort((a, b) => a.m - b.m);
        if (!segueix) canal.postMessage({ adeu: P.id });
        document.body.classList.add('surt');
        let lloc = null; const mou = [];
        if (alNav && li && li.offsetWidth) { const as = [...document.querySelectorAll('.main-header li > a:not(.nav-brand), .nav-brand-nom')], abans = as.map(a => a.getBoundingClientRect().left), s = document.createElement('span'); s.className = 'nav-brand-ascii'; s.style.setProperty('display', 'block', 'important'); s.style.visibility = 'hidden'; li.prepend(s);
            as.forEach((a, i) => { const d = abans[i] - a.getBoundingClientRect().left; if (Math.abs(d) > 0.5) mou.push([a, d]); a.style.transform = `translateX(${d}px)`; a.style.display = 'inline-block'; });
            const r = s.getBoundingClientRect(); lloc = { x: r.left + r.width / 2, y: r.top + r.height / 2, m: parseFloat(getComputedStyle(s).fontSize) }; }
        surt = { desti, adreça, cap, sobren, ell: x_ && sol && hiÉs ? x_ : null, lloc, mou, t0: 0, cx, cy };
    }
    function dibuixaEll(J, posa, x, y, g_, m) {
        const g = J.ctx; g.save(); g.translate(x, y); g.rotate(g_); g.globalAlpha = 1; g.font = m + 'px ' + EINES404.LLETRA; g.textAlign = 'left'; const w = g.measureText('M').width;
        XatuEngine.poseRows(posa).forEach((f, i) => g.fillText(f, -6 * w, (i - 2.5) * 1.2 * m)); g.restore(); g.textAlign = 'center'; J.cosAra = 0;
    }
    function pintaSortida(J) {
        const s = surt, ara_ = performance.now(); if (!s.t0) s.t0 = ara_; const k = Math.min(1, (ara_ - s.t0) / DURS[s.desti]), e = s.ell, vist = J.vist; J.vist = [0, 0];
        for (const [a, d] of s.mou) a.style.transform = `translateX(${(d * (1 - suau(k))).toFixed(2)}px)`;
        gruix = !e ? 0 : s.lloc ? Math.max(0, 1 - k * 4) : 1; gir = e ? e.gir * Math.max(0, 1 - k * 5) : 0;
        const fi_ = k >= 1 ? [] : null;
        for (const o of s.sobren) J.signe(o.ch, o.x, o.y, o.m, o.a * (1 - suau(k * 2)));
        for (const p of s.cap) { if (k < p.q) continue; const u = suau((k - p.q) / (1 - p.q)), o = p.o; let x = o.x + (p.x - o.x) * u, y = o.y + (p.y - o.y) * u; if (e && s.lloc) [x, y] = aparta(x, y, e.x, e.y);
            const tard = u > 0.5, a = p.seu ? o.a + (p.a - o.a) * u : p.a * Math.min(1, u * 1.6); J.signe(tard ? p.ch : o.ch, x, y, tard ? p.m : o.m + (p.m - o.m) * u, a);
            if (fi_) fi_.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, p.ch, p.m, Math.round(p.a * 100) / 100, ...(p.net ? [Math.round(p.net.x * 10) / 10, Math.round(p.net.y * 10) / 10] : [])]); }
        if (e) {
            if (s.lloc) {
                const t = Math.max(0, (k - 0.1) / (SALT - 0.1)), u = suau(t), dx = s.lloc.x - e.x, dy = s.lloc.y - e.y, m = 21 + (s.lloc.m - 21) * u, cap_ = Math.atan2(dy, dx) + Math.PI / 2, vol_ = t > 0 && t < 1;
                const g_ = t <= 0 ? gir : cap_ * suau(t * 5) * (1 - suau((t - 0.72) / 0.28)); dibuixaEll(J, k < 0.1 ? 'crouch' : vol_ ? (Math.floor(t * 5) % 2 ? 'jjUp' : 'capbussa') : 'normal', e.x + dx * u, e.y + dy * u, g_, m); }
            else dibuixaEll(J, s.desti === 'about' ? 'normal' : 'crouch', e.x, e.y - (s.desti === 'about' ? 0 : H_(k)), gir, 21);
        }
        J.vist = vist;
        if (fi_) marxa(J, fi_);
    }
    const H_ = k => Math.pow(Math.max(0, k - 0.12) / 0.6, 2) * innerHeight;
    function marxa(J, signes) {
        const s = surt; if (s.fet) return; s.fet = true; const W = innerWidth, H = innerHeight, t = Date.now(), ll = NUCLI.LLAVOR;
        if (s.desti === 'about') {
            const e = s.ell, w = 21 * 0.6, files = n => XatuEngine.poseRows(n), llista = n => files(n).flatMap((f, i) => [...f].flatMap((ch, j) => (ch === ' ' ? [] : [[(J.ample || w) * (j - 5.5), (i - 2.5) * 25.2, ch]])));
            J.ctx.font = '21px ' + EINES404.LLETRA; J.ample = J.ctx.measureText('M').width;
            desa('relleu-about', { t, W, H, signes, llavor: ll, des: '404', foco: [s.cx, s.cy], M: 3, xatu: e ? { mida: 21, signes: llista('normal').map(([x, y, ch]) => [e.x + x, e.y + y, ch]), salt: { cx: e.x, cy: e.y, crouch: llista('crouch'), jjUp: llista('jjUp'), capbussa: llista('capbussa') } } : null });
        } else { desa('relleu-enrere', { t, llavor: ll }); desa('relleu-sortida', { t, W, H, signes, des: '404' }); }
        location.href = s.adreça;
    }
    const pinta = joc.pinta; joc.pinta = (J, dt) => { if (surt) pintaSortida(J); else pinta(J, dt); };
    const pas = joc.pas; joc.pas = (J, dt) => { if (!surt) pas(J, dt); };
    const DESTINS = [[/\/projectes\.html$/, 'projectes'], [/\/about\.html$/, 'about'], [/\/(index\.html)?$/, 'home']];
    for (const a of document.querySelectorAll('.main-header a, #accions a, #parla a')) {
        const d = DESTINS.find(q => q[0].test(new URL(a.href).pathname)); if (!d) continue;
        a.addEventListener('pointerenter', () => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.appendChild(l); }, { once: true });
        a.addEventListener('click', e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; if (surt) { e.preventDefault(); return; }
            if (!joc404 || joc404.QUIET || document.hidden) return; e.preventDefault();
            try { comenca(joc404, d[1], a.href); } catch (err) { console.warn('[404] sense transició', err); location.href = a.href; } });
    }
    addEventListener('pageshow', e => { if (e.persisted && surt) location.reload(); });
})();
