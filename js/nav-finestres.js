
(() => {
    if (typeof PRESENCIA === 'undefined') return;
    const lis = [...document.querySelectorAll('.main-header nav > ul > li')]; if (!lis.length) return;
    let clau = '';
    window.DAVANT = Date.now(); let voraDita = null;
    const alDavant = () => { window.DAVANT = Date.now(); PRESENCIA.posa('davant', window.DAVANT); };
    addEventListener('focus', alDavant); PRESENCIA.posa('davant', window.DAVANT);
    const diuVora = () => { const v = Math.max(0, outerHeight - innerHeight); if (v !== voraDita) { voraDita = v; PRESENCIA.posa('vora', v); } };
    window.FRANJA = (w, totes, y0, y1, x0 = 0, x1 = w.w) => {
        let l = [[x0, x1]]; for (const f of totes) { if (f === w || f.davant < w.davant || (f.davant === w.davant && f.id > w.id)) continue;
            if (f.y - f.vora >= w.y + y1 || f.y + f.h <= w.y + y0) continue; const a = f.x - w.x, b = a + f.w;
            l = l.flatMap(([p, q]) => b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(r => r[1] > r[0])); }
        return l.sort((a, b) => b[1] - b[0] - a[1] + a[0])[0] || [0, 0]; };
    { const e = document.createElement('style'); e.textContent = 'html.sense-xatu .nav-brand-ascii{display:none!important}html.sense-xatu .nav-brand-nom{visibility:visible!important}html.sense-xatu #xatu-free .xf-pre,html.sense-xatu #xatu-free .xf-say,html.sense-xatu #xatu-free .xf-extra{visibility:hidden!important}'; document.head.appendChild(e); }
    let amo = null, camina = null;
    function passeig(entra, dir) {
        const el = document.getElementById('xatu-free'); if (!el) return Promise.resolve();
        const r = el.getBoundingClientRect(), lluny = dir > 0 ? innerWidth - r.left + 30 : -(r.right + 30), X = window.XatuFree;
        const de = entra ? lluny : 0, a = entra ? 0 : lluny, t0 = performance.now(), DUR = entra ? 900 : 700;
        return new Promise(fi => { const pas = () => { const q = Math.min(1, (performance.now() - t0) / DUR), e = entra ? 1 - (1 - q) ** 2 : q * q;
            el.style.translate = (de + (a - de) * e).toFixed(1) + 'px 0';
            if (X && X.set) { const pp = ['carrega2', 'carrega3']; try { X.set(pp[Math.floor(q * DUR / 140) % 2]); } catch (e_) {} }
            if (q < 1) requestAnimationFrame(pas); else { el.style.translate = ''; try { X && X.set && X.set('normal'); } catch (e_) {} fi(); } }; pas(); });
    }
    function unXatu() {
        const m = PRESENCIA.marc(), totes = [{ id: PRESENCIA.id, vista: PRESENCIA.vista, x: m ? m.x : 0, des: PRESENCIA.des, tv: window.__tVivaPP || 0 }, ...PRESENCIA.finestres().filter(f => f.visible).map(f => ({ id: f.id, vista: f.vista, x: f.marc ? f.marc.x : 0, des: f.des, tv: (f.extra && f.extra.tViva) || 0 }))];
        const totsMeus = [{ id: PRESENCIA.id, vista: PRESENCIA.vista, llistat: window.__llistatPP }, ...PRESENCIA.finestres().filter(f => f.visible).map(f => ({ id: f.id, vista: f.vista, llistat: f.extra && f.extra.llistat }))];
        totes.forEach(f => { const g = totsMeus.find(x => x.id === f.id); f.llistat = g && g.llistat !== undefined ? !!g.llistat : totsMeus.some(x => x.id !== f.id && x.vista === f.vista && x.llistat === false); });
        totes.forEach(f => { const g = f.id === PRESENCIA.id ? window.__segueixPP : (PRESENCIA.finestres().find(x => x.id === f.id) || {}).extra?.segueix; if (g) f.llistat = true; });
        const projectes = totes.filter(f => /^(project-|404$)/.test(f.vista) && !f.llistat);
        const seu = (f, k) => (f.id === PRESENCIA.id ? window['__' + k] : ((PRESENCIA.finestres().find(x => x.id === f.id) || {}).extra || {})[k]);
        const tv404 = Math.max(0, ...totes.filter(f => f.vista === '404').map(f => f.tv)), cridat = Math.max(0, ...totes.filter(f => f.vista === 'about').map(f => seu(f, 'crida404') || 0));
        const juga = f => f.vista !== '404' || (seu(f, 'juga404') && tv404 > cridat);
        const on = projectes.length ? projectes.sort((a, b) => b.tv - a.tv || b.des - a.des || (a.id < b.id ? -1 : 1))[0] : totes.sort((a, b) => a.x - b.x || (a.id < b.id ? -1 : 1))[0];
        const casa = totes.find(f => f.vista === 'about'), on_ = projectes.some(juga) || !casa ? on : casa;
        const meu = on_.id === PRESENCIA.id, era = amo; amo = window.AMO_XATU = on_.id;
        if (camina) return;
        const html = document.documentElement, tinc = !html.classList.contains('sense-xatu');
        if (meu === tinc) return;
        const altra = totes.find(f => f.id === (meu ? era : on_.id)), dir = altra && m ? Math.sign(altra.x - m.x) || 1 : 1;
        if (!altra || era === null || !/^project-/.test(PRESENCIA.vista)) { html.classList.toggle('sense-xatu', !meu); return; }
        if (meu) { const t0 = Date.now(), de = altra.id;
            camina = new Promise(fet => { const mira = () => { const f = PRESENCIA.finestres().find(g => g.id === de);
                if (!f || !f.visible || ((f.extra && f.extra.xatuFora) || 0) > t0 - 300 || Date.now() - t0 > 1600) fet(); else setTimeout(mira, 50); }; mira(); })
                .then(() => { html.classList.remove('sense-xatu'); return passeig(true, dir); }).finally(() => { camina = null; }); }
        else camina = passeig(false, dir).finally(() => { html.classList.add('sense-xatu'); PRESENCIA.posa('xatuFora', Date.now()); camina = null; });
    }
    const ésVista = f => !!(f.extra && f.extra.grup && f.extra.grup.g === 'vista');
    function participants(peu) {
        const jo = PRESENCIA.marc(), fs = PRESENCIA.finestres();
        const visibles = [jo, ...fs.filter(f => f.visible).map(f => f.marc)].filter(Boolean);
        const darrere = f => !f.visible && f.marc && visibles.some(v => Math.abs(v.x - f.marc.x) < 2 && Math.abs(v.y - f.marc.y) < 2 && Math.abs(v.w - f.marc.w) < 2 && Math.abs(v.h - f.marc.h) < 2);
        const tots = fs.filter(f => f.marc && f.marc.fiable && !(f.extra && f.extra.tria) && !ésVista(f) && (!peu || (f.extra && f.extra.peu)) && (f.visible || (/^project-/.test(f.vista) && f.vista === PRESENCIA.vista && !darrere(f)))).map(f => ({ x: f.marc.x, id: f.id, marc: f.marc }));
        if (jo && jo.fiable && !window.__vistaPP && (!peu || tincPeu)) tots.push({ x: jo.x, id: PRESENCIA.id, marc: jo });
        const w = tots.map(f => { const x = f.id === PRESENCIA.id ? { davant: window.DAVANT, vora: voraDita } : (fs.find(g => g.id === f.id) || {}).extra || {}; return { ...f, ...f.marc, id: f.id, davant: x.davant || 0, vora: x.vora ?? 88 }; });
        w.forEach(f => { f.franja = peu ? FRANJA(f, w, f.h - 64, f.h) : FRANJA(f, w, 0, 94); });     const bones = w.filter(f => f.franja[1] - f.franja[0] >= 240);
        return (bones.length ? bones : w.sort((a, b) => b.davant - a.davant).slice(0, 1)).sort((a, b) => a.x + a.franja[0] - b.x - b.franja[0] || (a.id < b.id ? -1 : 1));
    }
    const part = (tots, id, els = lis) => { const n = Math.max(1, tots.length), idx = tots.findIndex(f => f.id === id); return els.map((li, j) => Math.min(n - 1, Math.floor(j * n / els.length)) === idx); };
    const peuEl = document.querySelector('footer'), peuAs = peuEl ? [...peuEl.querySelectorAll(':scope > a, :scope > .mes')] : [];
    let tincPeu = false, clauPeu = '';
    function repartPeu() {
        const t = !!peuEl && peuEl.offsetHeight > 0 && peuAs.length > 0; if (t !== tincPeu) { tincPeu = t; PRESENCIA.posa('peu', t ? 1 : 0); }
        if (!tincPeu) return;
        const jo = PRESENCIA.marc(); let tots = [{ id: PRESENCIA.id }];
        if (jo && jo.fiable && !window.__vistaPP) tots = participants(true);
        const meu = tots.find(f => f.id === PRESENCIA.id), fr = meu && meu.franja, e = peuEl.style, pl = fr && fr[0] > 1 ? fr[0] + 24 + 'px' : '', pr = fr && innerWidth - fr[1] > 1 ? innerWidth - fr[1] + 24 + 'px' : '';
        if (PRESENCIA.vista !== 'about') { if (e.paddingLeft !== pl) e.paddingLeft = pl; if (e.paddingRight !== pr) e.paddingRight = pr; }
        const c = tots.length + ':' + tots.findIndex(f => f.id === PRESENCIA.id); if (c === clauPeu) return; clauPeu = c;
        const p = part(tots, PRESENCIA.id, peuAs); peuAs.forEach((a, j) => { a.style.display = p[j] ? '' : 'none'; });
    }
    const capçal = document.querySelector('.main-header'), còpies = [];
    function navDeSota() {
        const v = window.__vistaPP, jo = PRESENCIA.marc(), hs = [capçal, ...còpies];
        if (!v || !jo) { hs.forEach((h, i) => { if (i) h.style.display = 'none'; else { h.style.left = h.style.top = h.style.width = ''; } }); return false; }
        const tots = participants();
        const sota = [v.m, v.gal].map(id => tots.find(f => f.id === id)).filter(f => f && f.marc.x < jo.x + jo.w && f.marc.x + f.marc.w > jo.x && f.marc.y < jo.y + jo.h && f.marc.y + f.marc.h > jo.y);
        while (còpies.length < sota.length - 1) { const c = capçal.cloneNode(true); c.classList.add('nav-copia'); c.querySelectorAll('.nav-brand-ascii').forEach(e => e.remove()); capçal.after(c); còpies.push(c); }
        [capçal, ...còpies].forEach((h, i) => { const f = sota[i];
            if (!f) { if (i) h.style.display = 'none'; else h.style.left = '-99999px'; return; }
            h.style.display = ''; h.style.left = (f.marc.x - jo.x) + 'px'; h.style.top = (f.marc.y - jo.y) + 'px'; h.style.width = f.marc.w + 'px';
            const p = part(tots, f.id); h.querySelectorAll('nav > ul > li').forEach((li, j) => { const d = p[j] ? '' : 'none'; if (li.style.display !== d) li.style.display = d; }); });
        return true;
    }
    const bucleNav = () => { if (window.__vistaPP) navDeSota(); requestAnimationFrame(bucleNav); }; requestAnimationFrame(bucleNav);
    function reparteix() {
        unXatu(); repartPeu();
        if (navDeSota()) { clau = ''; return; }
        const jo = PRESENCIA.marc(); let tots = [{ id: PRESENCIA.id }];
        if (jo && jo.fiable) tots = participants();
        const meu = tots.find(f => f.id === PRESENCIA.id), fr = meu && meu.franja, e = capçal.style, pl = fr && fr[0] > 1 ? fr[0] + 24 + 'px' : '', pr = fr && innerWidth - fr[1] > 1 ? innerWidth - fr[1] + 24 + 'px' : '';
        if (e.paddingLeft !== pl) e.paddingLeft = pl; if (e.paddingRight !== pr) e.paddingRight = pr;
        const c = tots.length + ':' + tots.findIndex(f => f.id === PRESENCIA.id); if (c === clau) return; clau = c;
        const p = part(tots, PRESENCIA.id); lis.forEach((li, j) => { li.style.display = p[j] ? '' : 'none'; });
    }
    PRESENCIA.canvi(reparteix); setInterval(() => { diuVora(); reparteix(); }, 250); diuVora(); reparteix();
    let m0 = ''; const segueix = () => { const m = JSON.stringify([PRESENCIA.marc(), PRESENCIA.finestres().map(f => f.marc && [f.marc.x, f.marc.y, f.marc.w, f.marc.h])]); if (m !== m0) { m0 = m; reparteix(); } requestAnimationFrame(segueix); }; requestAnimationFrame(segueix);
})();
