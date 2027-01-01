
(function (arrel) {
    "use strict";
    const BUIDES = new Set(`a al als amb aquell aquella aquells aquelles aquest aquesta aquests aquestes allò així
        cap com d de del dels des dins dues dos el els em en entre era eren es és està estan fa fer fins ha han
        hi i jo l la les li lo ma mai me més meu meva molt na ni no nos o on per però perquè que qui quina quin
        s sa se seu seva seus seves si sense ser sinó sobre són també tan tant te tot tota tots totes tres u un
        una uns unes va van vaig vas ja n ns cada mateix mateixa només sempre cop molt molta moltes
        tenia tenien havia havien ens us vegada aquí allà doncs així tal ho altre altres
        quan durant també més després primer final qual veure fer fet feta manera part moment través partir`.split(/\s+/));
    const sensePunts = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const BUIDES_ = new Set([...BUIDES].map(sensePunts));
    const arrelDe = p => { const q = p.length > 4 ? p.replace(/(aven|ava|ades|ada|ats|at|ant|ar|en|es|a|e|s)$/, '') : p; return q.length > 6 ? q.slice(0, 6) : q; };
    function termes(t) {
        return (sensePunts(t).replace(/[’']/g, ' ').match(/[a-z·]+/g) || [])
            .filter(p => p.length > 2 && !BUIDES_.has(p)).map(arrelDe);
    }
    const frases = p => p.split(/(?<=[.!?:])\s+(?=[A-ZÀ-Ý«“])/).map(s => s.trim()).filter(Boolean);
    const paraules = s => s.split(/\s+/).filter(Boolean).length;
    function tf(ts) { const v = new Map(); ts.forEach(t => v.set(t, (v.get(t) || 0) + 1)); return v; }
    function cosinus(a, b, idf) {
        let s = 0, na = 0, nb = 0;
        a.forEach((c, t) => { const w = c * (idf.get(t) || 0); na += w * w; if (b.has(t)) s += w * b.get(t) * (idf.get(t) || 0); });
        b.forEach((c, t) => { const w = c * (idf.get(t) || 0); nb += w * w; });
        return na && nb ? s / Math.sqrt(na * nb) : 0;
    }
    const mèdia = m => ({ tipus: m.tagName === 'VIDEO' ? 'vídeo' : 'imatge', src: m.getAttribute('src'),
        alt: m.getAttribute('alt') || m.getAttribute('title') || '', so: m.tagName === 'VIDEO' && !m.hasAttribute('muted'),
        mini: m.hasAttribute('data-miniatura') ? +m.getAttribute('data-miniatura') : null,
        petit: m.getAttribute('data-petit') || null });
    function llegeix(html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const art = doc.querySelector('article') || doc.body;
        const fitxa = [...art.querySelectorAll('dl dt')].map(dt => [dt.textContent.trim(), dt.nextElementSibling?.textContent.trim()]);
        return {
            títol: art.querySelector('h1')?.textContent.trim() || '',
            fitxa,
            paràgrafs: [...art.querySelectorAll(':scope > p')].filter(p => !p.querySelector('a') || p.textContent.length > 80)
                .map(p => p.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean),
            imatges: [...art.querySelectorAll('img, video')].filter(m => !m.closest('header')).map(mèdia),
            portada: [...art.querySelectorAll('header img, header video')].map(mèdia),
            cites: [...art.querySelectorAll('blockquote')].map(b => [...b.querySelectorAll('p')].map(p => p.innerText || p.textContent)),
            enllaços: [...art.querySelectorAll(':scope > p a')].map(a => ({ href: a.getAttribute('href'), text: a.textContent.trim() }))
        };
    }
    function tria(paràgrafs, opcions = {}) {
        const màxim = opcions.màxim || 38;
        const P = paràgrafs.map((text, i) => ({ i, text, frases: frases(text).map(f => ({ f, t: termes(f) })) }));
        const totes = P.flatMap(p => p.frases);
        const df = new Map();
        totes.forEach(x => new Set(x.t).forEach(t => df.set(t, (df.get(t) || 0) + 1)));
        const idf = new Map([...df].map(([t, n]) => [t, Math.log(1 + totes.length / n)]));
        const dp = new Map();
        P.forEach(p => new Set(p.frases.flatMap(x => x.t)).forEach(t => dp.set(t, (dp.get(t) || 0) + 1)));
        const ditAbans = new Set();
        return P.map(p => {
            const opcions_ = p.frases.map((x, k) => {
                const resta = tf(p.frases.filter((_, j) => j !== k).flatMap(y => y.t));
                const central = p.frases.length > 1 ? cosinus(tf(x.t), resta, idf) : 1;
                const fils = [...new Set(x.t)].filter(t => dp.get(t) >= 2);
                const fil = Math.min(1, fils.length / 4);
                const propis = (x.f.match(/(?<!^|[.!?]\s)\b[A-ZÀ-Ý][a-zà-ÿ·]+/g) || []).length + (x.f.match(/\d{2,}/g) || []).length;
                const concreta = Math.min(1, propis / 3);
                const n = paraules(x.f);
                const enrere = /^(això|aquest|aquesta|aquests|aquestes|així|és per això|tot i)(?=[\s,])/i.test(x.f) ? 0.6 : 1;
                const mida = n < 7 ? 0.45 : n > màxim ? Math.max(0.35, 1 - (n - màxim) / 40) : 1;
                const obre = k === 0 ? 1.15 : 1;
                const punts = (0.45 * central + 0.30 * fil + 0.25 * concreta) * mida * enrere * obre;
                return { k, f: x.f, n, punts, prova: { central: +central.toFixed(2), fil: fils.slice(0, 4), concreta: propis, mida: +mida.toFixed(2), enrere: enrere < 1 } };
            });
            const pes = t => (idf.get(t) || 0);
            const quines = [], caigudes = [];
            opcions_.forEach(o => {
                const ts = [...new Set(p.frases[o.k].t)];
                const tot = ts.reduce((s, t) => s + pes(t), 0) || 1;
                const nou = ts.filter(t => !ditAbans.has(t)).reduce((s, t) => s + pes(t), 0) / tot;
                const fils = ts.filter(t => dp.get(t) >= 2).length;
                o.prova.nou = +nou.toFixed(2);
                if (nou < (opcions.redundant ?? 0.08) || (o.n < 5 && !fils)) { caigudes.push(o.k); o.prova.cau = true; return; }
                quines.push(o.k); ts.forEach(t => ditAbans.add(t));
            });
            const triades = quines.map(k => opcions_[k].f);
            const tongades = [];
            triades.forEach(f => { const l = tongades[tongades.length - 1];
                if (l && paraules(l + ' ' + f) <= (opcions.tongada || 42)) tongades[tongades.length - 1] = l + ' ' + f; else tongades.push(f); });
            return { i: p.i, text: p.text, diu: triades.join(' '), triades, tongades, quines, caigudes, opcions: opcions_,
                     termes: tf(p.frases.flatMap(x => x.t)), idf };
        });
    }
    function reparteix(batecs, imatges, opcions = {}) {
        const llindar = opcions.llindar ?? 0.08, perBatec = opcions.perBatec || 2;
        const idf = batecs[0]?.idf || new Map();
        const parells = [];
        imatges.forEach((im, j) => {
            const v = tf(termes(im.alt));
            batecs.forEach(b => {
                const comuns = [...v.keys()].filter(t => b.termes.has(t));
                const s = cosinus(v, b.termes, idf) * (1 + 0.3 * Math.max(0, comuns.length - 1));
                if (comuns.length) parells.push({ j, b: b.i, s, comuns });
            });
        });
        parells.sort((a, b) => b.s - a.s);
        const feta = new Set(), quantes = new Map(), assig = batecs.map(() => []);
        for (const x of parells) {
            if ((x.comuns.length < 2 && x.s < 0.3) ||
                x.s < llindar || feta.has(x.j) || (quantes.get(x.b) || 0) >= perBatec) continue;
            feta.add(x.j); quantes.set(x.b, (quantes.get(x.b) || 0) + 1);
            assig[x.b].push({ ...imatges[x.j], j: x.j, s: +x.s.toFixed(2), comuns: x.comuns });
        }
        return { perBatec: assig, soles: imatges.map((im, j) => ({ ...im, j })).filter(x => !feta.has(x.j)) };
    }
    function agrupa(B, C, { anys = false, proj = '' } = {}) {
        const moltes = anys && C.imatges.length > 2 * B.length;
        const R = reparteix(B, C.imatges, moltes ? { perBatec: Math.ceil(C.imatges.length / B.length) } : {});
        if (!moltes) R.perBatec[B.length - 1].push(...R.soles.map(x => ({ ...x, sola: true })));
        else R.soles.forEach(x => { let k = 0; R.perBatec.forEach((l, i) => { if (l.length < R.perBatec[k].length) k = i; });
            R.perBatec[k].push({ ...x, sola: true }); });
        B.forEach((b, i) => { b.fotos = R.perBatec[i]; });
        if (proj === '01' && B[10] && !B[10].fotos.length) { const k = B[9].fotos.findIndex(m => /_5\.webp/.test(m.src));
            if (k >= 0) B[10].fotos = B[9].fotos.splice(k, 1); }
        if (C.portada.length) B[0].fotos = [...C.portada.map(x => ({ ...x, portada: true })), ...B[0].fotos].slice(0, 2);
        return B;
    }
    function respon(pregunta, batecs, llindar = 0.15) {
        const v = tf(termes(pregunta)), idf = batecs[0]?.idf || new Map();
        let millor = null;
        batecs.forEach(b => b.opcions.forEach(o => {
            const s = cosinus(v, tf(termes(o.f)), idf) + 0.15 * cosinus(v, b.termes, idf);
            if (!millor || s > millor.s) millor = { b: b.i, k: o.k, s };
        }));
        if (!millor || millor.s < llindar) return null;
        const b = batecs[millor.b], o = b.opcions[millor.k];
        let frase = o.f;
        if (o.n < 14 && b.opcions[millor.k + 1]) frase += ' ' + b.opcions[millor.k + 1].f;
        return { ...millor, frase, comuns: [...v.keys()].filter(t => termes(o.f).includes(t)) };
    }
    const TRIA = { llegeix, tria, reparteix, agrupa, respon, termes, frases };
    if (typeof module !== 'undefined') module.exports = TRIA; else arrel.TRIA = TRIA;
})(this);
