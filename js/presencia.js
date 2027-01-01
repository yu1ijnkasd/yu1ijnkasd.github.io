
const PRESENCIA = (() => {
    const DIA = 'nissu-dia', VIU_DIA = 90000;
    let tDia = 0;
    const desaDia = (força) => { if (!força && Date.now() - tDia < 2000) return; tDia = Date.now(); try { if (typeof NUCLI !== 'undefined') localStorage.setItem(DIA, JSON.stringify({ ...dia(), t: Date.now() })); } catch (e) {} };
    let llavorNeix = null, diaNeix = 0;
    const dia = () => { if (typeof NUCLI === 'undefined') return null;
        if (NUCLI.LLAVOR !== llavorNeix) { llavorNeix = NUCLI.LLAVOR; diaNeix = Date.now(); }
        return { llavor: llavorNeix, neix: diaNeix }; };
    let recarrega = false;
    try { recarrega = (performance.getEntriesByType('navigation')[0] || {}).type === 'reload'; } catch (e) {}
    let perAltra = false; try { perAltra = sessionStorage.getItem('recarregada-per-altra') === '1'; sessionStorage.removeItem('recarregada-per-altra'); } catch (e) {}
    if (perAltra) recarrega = false;
    try { const d = JSON.parse(localStorage.getItem(DIA) || 'null');
        if (typeof NUCLI !== 'undefined' && !recarrega && !new URLSearchParams(location.search).has('llavor') && d && Date.now() - d.t < VIU_DIA) { if (d.llavor !== NUCLI.LLAVOR) NUCLI.sembra(d.llavor); llavorNeix = d.llavor; diaNeix = d.neix || d.t; }
    } catch (e) {}
    const fnsDia = [];
    function adopta(o) {
        if (!o || !fnsDia.length) return; const m = dia();
        if (!m || o.llavor === m.llavor || o.neix < m.neix || (o.neix === m.neix && o.llavor < m.llavor)) return;
        NUCLI.sembra(o.llavor); llavorNeix = o.llavor; diaNeix = o.neix; desaDia(true);
        for (const fn of fnsDia) try { fn(); } catch (e) {}
    }
    const camí = location.pathname, p = camí.match(/project-\d+/);
    let vista = document.documentElement.dataset.vista || (p ? p[0] : (camí.split('/').pop().replace(/\.html$/, '') || 'index'));
    const jo = Math.random().toString(36).slice(2, 10);
    const altres = new Map();
    const des = Date.now();
    let estretDes = 0, ampleAnt = 0;
    const ESTIMA = new URLSearchParams(location.search).get('arrossega') === 'no' ? null : 'preveu';
    function estimador() {
        let b = null, h = 0, vx = 0, vy = 0, ini = null;
        const est = t => {
            if (!b) return null;
            const τ = t - b.t;
            const f = τ <= h ? τ : h * Math.max(0, 1 - (τ - h) / 150), c = ini ? Math.max(0, 1 - τ / 60) : 0;
            return { x: b.x + vx * f + (ini ? (ini.x - b.x) * c : 0), y: b.y + vy * f + (ini ? (ini.y - b.y) * c : 0) };
        };
        return (x, y, t) => {
            if (!b || x !== b.x || y !== b.y) {
                const e = est(t), d = b ? t - b.t : Infinity;
                h = b ? Math.min(200, Math.max(16, d)) : 0;
                vx = d < 250 ? (x - b.x) / d : 0; vy = d < 250 ? (y - b.y) / d : 0;
                ini = e; b = { x, y, t };
            }
            return est(t);
        };
    }
    const estJo = estimador(), estAltres = new Map();
    let vora = null, midaAnt = '', midaDes = 0;
    const marcCru = () => {
        const estret = outerWidth < innerWidth, ara = performance.now();
        if (!estret) estretDes = 0; else if (!estretDes || innerWidth !== ampleAnt) estretDes = ara;
        ampleAnt = innerWidth;
        const mida = outerWidth + ',' + innerWidth + ',' + outerHeight + ',' + innerHeight;
        if (mida !== midaAnt) { midaAnt = mida; midaDes = ara; }
        if (!vora || ara - midaDes > 60) vora = { x: Math.max(0, outerWidth - innerWidth) / 2, y: outerHeight - innerHeight };
        return { x: screenX + vora.x, y: screenY + vora.y, w: innerWidth, h: innerHeight,
                 fiable: !(screenX === 0 && screenY === 0 && outerWidth >= screen.width) && (!estret || ara - estretDes < 300) };
    };
    const marc = () => { const m = marcCru(); if (!ESTIMA) return m; const e = estJo(m.x, m.y, performance.now()); return { ...m, x: e.x, y: e.y }; };
    const marcAltra = (id, m) => { if (!ESTIMA || !m) return m; let f = estAltres.get(id); if (!f) estAltres.set(id, f = estimador());
        const e = f(m.x, m.y, performance.now()); return { ...m, x: e.x, y: e.y }; };
    let extra = {};
    const marxats = [];
    const fns = [];
    let canal = null;
    try { canal = new BroadcastChannel('nissu-presencia'); } catch (e) {}
    const viva = () => document.visibilityState === 'visible' && document.hasFocus();
    let empremta = '';
    function avisa() {
        const ara = JSON.stringify([...oberts()].sort()) + viva();
        document.body && document.body.classList.toggle('en-repos', !viva());
        if (ara === empremta) return; empremta = ara;
        for (const fn of fns) try { fn(); } catch (e) {}
    }
    const diu = tipus => { if (tipus !== 'adeu') desaDia(); if (canal) canal.postMessage({ tipus, id: jo, vista, viva: viva(), visible: document.visibilityState === 'visible', t: Date.now(), marc: marcCru(), des, extra, dia: fnsDia.length ? dia() : null }); };
    function oberts() {
        const m = new Map();
        for (const d of altres.values()) m.set(d.vista, (m.get(d.vista) || 0) + 1);
        return m;
    }
    let pendents = null;
    function preguntaQuiHiHa() {
        pendents = new Set(altres.keys()); diu('qui-hi-ha');
        setTimeout(() => { if (!pendents) return; for (const id of pendents) if (!viusPany.has(id)) altres.delete(id); pendents = null; avisa(); }, 1500);
    }
    if (canal) canal.onmessage = e => {
        const d = e.data; if (!d || d.id === jo) return;
        if (d.tipus === 'dia') { adopta(d.dia); return; }
        if (d.tipus === 'recarrega') { try { sessionStorage.setItem('recarregada-per-altra', '1'); } catch (e) {} location.reload(); return; }
        adopta(d.dia);
        if (d.tipus === 'adeu') { const a = altres.get(d.id); if (a) marxats.push({ vista: a.vista, marc: a.marc, t: Date.now() }); altres.delete(d.id); }
        else { altres.set(d.id, { vista: d.vista, viva: d.viva, visible: d.visible, t: Date.now(), marc: d.marc, des: d.des, extra: d.extra || {} }); if (pendents) pendents.delete(d.id); }
        if (d.tipus === 'qui-hi-ha') diu('hi-soc');
        avisa();
    };
    const torna = () => { diu('hi-soc'); avisa(); };
    addEventListener('focus', torna); addEventListener('blur', torna);
    document.addEventListener('visibilitychange', () => { torna(); if (document.visibilityState === 'visible') preguntaQuiHiHa(); });
    addEventListener('pagehide', () => { diu('adeu'); if (!altres.size) try { localStorage.removeItem(DIA); } catch (e) {} });
    addEventListener('pageshow', e => { if (e.persisted) { diu('hi-soc'); preguntaQuiHiHa(); } });
    const PANY = 'nissu-viu-', LOCKS = navigator.locks && navigator.locks.query ? navigator.locks : null, ambPany = new Set(), viusPany = new Set();
    let deixaPany = null;
    const agafaPany = () => { if (!LOCKS || deixaPany) return; LOCKS.request(PANY + jo, () => new Promise(r => { deixaPany = r; })).catch(() => {}); };
    addEventListener('pagehide', () => { if (deixaPany) { deixaPany(); deixaPany = null; } });
    addEventListener('pageshow', e => { if (e.persisted) agafaPany(); });
    agafaPany();
    let mirantPanys = false;
    const miraPanys = () => { if (!LOCKS || mirantPanys || !altres.size) return; mirantPanys = true;
        LOCKS.query().then(s => { mirantPanys = false; const vius = new Set((s.held || []).map(l => l.name)); let fora = false; viusPany.clear();
            for (const id of [...altres.keys()]) {
                if (vius.has(PANY + id)) { ambPany.add(id); viusPany.add(id); }
                else if (ambPany.has(id)) { const a = altres.get(id); marxats.push({ vista: a.vista, marc: a.marc, t: Date.now() }); altres.delete(id); ambPany.delete(id); fora = true; } }
            if (fora) avisa(); }).catch(() => { mirantPanys = false; }); };
    setInterval(miraPanys, 300);
    setInterval(() => { diu('hi-soc'); const ara = Date.now(); let fora = false;
        for (const [id, d] of altres) if (ara - d.t > 12000 && !viusPany.has(id)) { altres.delete(id); fora = true; }
        if (fora) avisa(); }, 3000);
    let marcAnt = '', tMarc = 0;
    const mira = () => { const m = marcCru(), c = m.x + ',' + m.y + ',' + m.w + ',' + m.h;
        if (c !== marcAnt && performance.now() - tMarc > 15) { marcAnt = c; tMarc = performance.now(); diu('hi-soc'); } };
    const bucleMarc = () => { mira(); requestAnimationFrame(bucleMarc); };
    requestAnimationFrame(bucleMarc); setInterval(mira, 500);
    addEventListener('resize', () => { tMarc = 0; mira(); });
    diu('hi-soc'); diu('qui-hi-ha');
    if (recarrega && canal) setTimeout(() => canal.postMessage({ tipus: 'recarrega', id: jo }), 300);
    if (recarrega) setTimeout(() => { if (canal && typeof NUCLI !== 'undefined') { desaDia(true); canal.postMessage({ tipus: 'dia', id: jo, dia: dia() }); } }, 0);
    if (document.body) avisa(); else addEventListener('DOMContentLoaded', avisa);
    return {
        oberts, viva, marc,
        diagnosi: () => ({ vista, jo: marc(), visible: document.visibilityState, altres: [...altres.values()].map(f => ({ vista: f.vista, visible: f.visible, marc: f.marc, extra: f.extra, fa: Date.now() - f.t })) }),
        id: jo, finestres: () => [...altres].map(([id, f]) => ({ id, ...f, marc: marcAltra(id, f.marc) })),
        estima: ESTIMA,
        marxats: () => { const ara = Date.now(); while (marxats.length && ara - marxats[0].t > 4000) marxats.shift(); return marxats; },
        des,
        diaNou: fn => { fnsDia.push(fn); diu('hi-soc'); },
        posa: (clau, valor) => { extra = { ...extra, [clau]: valor }; diu('hi-soc'); },
        canvi: fn => { fns.push(fn); },
        mostra: v => { vista = v; diu('hi-soc'); },
        get vista() { return vista; },
    };
})();
