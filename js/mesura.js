
(() => {
    if (!new URLSearchParams(location.search).has('mesura')) return;
    const original = window.requestAnimationFrame.bind(window);
    let codi = [], intervals = [], tAnt = 0, llargues = [];
    window.requestAnimationFrame = fn => original(t => {
        const a = performance.now(); fn(t); codi.push(performance.now() - a);
    });
    original(function mira(t) { if (tAnt) intervals.push(t - tAnt); tAnt = t; original(mira); });
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) llargues.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: false }); } catch (e) {}
    const ID = Math.random().toString(36).slice(2, 7);
    const movs = new Map();
    const acc = (mapa, clau, x, y) => { let m = mapa.get(clau); if (!m) mapa.set(clau, m = { p: null, q: null, a: [] });
        if (m.p && m.q) m.a.push(Math.hypot(x - 2 * m.p[0] + m.q[0], y - 2 * m.p[1] + m.q[1]));
        m.q = m.p; m.p = [x, y]; };
    const movsP = new Map();
    const mou = (clau, x, y) => { acc(movs, clau, x, y);
        if (typeof PRESENCIA !== 'undefined') { const m = PRESENCIA.marc(); acc(movsP, clau, x + m.x, y + m.y); } };
    const oblida = clau => { movs.delete(clau); movsP.delete(clau); };
    let passos = [], marcAnt = null;
    original(function miraPas() { const x = screenX, y = screenY; if (marcAnt) passos.push(Math.hypot(x - marcAnt[0], y - marcAnt[1])); marcAnt = [x, y]; original(miraPas); });
    let noFiable = 0, perQue = [], compAnt = null, canvisComp = 0;
    original(function miraMarc() { if (typeof PRESENCIA !== 'undefined') { const m = PRESENCIA.marc();
        if (!m.fiable) { noFiable++; if (perQue.length < 4) perQue.push([screenX, screenY, outerWidth, innerWidth, outerHeight, innerHeight].join(',')); } }
        const e = darreraEscenaComp(); if (e !== null) { if (compAnt !== null && e !== compAnt) canvisComp++; compAnt = e; }
        original(miraMarc); });
    let compAra = null; const darreraEscenaComp = () => compAra;
    let errors = []; addEventListener('error', e => { if (errors.length < 3) errors.push((e.message || '') + ' @' + (e.lineno || '')); });
    const historial = [], ENVIA = new URLSearchParams(location.search).get('mesura') === 'envia';
    let nResize = 0, darreraEscena = null; addEventListener('resize', () => nResize++);
    const estatPresencia = () => {
        if (typeof PRESENCIA === 'undefined') return null;
        const ara = Date.now();
        return PRESENCIA.diagnosi().altres.map(f => {
            const per = [];
            if (f.vista !== 'projectes') per.push('vista ' + f.vista);
            if (!f.visible) per.push('no es veu');
            if (!f.marc || !f.marc.fiable) per.push('no se sap on és');
            if (f.extra && f.extra.tria) per.push('ha triat un projecte');
            if (f.fa > 6000) per.push('calla fa ' + Math.round(f.fa / 1000) + ' s');
            return per.length ? 'descartada (' + per.join(', ') + ')' : 'compartida';
        });
    };
    let compartidesAnt = -1;
    setInterval(() => {
        const e = estatPresencia(), n = e ? e.filter(x => x === 'compartida').length : 0;
        if (n !== compartidesAnt) { console.info('[mesura] finestres compartides:', n, e); compartidesAnt = n; }
    }, 250);
    setInterval(() => {
        const s = a => a.reduce((x, y) => x + y, 0), max = a => a.length ? Math.max(...a) : 0;
        const p = { fotogrames: intervals.length, codiMitjà: +(s(codi) / (codi.length || 1)).toFixed(1), codiMàx: +max(codi).toFixed(1),
                    intervalMàx: +max(intervals).toFixed(1), salts: intervals.filter(x => x > 33).length, tasquesLlargues: llargues.slice(), presència: estatPresencia() };
        p.mida = innerWidth + '×' + innerHeight; p.resizes = nResize; nResize = 0;
        p.navegador = /Chrome/.test(navigator.userAgent) ? 'chrome' : /Safari/.test(navigator.userAgent) ? 'safari' : 'altre';
        const totes = [...movs.values()].flatMap(m => m.a).sort((x, y) => x - y), pitjor = {};
        for (const [c, m] of movs) { if (m.a.length) pitjor[c] = +Math.max(...m.a).toFixed(1); m.a = []; }
        const resumeix = mapa => { const t = [...mapa.values()].flatMap(m => m.a).sort((x, y) => x - y); for (const m of mapa.values()) m.a = [];
            return { màx: +(t[t.length - 1] || 0).toFixed(1), p99: +(t[Math.floor(t.length * 0.99)] || 0).toFixed(1), p90: +(t[Math.floor(t.length * 0.9)] || 0).toFixed(1), n8: t.filter(x => x > 8).length }; };
        p.sotracsPantalla = resumeix(movsP);
        { const mov = passos.filter(x => x > 0); let quiets = 0; for (let i = 1; i < passos.length - 1; i++) if (!passos[i] && passos[i - 1] && passos[i + 1]) quiets++;
          p.finestraMou = { fot: mov.length, quietsEnmig: quiets, pasMàx: +Math.max(0, ...mov).toFixed(0), pasMitjà: +(mov.reduce((a, b) => a + b, 0) / (mov.length || 1)).toFixed(1) }; passos = []; }
        p.sotracs = { màx: +(totes[totes.length - 1] || 0).toFixed(1), p99: +(totes[Math.floor(totes.length * 0.99)] || 0).toFixed(1), n8: totes.filter(x => x > 8).length, pitjor };
        p.id = ID; p.llavor = typeof NUCLI !== 'undefined' ? NUCLI.LLAVOR : null; p.errors = errors; errors = []; p.noFiable = noFiable; p.perQue = perQue; p.canvisComp = canvisComp; noFiable = 0; perQue = []; canvisComp = 0;
        p.codiP90 = +(codi.slice().sort((x, y) => x - y)[Math.floor(codi.length * 0.9)] || 0).toFixed(1);
        p.talls = Object.fromEntries(Object.entries(talls).map(([k, v]) => [k, +(v / (nTalls || 1)).toFixed(1)])); talls = {}; nTalls = 0;
        historial.push(p); if (historial.length > 60) historial.shift();
        if (ENVIA) try { fetch('http://127.0.0.1:8431/', { method: 'POST', body: JSON.stringify({ t: Date.now(), ...p, escena: darreraEscena }) }).catch(() => {}); } catch (e) {}
        console.info('[mesura]', `${p.fotogrames} fot/2s · codi ${p.codiMitjà} ms (màx ${p.codiMàx}) · pitjor interval ${p.intervalMàx} ms · ${p.salts} salts >33ms` +
            (p.tasquesLlargues.length ? ` · tasques llargues ${p.tasquesLlargues.join(', ')} ms` : ''), p.presència || '');
        codi = []; intervals = []; llargues = [];
    }, 2000);
    const escena = e => { darreraEscena = e; };
    let talls = {}, nTalls = 0;
    const tall = t => { for (const k in t) talls[k] = (talls[k] || 0) + t[k]; nTalls++; };
    if (new URLSearchParams(location.search).has('baixa')) {
        const fase = f => { if (ENVIA) fetch('http://127.0.0.1:8431/', { method: 'POST', body: JSON.stringify({ fase: f, t: Date.now() }) }).catch(() => {}); };
        const PLA = [[6, 0, 0, 'patró'], [10, 0, 0.3, 'túnel-baixa'], [6, 0.3, 0.3, 'túnel-quiet'],
                     [10, 0.3, 0.85, 'figura-baixa'], [6, 0.85, 0.85, 'figura-quiet']];
        const t0 = performance.now() + 4000; let ara = -1;
        const pas = () => {
            const t = (performance.now() - t0) / 1000; if (t < 0) return requestAnimationFrame(pas);
            let acc = 0, k = 0; while (k < PLA.length && t > acc + PLA[k][0]) acc += PLA[k++][0];
            if (k >= PLA.length) return fase('fi-baixa');
            if (k !== ara) { ara = k; fase(PLA[k][3]); }
            const [d, a, b] = PLA[k], alt = document.documentElement.scrollHeight - innerHeight;
            scrollTo(0, (a + (b - a) * (t - acc) / d) * alt); requestAnimationFrame(pas);
        };
        requestAnimationFrame(pas);
    }
    window.MESURA = { historial, escena, mou, oblida, tall, comp: c => { compAra = c; }, get escenaAra() { return darreraEscena; } };
    console.info('[mesura] activa: cada 2 s, a la consola');
})();
