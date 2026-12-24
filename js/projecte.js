
    (async function () {
        'use strict';
        const Q = new URLSearchParams(location.search);
        const DEPURA = Q.get('d') === '1';
        const PROJ = Q.get('p') || (location.pathname.match(/project-(\d+)\//) || [])[1] || ((document.documentElement.dataset.vista || '').match(/project-(\d+)/) || [])[1] || '01';
        const ARREL = `../project-${PROJ}/`;
        const { TAU, ANGLE_AURI, LLEI, weyl, tinta } = NUCLI;
        const X = window.XatuFree, XE = window.XatuEngine;
        if (Q.get('llavor')) NUCLI.sembra(Q.get('llavor'));
        try { const e_ = JSON.parse(sessionStorage.getItem('relleu-enrere') || 'null'); sessionStorage.removeItem('relleu-enrere'); if (e_ && Date.now() - e_.t < 8000 && e_.llavor) NUCLI.sembra(e_.llavor); } catch (e) {}
        const LLAVOR = NUCLI.LLAVOR;
        const PHI = 1.6180339887498949;
        const sort = (n, k) => { const x = (LLAVOR + n) * Math.pow(PHI, k); return x - Math.floor(x); };
        const QUIET = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const cel = document.getElementById('escena'), ctx = cel.getContext('2d'); const ctxEscena = ctx;
        { const st_ = document.createElement('style'); st_.textContent = 'html body #xatu-free .xf-extra button.ara.seg{opacity:.4;transition:opacity .25s}' +
            'html body #xatu-free .xf-extra button.ara.seg:hover,html body #xatu-free .xf-extra button.ara.seg:focus-visible{opacity:1}'; document.head.appendChild(st_); }
        const fita = document.getElementById('fita'), viu = document.getElementById('viu');
        let W = 0, H = 0, DPR = 1, LLETRA = 'monospace';
        const BLAU = getComputedStyle(document.documentElement).getPropertyValue('--blau').trim() || '#0035d4';
        let celW = 0, celH = 0, celDPR = 0;
        function mida() {
            DPR = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
            if (W > celW || H > celH || DPR !== celDPR) {
                celDPR = DPR; celW = Math.max(W, screen.width || 0); celH = Math.max(H, screen.height || 0);
                cel.width = Math.round(celW * DPR); cel.height = Math.round(celH * DPR);
                cel.style.width = celW + 'px'; cel.style.height = celH + 'px'; cel.style.right = 'auto'; cel.style.bottom = 'auto';
            }
            LLETRA = getComputedStyle(document.body).fontFamily;
        }
        mida();
        let RELLEU = null;
        let CAIXA_B = null;
        try { const b_ = JSON.parse(sessionStorage.getItem('relleu-B') || 'null'); sessionStorage.removeItem('relleu-B');
            if (b_ && b_.signes && b_.signes.length && b_.id === PROJ && Date.now() - b_.t < 8000) {
                const kx = W / b_.W, ky = H / b_.H, perN = new Map();
                for (const [x, y, ch, mida_, a, n] of b_.signes) { const g = { x: x * kx, y: y * ky, ch, mida: mida_, a, n }; if (!perN.has(n) || perN.get(n).a < a) perN.set(n, g); }
                CAIXA_B = { perN, viu: true };
                const [cx, cy] = b_.centre || [W / 2, H / 2], v = b_.vZoom || 0, t0 = performance.now(), TAU_ = 0.9;
                for (const g of perN.values()) { g.x0 = g.x; g.y0 = g.y; }
                const carrega = () => {
                    if (!CAIXA_B.viu) return;
                    const t = (performance.now() - t0) / 1000, sc = 1 + v * TAU_ * (1 - Math.exp(-t / TAU_)) + v * 0.06 * t;
                    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#fff';
                    for (const g of perN.values()) { g.x = cx + (g.x0 - cx) * sc; g.y = cy + (g.y0 - cy) * sc;
                        ctx.globalAlpha = Math.min(1, g.a); ctx.font = g.mida + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; ctx.fillText(g.ch, g.x, g.y); }
                    ctx.globalAlpha = 1;
                    requestAnimationFrame(carrega);
                };
                carrega();
            } } catch (e) { CAIXA_B = null; }
        let DE_SOBRE_MI = false;
        try { const r_ = JSON.parse(sessionStorage.getItem('relleu-projecte') || 'null'); sessionStorage.removeItem('relleu-projecte');
            if (r_ && r_.id === PROJ && Date.now() - r_.t < 8000 && r_.signes.length) {
                const kx = W / r_.W, ky = H / r_.H;
                DE_SOBRE_MI = !!r_.inici;
                RELLEU = r_.signes.map(([x, y, ch, mida_, a]) => ({ x: x * kx, y: y * ky, ch, mida: mida_, a }));
                ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#fff';
                for (const g of RELLEU) { ctx.globalAlpha = g.a; ctx.font = g.mida + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; ctx.fillText(g.ch, g.x, g.y); }
                ctx.globalAlpha = 1;
                if (DE_SOBRE_MI) RELLEU = null;
            } } catch (e) { RELLEU = null; }
        const TEXT_BRUT = await (await fetch(ARREL + 'contingut.html', { cache: 'no-store' })).text();
        const TEXT_C = TEXT_BRUT;
        const ANY_DE = new Map();
        new DOMParser().parseFromString(TEXT_BRUT, 'text/html').querySelectorAll('article section[data-any] :is(img, video)')
            .forEach(m => ANY_DE.set(m.getAttribute('src'), m.closest('section').dataset.any));
        const ANYS = [...new Set(ANY_DE.values())];
        let posaLíniaFitxa = null;
        const CARTES_DE = PROJ === '06' ? Object.fromEntries(['2023', '2024', '2025', '2026'].map(a => [a, { arrel: new URL(`img/cartes-${a}/`, document.baseURI).href,
            diu: `/Les cartes del ${a - 1}. Arrossega per moure't; la roda, per acostar-t'hi.` }])) : {};
        const JOCS_CARTES = Object.fromEntries(Object.entries(CARTES_DE).map(([a, c]) => [a, c.arrel]));
        const hiHaCartes = () => Object.keys(CARTES_DE).length > 0 && (!FILTRE || !!CARTES_DE[FILTRE]);
        const diuCartes = () => CARTES_DE[FILTRE] ? CARTES_DE[FILTRE].diu : "/Les cartes de totes les edicions. Arrossega per moure't; la roda, per acostar-t'hi.";
        let cartesSegons = () => {}, posaPortaCartes = () => {};
        let FILTRE = ANYS.includes(Q.get('any')) ? Q.get('any') : null;
        const alfaFiltre = f => { const obj = (!FILTRE || f.any === FILTRE) ? 1 : 0, ara_ = performance.now();
            if (f.fa === undefined) { f.fa = obj; f.faT = ara_; }
            const dt = Math.min(0.1, (ara_ - f.faT) / 1000); f.faT = ara_; f.fa += (obj - f.fa) * Math.min(1, dt * 9);
            if (Math.abs(obj - f.fa) < 0.004) f.fa = obj; return f.fa; };
        let caixaAnys = null;
        if (ANYS.length) {
            const ix = document.createElement('nav'); ix.id = 'anys'; ix.setAttribute('aria-label', 'Edicions');
            const st = document.createElement('style');
            st.textContent = '#anys{position:fixed;z-index:21;display:flex;flex-wrap:wrap;max-width:24em;gap:0 .9rem;font:var(--cos)/1.5 var(--mono);white-space:nowrap}' +
                '#anys button{all:unset;cursor:pointer;opacity:.5;transition:opacity .2s}#anys button:hover,#anys button:focus-visible{opacity:.85}#anys button:focus-visible{outline:1px solid #fff;outline-offset:3px}' +
                '#anys button[aria-current]{opacity:1;text-decoration:underline;text-underline-offset:.25em}' +
                'html.fitxa-fora #anys,html.galeria-pp #anys,html.segueix-pp #anys{opacity:0;pointer-events:none}' +
                'html.galeria-pp #cartes-espai,html.galeria-pp #cartes-espai *{pointer-events:none!important}' +
                'html.galeria-pp #cartes-espai.passa .fletxa{pointer-events:auto!important}' +
                'html.galeria-pp #cartes-espai.sol .carta{pointer-events:auto!important}' +
                '#anys button.cartes{flex-basis:100%;margin-top:.65rem;opacity:1;width:max-content;max-width:max-content}' +
                '#anys button.cartes:hover,#anys button.cartes:focus-visible{opacity:1;text-decoration:underline;text-underline-offset:.25em}' +
                '#anys button.cartes[hidden]{display:none}' +
                '#anys button.cartes.espera{opacity:.35;cursor:default;text-decoration:none}';
            document.head.appendChild(st);
            [null, ...ANYS].forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a || 'tot';
                if (a === FILTRE) b.setAttribute('aria-current', 'page');
                b.onclick = () => { if (a === FILTRE) return; FILTRE = a; cartesSegons();
                    ix.querySelectorAll('button').forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
                    posaLíniaFitxa && posaLíniaFitxa();
                    const q = new URLSearchParams(location.search); a ? q.set('any', a) : q.delete('any');
                    history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); };
                ix.appendChild(b); });
            const bC = document.createElement('button'); bC.type = 'button'; bC.className = 'cartes'; bC.textContent = 'veure les cartes';
            new MutationObserver(() => alinea && alinea()).observe(ix, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
            bC.onclick = () => { const CE = window.CARTES_ESPAI; if (!CE) return; if (CE.encès) { if (CE.llestes !== false) CE.apaga(); } else if (hiHaCartes()) CE.encén(JOCS_CARTES, FILTRE); };
            ix.appendChild(bC);
            posaPortaCartes = () => { const ob = !!window.CARTES_ESPAI?.encès; bC.hidden = !ob && !hiHaCartes(); bC.textContent = ob ? '← torna a la figura' : 'veure les cartes';
                const espera = ob && window.CARTES_ESPAI.llestes === false; bC.classList.toggle('espera', espera); bC.setAttribute('aria-disabled', espera ? 'true' : 'false'); };
            posaPortaCartes();
            cartesSegons = () => { const CE = window.CARTES_ESPAI; if (CE && CE.encès) { if (hiHaCartes()) CE.filtra(FILTRE); else CE.apaga(); }
            posaPortaCartes();
            if (typeof pintaControls === 'function' && !window.CARTES_ESPAI?.encès) pintaControls(); };
            document.body.appendChild(ix);
            const pd = document.getElementById('peu-dreta');
            let clauIx = '';
            const alinea = () => { const top = parseFloat(pd.style.top) || 120, left = parseFloat(pd.style.left) || 40, lín = pd.querySelector('.línia');
                const clau = innerWidth + '|' + top + '|' + left + '|' + pd.style.right + '|' + (lín ? lín.childNodes.length : 0) + '|' + (FILTRE || '') + '|' + ix.textContent.length;
                if (clau === clauIx) return; clauIx = clau;
                ix.style.top = top + 'px'; ix.style.left = left + 'px';
                const anys = [...ix.querySelectorAll('button:not(.cartes)')], rA = anys.length && anys[anys.length - 1].getBoundingClientRect(), rL = lín && lín.getBoundingClientRect();
                if (rA && rL && rL.width > 0 && rA.right + 18 > rL.left && rA.top < rL.bottom) ix.style.top = Math.round(rL.bottom + 10) + 'px';
                const r = ix.getBoundingClientRect(); caixaAnys = { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; };
            addEventListener('resize', alinea);
            alinea(); new MutationObserver(alinea).observe(pd, { attributes: true, attributeFilter: ['style'] });
        }
        const C = TRIA.llegeix(TEXT_C);
        const DESCRIPCIÓ = new DOMParser().parseFromString(TEXT_C, 'text/html').querySelector('meta[name="description"]')?.content.trim() || '';
        const B = TRIA.tria(C.paràgrafs);
        const MOLTES = ANYS.length > 0 && C.imatges.length > 2 * B.length;
        const R = TRIA.reparteix(B, C.imatges, MOLTES ? { perBatec: Math.ceil(C.imatges.length / B.length) } : {});
        if (!MOLTES) R.perBatec[B.length - 1].push(...R.soles.map(x => ({ ...x, sola: true })));
        else R.soles.forEach(x => { let k = 0; R.perBatec.forEach((l, i) => { if (l.length < R.perBatec[k].length) k = i; });
            R.perBatec[k].push({ ...x, sola: true }); });
        B.forEach((b, i) => { b.fotos = R.perBatec[i]; });
        if (PROJ === '01' && B[10] && !B[10].fotos.length) { const k = B[9].fotos.findIndex(m => /_5\.webp/.test(m.src));
            if (k >= 0) B[10].fotos = B[9].fotos.splice(k, 1); }
        if (C.portada.length) B[0].fotos = [...C.portada.map(x => ({ ...x, portada: true })), ...B[0].fotos].slice(0, 2);
        const V = B.flatMap(b => b.tongades.map((t, k) => ({ b: b.i, k, text: t })));
        document.getElementById('titol').textContent = C.títol;
        const peu = document.getElementById('peu');
        peu.querySelector('h2').textContent = C.títol;
        const dadaFitxa = k => (C.fitxa.find(([n]) => n === k) || [])[1] || '';
        const curt = k => [...new DOMParser().parseFromString(TEXT_C, 'text/html').querySelectorAll('dl dt')]
            .find(dt => dt.textContent.trim() === k)?.nextElementSibling?.dataset.curt || dadaFitxa(k);
        const peuDreta = document.getElementById('peu-dreta');
        posaLíniaFitxa = () => peuDreta.querySelector('.línia').textContent = [FILTRE || dadaFitxa('Any'),
            curt('Client'), curt('Feina').toLowerCase()].filter(Boolean).join(' · '); posaLíniaFitxa();
        if (dadaFitxa('Distinció')) { const sg = peu.querySelector('.segell'); sg.querySelector('.què').textContent = curt('Distinció'); sg.setAttribute('aria-label', dadaFitxa('Distinció')); sg.hidden = false; }
        peu.querySelector('p').textContent = DESCRIPCIÓ ||
            "Text de mostra: una etiqueta que explica un mite nòrdic amb dibuixos, per a un hidromel artesà. Dues o tres línies, no més.";
        document.title = C.títol + ' — dins l\'espai';
        const FR = [];
        const fragmentsDe = (proj, c, b, aquest) => {
            (b || c.paràgrafs.map((text, i) => ({ i, text }))).forEach(x =>
                FR.push({ tipus: 'paràgraf', proj, aquest, b: x.i, text: x.text, ts: TRIA.termes(x.text) }));
            [...c.portada, ...c.imatges].forEach(m =>
                FR.push({ tipus: 'peça', proj, aquest, m, text: m.alt, ts: TRIA.termes(m.alt), arrel: `../project-${proj}/` }));
        };
        fragmentsDe(PROJ, C, B, true);
        FR.forEach(f => { if (f.tipus === 'peça') f.any = ANY_DE.get(f.m.src) || null; });
        for (const p of (Q.get('ps') || PROJ).split(',').filter(x => x !== PROJ)) {
            try { const r_ = await fetch(`../project-${p}/contingut.html`, { cache: 'no-store' });
                  if (r_.ok) fragmentsDe(p, TRIA.llegeix(await r_.text()), null, false); } catch (e) {}
        }
        const cedeix = () => new Promise(r_ => setTimeout(r_, 0));
        await cedeix();
        const SEMB = (() => {
            const df = new Map(); FR.forEach(f => new Set(f.ts).forEach(t => df.set(t, (df.get(t) || 0) + 1)));
            const idf = t => Math.log(FR.length / (df.get(t) || 1));
            const vec = FR.map(f => { const v = new Map(); f.ts.forEach(t => v.set(t, (v.get(t) || 0) + idf(t)));
                let n = 0; v.forEach(w => n += w * w); n = Math.sqrt(n) || 1; v.forEach((w, t) => v.set(t, w / n)); return v; });
            return FR.map((_, a) => FR.map((_, b) => { if (a === b) return 0; let s = 0;
                vec[a].forEach((w, t) => { if (vec[b].has(t)) s += w * vec[b].get(t); }); return s; }));
        })();
        (function disposa() {
            const n = FR.length;
            FR.forEach((f, k) => { const a = k * ANGLE_AURI + sort(k, 5) * TAU, z = 1 - 2 * (k + 0.5) / n, r = Math.sqrt(1 - z * z);
                f.x = r * Math.cos(a); f.y = r * Math.sin(a); f.z = z + (sort(k, 7) - 0.5) * 0.3; });
            for (let it = 0; it < 900; it++) {
                const pas = 0.02 * (1 - it / 900) + 0.002;
                for (let a = 0; a < n; a++) { let fx = 0, fy = 0, fz = 0;
                    for (let b = 0; b < n; b++) { if (a === b) continue;
                        const dx = FR[b].x - FR[a].x, dy = FR[b].y - FR[a].y, dz = FR[b].z - FR[a].z, d = Math.hypot(dx, dy, dz) + 1e-3;
                        const f = SEMB[a][b] * 4 * d - 0.012 / (d * d);
                        fx += f * dx / d; fy += f * dy / d; fz += f * dz / d; }
                    fx -= FR[a].x * 0.25; fy -= FR[a].y * 0.25; fz -= FR[a].z * 0.25;
                    const m = Math.hypot(fx, fy, fz); if (m > 1) { fx /= m; fy /= m; fz /= m; }
                    FR[a].x += fx * pas; FR[a].y += fy * pas; FR[a].z += fz * pas; }
            }
            const c = ['x', 'y', 'z'].map(e => FR.reduce((s, f) => s + f[e], 0) / n);
            const r = Math.max(...FR.map(f => Math.hypot(f.x - c[0], f.y - c[1], f.z - c[2]))) || 1;
            FR.forEach(f => { f.x = (f.x - c[0]) / r; f.y = (f.y - c[1]) / r; f.z = (f.z - c[2]) / r; });
        })();
        FR.forEach(f => { f.ox = f.oy = f.oz = 0; f.mx = f.my = f.mz = 0; });
        const PARF = FR.filter(f => f.aquest && f.tipus === 'paràgraf');
        await cedeix();
        const FAM = COS.familia(3);
        const TRAM = FAM.cossos[({ '01': 0, '06': 1, '09': 2 })[PROJ] ?? 0].slice().sort((a, b) => a.n - b.n);
        (function () {
            const c = [0, 0, 0]; TRAM.forEach(p => { c[0] += p.ax; c[1] += p.az; c[2] += p.ay; });
            c.forEach((_, i) => c[i] /= TRAM.length);
            TRAM.forEach(p => { p.x = p.ax - c[0]; p.y = -(p.az - c[1]); p.z = p.ay - c[2]; });
            const R = Math.max(...TRAM.map(p => Math.hypot(p.x, p.y, p.z))) || 1;
            TRAM.forEach(p => { p.x /= R; p.y /= R; p.z /= R; });
            const CEL = 0.12, reixa = new Map(), clau = (i, j, k) => i + ',' + j + ',' + k;
            TRAM.forEach(p => { const k_ = clau(Math.floor(p.x / CEL), Math.floor(p.y / CEL), Math.floor(p.z / CEL)); (reixa.get(k_) || reixa.set(k_, []).get(k_)).push(p); });
            TRAM.forEach(p => {
                const ci = Math.floor(p.x / CEL), cj = Math.floor(p.y / CEL), ck = Math.floor(p.z / CEL);
                let millors = [];
                for (let r_ = 1; r_ <= 4 && millors.length < 8; r_++) {
                    millors = [];
                    for (let i = ci - r_; i <= ci + r_; i++) for (let j = cj - r_; j <= cj + r_; j++) for (let k = ck - r_; k <= ck + r_; k++) {
                        const cel = reixa.get(clau(i, j, k)); if (!cel) continue;
                        for (const q of cel) { if (q === p) continue; const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2 + (q.z - p.z) ** 2;
                            if (millors.length < 8) { millors.push([q, d]); millors.sort((a, b) => a[1] - b[1]); }
                            else if (d < millors[7][1]) { millors[7] = [q, d]; millors.sort((a, b) => a[1] - b[1]); } }
                    }
                    if (millors.length === 8 && Math.sqrt(millors[7][1]) > r_ * CEL) millors.length = 0;
                }
                if (millors.length < 8) millors = TRAM.filter(q => q !== p).map(q => [q, (q.x - p.x) ** 2 + (q.y - p.y) ** 2 + (q.z - p.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, 8);
                p.veïns = millors.map(a => a[0]);
            });
        })();
        const perN = new Map(TRAM.map(p => [p.n, p]));
        const F_DIA = LLEI.braç || 13;
        await cedeix();
        const posa = (f, p, enfora = 0) => { const m = Math.hypot(p.x, p.z) || 1;
            f.x = p.x + p.x / m * enfora; f.y = p.y; f.z = p.z + p.z / m * enfora; f.car = p; };
        const peçaFR = m => FR.find(x => x.aquest && x.tipus === 'peça' && x.m.src === m.src);
        PARF.forEach((f, k) => {
            const car = TRAM[Math.min(TRAM.length - 1, Math.round((k + 0.5) / PARF.length * TRAM.length))];
            posa(f, car, 0.02);
            B[f.b].fotos.forEach((m, j) => { const g = peçaFR(m); if (!g || g.car) return;
                if (m.portada) { posa(g, TRAM[0], 0.14); return; }
                const q = perN.get(car.n + F_DIA * (j + 1)) || perN.get(car.n - F_DIA * (j + 1)) || car;
                posa(g, q, 0.14); });
        });
        const [FA, FB] = (() => { const cmpt = new Map();
            TRAM.forEach(p => p.veïns.slice(0, 6).forEach(q => { const d = Math.abs(q.n - p.n); cmpt.set(d, (cmpt.get(d) || 0) + 1); }));
            return [...cmpt].sort((a, b) => b[1] - a[1]).slice(0, 2).map(e => e[0]); })();
        const perN_ = new Map(TRAM.map(p => [p.n, p]));
        TRAM.forEach(p => { p.espirals = [p.n + FA, p.n - FA, p.n + FB, p.n - FB].map(n => perN_.get(n)).filter(Boolean); });
        function camina(a, b) {
            const Δ = b.n - a.n; let millor = null;
            for (let i = -60; i <= 60; i++) { const r_ = Δ - i * FA; if (r_ % FB) continue;
                const j = r_ / FB; if (!millor || Math.abs(i) + Math.abs(j) < Math.abs(millor[0]) + Math.abs(millor[1])) millor = [i, j]; }
            if (millor) for (const ordre of [[FA, millor[0], FB, millor[1]], [FB, millor[1], FA, millor[0]]]) {
                const out = [a]; let n = a.n, bé = true;
                for (const [F, k] of [[ordre[0], ordre[1]], [ordre[2], ordre[3]]])
                    for (let t = 0; t < Math.abs(k); t++) { n += Math.sign(k) * F; const q = perN_.get(n); if (!q) { bé = false; break; } out.push(q); }
                if (bé && out[out.length - 1] === b) return out;
            }
            return caminaVeí(a, b);
        }
        function caminaVeí(a, b) {
            const out = [a]; let p = a;
            for (let i = 0; i < 400 && p !== b; i++) {
                const d = q => (q.x - b.x) ** 2 + (q.y - b.y) ** 2 + (q.z - b.z) ** 2;
                let nou = p.espirals.reduce((m, q) => d(q) < d(m) ? q : m, p);
                if (nou === p) nou = p.veïns.reduce((m, q) => d(q) < d(m) ? q : m, p);
                if (nou === p) break; p = nou; out.push(p);
            }
            if (p !== b) out.push(b);
            return out;
        }
        const CAMÍ = PARF.map((f, k) => k ? camina(PARF[k - 1].car, f.car) : [f.car]);
        let VEURE_COS = Q.get('cos') === '1';
        addEventListener('keydown', e => { if (e.key === 'c' && e.target.tagName !== 'INPUT') VEURE_COS = !VEURE_COS; });
        const peçaDe = src => FR.find(g => g.aquest && g.tipus === 'peça' && g.m.src === src);
        const ALT = +(Q.get("alt") ?? 0.26);
        const marcDe = v => {
            const c = document.createElement('canvas'), w = 96, h = Math.max(8, Math.round(96 * v.videoHeight / v.videoWidth));
            c.width = w; c.height = h;
            const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(v, 0, 0, w, h);
            const d = g.getImageData(0, 0, w, h).data;
            const llum = (x, y) => { const i = (y * w + x) * 4; return (d[i] + d[i + 1] + d[i + 2]) / 3; };
            const col = x => { let s = 0; for (let y = 0; y < h; y++) s += llum(x, y); return s / h; };
            const fil = y => { let s = 0; for (let x = 0; x < w; x++) s += llum(x, y); return s / w; };
            let x0 = 0, x1 = w - 1, y0 = 0, y1 = h - 1;
            while (x0 < x1 && col(x0) < 14) x0++; while (x1 > x0 && col(x1) < 14) x1--;
            while (y0 < y1 && fil(y0) < 14) y0++; while (y1 > y0 && fil(y1) < 14) y1--;
            if (x1 - x0 < w * 0.3 || y1 - y0 < h * 0.3) return null;
            return { x: x0 / w, y: y0 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h };
        };
        function fesMips(f, im) {
            if (!window.createImageBitmap) return;
            f.mips = [];
            fetch(im.src).then(r_ => r_.blob()).then(blob => {
                for (const t of [320, 720, 1400]) if (t < im.naturalWidth * 0.8)
                    createImageBitmap(blob, { resizeWidth: t, resizeHeight: Math.round(t * im.naturalHeight / im.naturalWidth), resizeQuality: 'medium' })
                        .then(bm => { f.mips.push(bm); f.mips.sort((a, b) => a.width - b.width); }).catch(() => {}); }).catch(() => {});
        }
        function dibuixaPeça(f, x, y, w, h) {
            const fa = alfaFiltre(f); if (fa < 0.01) return; const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * fa;
            dibuixaPeçaTal(f, x, y, w, h); ctx.globalAlpha = a0;
        }
        function unaVolta(f, v) { let tAnt = 0; v.addEventListener('timeupdate', () => { if (f.m.so && v.currentTime < tAnt - 1) v.muted = true; tAnt = v.currentTime; }); }
        function triaVídeo(f, cal) {
            const ara_ = performance.now(), vP = f.vP;
            if (cal > (vP.videoWidth || 270) * 1.15 || (f.m.so && f.vídeo && !f.vídeo.muted)) f.tGran = ara_;
            const volGran = ara_ - (f.tGran || -1e9) < 2000;
            if (volGran && !f.vG) { const g = document.createElement('video'); Object.assign(g, { muted: true, loop: true, playsInline: true, preload: 'auto' });
                if (f.m.so) unaVolta(f, g);
                g.onloadeddata = () => { g.llest = true; }; g.src = f.arrel + f.m.src; f.vG = g; }
            const vol = volGran && f.vG && f.vG.llest ? f.vG : vP, vell = f.vídeo;
            if (vol === vell || !vell) return;
            vol.muted = vell.muted; try { vol.currentTime = vell.currentTime % (vol.duration || 1e9); } catch (e_) {}
            const anava = !vell.paused; vell.pause(); f.vídeo = vol; f.el = vol; if (anava) vol.play().catch(() => {});
        }
        function triaImatge(f, cal) {
            if (f.iG || cal <= (f.iP.naturalWidth || 720) * 1.15) return;
            const g = new Image(); f.iG = g; g.src = f.arrel + f.m.src;
            g.decode().then(() => { if (g.naturalWidth) { f.el = g; fesMips(f, g); } }).catch(() => {});
        }
        function dibuixaPeçaTal(f, x, y, w, h) {
            rectsAra.push([x, y, x + w, y + h]);
            if (f.el.tagName === 'IMG') pecesAra.push({ src: f.el.currentSrc || f.el.src, m: [f.marc.x, f.marc.y, f.marc.w, f.marc.h], x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), a: Math.round(ctx.globalAlpha * 100) / 100 });
            const m = f.marc, cal = w * DPR / m.w;
            f.vistT = performance.now(); if (f.vP) triaVídeo(f, cal); else if (f.iP) triaImatge(f, cal);
            let src = f.el, sw = f.el.naturalWidth || f.el.videoWidth, sh = f.el.naturalHeight || f.el.videoHeight;
            if (f.mips && f.mips.length) { const bm = f.mips.find(b => b.width >= cal); if (bm) { src = bm; sw = bm.width; sh = bm.height; } }
            else if (f.el.videoWidth && cal < 480) {
                const ara_ = performance.now(), cw = Math.min(f.el.videoWidth, Math.max(64, Math.ceil(cal * 1.25 / 32) * 32));
                if (!f.foto) { f.foto = document.createElement('canvas'); f.fotoT = -1e9; }
                if (f.foto.width !== cw || ara_ - f.fotoT > 125) {
                    if (f.foto.width !== cw) { f.foto.width = cw; f.foto.height = Math.round(cw * f.el.videoHeight / f.el.videoWidth); }
                    f.foto.getContext('2d').drawImage(f.el, 0, 0, f.foto.width, f.foto.height); f.fotoT = ara_; }
                src = f.foto; sw = f.foto.width; sh = f.foto.height;
            }
            ctx.drawImage(src, m.x * sw, m.y * sh, m.w * sw, m.h * sh, x, y, w, h);
        }
        const DESCODIFICA = [];
        const portades = new Set(C.portada.map(m => m.src));
        FR.filter(f => f.tipus === 'peça').forEach(f => {
            f.marc = { x: 0, y: 0, w: 1, h: 1 }; f.ràtio = 1.4;
            if (f.m.tipus === 'imatge') {
                const im = new Image();
                im.src = f.arrel + (f.m.petit || f.m.src); if (f.m.petit) f.iP = im;
                const desc = im.decode().catch(() => {}); if (f.aquest) DESCODIFICA.push(desc);
                desc.then(() => { if (im.naturalWidth) { f.el = im; f.ràtio = im.naturalWidth / im.naturalHeight; fesMips(f, im); } });
                return;
            }
            const v = document.createElement('video');
            Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', autoplay: !QUIET });
            v.src = f.arrel + (f.m.petit || f.m.src); if (f.m.petit) f.vP = v;
            v.onloadeddata = () => { f.el = v; f.ràtio = v.videoWidth / v.videoHeight; };
            unaVolta(f, v);
            let mesures = 0;
            v.ontimeupdate = () => { if (portades.has(f.m.src) || mesures >= 3 || v.currentTime < [0.6, 2.5, 6][mesures]) return;
                mesures++; const nou = marcDe(v);
                if (nou && nou.w * nou.h < f.marc.w * f.marc.h) { f.marc = nou; f.ràtio = v.videoWidth * nou.w / (v.videoHeight * nou.h); } };
            f.vídeo = v;
        });
        const CONTRAPICAT = +(Q.get('pitch') ?? -0.62);
        const càm = { yaw: sort(3, 2) * TAU, pitch: CONTRAPICAT, dist: 2.4, tx: 0, ty: 0, tz: 0, cx: W / 2, cy: H / 2 };
        const meta = { ...càm, dist: 2.6 };
        const CÀM0 = { ...càm };
        let fHeretada = 0;
        const FOCAL = () => fHeretada || (espU && espU.F) || Math.min(W, H) * 0.8;
        let espU = null, sensEsp = false, seguidor = false, estatM = null, progForçat = null, joV = null;
        let COMPARTEIX = 0, tOX = 0, pecesAra = [], tPost = 0, enviat = false, rectsAra = [], foraAra = [];
        let canalP = null; try { canalP = new BroadcastChannel('nissu-peces'); } catch (e_) {}
        function mouEspai(ara) {
            const dt = Math.min(0.05, (ara - tOX) / 1000); tOX = ara;
            const jo = typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null;
            const hiHa = !!(jo && jo.fiable) && PRESENCIA.finestres().some(f => (f.vista === 'projectes' || f.vista === 'index' || (/^project-/.test(f.vista) && f.vista !== PRESENCIA.vista) || (f.vista === PRESENCIA.vista && f.extra && f.extra.llistat)) && f.visible && f.marc && f.marc.fiable);
            COMPARTEIX += ((hiHa && (inici || lliure) && !mirant && tTorna === null ? 1 : 0) - COMPARTEIX) * Math.min(1, dt * 2.2);
            const surten = pecesAra.filter(p => p.x < 0 || p.x + p.w > W || p.y < 0 || p.y + p.h > H);
            if (window.CARTES_ESPAI && CARTES_ESPAI.encès && CARTES_ESPAI.fora) surten.push(...CARTES_ESPAI.fora());
            if (canalP && ara - tPost > 12) { tPost = ara;
                const l = hiHa && COMPARTEIX > 0.01 ? surten.map(p => ({ ...p, x: p.x + jo.x, y: p.y + jo.y, a: p.a * COMPARTEIX })) : [];
                if (l.length || enviat) canalP.postMessage({ id: PRESENCIA.id, l, t: performance.timeOrigin + ara }); enviat = l.length > 0; }
            if (window.MESURA && MESURA.tall) { MESURA.tall({ fotosDins: pecesAra.length - surten.length, fotosSurten: surten.length }); }
            pecesAra = [];
        }
        const MODE_E = QUIET ? '0' : (Q.get('estira') ?? 'gir'), GIR_E = MODE_E === 'gir';
        const MK_COR = +Q.get('mk') || [34, 55, 89][Math.floor(NUCLI.raig(0, 12) * 3)],
              MK_VORA = +Q.get('mv') || 13,
              MOLLA_A = +Q.get('ma') || 1 / PHI, IMPULS_GIR = +(Q.get('mg') ?? PHI ** -12);
        const NF = 34, EM = [];
        const FE = () => { const a = new Float64Array(NF), v = new Float64Array(NF); EM.push([a, v]); return a; };
        const FX = FE(), FY = FE(), FL = FE(), FG = FE(), FP = FE();
        const VG = EM[3][1], VP = EM[4][1];
        const KE = Float64Array.from({ length: NF }, (_, b) => MK_VORA + (MK_COR - MK_VORA) * (1 - b / (NF - 1)) ** PHI);
        let estiraQuiet = true, vistaNeta = false, radiE = 0;
        const entreF = (A, b, t) => A[b] + (A[b + 1] - A[b]) * t;
        const sostreGir = v => Math.tanh(v * PHI) / PHI;
        function estiraVista(dx, dy, F0, F1, dW, dH) {
            if (MODE_E === '0') return;
            if (!radiE) { for (const q of TRAM) radiE = Math.max(radiE, Math.hypot(q.x, q.y, q.z)); for (const f of FR) radiE = Math.max(radiE, Math.hypot(f.x, f.y, f.z)); radiE = radiE || 1; }
            const lnF = F0 > 0 && F1 > 0 ? Math.log(F1 / F0) : 0;
            for (let b = 0; b < NF; b++) { FX[b] -= dx; FY[b] -= dy; FL[b] -= lnF;
                if (GIR_E) { VG[b] += dW * IMPULS_GIR; VP[b] += dH * IMPULS_GIR; } }
            estiraQuiet = false;
        }
        function mouEstira(dt) {
            if (estiraQuiet) return;
            let lluny = 0;
            for (let b = 0; b < NF; b++) { const k = KE[b], c = 2 * Math.sqrt(k) * MOLLA_A;
                for (let m = 0; m < EM.length; m++) { const [a, v] = EM[m], px = m < 2 ? 1 : 500;
                    v[b] -= (a[b] * k + v[b] * c) * dt; a[b] += v[b] * dt;
                    lluny = Math.max(lluny, (Math.abs(a[b]) + Math.abs(v[b])) * px); } }
            if (lluny < 0.05) { for (const [a, v] of EM) { a.fill(0); v.fill(0); } estiraQuiet = true; }
        }
        function projecta(f) {
            const x = f.x + f.ox - càm.tx, y = f.y + f.oy - càm.ty, z = f.z + f.oz - càm.tz;
            const vistaP = seguidor && estatM && estatM.sc && ÉS_PANTALLA && joV;
            let yaw = càm.yaw, pitch = càm.pitch, cx = seguidor && estatM ? W / 2 + estatM.dev[0] : càm.cx, cy = seguidor && estatM ? H / 2 + estatM.dev[1] : càm.cy, F = FOCAL();
            if (espU && !sensEsp) { cx += espU.dx; cy += espU.dy; }
            if (vistaP) { cx = estatM.sc[0] - joV.x; cy = estatM.sc[1] - joV.y; F = estatM.F; }
            if (!estiraQuiet && !vistaNeta) {
                const q = Math.min(NF - 1.001, Math.hypot(x, y, z) / radiE * (NF - 1)), b = q | 0, t = q - b;
                cx += entreF(FX, b, t); cy += entreF(FY, b, t); F *= Math.exp(entreF(FL, b, t));
                yaw += sostreGir(entreF(FG, b, t)); pitch += sostreGir(entreF(FP, b, t)); }
            const cy_ = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
            const x1 = x * cy_ - z * sy, z1 = x * sy + z * cy_;
            const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + càm.dist;
            if (z2 < 0.06) return null;
            const s = F / z2;
            return { x: cx + x1 * s, y: cy + y2 * s, s, z: z2 };
        }
        const formaInici = () => { const l = [], desa = { ...càm }, s0 = sensEsp, g0 = seguidor;
            Object.assign(càm, CÀM0); vistaNeta = true; sensEsp = true; seguidor = false;
            try { for (const q of TRAM) { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p || p.x < 0 || p.x > W || p.y < 0 || p.y > H) continue;
                l.push([Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, q.ch, Math.round(Math.max(4, Math.min(14, p.s * 0.016)) * 10) / 10, Math.round(q.alfa * 0.45 * 100) / 100]); } }
            finally { Object.assign(càm, desa); vistaNeta = false; sensEsp = s0; seguidor = g0; }
            const N = 6000; return l.length <= N ? l : l.filter((_, i) => i % Math.ceil(l.length / N) === 0); };
        if (window.CARTES_ESPAI) window.CARTES_ESPAI.connecta({
            matèria: () => TRAM.map(q => { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) return null;
                return { x: p.x, y: p.y, ch: q.ch, a: q.alfa, f: Math.max(4, Math.min(14, p.s * 0.016)) }; }),
            rampa: ' .:-=+*#%@', lletra: () => LLETRA });
        const seuaMida = () => Math.max(260, X.el.offsetWidth || 280);
        let enfocades = [];
        const ESPAI_FILA = 0.035;
        function vectors(yaw, pitch) {
            const cy_ = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
            return { R: [cy_, 0, -sy], U: [-sy * sp, cp, -cy_ * sp], E: [sy * cp, sp, cy_ * cp] };
        }
        const punt = (f, v) => f.x * v[0] + f.y * v[1] + f.z * v[2];
        function enquadra() {
            const b = B[V[on].b];
            enfocades = b.fotos.map(m => peçaDe(m.src)).filter(Boolean);
            FR.forEach(f => { f.mx = f.my = f.mz = 0; });
            const ample = Math.max(200, W - seuaMida() - 120), F = FOCAL();
            const cx = 40 + ample / 2, cy = H * 0.5;
            if (!enfocades.length) {
                const f = PARF[b.i];
                Object.assign(meta, { tx: f.x, ty: f.y, tz: f.z, dist: 0.75, cx, cy }); return;
            }
            const grup = enfocades;
            const c = ['x', 'y', 'z'].map(e => grup.reduce((s, f) => s + f[e], 0) / grup.length);
            const { R, U, E } = vectors(meta.yaw, meta.pitch);
            const ordre = grup.slice().sort((a, b_) => punt(a, R) - punt(b_, R));
            const ALÇ = H * 0.62;
            const prova = nf => {
                const files = Array.from({ length: nf }, () => []), tot = ordre.reduce((s, f) => s + ALT * f.ràtio, 0);
                let acc = 0; ordre.forEach(f => { const w = ALT * f.ràtio; files[Math.min(nf - 1, Math.floor((acc + w / 2) / tot * nf))].push(f); acc += w; });
                const ff = files.filter(r => r.length), amp = ff.map(r => r.reduce((s, f) => s + ALT * f.ràtio, 0) + ESPAI_FILA * (r.length - 1));
                const alt = ff.length * ALT + ESPAI_FILA * (ff.length - 1);
                return { ff, amp, alt, dist: Math.max(alt * F / ALÇ, Math.max(...amp) * F / ample, ALT * F / (H * 0.55)) };
            };
            let lay = prova(1);
            for (let nf = 2; nf <= Math.min(3, ordre.length - 1); nf++) { const l = prova(nf); if (l.dist < lay.dist * 0.92) lay = l; }
            lay.ff.forEach((r, j) => { const v = (lay.alt / 2 - ALT / 2) - j * (ALT + ESPAI_FILA);
                let u = -lay.amp[j] / 2;
                r.forEach(f => { const w = ALT * f.ràtio, m = u + w / 2; u += w + ESPAI_FILA;
                    f.mx = c[0] + R[0] * m + U[0] * v - f.x; f.my = c[1] + R[1] * m + U[1] * v - f.y; f.mz = c[2] + R[2] * m + U[2] * v - f.z; }); });
            const dist = lay.dist;
            Object.assign(meta, { tx: c[0], ty: c[1], tz: c[2], dist, cx, cy });
            const vora = 1.08;
            FR.forEach((f, k) => {
                if (grup.includes(f)) return;
                const d = [f.x - c[0], f.y - c[1], f.z - c[2]];
                const fu = d[0] * R[0] + d[1] * R[1] + d[2] * R[2], fv = d[0] * U[0] + d[1] * U[1] + d[2] * U[2], fw = d[0] * E[0] + d[1] * E[1] + d[2] * E[2];
                const prof = dist + fw;
                if (prof < 0.05) return;
                const sx = cx + fu * F / prof, sy = cy + fv * F / prof;
                const nx = (sx - W / 2) / (W / 2), ny = (sy - H / 2) / (H / 2), n = Math.max(Math.abs(nx), Math.abs(ny));
                if (n >= vora) return;
                let ax = nx, ay = ny;
                if (n < 0.02) { const a = sort(k, 9) * TAU; ax = Math.cos(a); ay = Math.sin(a); }
                const q = vora / Math.max(Math.abs(ax), Math.abs(ay));
                const tx = W / 2 + ax * q * W / 2, ty = H / 2 + ay * q * H / 2;
                const nu = (tx - cx) * prof / F, nv = (ty - cy) * prof / F;
                f.mx = R[0] * (nu - fu) + U[0] * (nv - fv); f.my = R[1] * (nu - fu) + U[1] * (nv - fv); f.mz = R[2] * (nu - fu) + U[2] * (nv - fv);
            });
        }
        function relaxa() { FR.forEach(f => { f.mx = f.my = f.mz = 0; }); }
        let on = -1, lliure = false, arribat = false, reinicia = false;
        let tecleig = null;
        function destecleja(fet) {
            clearInterval(tecleig);
            const el = X.el.querySelector('.xf-say');
            if (!el || QUIET || !el.textContent) { fet(); return; }
            const pas = Math.max(1, Math.ceil(el.textContent.length / 14));
            tecleig = setInterval(() => { el.textContent = el.textContent.slice(0, -pas);
                if (!el.textContent) { clearInterval(tecleig); fet(); } }, 16);
        }
        function diu(text) {
            viu.textContent = text;
            destecleja(() => {
                X.say('/' + text, 0);
                const el = X.el.querySelector('.xf-say');
                clearInterval(tecleig);
                if (!el || QUIET) return;
                const sencer = el.textContent; let i = 0;
                el.style.minHeight = ''; el.style.minHeight = el.offsetHeight + 'px';
                el.textContent = '';
                tecleig = setInterval(() => { el.textContent = sencer.slice(0, ++i); if (i >= sencer.length) clearInterval(tecleig); }, 16);
            });
        }
        function calla() { destecleja(() => { const s = X.el.querySelector('.xf-say'); if (s) { s.textContent = ''; s.style.minHeight = ''; } }); }
        let inici = true, passeig = null, tPasseig = null, ancoratFita = false;
        const peces = FR.filter(f => f.aquest && f.tipus === 'peça');
        function passeja(k = 0) {
            if (!inici) return;
            if (!ancoratFita) { ancoratFita = true; X.flyTo(fita, 'right'); }
        }
        function comença() { mirant = null; inici = false; clearTimeout(tPasseig); on = -1; pila = []; ves(0); }
        function ves(i) {
            if (inici) { inici = false; clearTimeout(tPasseig); }
            if (i < 0 || i >= V.length) return;
            const ant = V[on];
            on = i; lliure = false;
            const v = V[i];
            arribat = false;
            let dit = false;
            const digues = () => { if (dit || on !== i || lliure) return; dit = true; arribat = true; pintaControls(); limitaText(); diu(v.text); };
            calla(); pintaControls();
            if (!ancoratFita) { ancoratFita = true; X.flyTo(fita, 'right'); }
            if (!ant || ant.b !== v.b) {
                FR.forEach(f => { if (f.vídeo && !f.vídeo.muted) f.vídeo.muted = true; });
                const tros = ant ? trosEntre(ant.b, v.b) : null;
                if (tros && !QUIET) { surtDeLaPeça(tros); recorre(tros, v.b, ant.b < v.b, () => { if (on !== i || lliure) return; fesPas(); setTimeout(digues, 1900); }); }
                else { fesPas(); setTimeout(digues, 1600); }
            } else setTimeout(digues, 300);
            pintaBarra();
        }
        const ACCIONS = [
            { id: 'porta', words: ['el projecte', 'aquest es', 'aquest projecte', 'es tracta', 'presento'] },
            { id: 'multiplica', words: ['tres fases', 'tres etapes', 'dues cabres', 'dues', 'dos', 'tres', 'quatre', 'parell', 'serie', 'colleccio', 'repeteix', 'repetit'],
              excepte: ['no n hi ha', 'cap', 'diferents', 'iguals'] },
            { id: 'desapareix', words: ['matar', 'menjar-se', 'morta', 'menja', 'acaba', 'desapareix', 'esborra', 'perd', 'mor', 'buida'] },
            { id: 'torna', words: ['tornava a la vida', 'tornar les cabres a la vida', 'tornada a la vida', 'revifen', 'revifat', 'reviuen', 'torna', 'reneix', 'recupera', 'de nou'] },
            { id: 'gira', words: ['rotacio', 'girar', 'eix central', 'infinit', 'girant', 'gira', 'rodo', 'circular', 'volta', 'principi ni final', 'cicle', 'ciclica'] },
            { id: 'creix', words: ['creix', 'amplia', 'escala', 'gegant', 'augmenta'] },
            { id: 'obre', words: ['obre', 'desplega', 'obertura', 'despleguen', 'esten'] },
            { id: 'trenca', words: ['trenquessin', 'trencar', 'trenca', 'trencat', 'fragment', 'esquerda', 'parteix', 'esmicola', 'fractura'] },
            { id: 'ordena', words: ['ordena', 'reticula', 'sistema', 'estructura', 'encaixa', 'graella', 'ordre', 'compon'] },
            { id: 'mou', words: ['curtmetratge', 'fotograma', 'moviment', 'animacio', 'video', 'es mou', 'anima', 'bucle'] },
            { id: 'imprimeix', words: ['imprimeix', 'imprimir', 'paper', 'tinta', 'estampa', 'impressio'] },
            { id: 'escriu', words: ['lletres', 'fetes manualment', 'poema', 'vers', 'dibuixada a ma', 'lletra per lletra', 'tipografia', 'calligrafia', 'tracada', 'escrit a ma'] },
            { id: 'mira', words: ['de prop', 'detall', 'mira', 'zoom'] },
            { id: 'tanca', words: ['produccio', 'per acabar', 'tanca', 'ja esta', 'i fins aqui'] }
        ];
        function accióDe(text) {
            let millor = null, punts = 0;
            for (const a of ACCIONS) {
                const t = XE.voice.norm(text);
                if (a.excepte && a.excepte.some(e => t.includes(XE.voice.norm(e)))) continue;
                const p = XE.voice.matchThemeIn(text, [a]).score;
                if (p > punts) { punts = p; millor = a; }
            }
            return millor ? millor.id : 'res';
        }
        const N = 1400, KS = 46, ES = 2 * Math.sqrt(KS);
        const RADI_FORMA = 0.34;
        const SIL = (() => { const braç = 3 + Math.floor(weyl(3, 2) * 5), out = [];
            for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, r = Math.pow(t, LLEI.pow), th = i * LLEI.theta + LLEI.fase;
                const v = 0.62 + 0.38 * Math.abs(Math.cos(braç * th / 2)); out.push([Math.cos(th) * r * v, Math.sin(th) * r * v]); }
            return out; })();
        let SIL_ACT = SIL, CH_IMG = null, CEL_IMG = 0;
        const còpies = (i, n, R, q) => { const g = i % q, j = Math.floor(i / q), [x, y] = SIL_ACT[(j * q) % SIL_ACT.length];
            return [((g - (q - 1) / 2) / Math.max(1, q - 1)) * (R * 1.15) * (q > 1 ? 1 : 0) + x * R * 0.42, y * R * 0.42]; };
        const FORMES = {
            silueta: (i, n, R) => [SIL_ACT[i][0] * R, SIL_ACT[i][1] * R],
            anella: (i, n, R) => { const th = (i / n) * TAU, r = R * (0.88 + 0.08 * weyl(i, 3)); return [Math.cos(th) * r, Math.sin(th) * r]; },
            espiral: (i, n, R) => { const t = (i + 1) / n, r = R * Math.sqrt(t), th = i * ANGLE_AURI * 3.2; return [Math.cos(th) * r, Math.sin(th) * r]; },
            reticula: (i, n, R) => { const cols = Math.max(5, Math.round(Math.sqrt(n * 1.5))), files = Math.ceil(n / cols), pas = (R * 1.9) / cols;
                return [((i % cols) - (cols - 1) / 2) * pas, (Math.floor(i / cols) - (files - 1) / 2) * pas]; },
            columnes: (i, n, R) => { const FIB = [3, 5, 8, 13], c = FIB[Math.floor(weyl(7, 2) * FIB.length)], perCol = Math.ceil(n / c);
                return [((i % c) - (c - 1) / 2) * (R * 1.8 / c), ((Math.floor(i / c) / perCol) - 0.5) * R * 1.9]; },
            ona: (i, n, R) => { const t = (i / n) * 2 - 1, k = 1 + Math.floor(weyl(11, 3) * 3);
                return [t * R, Math.sin(t * Math.PI * k) * R * 0.34 + (weyl(i, 4) - 0.5) * R * 0.06]; },
            linia: (i, n, R) => [((i / n) * 2 - 1) * R, (weyl(i, 3) - 0.5) * R * 0.09],
            corona: (i, n, R) => { const [x, y] = SIL_ACT[i], d = Math.hypot(x, y) || 1e-3, k = R * (0.94 + 0.1 * weyl(i, 2)); return [x / d * k, y / d * k]; },
            esquerdat: (i, n, R) => { const [x, y] = SIL_ACT[i], t = Math.floor(((Math.atan2(y, x) + Math.PI) / TAU) * 3), dir = (t / 3) * TAU;
                return [x * R * 0.74 + Math.cos(dir) * R * 0.26, y * R * 0.74 + Math.sin(dir) * R * 0.26]; },
            eixam: (i, n, R) => { const a = weyl(i, 2) * TAU, r = R * (0.16 + 0.84 * weyl(i, 5)); return [Math.cos(a) * r, Math.sin(a) * r]; },
            cumul: (i, n, R) => { const a = weyl(i, 3) * TAU, r = R * 0.10 * weyl(i, 4); return [Math.cos(a) * r, Math.sin(a) * r]; },
            dues: (i, n, R) => còpies(i, n, R, 2),
            tres: (i, n, R) => còpies(i, n, R, 3)
        };
        const GEST = {
            porta: [{ de: 'eixam', a: 'silueta', sentit: 'dins' }],
            multiplica: [{ de: 'silueta', a: 'dues', sentit: 'fora' }, { de: 'silueta', a: 'tres', sentit: 'fora' }, { de: 'linia', a: 'columnes', sentit: 'fora' }],
            desapareix: [{ de: 'silueta', a: 'eixam', sentit: 'fora' }, { a: 'cumul', sentit: 'dins' }],
            torna: [{ a: 'silueta', sentit: 'dins' }],
            gira: [{ de: 'anella', a: 'espiral', sentit: 'fora' }, { de: 'cumul', a: 'anella', sentit: 'fora' }],
            creix: [{ de: 'cumul', a: 'silueta', sentit: 'fora' }],
            obre: [{ de: 'cumul', a: 'corona', sentit: 'fora' }, { de: 'cumul', a: 'anella', sentit: 'fora' }],
            trenca: [{ de: 'silueta', a: 'esquerdat', sentit: 'fora' }, { de: 'silueta', a: 'eixam', sentit: 'fora' }],
            ordena: [{ de: 'eixam', a: 'reticula', sentit: 'dins' }, { de: 'eixam', a: 'columnes', sentit: 'dins' }],
            mou: [{ a: 'ona', sentit: 'fora' }, { a: 'espiral', sentit: 'fora' }],
            imprimeix: [{ de: 'reticula', a: 'linia', sentit: 'dins' }, { de: 'eixam', a: 'columnes', sentit: 'dins' }],
            escriu: [{ de: 'linia', a: 'reticula', sentit: 'fora' }, { de: 'eixam', a: 'linia', sentit: 'dins' }],
            mira: [{ a: 'silueta', sentit: 'dins' }], tanca: [{ a: 'cumul', sentit: 'dins' }], res: [{ a: 'silueta', sentit: 'dins' }]
        };
        const GEST_IMG = {
            porta: [{ de: 'eixam', a: 'silueta', sentit: 'dins' }],
            multiplica: [{ de: 'silueta', a: 'dues', sentit: 'fora' }, { de: 'silueta', a: 'tres', sentit: 'fora' }],
            desapareix: [{ de: 'silueta', a: 'eixam', sentit: 'fora' }, { de: 'silueta', a: 'cumul', sentit: 'dins' }],
            torna: [{ de: 'eixam', a: 'silueta', sentit: 'dins' }],
            gira: [{ de: 'anella', a: 'silueta', sentit: 'dins' }],
            creix: [{ de: 'cumul', a: 'silueta', sentit: 'fora' }],
            obre: [{ de: 'cumul', a: 'silueta', sentit: 'fora' }],
            trenca: [{ de: 'silueta', a: 'esquerdat', sentit: 'fora' }],
            ordena: [{ de: 'eixam', a: 'silueta', sentit: 'dins' }],
            mou: [{ de: 'linia', a: 'silueta', sentit: 'fora' }],
            imprimeix: [{ de: 'linia', a: 'silueta', sentit: 'dins' }], escriu: [{ de: 'linia', a: 'silueta', sentit: 'dins' }],
            mira: [{ a: 'silueta', sentit: 'dins' }], tanca: [{ a: 'silueta', sentit: 'dins' }], res: [{ a: 'silueta', sentit: 'dins' }]
        };
        function imatgePer(b) {
            const ts = new Set(TRIA.termes(b.diu)), meus = FR.filter(f => f.aquest), df = new Map();
            meus.forEach(f => new Set(f.ts).forEach(t => df.set(t, (df.get(t) || 0) + 1)));
            let millor = null, pm = 0;
            for (const f of meus) { if (f.tipus !== 'peça' || !f.el) continue;
                let s_ = 0; new Set(f.ts).forEach(t => { if (ts.has(t)) s_ += Math.log(meus.length / df.get(t)); });
                if (s_ > pm) { pm = s_; millor = f; } }
            return pm > 0.5 ? millor : null;
        }
        let FOTO = null;
        function fotoDe(f, node) {
            const el = f.el; if (!el) return null;
            const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, m = f.marc;
            const cols = 120, files = Math.max(8, Math.round(cols / f.ràtio * 0.5));
            const c = document.createElement('canvas'); c.width = cols; c.height = files;
            const g = c.getContext('2d', { willReadFrequently: true });
            g.fillStyle = '#fff'; g.fillRect(0, 0, cols, files);
            let d; try { g.drawImage(el, m.x * nw, m.y * nh, m.w * nw, m.h * nh, 0, 0, cols, files); d = g.getImageData(0, 0, cols, files).data; } catch (e) { return null; }
            const L = []; for (let i = 0; i < cols * files; i++) L.push(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
            let mn = 255, mx = 0; L.forEach(v => { mn = Math.min(mn, v); mx = Math.max(mx, v); });
            const ordre = L.map((v, i) => i).sort((a, b) => L[b] - L[a]), rang = new Array(L.length); ordre.forEach((i, r) => { rang[i] = r / L.length; });
            const ch = L.map((v, i) => RAMPA[Math.min(RAMPA.length - 1, Math.floor(rang[i] * RAMPA.length))]);
            return { f, node, cols, files, ch, t0: performance.now() };
        }
        function pintaFoto(ara) {
            if (!FOTO) return;
            const a_ = Math.min(1, (ara - FOTO.t0) / 600); if (a_ <= 0) return;
            const pr = projecta({ x: FOTO.node.x, y: FOTO.node.y, z: FOTO.node.z, ox: 0, oy: 0, oz: 0 }); if (!pr) return;
            const alt = Math.min(H * 0.6, W * 0.55 / FOTO.f.ràtio), ample = alt * FOTO.f.ràtio, ch = alt / FOTO.files, cw = ample / FOTO.cols;
            const x0 = Math.max(20, Math.min(W - ample - 20, pr.x - ample / 2)), y0 = Math.max(70, Math.min(H - alt - 20, pr.y - alt / 2));
            ctx.globalAlpha = a_; ctx.fillStyle = '#fff'; ctx.font = (ch * 1.15).toFixed(1) + 'px ' + LLETRA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            for (let y = 0; y < FOTO.files; y++) for (let x = 0; x < FOTO.cols; x++) { const c_ = FOTO.ch[y * FOTO.cols + x]; if (c_ !== ' ') ctx.fillText(c_, x0 + (x + 0.5) * cw, y0 + (y + 0.5) * ch); }
            ctx.globalAlpha = 1;
        }
        const RAMPA = ' .:-=+*#%@';
        const SORTIDA = 2.6;
        const tancaEscena = () => { if (ESCENA && !ESCENA.surt) ESCENA.surt = performance.now(); };
        let ESCENA = null, escA = 0, línA = 0;
        const NOMBRES = { dues: 2, dos: 2, parell: 2, tres: 3, quatre: 4, cinc: 5 };
        function escenaDe(b) {
            const t = XE.voice.norm(b.diu); let n = 1; for (const [k, v] of Object.entries(NOMBRES)) if (new RegExp('\\b' + k + '\\b').test(t)) { n = v; break; }
            const acció = accióDe(b.diu);
            return { i: b.i, acció, n: acció === 'multiplica' ? Math.max(2, n) : n, t0: performance.now(), ll: (LLAVOR * 977 + performance.now()) % 1 };
        }
        const atz = (ll, n) => { const x = Math.sin((ll * 1000 + n) * 12.9898) * 43758.5453; return x - Math.floor(x); };
        const suau = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
        const OBJ = {
            ampolla: ['  MM', '  ||', '  ||', ' /  \\', '|    |', '|####|', '|####|', '|____|'],
            os: ['8====8'], osE: ['8=='], osD: ['==8'],
            foc: ['  ( )', ' ( ( )', '  )|(', ' \\|/|/', ' ====='],
            cabra: ['     ,,', '/____(")', '(     )', ' || ||'],
            cabraJeu: ['', '      ,,', '/____(xx)', '(_______)'],
            cabraCoixa: ['     ,,', '/____(")', '(     )', ' || |'],
            cabraMig: ['', '      ,,', '/8=8=8(xx)', '(8==8=8=8)'],
            cabraOssos: ['      ,,', '  8=8(xx)', '8==8 8=8 8=8', ' 8=8 8==8 8'],
            cabraPas: ['     ,,', '/____(")', '(     )', ' /| |\\'],
            xapa: ['MM'],
            marc: ['+---------+', '|         |', '|         |', '|         |', '|         |', '+---------+']
        };
        const MIRALL = { '(': ')', ')': '(', '/': '\\', '\\': '/', '<': '>', '>': '<', '[': ']', ']': '[' };
        const mirall = art => { const a = Math.max(...art.map(r => r.length)); return art.map(r => [...r.padEnd(a)].reverse().map(c => MIRALL[c] || c).join('')); };
        const POEMA = [['Thor i Loki,', 'viatjaven lluny,', 'cercant refugi', 'al fred de nit.'],
            ['Al foc van seure,', 'dues cabres tenien:', 'Tanngrisnir ferri,', 'Tanngnjóstr dur.'],
            ['Thor els va dir:', '“menjarem bé,', 'però els ossos sencers', 'cal guardar”.'],
            ['Però Thjalfi jove', 'l’os va trencar,', 'la medul·la rosa', 'volgué tastar.'],
            ['A l’alba Thor', 'cabres revifà,', 'però una coixa', 'restà en peu.'],
            ['Els pares van suplicar,', 'fills oferiren:', '“Thjalfi us servirà,', 'i Röskva també”.']];
        const COMENSALS = [
            { qui: 'Thor', barret: '\\==/', x: -13 },
            { qui: 'Loki', barret: '}~~{', x: -8.5 },
            { qui: 'Thjalfi', barret: '_vv_', x: 20 },
            { qui: 'Röskva', barret: '@--@', x: 24.5 }
        ];
        const LLETRES_A = ['A', 'Λ', '4', 'Ä', 'À', '∆', 'A', 'Å'];
        function escenari(t, e) {
            const xs = { x: -7, pose: null }, objs = [], imgs = [];
            const S = {
                t, e, ll: e.ll, a: n => atz(e.ll, n),
                xatu(x, pose) { if (x === null) { xs.fora = true; return; } xs.x = x; xs.pose = pose || null; },
                obj(art, x, y, t0, op = {}) { objs.push({ art, x, y, t0, ...op }); },
                img(f, x, y, alt, t0) { if (f) imgs.push({ f, x, y, alt, t0 }); },
                lims: e.lims || [-20, 20, -8, 6],
                escala(v) { e.esc = v; }
            };
            const ESC = { '01': ESCENES_01, '09': ESCENES_09 }[PROJ];
            const fes = (e.i !== undefined && ESC && ESC[e.i]) ? ESC[e.i] : ESCENES_VERB[e.acció] || ESCENES_VERB.res;
            fes(S);
            return { xs, objs, imgs };
        }
        const T0 = 1.6;
        const ESCENES_01 = {
            0: S => { S.xatu(-7, S.t > T0 + 2.4 ? (Math.floor(S.t * 2.5) % 2 ? 'celebrate' : 'armsUpHappy') : null); S.obj(OBJ.ampolla, 3, 0, T0); },
            1: S => { S.xatu(-6, S.t > T0 + 2 && atz(S.ll, Math.floor(S.t / 1.4) + 40) < 0.6 ? 'lookR' : null);
                S.obj(OBJ.foc, 3, 0, T0, { viu: (ch, j, t) => '()'.includes(ch) && atz(S.ll, j + Math.floor(t * 6) * 31) < 0.3 ? (ch === '(' ? ')' : '(') : ch }); },
            2: S => { S.xatu(-6, S.t > T0 + 2 ? (atz(S.ll, Math.floor(S.t / 1.3)) < 0.7 ? 'lookR' : null) : null);
                S.obj(OBJ.ampolla, 3, 0, T0, { viu: (ch, j, t, c, r) => r >= 4 && r <= 6 && c > 0 && c < 5 ? '#=+·'[(c + r + Math.floor(t * 5)) % 4] : ch }); },
            3: S => { S.xatu(-9, null); const n = 26, gir = S.t * 0.7, tall = S.t > T0 + 3.5;
                for (let k = 0; k < n; k++) { const a = k / n * TAU + gir, forat = tall && k >= 3 && k < 6;
                    S.obj([forat ? '·' : 'o'], 4 + Math.cos(a) * 5, -2.4 + Math.sin(a) * 2.4, T0 + k * 0.04, { sol: true, despl: forat ? [0, (S.t - T0 - 3.5) * 0.6] : null }); } },
            4: S => { const T = 3.2 + S.a(1), f = Math.max(0, S.t - T0 - 2), nit = f > 0 && Math.floor(f / T) % 2 === 0, q = (f % T) / T;
                const art = !nit ? OBJ.cabra : q < 0.3 ? OBJ.cabraJeu : q < 0.6 ? OBJ.cabraMig : OBJ.cabraOssos;
                S.xatu(-9, null);
                S.obj(art, 2, 0, T0); S.obj(art, 16, 0, T0 + 0.5); },
            5: S => { const f = S.t - T0, CAB = 2, DUR = 4.2, acabat = f > CAB * DUR, CX = 6, GX = 12;
                S.escala(0.7); S.xatu(-21, null);
                S.obj(['===========================================', '|                                         |'], CX, 1, T0 - 0.6, { sol: S.t > T0 + 0.3 });
                COMENSALS.forEach((c, d) => { const menja = !acabat && f > 0.8 && atz(S.ll, d * 13 + Math.floor(S.t * (2 + d * 0.4))) < 0.55;
                    const riu = atz(S.ll, d + 70 + Math.floor(S.t * 0.7)) < 0.15;
                    S.obj([c.barret, riu ? '(^^)' : '(··)', menja && Math.floor(S.t * 5 + d) % 2 ? (c.x < CX ? '[||/' : '\\||]') : '[||]'], c.x, -1, T0 - 0.4 + d * 0.12, { sol: S.t > T0 + 0.5 }); });
                for (let c = 0; c < CAB; c++) { const ini = T0 + c * DUR; if (S.t < ini) continue;
                    const ment = Math.max(0, Math.min(1, (S.t - ini - 1.2) / 2.4));
                    if (ment < 1) S.obj(OBJ.cabraJeu.slice(1), GX, -1, ini, { viu: (ch, j, t, cc) => cc < ment * 10 ? ' ' : ch }); }
                if (!S.e.munt) { const llocs = [], AMPLES = [21, 17, 13, 9, 5];
                    AMPLES.forEach((w, r) => { let fila = [], llarg = 0;
                        for (let k = 0; ; k++) { const queda = w - llarg - (fila.length ? 1 : 0); if (queda <= 0) break;
                            const caben = ['8==8', '8=8'].filter(o => o.length <= queda), os = caben.length ? caben[Math.floor(atz(S.ll, r * 17 + k) * caben.length)] : '8';
                            fila.push(os); llarg += os.length + (fila.length > 1 ? 1 : 0); }
                        let x = CX - (llarg - 1) / 2;
                        fila.forEach(os => { llocs.push({ os, x: x + (os.length - 1) / 2, y: -1 - r, tapa: x + os.length > GX - 4.5 && x < GX + 4.5 }); x += os.length + 1; }); });
                    const fora = llocs.filter(l => !l.tapa), sota = llocs.filter(l => l.tapa);
                    fora.forEach((l, i) => { const p = (i + 0.5) / fora.length * CAB; l.t = T0 + Math.floor(p) * DUR + 1.3 + (p % 1) * 2.3; });
                    sota.forEach((l, i) => { l.t = T0 + (CAB - 1) * DUR + 3.7 + i * 0.12; });
                    S.e.munt = llocs; }
                S.e.munt.forEach(l => { const q = suau((S.t - l.t) / 0.5); if (q <= 0) return;
                    S.obj([l.os], GX + (l.x - GX) * q, -2 + (l.y + 2) * q - Math.sin(q * Math.PI) * 1.5, 0, { sol: true }); }); },
            6: S => { const f = S.t - T0 - 2.2, k = suau(f / 0.6);
                S.xatu(f > 0 && f < 1.5 ? -5 : -7, f > 0 && f < 1.5 ? 'ajup' : null);
                if (S.t < T0 + 5.5) { S.obj(OBJ.osE, 1 - k * 1.5, -1, T0, { gir: -k * 0.4 }); S.obj(OBJ.osD, 4 + k * 1.5, -1, T0 + 0.1, { gir: k * 0.4 });
                    if (f > 0) for (let g = 0; g < 4; g++) { const q = (f * 1.2 + g / 4) % 1; S.obj(['·'], 2.5 + (g - 1.5) * 0.3, q * 2 - 1.8, 0, { sol: true, alfa: 1 - q }); } }
                else { const c = S.t - T0 - 5.5, [x0, x1, y0, y1] = S.lims, ample = x1 - x0, v = 0.9;
                    const d = (8 + c * v) % (2 * ample), x = d < ample ? x0 + d : x1 - (d - ample), endavant = d < ample;
                    const y = Math.min(y1, Math.max(y0, Math.sin(c * 0.23 + S.ll * 5) * (y1 - y0) * 0.45 + (y0 + y1) / 2));
                    const art = Math.floor(c * 3) % 2 ? OBJ.cabraCoixa : OBJ.cabra;
                    S.obj(endavant ? art : mirall(art), x, y + Math.abs(Math.sin(c * 4.7)) * -0.25, 0, { sol: true }); } },
            7: S => { S.xatu(-10, null); S.obj(OBJ.osE, -3, -1, T0); S.obj(OBJ.osD, 2, -1, T0 + 0.2); S.obj(OBJ.ampolla.map((r, i) => i >= 4 && i <= 6 ? '|    |' : r), 8, 0, T0 + 0.6);
                const f = Math.max(0, S.t - T0 - 2.5), ple = Math.min(3, Math.floor(f / 1.6));
                for (let r = 0; r < ple; r++) S.obj(['####'], 8, -1 - r, 0, { sol: true });
                if (f > 0 && ple < 3) for (let g = 0; g < 3; g++) { const q = (f * 0.9 + g / 3) % 1; S.obj(['·'], -1 + q * 9, -2 - Math.sin(q * Math.PI) * 4 - q * 4, 0, { sol: true }); } },
            8: S => { const f = S.t - T0 - 2.4; S.xatu(-9, f > 0 && f < 1 ? 'armsUp' : null);
                S.obj(OBJ.ampolla.slice(1), 3, 0, T0);
                const vol = f > 0 && f < 2.5 ? Math.sin(Math.min(1, f / 2.5) * Math.PI) * 4 : 0;
                S.obj(f > 2.5 ? ['MM'] : OBJ.xapa, 3, -7 - vol, T0 + 0.8, { gir: f > 2.5 ? 0.3 : (f > 0 ? f * 4 : 0) });
                if (f > 0) for (let k = 0; k < 4; k++) S.obj(['-'], 1.5 + k + (k - 1.5) * f * 1.2, -6.5 + f * f * 0.8, 0, { sol: true, alfa: Math.max(0, 1 - f / 2) }); },
            9: S => { S.xatu(-11, null); const r = S.t > T0 + 3 ? (S.t - T0 - 3) * 1.4 : 0, ESP = 10, ARTS = [OBJ.cabra, OBJ.cabraJeu, OBJ.cabraCoixa];
                ARTS.forEach((a, k) => { let x = k * ESP - r; x = ((x % (ESP * 3)) + ESP * 3) % (ESP * 3) - 2; S.obj(a, x, 0, T0 + k * 0.7, { alfa: x > ESP * 2.2 ? Math.max(0, 1 - (x - ESP * 2.2) / 2) : 1 }); }); },
            10: S => { const f = Math.max(0, S.t - T0 - 1.2);
                S.xatu(-9, f > 0.4 ? (Math.floor(S.t / 1.6) % 3 ? 'waveR' : null) : null);
                S.img(FR.find(x => x.aquest && x.el && /_6\.webp/.test(x.el.src || '')), 7, 0, 7.5, T0); },
            11: S => { S.xatu(-7, S.t > T0 ? 'deepwork' : null); S.obj(OBJ.cabra, 3, 0, T0, { dibuix: 0.12 }); },
            12: S => { S.xatu(-9, null); for (let k = 0; k < 6; k++) S.obj([LLETRES_A[Math.floor(S.a(k + 3) * LLETRES_A.length)]], -2 + k * 2, -2, T0 + k * 0.5); },
            13: S => { S.xatu(-9, null); S.obj(OBJ.marc, 4, 1, T0);
                if (S.t > T0 + 1.5) { const fot = Math.floor((S.t - T0) * 6); S.obj(fot % 2 ? OBJ.cabraPas : OBJ.cabra, 3.5 + (fot % 6) * 0.15, 0, 0, { sol: true }); } },
            14: S => { S.xatu(null); S.escala(0.62);
                POEMA.forEach((estrofa, e_) => { const col = Math.floor(e_ / 3), fila = e_ % 3;
                    S.obj(estrofa.map(v => v.padEnd(24)), -23 + col * 26, -10 + fila * 5 + 3, T0 + e_ * 0.35, { esquerra: true }); }); },
            15: S => { const f = S.t - T0; S.xatu(-10, f > 3 ? (Math.floor(S.t * 2.5) % 2 ? 'celebrate' : 'armsUpHappy') : null);
                for (let k = 0; k < 5; k++) S.obj(OBJ.ampolla, -3 + k * 6.5, 0, T0 + k * 0.6); }
        };
        const PÀG = ['+-----+', '|     |', '|     |', '|     |', '+-----+'];
        const VEG = ['.-----.', ':     :', ':     :', ':     :', "'-----'"];
        const RETRAT = ['+-----+', '| (") |', '| /#\\ |', '| / \\ |', '+-----+'];
        const TRANSFORMA = { '"': '-', '#': '=', '/': '\\', '\\': '/', '(': '<', ')': '>' };
        const sotaVeg = vx => (ch, j, t, c, r) => r > 0 && r < 4 && c > 0 && c < 6 && c >= vx() && c <= vx() + 6 ? (TRANSFORMA[ch] || ch) : ch;
        const ESCENES_09 = {
            0: S => { const f = S.t - T0 - 2.5, vx = () => Math.max(0, 8 - Math.max(0, f) * 4);
                S.xatu(-7, f > 0 && f < 2 ? 'lookR' : null);
                S.obj(RETRAT, 4, 0, T0, { viu: f > 0 ? sotaVeg(vx) : null });
                if (f > 0) S.obj(VEG, 4, 0, 0, { sol: true, despl: [vx(), 0], alfa: 0.75 }); },
            1: S => { const f = S.t - T0 - 2, vx = () => Math.round(Math.sin(f * 1.1) * 5);
                S.xatu(-8, f > 0 && Math.sin(f * 1.1) * Math.cos(f * 1.1) > 0.3 ? 'armsUp' : null);
                S.obj(RETRAT, 4, 0, T0, { viu: f > 0 ? sotaVeg(vx) : null });
                if (f > 0) S.obj(VEG, 4, 0, 0, { sol: true, despl: [vx(), 0], alfa: 0.75 }); },
            2: S => { const f = Math.max(0, S.t - T0 - 2.2); S.xatu(-9, null);
                S.obj(PÀG, 1, 0, T0); S.obj(VEG, 7, 0, T0 + 0.8, { despl: [-Math.min(1, f / 1.5) * 4, 0], alfa: 0.8 }); },
            3: S => { const f = S.t - T0 - 1.6, gir = f > 0 ? (f * 0.8) % 1 : 0, fulla = ['|', '/', '-', '\\'][Math.floor(gir * 4)];
                S.xatu(-9, f > 0 && gir < 0.5 ? 'armsUp' : null);
                S.obj(['|', '|', '|', '|', '|'], 1, 0, T0, { viu: () => f > 0 ? fulla : '|' });
                if (f > 0) S.obj(RETRAT, 6, 0, 0, { sol: true, alfa: Math.sin(gir * Math.PI) }); },
            4: S => { S.xatu(-10, null);
                for (let k = 0; k < 3; k++) { const v = 0.5 + S.a(k) * 0.6, f = ((S.t - T0 - k * 0.9) * v) % 3;
                    if (S.t > T0 + k * 0.9) S.obj(VEG, -1 + k * 6 + S.a(k + 9) * 2, -6 + f * 2.6, 0, { sol: true, gir: Math.sin(f * 2 + k) * 0.4, alfa: 0.8 }); } },
            5: S => { const f = S.t - T0 - 1.2, P = 1.7, k = f > 0 ? Math.floor(f / P) : 0, q = f > 0 ? (f % P) / P : 0;
                const FIG = [['(")', '/#\\', '/ \\'], ['<->', '\\=/', '\\ /'], ['(o)', '|#|', '| |'], ['>-<', '/=\\', '/ \\'], ['(:)', ':#:', ': :']];
                const fig = n => FIG[(n + Math.floor(S.a(7) * FIG.length)) % FIG.length];
                const pàg = (v, veg) => veg ? ['.-----.', ...v.map(x => `: ${x} :`), "'-----'"] : ['+-----+', ...v.map(x => `| ${x} |`), '+-----+'];
                const gira = f > 0 && q < 0.55, e = suau(q / 0.55);
                S.xatu(-11, gira && q < 0.25 ? 'armsUp' : S.t > T0 + 0.6 ? 'lookR' : null);
                S.obj(pàg(fig(gira ? k : k + (f > 0 ? 1 : 0)), false), -1, 0, T0);
                S.obj(pàg(fig(k + 2), true), 7, 0, T0 + 0.5, { alfa: 0.8 });
                if (gira) { const x = 7 - 8 * e, amp = Math.abs(Math.cos(e * Math.PI));
                    if (amp > 0.35) S.obj(pàg(fig(k + 1), true), x, -Math.sin(e * Math.PI) * 0.8, 0, { sol: true, alfa: 0.85 * amp });
                    else S.obj(['|', '|', '|', '|', '|'], x, -Math.sin(e * Math.PI) * 0.8, 0, { sol: true }); } },
            6: S => { const f = S.t - T0; S.xatu(-10, f > 3.5 ? (Math.floor(S.t * 2.5) % 2 ? 'celebrate' : 'armsUpHappy') : null);
                for (let k = 0; k < 5; k++) S.obj(['.---.', `| ${k + 1} |`, "'---'"], -3 + k * 5, 0, T0 + k * 0.6); }
        };
        const ESCENES_VERB = {
            res: S => { S.xatu(-4, null); },
            multiplica: S => { S.xatu(-9, null); for (let k = 0; k < S.e.n; k++) S.obj(OBJ.cabra, -1 + k * 9, 0, T0 + k * 0.6); },
            desapareix: S => { const f = S.t - T0 - 1.5, fs = ['normal', 'shock', 'meltWobble', 'melt3', 'melt4', 'melt5', 'gone']; S.xatu(-3, f > 0 ? fs[Math.min(fs.length - 1, Math.floor(f * 2.2))] : null); },
            torna: S => { const f = S.t - T0 - 0.5, fs = ['gone', 'melt5', 'melt4', 'melt3', 'meltWobble', 'normal', 'armsUpHappy']; S.xatu(-3, S.t > T0 ? fs[Math.min(fs.length - 1, Math.max(0, Math.floor(f * 2.2)))] : null); },
            gira: S => { S.xatu(-9, null); for (let k = 0; k < 20; k++) { const a = k / 20 * TAU + S.t * 0.7; S.obj(['o'], 4 + Math.cos(a) * 5, -2.4 + Math.sin(a) * 2.4, T0 + k * 0.05); } },
            trenca: ESCENES_01[10], escriu: ESCENES_01[11], imprimeix: ESCENES_01[11], mou: ESCENES_01[13]
        };
        const pasEscena = t => ['mw2', 'mw3', 'mw4', 'mw3'][Math.floor(t * 6) % 4];
        function xatuViu(t, ll, quiet) {
            const llesca = Math.floor(t / 0.8), h = atz(ll, llesca + 500), dins = t / 0.8 - llesca;
            const f1 = 0.45 + atz(ll, 7) * 0.2, f2 = 0.21 + atz(ll, 8) * 0.1, p1 = atz(ll, 9) * TAU, p2 = atz(ll, 10) * TAU;
            const dx = quiet ? 0 : Math.min(0.6, 1.8 * Math.sin(t * f1 + p1) + 1.1 * Math.sin(t * f2 + p2));
            const v = quiet ? 0 : 1.8 * f1 * Math.cos(t * f1 + p1) + 1.1 * f2 * Math.cos(t * f2 + p2);
            const salta = !quiet && h > 0.94, dy = (salta ? -Math.sin(Math.min(1, dins / 0.45) * Math.PI) * 0.7 : 0) - Math.max(0, Math.sin(t * 2.6 + p1)) * 0.06;
            if (quiet) return { dx, dy };
            const pose = salta ? 'jjUp' : Math.abs(v) > 0.55 ? pasEscena(t)
                : h < 0.15 && dins < 0.2 ? 'closed' : h > 0.88 ? 'armsUpHappy' : h > 0.8 ? 'wink' : h > 0.68 ? 'lookL' : h > 0.56 ? 'lookR' : h > 0.5 ? 'happy' : 'normal';
            return { pose, dx, dy };
        }
        function pintaEscena(ara) {
            const pre = X.el.querySelector('.xf-pre');
            if (!ESCENA) { if (pre && pre.style.visibility) pre.style.visibility = ''; return; }
            const t = (ara - ESCENA.t0) / 1000, rp = pre.getBoundingClientRect();
            const es = ESCENA.surt ? (ara - ESCENA.surt) / 1000 : -1, ks = es < 0 ? 0 : Math.min(1, es / SORTIDA), vis = es < 0 ? 1 : 1 - suau(es / SORTIDA);
            if (ks >= 1) { ESCENA = null; pre.style.visibility = ''; return; }
            const F = Math.max(18, Math.min(30, W / 40)) * (ESCENA.esc || 1), cw = F * 0.6, lh = F * 1.2, k = suau(t / T0) * vis;
            const sc = [W * 0.4, H * 0.56];
            ESCENA.lims = [(30 - sc[0]) / cw + 6, (W - 30 - sc[0]) / cw - 6, (90 - sc[1]) / lh + 4, (H - 30 - sc[1]) / lh];
            const { xs, objs, imgs } = escenari(t, ESCENA);
            const viu = xatuViu(t, ESCENA.ll, !!xs.pose || t < T0);
            pre.style.visibility = xs.fora ? '' : 'hidden';
            if (xs.fora && !ESCENA.llançat && objs.some(o => t > o.t0)) { ESCENA.llançat = true; fesGest('llença'); }
            if (xs.fora && es >= 0 && !ESCENA.recollit) { ESCENA.recollit = true; fesGest('agafa'); }
            const f0 = 12.8, fa = f0 + (F - f0) * k, cwa = fa * 0.6, lha = fa * 1.2;
            const de = [rp.left + rp.width / 2, rp.bottom], cap = [sc[0] + (xs.x + viu.dx) * cw, sc[1] + viu.dy * lh];
            const ax = de[0] + (cap[0] - de[0]) * k, ay = de[1] + (cap[1] - de[1]) * k - (((t < T0 && !xs.fora) || (es >= 0 && !xs.fora && vis > 0.02)) ? Math.abs(Math.sin(t * 9)) * fa * 0.35 : 0);
            const llençant = objs.some(o => !o.sol && !o.dibuix && t > o.t0 && t < o.t0 + o.art.join('').replace(/ /g, '').length * 0.03 + 0.4);
            const camina = (t < T0 && !xs.fora) || (es >= 0 && !xs.fora && vis > 0.02);
            const pose = camina ? (es >= 0 ? ['carrega', 'carrega2', 'carrega', 'carrega3'][Math.floor(t * 6) % 4] : pasEscena(t)) : es >= 0 && es < 1.4 ? (Math.floor(es * 6) % 2 ? 'carrega' : 'ajup') : xs.pose || (llençant ? (Math.floor(t * 4) % 2 ? 'llança' : 'carrega') : t < T0 ? 'normal' : viu.pose);
            const files = XE.poseRows(XE.POSES[pose] ? pose : 'normal');
            ctx.save(); ctx.fillStyle = '#fff'; ctx.globalAlpha = 1; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.font = fa.toFixed(1) + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace";
            let peus = files.length - 1; while (peus > 0 && !(files[peus] || '').trim()) peus--;
            if (!xs.fora && !document.documentElement.classList.contains('sense-xatu')) for (let r = 0; r < files.length; r++) ctx.fillText(files[r] || '', ax - 4.5 * cwa, ay - (peus - r) * lha);
            imgs.forEach(im => { const el = im.f.el, nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight; if (!nw) return;
                const q = suau((t - im.t0) / 0.8) * (es < 0 ? 1 : 1 - suau(es / 1.3)); if (q <= 0) return;
                const h = im.alt * lh, w = h * nw / nh, x = sc[0] + im.x * cw - w / 2, y = sc[1] + im.y * lh - h;
                const mà_ = [ax + 3 * cwa, ay - 2.2 * lha], cx_ = mà_[0] + (x + w / 2 - mà_[0]) * q, cy_ = mà_[1] + (y + h / 2 - mà_[1]) * q;
                ctx.globalAlpha = 1; ctx.drawImage(el, cx_ - w * q / 2, cy_ - h * q / 2, w * q, h * q); ctx.globalAlpha = 1; });
            const mà = xs.fora ? [rp.left + rp.width * 0.8, rp.top + rp.height * 0.3] : [ax + 3 * cwa, ay - 2.2 * lha];
            ctx.font = F + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; ctx.textAlign = 'center';
            objs.forEach((o, oi) => {
                const amp = Math.max(...o.art.map(r => r.length)), cel = [];
                o.art.forEach((fila, r) => [...fila].forEach((ch, c) => { if (ch !== ' ') cel.push([ch, c, r]); }));
                cel.forEach(([ch, c, r], j) => {
                    let x = sc[0] + (o.x + c - (amp - 1) / 2) * cw, y = sc[1] + (o.y - (o.art.length - 1 - r)) * lh;
                    if (o.gir) { const cx0 = sc[0] + o.x * cw, cy0 = sc[1] + o.y * lh, dx = x - cx0, dy = y - cy0; x = cx0 + dx * Math.cos(o.gir) - dy * Math.sin(o.gir); y = cy0 + dx * Math.sin(o.gir) + dy * Math.cos(o.gir); }
                    if (o.despl) { x += o.despl[0] * cw; y += o.despl[1] * lh; }
                    let alfa = o.alfa ?? 1, c_ = o.viu ? o.viu(ch, j, t, c, r) : ch;
                    if (!o.sol) {
                        if (o.dibuix) { const ta = o.t0 + j * o.dibuix; if (t < ta) return; alfa *= Math.min(1, (t - ta) / 0.15); }
                        else {
                            const ordre = (j + Math.floor(atz(ESCENA.ll, oi * 97 + j) * cel.length * 0.5)) * Math.min(0.03, 0.9 / cel.length), ta = o.t0 + ordre, q = (t - ta) / 0.55;
                            if (q < 0) return;
                            if (q < 1) { const e_ = suau(q), arc = (2 + atz(ESCENA.ll, oi * 31 + j) * 3) * lh;
                                x = mà[0] + (x - mà[0]) * e_; y = mà[1] + (y - mà[1]) * e_ - Math.sin(q * Math.PI) * arc; c_ = '·'; } }
                    }
                    if (es >= 0) { const d = atz(ESCENA.ll, oi * 53 + j * 7) * 0.9, q = (es - d) / 0.6;
                        if (q >= 1) return;
                        if (q > 0) { const e_ = suau(q), arc = (1.5 + atz(ESCENA.ll, oi * 29 + j) * 2.5) * lh;
                            x = x + (mà[0] - x) * e_; y = y + (mà[1] - y) * e_ - Math.sin(q * Math.PI) * arc; c_ = '·'; } }
                    ctx.globalAlpha = Math.max(0, Math.min(1, alfa));
                    if (c_ === 'x' && o.art.some(r => r.includes('(xx)'))) { ctx.font = (F * 0.72).toFixed(1) + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; ctx.fillText(c_, x, y); ctx.font = F + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; }
                    else ctx.fillText(c_, x, y);
                });
            });
            ctx.restore();
        }
        let SIL_P2 = null;
        fetch(ARREL + `img/web/project-${PROJ}_p2.webp`).then(r_ => r_.ok ? r_.blob() : Promise.reject())
            .then(b => createImageBitmap(b, { resizeWidth: 240, resizeQuality: 'medium' })).then(el => {
            const w = el.width, h = el.height, c = document.createElement('canvas'); c.width = w; c.height = h;
            const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(el, 0, 0, w, h);
            let d; try { d = g.getImageData(0, 0, w, h).data; } catch (e) { return; }
            const ple = []; let x0 = w, x1 = 0, y0 = h, y1 = 0;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 128) { ple.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
            if (ple.length < 50) return;
            const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, k = 2 / Math.max(x1 - x0 + 1, y1 - y0 + 1);
            SIL_P2 = Array.from({ length: N }, (_, i) => { const [x, y] = ple[Math.floor(weyl(i, 7) * ple.length)];
                return [(x + weyl(i, 3) - cx) * k, (y + weyl(i, 5) - cy) * k]; });
        }).catch(() => {});
        function graellaDe(f) {
            const el = f.el; if (!el) return null;
            const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, m = f.marc;
            const cols = Math.max(8, Math.round(Math.sqrt(N * f.ràtio * 1.9))), files = Math.max(4, Math.floor(N / cols));
            const c = document.createElement('canvas'); c.width = cols; c.height = files;
            const g = c.getContext('2d', { willReadFrequently: true });
            g.fillStyle = '#fff'; g.fillRect(0, 0, cols, files);
            let d; try { g.drawImage(el, m.x * nw, m.y * nh, m.w * nw, m.h * nh, 0, 0, cols, files); d = g.getImageData(0, 0, cols, files).data; } catch (e) { return null; }
            const L = []; for (let i = 0; i < cols * files; i++) L.push(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
            const mn = Math.min(...L), mx = Math.max(...L) || 1;
            const k = 2 / Math.max(f.ràtio, 1); CEL_IMG = (k / files) * RADI_FORMA * 1.25;
            CH_IMG = Array.from({ length: N }, (_, i) => i < L.length ? RAMPA[Math.min(RAMPA.length - 1, Math.floor((mx - L[i]) / (mx - mn + 1e-6) * RAMPA.length))] : ' ');
            return Array.from({ length: N }, (_, i) => { const j = Math.min(i, cols * files - 1), x = j % cols, y = Math.floor(j / cols);
                return [((x + 0.5) / cols - 0.5) * f.ràtio * k, ((y + 0.5) / files - 0.5) * k]; });
        }
        function silDe(f) {
            const m = matèria(f, N, true); if (m.length < N * 0.5) return null;
            const k = 2 / Math.max(f.ràtio, 1), ws = m.map(q => q.w).sort((a, b) => a - b), q_ = t => ws[Math.floor(t * (ws.length - 1))];
            const [t1, t2, t3] = [q_(0.25), q_(0.55), q_(0.8)];
            CH_IMG = Array.from({ length: N }, (_, i) => { const w = m[i % m.length].w; return w > t3 ? '@' : w > t2 ? '#' : w > t1 ? '%' : '·'; });
            return Array.from({ length: N }, (_, i) => { const q = m[i % m.length]; return [(q.u - 0.5) * f.ràtio * k, (q.v - 0.5) * k]; });
        }
        const pts = Array.from({ length: N }, (_, i) => { const t = tinta(i + 1);
            return { i, ch: t.ch, alfa: t.alfa, cos: t.cos, x: W / 2, y: H / 2, vx: 0, vy: 0, anc: null, q: 0, o: 0 }; });
        let alfaS = 0, alfaSMeta = 0, tMigra = 0, sentitS = 'dins', esclatS = 520;
        function posDe(a) {
            if (!a) return null;
            if (a.estela !== undefined) { if (!viatge) return null;
                const [x, y, z] = puntDelViatge(Math.max(0, viatge.u - a.estela)), p = projecta({ x, y, z, ox: 0, oy: 0, oz: 0 });
                if (!p) return null; const R = p.s * 0.035 * (0.4 + a.estela * 5);     return [p.x + a.dx * R, p.y + a.dy * R]; }
            if (a.xatu) return [butxacaAra[0] + a.dx, butxacaAra[1] + a.dy];
            if (a.l) { const w = llocForma(a), p = projecta({ x: w[0], y: w[1], z: w[2], ox: 0, oy: 0, oz: 0 }); a.s = p ? p.s : 0; return p ? [p.x, p.y] : null; }
            if (a.w) { const p = projecta({ x: a.w[0], y: a.w[1], z: a.w[2], ox: 0, oy: 0, oz: 0 }); a.s = p ? p.s : 0; return p ? [p.x, p.y] : null; }
            if (a.u !== undefined) { const c = a.f.caixa; return c ? [c.x0 + a.u * (c.x1 - c.x0), c.y0 + a.v * (c.y1 - c.y0)] : null; }
            const p = a.f.pant; if (!p) return null;
            const R = RADI_FORMA * p.s; return [p.x + a.dx * R, p.y + a.dy * R];
        }
        function matèria(f, n, traç = false) {
            const el = f.el; if (!el || !n) return [];
            const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, m = f.marc;
            const ampleFinal = ALT * f.ràtio * FOCAL() / Math.max(0.05, meta.dist);
            const cw = traç ? Math.max(120, Math.min(320, Math.round(ampleFinal / 2))) : Math.max(48, Math.min(200, Math.round(ampleFinal / 4))), ch = Math.max(8, Math.round(cw / f.ràtio));
            const c = document.createElement('canvas'); c.width = cw; c.height = ch;
            const g = c.getContext('2d', { willReadFrequently: true });
            g.fillStyle = '#fff'; g.fillRect(0, 0, cw, ch);
            let d; try { g.drawImage(el, m.x * nw, m.y * nh, m.w * nw, m.h * nh, 0, 0, cw, ch); d = g.getImageData(0, 0, cw, ch).data; } catch (e) { return []; }
            let br = 0, bg_ = 0, bb = 0, bn = 0; const vora = Math.max(1, Math.round(Math.min(cw, ch) * 0.06));
            for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { if (x >= vora && x < cw - vora && y >= vora && y < ch - vora) continue;
                const i = (y * cw + x) * 4; br += d[i]; bg_ += d[i + 1]; bb += d[i + 2]; bn++; }
            br /= bn; bg_ /= bn; bb /= bn;
            const mV = new Float32Array(cw * ch), mC = new Float32Array(cw * ch), L = new Float32Array(cw * ch);
            for (let i = 0; i < cw * ch; i++) { const w = Math.max(0, Math.hypot(d[i * 4] - br, d[i * 4 + 1] - bg_, d[i * 4 + 2] - bb) / 441 - 0.08); mV[i] = w * w;
                L[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; }
            const at = (x, y) => L[Math.min(ch - 1, Math.max(0, y)) * cw + Math.min(cw - 1, Math.max(0, x))];
            let mitja = 0;
            for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
                const gx = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1);
                const gy = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1);
                const gm = Math.hypot(gx, gy) / 1442; mC[y * cw + x] = gm; mitja += gm; }
            mitja /= cw * ch;
            for (let i = 0; i < cw * ch; i++) { const w = Math.max(0, mC[i] - mitja * 1.2); mC[i] = w * w; }
            const cob = mp => { const v = Array.from(mp).sort((a, b) => b - a), tot = v.reduce((s, x) => s + x, 0); if (!tot) return 1;
                let s = 0, k = 0; while (s < tot * 0.8 && k < v.length) s += v[k++]; return k / v.length; };
            const pes = traç ? mC : cob(mV) / Math.max(0.01, cob(mC)) < 2.5 ? mV : mC;
            const acum = new Float64Array(cw * ch); let s = 0;
            for (let i = 0; i < cw * ch; i++) { s += pes[i]; acum[i] = s; }
            if (!s) return [];
            const out = [];
            for (let j = 0; j < n; j++) {
                const u = ((j + 0.5) * 0.6180339887 % 1) * s; let lo = 0, hi = acum.length - 1;
                while (lo < hi) { const mid = (lo + hi) >> 1; if (acum[mid] < u) lo = mid + 1; else hi = mid; }
                out.push({ f, u: ((lo % cw) + weyl(j, 2)) / cw, v: (Math.floor(lo / cw) + weyl(j, 3)) / ch, w: pes[lo] });
            }
            return out;
        }
        function matèriaDe(grup) {
            const tot = grup.reduce((s, f) => s + f.ràtio, 0) || 1; let out = [];
            grup.forEach((f, k) => { const n = k === grup.length - 1 ? N - out.length : Math.round(N * f.ràtio / tot); out = out.concat(matèria(f, n)); });
            return out;
        }
        const GRUIX = 0.55;
        const formaDe = (nom, f, k = 1) => { const { R, U, E } = vectors(meta.yaw, meta.pitch), o = [f.x + f.ox, f.y + f.oy, f.z + f.oz];
            const ref = FOCAL() / Math.max(0.05, meta.dist);
            const img = SIL_ACT !== SIL; if (img) k *= SIL_ACT === SIL_P2 ? 0.85 : 1.25;
            return pts.map(p => { const [dx, dy] = (FORMES[nom] || FORMES.silueta)(p.i, N, 1), dz = img ? 0 : (weyl(p.i, 11) - 0.5) * GRUIX * (1 - 0.6 * Math.hypot(dx, dy));
                const a = dx * RADI_FORMA * k, b = dy * RADI_FORMA * k, c = dz * RADI_FORMA * k;
                return { o, R, U, E, l: [a, b, c], ref }; }); };
        const GIR_FORMA = 26000;
        const llocForma = a => { const t = SIL_ACT !== SIL ? 0 : (performance.now() - tForma) / GIR_FORMA * TAU, c_ = Math.cos(t), s_ = Math.sin(t);
            const [x, y, z] = a.l, x2 = x * c_ + z * s_, z2 = -x * s_ + z * c_;
            return [0, 1, 2].map(e => a.o[e] + a.R[e] * x2 + a.U[e] * y + a.E[e] * z2); };
        function migra(àncores, sentit, esclat) {
            if (!àncores.length) return false;
            const ps = àncores.map(a => posDe(a) || [W / 2, H / 2]);
            const ordreP = pts.slice().sort((a, b) => (a.x + a.y * 0.15) - (b.x + b.y * 0.15));
            const ordreA = àncores.map((a, k) => k).sort((a, b) => (ps[a][0] + ps[a][1] * 0.15) - (ps[b][0] + ps[b][1] * 0.15));
            let cx = 0, cy = 0; ps.forEach(t => { cx += t[0]; cy += t[1]; }); cx /= ps.length; cy /= ps.length;
            let màx = 1; ps.forEach(t => { màx = Math.max(màx, Math.hypot(t[0] - cx, t[1] - cy)); });
            ordreP.forEach((p, k) => { const j = ordreA[k % ordreA.length]; p.anc = àncores[j]; p.q = Math.hypot(ps[j][0] - cx, ps[j][1] - cy) / màx; });
            sentitS = sentit || 'dins'; esclatS = esclat == null ? 520 : esclat; tMigra = performance.now();
            return true;
        }
        function posaSobre(àncores) {
            if (!migra(àncores, 'fora', 0)) return false;
            pts.forEach(p => { const q = posDe(p.anc); if (q) { p.x = q[0]; p.y = q[1]; p.vx = p.vy = 0; } p.o = 1; });
            alfaS = alfaSMeta = 1; return true;
        }
        let pasN = 0;
        let viatja = false, fons = 1, tForma = 0, tObre = -1e9;
        let fonsP = 1;
        const espera = ms => new Promise(r => setTimeout(r, ms));
        async function fesPas() {
            const meu = ++pasN; FOTO = null; tancaEscena();
            const ambViatge = !!sortintDeViatge; sortintDeViatge = false;
            enquadra();
            if (destíPrevist) { destíXatu = destíPrevist; ruta = [destíPrevist]; destíPrevist = null; } else lloXatuFinal();
            const b = B[V[on].b], noves = enfocades.slice();
            noves.forEach(f => { const c = f.caixa; f._de = c && (f.vis ?? 0) > 0.5 ? [(c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2, c.y1 - c.y0] : null; f.amagat = true; f.vis = 0; });
            FR.forEach(f => { if (f.amagat && !noves.includes(f) && !pila.includes(f) && !vols.some(v => v.f === f)) f.amagat = false; });
            tObre = performance.now();
            if (noves.length) {
                for (let k = 0; k < noves.length; k++) {
                    if (k) { await espera(QUIET ? 0 : 320); if (meu !== pasN) return; }
                    llença(noves[k], !ambViatge);
                }
                await espera(QUIET ? 0 : 900); if (meu !== pasN) return;
                viatja = false; enArribar(); return;
            }
            viatja = true;
            const node = PARF[b.i];
            tObre = performance.now();
            SIL_ACT = SIL; CH_IMG = null; alfaSMeta = 0;
            while (ESCENA && ESCENA.surt) { await espera(80); if (meu !== pasN) return; }
            if (node) ESCENA = escenaDe(b);
            await espera(QUIET ? 0 : 1500);
            if (meu === pasN) viatja = false;
        }
        function pintaSignes(dt, ara) {
            alfaS += (alfaSMeta - alfaS) * Math.min(1, dt * (alfaSMeta ? 3 : 2.2));
            if (alfaS < 0.01) return;
            const T = ara - tMigra;
            ctx.fillStyle = '#fff';
            const midaForma = Math.max(0.9, Math.min(1.8, H / 650));
            for (const p of pts) {
                const q = posDe(p.anc);
                if (q) {
                    const on_ = sentitS === 'dins' ? 1 - p.q : p.q;
                    if (QUIET || T - on_ * esclatS > 0) {
                        p.vx += (KS * (q[0] - p.x) - ES * p.vx) * dt; p.vy += (KS * (q[1] - p.y) - ES * p.vy) * dt;
                        p.x += p.vx * dt; p.y += p.vy * dt;
                    }
                }
                p.o += ((q || !(p.anc && p.anc.w) ? 1 : 0) - p.o) * Math.min(1, dt * 3.2);
                const deFoto = SIL_ACT !== SIL && CH_IMG && p.anc && p.anc.ref;
                ctx.globalAlpha = (deFoto ? 1 : p.alfa) * p.o * alfaS * (entrada === null ? 1 : SIGNE_ENT) * (p.anc && p.anc.estela !== undefined && viatge ? 0.75 * (1 - p.anc.estela / 0.34) : 1);
                const esc = p.anc && p.anc.xatu ? midaForma * Math.max(0.2, Math.min(1, Math.hypot(p.x - butxacaAra[0], p.y - butxacaAra[1]) / 140)) : p.anc && p.anc.tub ? Math.max(0.45, Math.min(1, p.anc.s * 0.0011)) : p.anc && p.anc.ref ? midaForma * (SIL_ACT !== SIL ? 0.5 : 1) * Math.max(0.6, Math.min(1.7, p.anc.s / p.anc.ref)) : p.anc && p.anc.w ? Math.max(0.5, Math.min(1.2, p.anc.s * 0.0014)) : p.anc && p.anc.u !== undefined ? 0.8 : midaForma;
                ctx.font = (deFoto ? CEL_IMG * p.anc.s * 1.25 : p.cos * esc).toFixed(1) + 'px ' + LLETRA;
                ctx.fillText(SIL_ACT !== SIL && CH_IMG && p.anc && p.anc.ref ? CH_IMG[p.i] : p.ch, p.x, p.y);
            }
        }
        const CAP = +(Q.get('cap') ?? 40);
        let pila = [], vols = [];
        const capXatu = () => { const rx = X.el.getBoundingClientRect(); return [rx.left + 22, rx.top - 4]; };
        function llocPila(k, ara) {
            const [x, y] = capXatu(), n = Math.min(k, 7);
            return [x + Math.sin(k * 2.1) * 5 + Math.sin(ara / 230 + k * 0.7) * 2 * (n + 1), y - CAP / 2 - n * CAP * 0.42, Math.sin(ara / 230 + k) * 0.08 + Math.sin(k * 1.7) * 0.12];
        }
        Object.assign(XE.POSES, {
            carrega: XE.POSES.armsUp,
            carrega2: ['', '    _==_', '   \\(··)/', '     ||', '     /\\', ''],
            carrega3: ['', '    _==_', '   \\(··)/', '     ||', '    / \\_', ''],
            ajup: ['', '', '    _==_', '   \\(··)/', '    _/\\_', ''],
            llança: ['', '    _==_', '    (^^)/', '    [||', '    _/\\_', '']
        });
        Object.assign(XE.ANIMS, {
            pasCarregat: [['carrega', 200], ['carrega2', 220], ['carrega', 220], ['carrega3', 220], ['carrega', 0]],
            agafa: [['ajup', 200], ['carrega', 0]],
            llença: [['llança', 260], ['carrega', 0]],
            butxaca: [['armDownR', 320], ['llança', 280], ['normal', 0]],
            treu: [['armDownR', 260], ['llança', 220], ['carrega', 0]],
            llençaBaix: [['armDownR', 200], ['jjMid', 160], ['happy', 200], ['carrega', 0]],
            llençaGir: [['lookL', 140], ['lookR', 140], ['llança', 220], ['carrega', 0]],
            llençaSalt: [['crouch', 160], ['jjUp', 260], ['carrega', 0]],
            aixeca: [['armDownR', 120], ['llança', 140], ['carrega', 0]],
            abaixa: [['llança', 140], ['armDownR', 140], ['normal', 0]]
        });
        const carregat = () => braçosAmunt;
        const posaRepòs = () => { if (carregat()) X.set('carrega'); else if (!caminant) X.set('normal'); };
        let tGest = -1e9;
        const fesGest = nom => { if (QUIET) return; caminant = false; tGest = performance.now(); X.react(nom, () => { tGest = -1e9; posaRepòs(); }); };
        const gestant = () => performance.now() - tGest < 900;
        function recull(f) {
            if (pila.includes(f) || vols.some(v => v.f === f)) return;
            const p = f.caixa; const de = p ? [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, p.y1 - p.y0] : f.pant ? [f.pant.x, f.pant.y, Math.min(260, ALT * f.pant.s)] : null;
            if (!de) { pila.push(f); return; }
            f.amagat = true; f.vis = 0;
            vols.push({ f, de, cap: 'pila', t0: performance.now(), dur: 650 });
            fesGest('agafa');
        }
        const LLANÇAMENTS = [
            { nom: 'arc', dur: 700, gest: 'llença' },
            { nom: 'globus', dur: 1000, gest: 'llençaBaix' },
            { nom: 'rebot', dur: 950, gest: 'llençaSalt' },
            { nom: 'corba', dur: 800, gest: 'llençaGir' }
        ];
        let llançN = 0, llançAnt = -1;
        function llença(f, butxaca) {
            if (f.vídeo) { f.vídeo.pause(); f.vídeo.currentTime = 0; }
            const k = pila.indexOf(f);
            let de, casa = false;
            if (butxaca) { const rx = X.el.getBoundingClientRect(); de = [rx.left + 40, rx.top + 40, 6]; if (k >= 0) pila.splice(k, 1); }
            else if (k >= 0) { const l = llocPila(k, performance.now()); de = pila[k]._pp || [l[0], l[1], CAP]; pila.splice(k, 1); presència.delete(f); }
            else { const v = vols.find(v => v.f === f);
                if (v) { vols = vols.filter(x => x !== v); de = [v.x ?? v.de[0], v.y ?? v.de[1], v.h ?? CAP]; }
                else { de = f._de || (f.pant ? [f.pant.x, f.pant.y, Math.min(120, ALT * f.pant.s)] : [W / 2, H / 2, CAP]); casa = !f._de; f._de = null; } }
            f.amagat = true; f.vis = 0;
            let k_ = Math.floor(sort(++llançN * 7 + 3, 3) * LLANÇAMENTS.length);
            if (k_ === llançAnt) k_ = (k_ + 1) % LLANÇAMENTS.length; llançAnt = k_;
            const ll = LLANÇAMENTS[k_];
            vols.push({ f, de, casa, cap: 'lloc', t0: performance.now(), dur: ll.dur, estil: ll.nom, costat: sort(llançN, 5) < 0.5 ? -1 : 1 });
            fesGest(butxaca ? 'butxaca' : ll.gest);
        }
        const PETITA = +(Q.get('petita') ?? 0.45);
        const PUNTS_PILA = +(Q.get('pila') ?? 0);
        function ompliPila() {
            const vistes = new Set(), fut = [];
            V.forEach((v, j) => B[v.b].fotos.forEach(m => { const f = peçaDe(m.src); if (!f || !f.el) return;
                if (j < on) vistes.add(f); else if (j <= on + PUNTS_PILA && !fut.includes(f)) fut.push(f); }));
            pila = fut.filter(f => !vistes.has(f) || B[V[on].b].fotos.some(m => peçaDe(m.src) === f)).reverse();
        }
        function buscaDelViatge() {
            if (!viatge || !viatge.busca) return;
            viatge.busca = viatge.busca.filter(([f, u]) => { if (viatge.u < u) return true;
                if (!pila.includes(f) && !vols.some(v => v.f === f)) { f.amagat = false; f.vis = 1; f.pant = projecta(f); f.caixa = null; recull(f); } return false; });
        }
        let butxacaAra = [0, 0];
        const presència = new Map(); let braçosAmunt = false;
        function pintaPila(ara) {
            const dibuixa = (f, x, y, h, ang, a = 1) => { const el = f.el; if (!el) return;
                const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, m = f.marc;
                if (!nw || (el.readyState !== undefined && el.readyState < 2)) return;
                const w = h * f.ràtio; ctx.save(); ctx.globalAlpha = a * alfaFiltre(f); ctx.translate(x, y); ctx.rotate(ang);
                ctx.drawImage(el, m.x * nw, m.y * nh, m.w * nw, m.h * nh, -w / 2, -h / 2, w, h); ctx.restore(); };
            const dt = Math.min(0.05, (ara - (pintaPila.ant || ara)) / 1000); pintaPila.ant = ara;
            const veuPila = !!viatge || vols.length > 0;
            const rx = X.el.getBoundingClientRect(), butx = [rx.left + 40, rx.top + 40]; butxacaAra = butx;
            pila.forEach(f => { if (!presència.has(f)) presència.set(f, 0); });
            for (const [f, a] of presència) if (!pila.includes(f) && a <= 0.01) presència.delete(f);
            const llista = [...presència.keys()].sort((a, b) => (pila.indexOf(a) + 1 || 1e3) - (pila.indexOf(b) + 1 || 1e3));
            const vis = llista.slice(-8);
            let anterior = 1;
            vis.forEach((f, k) => {
                const meta_ = veuPila && pila.includes(f) ? 1 : 0;
                let a = presència.get(f);
                if (meta_ > a) { if (anterior > 0.45) { if (a === 0) fesGest('treu'); a = Math.min(1, a + dt * 2.4); } }
                else a = Math.max(0, a - dt * 2.6);
                presència.set(f, a); anterior = a;
                if (a <= 0.01) return;
                const e = a * a * (3 - 2 * a), [sx, sy, ang] = llocPila(k, ara);
                const x = butx[0] + (sx - butx[0]) * e, y = butx[1] + (sy - butx[1]) * e - Math.sin(Math.PI * e) * 18, h = CAP * (0.15 + 0.85 * e);
                f._pp = [x, y, h];
                dibuixa(f, x, y, h, ang * e);
            });
            presència.forEach((a, f) => { if (!vis.includes(f)) presència.set(f, Math.max(0, a - dt * 2.6)); });
            const amunt = [...presència.values()].some(a => a > 0.35);
            if (amunt !== braçosAmunt) { braçosAmunt = amunt; if (!caminant && !gestant() && !QUIET) X.react(amunt ? 'aixeca' : 'abaixa', posaRepòs); }
            vols = vols.filter(v => {
                const t = Math.min(1, (ara - v.t0) / v.dur), e = 1 - (1 - t) ** 3;
                let a;
                if (v.cap === 'pila') { const l = llocPila(Math.min(pila.length, 7), ara); a = [l[0], l[1], CAP]; }
                else { const p = v.f.pant; if (!p) { if (ara - v.t0 > v.dur + 2500) { v.f.amagat = false; v.f.vis = 1; v.f.deixada = true; return false; } return true; } a = [p.x, p.y, ALT * p.s]; }
                let alt = Math.sin(Math.PI * t) * 70, lat = 0, gir = Math.sin(Math.PI * t) * (v.cap === 'pila' ? -0.5 : 0.5), ee = e;
                if (v.estil === 'globus') { ee = t * t * (3 - 2 * t); alt = Math.sin(Math.PI * t) * 190; gir = ee * TAU; }
                else if (v.estil === 'rebot') { ee = t; alt = Math.abs(Math.sin(Math.PI * 2.5 * t)) * 70 * (1 - t) ** 1.5; gir = Math.sin(t * 18) * 0.15 * (1 - t); }
                else if (v.estil === 'corba') { lat = Math.sin(Math.PI * t) * 110 * v.costat; alt = Math.sin(Math.PI * t) * 30; gir = ee * TAU * v.costat; }
                const dx_ = a[0] - v.de[0], dy_ = a[1] - v.de[1], dm = Math.hypot(dx_, dy_) || 1;
                v.x = v.de[0] + dx_ * ee - dy_ / dm * lat; v.y = v.de[1] + dy_ * ee + dx_ / dm * lat - alt; v.h = v.de[2] + (a[2] - v.de[2]) * ee;
                dibuixa(v.f, v.x, v.y, v.h, gir, v.casa ? Math.min(1, t * 4) : 1);
                if (t < 1) return true;
                if (v.cap === 'pila') pila.push(v.f); else { v.f.amagat = false; v.f.vis = 1; v.f.deixada = true; }
                if (!vols.some(x => x !== v)) setTimeout(posaRepòs, 0);
                return false; });
        }
        function deixa() { viatge = null; vols.forEach(v => { if (v.cap === 'pila') pila.push(v.f); }); vols = vols.filter(v => v.cap === 'lloc');
            pasN++; alfaSMeta = 0; viatja = false; FR.forEach(f => { if (!vols.some(v => v.f === f)) f.amagat = false; }); }
        let viatge = null, viatA = 0;
        const MOU = { pant: null };
        function trosEntre(a, b) {
            let t = null;
            if (b === a + 1 && SUAU[b]) t = SUAU[b].slice();
            else if (b === a - 1 && SUAU[a]) t = SUAU[a].slice().reverse();
            return t && t.length >= 2 ? t : null;
        }
        function suavitza(p) {
            for (let pas = 0; pas < 3; pas++) p = p.map((q, k) => { if (k === 0 || k === p.length - 1) return q;
                const a_ = p[Math.max(0, k - 2)], b_ = p[k - 1], c_ = p[k + 1], d_ = p[Math.min(p.length - 1, k + 2)];
                return [0, 1, 2].map(e => (a_[e] + b_[e] * 2 + q[e] * 2 + c_[e] * 2 + d_[e]) / 8); });
            return p;
        }
        const SUAU = CAMÍ.map(t => suavitza(t.map(q => [q.x, q.y, q.z])));
        function recorre(punts, desti, endavant, fi) {
            const acum = [0];
            for (let k = 1; k < punts.length; k++) acum.push(acum[k - 1] + Math.hypot(...[0, 1, 2].map(e => punts[k][e] - punts[k - 1][e])));
            const L = acum[acum.length - 1] || 1e-6;
            viatge = { u: 0, desti, endavant, punts, acum, L, t0: performance.now(), dur: Math.max(2400, Math.min(6000, L * 3800)), fi, yaw0: càm.yaw };
            ompliPila();
            const plega = p => ((p + Math.PI) % TAU + TAU) % TAU - Math.PI; càm.pitch = meta.pitch = plega(càm.pitch);
            relaxa(); enfocades = [];
            Object.assign(meta, { dist: DIST_VIATGE, cx: W / 2, cy: H / 2 });
            preveuArribada();
        }
        function miradaA(u) {
            const a_ = puntDelViatge(Math.max(0, u - 0.04)), b_ = puntDelViatge(Math.min(1, u + 0.12));
            let tx_ = b_[0] - a_[0], ty_ = b_[1] - a_[1], tz_ = b_[2] - a_[2];
            const m_ = Math.hypot(tx_, ty_, tz_); if (m_ < 1e-4) return null;
            tx_ /= m_; ty_ /= m_; tz_ /= m_;
            let yaw = Math.atan2(tx_, tz_), pitch = Math.asin(Math.max(-1, Math.min(1, ty_)));
            if (CAM === 'costat') { yaw += Math.PI / 2; pitch = CAM_ALT * 0.5; }
            else if (CAM === 'gira') { yaw = viatge.yaw0 + u * Math.PI * 0.9; pitch = CAM_ALT; }
            else pitch = Math.max(-1.2, Math.min(1.2, pitch * 0.6 + CAM_ALT + Math.sin(Math.PI * u) * 0.35));
            return { yaw, pitch };
        }
        let destíPrevist = null;
        function preveuArribada() {
            const m = miradaA(1); if (!m) return;
            const desa = { ...meta };
            Object.assign(meta, m); enquadra(); lloXatuFinal();
            destíPrevist = destíXatu; destíXatu = null; ruta = [];
            Object.assign(meta, desa); relaxa(); enfocades = [];
        }
        function puntDelViatge(u) {
            const v = viatge, d = u * v.L; let k = 1;
            while (k < v.acum.length - 1 && v.acum[k] < d) k++;
            const t = (d - v.acum[k - 1]) / ((v.acum[k] - v.acum[k - 1]) || 1), a = v.punts[k - 1], b = v.punts[k];
            return [0, 1, 2].map(e => a[e] + (b[e] - a[e]) * t);
        }
        const CAM = Q.get('cam') || 'darrere';
        const CAM_ALT = +(Q.get('alt_cam') ?? 0.42);
        const VOL_ALT = +(Q.get('vol') ?? 1.1);
        const DIST_VIATGE = +(Q.get('dist') ?? (CAM === 'darrere' ? 0.5 : 0.75));
        function avançaViatge(ara) {
            if (!viatge) return;
            const t = Math.min(1, (ara - viatge.t0) / viatge.dur), u = t * t * (3 - 2 * t);
            viatge.u = u;
            const vol = Math.sin(Math.PI * u);
            meta.dist = DIST_VIATGE + vol * vol * VOL_ALT;
            const [x, y, z] = puntDelViatge(u);
            meta.tx = x; meta.ty = y; meta.tz = z;
            const mir = miradaA(u);
            if (mir) {
                let { yaw, pitch } = mir;
                while (yaw - càm.yaw > Math.PI) yaw -= TAU; while (yaw - càm.yaw < -Math.PI) yaw += TAU;
                meta.yaw = yaw; meta.pitch = pitch;
            }
            MOU.pant = projecta({ x, y, z, ox: 0, oy: 0, oz: 0 });
            if (t >= 1) { const fi = viatge.fi; viatge = null; fi(); }
        }
        let destíXatu = null;
        function lloXatuFinal() {
            const desa = { ...càm }; Object.assign(càm, meta); vistaNeta = true;
            const caixes = [];
            enfocades.forEach(f => { const p = projecta({ x: f.x, y: f.y, z: f.z, ox: f.mx, oy: f.my, oz: f.mz }); if (!p) return;
                const h = ALT * p.s, w = h * f.ràtio; caixes.push([p.x - w / 2, p.y - h / 2, p.x + w / 2, p.y + h / 2]); });
            if (!enfocades.length) { const n = PARF[B[V[on].b].i], p = n && projecta({ ...n, ox: 0, oy: 0, oz: 0 });
                if (p) { const R = RADI_FORMA * p.s * 1.15; caixes.push([p.x - R, p.y - R, p.x + R, p.y + R]); } }
            Object.assign(càm, desa); vistaNeta = false;
            const w = Math.min(W - 32, 420), h = 280, x0 = 16, y0 = 110, x1 = W - w - 16, y1 = H - h - 24;
            let millor = null, pm = Infinity;
            for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) {
                const x = x0 + (x1 - x0) * i / 23, y = y0 + (y1 - y0) * j / 13;
                let t = 0; for (const c of caixes) { const ox = Math.min(x + w, c[2] + 16) - Math.max(x, c[0] - 16), oy = Math.min(y + h, c[3] + 16) - Math.max(y, c[1] - 16); if (ox > 0 && oy > 0) t += ox * oy; }
                const dreta = caixes.length ? Math.max(...caixes.map(c => c[2])) : W / 2, mig = caixes.length ? (Math.min(...caixes.map(c => c[1])) + Math.max(...caixes.map(c => c[3]))) / 2 : H / 2;
                const p = t * 50 + Math.abs(x - dreta - 24) + Math.abs(y + h * 0.3 - mig) * 0.6;
                if (p < pm) { pm = p; millor = [x, y]; } }
            destíXatu = millor;
            if (millor) ruta = [millor];
        }
        function entorn(c, n = 420) {
            const prop = TRAM.map(q => [q, (q.x - c[0]) ** 2 + (q.y - c[1]) ** 2 + (q.z - c[2]) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, n);
            return pts.map((_, j) => { const q = prop[j % prop.length][0]; return { w: [q.x, q.y, q.z] }; });
        }
        let sortintDeViatge = false;
        function surtDeLaPeça(tros) {
            const meu = ++pasN; FOTO = null; tancaEscena(); viatja = true; sortintDeViatge = true;
            enfocades.forEach(f => { if (f.caixa && (f.vis ?? 1) > 0.5) f.marxa = 1; });
            if (!enfocades.length && alfaS > 0.1) {
                alfaSMeta = 1;
                const TONG = 3, PAS_T = 380;
                migra(pts.map((_, i) => ({ xatu: true, dx: Math.cos(weyl(i, 2) * TAU) * 5 * weyl(i, 3), dy: Math.sin(weyl(i, 2) * TAU) * 5 * weyl(i, 3) })), 'fora', PAS_T * TONG);
                pts.forEach((p, i) => { p.q = (i % TONG) / TONG + 0.001; });
                for (let t = 0; t < TONG; t++) setTimeout(() => { if (meu === pasN) fesGest('agafa'); }, t * PAS_T);
                setTimeout(() => { if (meu === pasN) alfaSMeta = 0; }, PAS_T * TONG + 500);
            }
        }
        let SILENCI = false;
        const botóSo = document.createElement('button');
        botóSo.style.cssText = "position:fixed;z-index:1500;display:none;background:none;border:none;padding:0;cursor:pointer;font:12px 'Nissu Vayreda Signes', 'Nissu Vayreda Text',monospace;color:rgba(255,255,255,.85)";
        document.body.appendChild(botóSo);
        botóSo.onclick = () => { SILENCI = !SILENCI; enfocades.forEach(f => { if (f.vídeo && f.m.so) { f.vídeo.muted = SILENCI; if (!SILENCI) f.vídeo.play().catch(() => {}); } }); };
        function colocaSo() {
            const f = !lliure && enfocades.find(f => f.vídeo && f.m.so && f.caixa && !f.amagat);
            if (!f) { botóSo.style.display = 'none'; return; }
            botóSo.textContent = SILENCI ? 'so: no' : 'so: sí'; botóSo.setAttribute('aria-pressed', String(!SILENCI));
            Object.assign(botóSo.style, { display: 'block', left: Math.round(f.caixa.x0) + 'px', top: Math.round(f.caixa.y1 + 8) + 'px' });
        }
        function enArribar() {
            enfocades.forEach(f => { const v = f.vídeo; if (!v) return;
                v.currentTime = 0;
                if (f.m.so) v.muted = SILENCI;
                v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); });
        }
        function surt() {
            tancaEscena();
            lliure = true; calla(); relaxa(); deixa();
            Object.assign(meta, { tx: 0, ty: 0, tz: 0, dist: 2.6, cx: W / 2, cy: H / 2 + 20 });
            FR.forEach(f => { if (f.vídeo) f.vídeo.muted = true; });
            pintaControls();
            if (on >= V.length - 1) X.say("/T'explico el projecte?", 0);
        }
        const esc_ = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        function pintaControls() {
            const ext = X.extra; if (!ext) return;
            if (window.CARTES_ESPAI && window.CARTES_ESPAI.encès) { ext.innerHTML = ''; ajustaAmplada(); return; }
            const cartes_ = '';
            if (inici) { ext.innerHTML = '<button class="ara" data-c="comença">explica-m\'ho →</button>' + cartes_; ajustaAmplada(); return; }
            if (lliure && on >= V.length - 1) { ext.innerHTML = '<button class="ara" data-c="comença">torna a començar →</button>' + cartes_; ajustaAmplada(); return; }
            if (lliure) { ext.innerHTML = `<button class="ara" data-c="torna">← torna a ${V[on].b + 1}</button>` + cartes_; ajustaAmplada(); return; }
            const últim = on >= V.length - 1;
            ext.innerHTML = (on > 0 ? `<button class="on" data-c="enrere" aria-label="Enrere (${on + 1} de ${V.length})">← <span class="xf-progress">${on + 1} / ${V.length}</span></button>`
                                     : `<span class="on"><span class="xf-progress">${on + 1} / ${V.length}</span></span>`) +
                (últim ? '<button class="ara seg" data-c="surt">l\'espai →</button>' : '<button class="ara seg" data-c="seguent">següent →</button>');
            ajustaAmplada();
        }
        if (X.extra) X.extra.onclick = e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
            if (c === 'enrere') ves(Math.max(0, on - 1));
            if (c === 'seguent') ves(Math.min(V.length - 1, on + 1));
            if (c === 'surt') surt();
            if (c === 'torna') { const o = on; on = -1; ves(o); }
            if (c === 'comença') comença();
            if (c === 'cartes' && hiHaCartes() && window.CARTES_ESPAI) window.CARTES_ESPAI.encén(JOCS_CARTES, FILTRE);
            if (c === 'figura' && window.CARTES_ESPAI && window.CARTES_ESPAI.llestes !== false) window.CARTES_ESPAI.apaga();
            };
        let presentant = false;
        function presentaCartes() {
            if (presentant) return;
            if (!X.docked && !X.volant) { X.say(diuCartes(), 0); return; }
            presentant = true; calla(); X.say('', 0); passeja();
            const mira = () => { const CE = window.CARTES_ESPAI; if (!CE || !CE.encès) { presentant = false; return; }
                if (X.docked || X.volant) { requestAnimationFrame(mira); return; }
                presentant = false; X.say(diuCartes(), 0); };
            requestAnimationFrame(mira);
        }
        addEventListener('cartes-canvi', () => { const e_ = window.CARTES_ESPAI && window.CARTES_ESPAI.encès;
            if (e_) presentaCartes();
            else if (inici || (lliure && on >= V.length - 1)) X.say("/T'explico el projecte?", 0); else calla();
            posaPortaCartes(); pintaControls(); });
        const botóSurt = document.createElement('button');
        botóSurt.id = 'surt-x'; botóSurt.textContent = '×'; botóSurt.setAttribute('aria-label', "Surt a l'espai"); botóSurt.title = "surt a l'espai";
        botóSurt.style.cssText = "transition:transform .2s;transform-origin:center;position:fixed;z-index:1700;display:none;background:none;border:none;padding:0;cursor:pointer;color:#fff;opacity:1;font:22px/22px 'Nissu Vayreda Signes', 'Nissu Vayreda Text',monospace;width:22px;height:22px;text-align:center"    ;
        botóSurt.onclick = () => surt();
        document.body.appendChild(botóSurt);
        function colocaSurt() {
            const a = document.querySelector('nav a[href$="papers.html"]');
            if (inici || lliure || !a) { botóSurt.style.display = 'none'; prosX = false; botóSurt.style.transform = ''; return; }
            let r = a.getBoundingClientRect();
            if (!r.width) { const ul = document.querySelector('.main-header nav ul'), rU = ul && ul.getBoundingClientRect(), m_ = margeCasa();
                r = { right: W - m_, bottom: rU && rU.height ? rU.bottom : 60 }; }
            botóSurt.style.display = 'block';
            const w = botóSurt.getBoundingClientRect().width;
            botóSurt.style.left = Math.round(r.right - w) + 'px'; botóSurt.style.top = Math.round(r.bottom + 40) + 'px';
        }
        (function seo() {
            const desc = DESCRIPCIÓ || peu.querySelector('p').textContent;
            const abs = src => new URL(ARREL + src, location.href).href;
            const imatges = C.imatges.filter(m => m.tipus === 'imatge').map(m => abs(m.src));
            const portada = (C.portada.find(m => m.tipus === 'imatge') && abs(C.portada.find(m => m.tipus === 'imatge').src)) || imatges[0];
            const meta = (attr, nom, valor) => { if (!valor) return; let m = document.head.querySelector(`meta[${attr}="${nom}"]`);
                if (!m) { m = document.createElement('meta'); m.setAttribute(attr, nom); document.head.appendChild(m); } m.content = valor; };
            document.title = new DOMParser().parseFromString(TEXT_C, 'text/html').title || `${C.títol} | Nissu Vayreda`;
            meta('name', 'description', desc);
            meta('name', 'author', 'Nissu Vayreda');
            meta('property', 'og:type', 'article');
            meta('property', 'og:locale', 'ca_ES');
            meta('property', 'og:site_name', 'Nissu Vayreda');
            meta('property', 'og:title', C.títol);
            meta('property', 'og:description', desc);
            meta('property', 'og:image', portada);
            meta('name', 'twitter:card', 'summary_large_image');
            const ld = document.createElement('script'); ld.type = 'application/ld+json';
            ld.textContent = JSON.stringify({
                '@context': 'https://schema.org', '@type': 'CreativeWork', name: C.títol, description: desc, inLanguage: 'ca',
                dateCreated: dadaFitxa('Any') || undefined,
                creator: { '@type': 'Person', name: 'Nissu Vayreda' },
                award: dadaFitxa('Distinció') || undefined,
                keywords: dadaFitxa('Feina') || undefined,
                image: imatges,
                url: location.href.split('#')[0] });
            document.head.appendChild(ld);
            const alt = document.createElement('link'); alt.rel = 'alternate'; alt.type = 'text/html'; alt.href = new URL(ARREL + 'contingut.html', location.href).href;
            document.head.appendChild(alt);
        })();
        let peuA = 0, peuGeneral = true;
        let cauPeu = true, clauPeu = '', tPeu = 0;
        const peuVisible = () => { const ara = performance.now(), c = W + 'x' + H;
            if (c !== clauPeu || ara - tPeu > 1000) { clauPeu = c; tPeu = ara; const ch = peu.querySelector('p'); const r = ch.offsetHeight ? peu.offsetHeight : 0, cs = getComputedStyle(ch), amCh = parseFloat(cs.fontSize) * 0.6;
                const esq = parseFloat(peu.style.left) || 48; cauPeu = W - 2 * esq >= 21 * amCh && r <= H / (NUCLI.PHI * NUCLI.PHI); }
            return cauPeu; };
        const peuH2 = peu.querySelector('h2'), peuP = peu.querySelector('p');
        const peuLletres = [...peuP.textContent].map(c => { const sp = document.createElement('span'); sp.textContent = c; sp.llindar = Math.random(); return sp; });
        peuP.textContent = ''; peuLletres.forEach(sp => peuP.appendChild(sp));
        const titLletres = [...peuH2.textContent].map(c => { const sp = document.createElement('span'); sp.textContent = c; sp.llindar = Math.random(); sp.style.opacity = '0'; return sp; });
        peuH2.textContent = ''; titLletres.forEach(sp => peuH2.appendChild(sp));
        const peuCap = peu.querySelector('.cap');
        peuCap.style.transition = 'transform .9s cubic-bezier(.6,0,.2,1)';
        const ESPURNA = ['·', '+', '×', '*', '+', '·', '*', '×'];
        const esp = { ll: Math.random(), n: 0, prop: 0, destell: null, propDestell: 1.5 + Math.random() * 1.5,     el: peu.querySelector('.segell .signe') };
        function espurneja(ara, dt) {
            if (!esp.el) return;
            const t = ara / 1000;
            if (esp.destell === null && t > esp.propDestell) esp.destell = t;
            if (esp.destell !== null) {
                const k = (t - esp.destell) / 0.9;
                if (k >= 1) { esp.destell = null; esp.propDestell = t + 6 + atz(esp.ll, ++esp.n) * 12; esp.el.style.transform = ''; esp.el.style.textShadow = ''; return; }
                const puja = Math.sin(Math.PI * Math.min(1, k * 1.4));
                esp.el.textContent = k < 0.15 ? '+' : k < 0.75 ? '✳' : '*';
                esp.el.style.transform = `scale(${1 + 1.3 * puja}) rotate(${k * 90}deg)`;
                esp.el.style.textShadow = `0 0 ${(6 * puja).toFixed(1)}px var(--distinció)`;
                return;
            }
            if (t > esp.prop) {
                esp.el.textContent = ESPURNA[Math.floor(atz(esp.ll, ++esp.n) * ESPURNA.length)];
                esp.prop = t + 0.18 + atz(esp.ll, ++esp.n) * (atz(esp.ll, ++esp.n) < 0.2 ? 2.4 : 0.6);
            }
        }
        const peuLínia = peuDreta.querySelector('.línia');
        const línLletres = [...peuLínia.textContent].map(c => { const sp = document.createElement('span'); sp.textContent = c; sp.llindar = Math.random(); return sp; });
        peuLínia.textContent = ''; línLletres.forEach(sp => peuLínia.appendChild(sp));
        const contacte = document.querySelector('footer.contacte');
        const margeCasa = () => { const ul = document.querySelector('.main-header nav ul'), h = document.querySelector('.main-header'), r = ul && ul.getBoundingClientRect();
            if (!r || !r.width) return 40; const pi = h && h.style.paddingLeft; if (!pi) return Math.round(r.left);
            return Math.round(r.left - parseFloat(pi) + 2.5 * parseFloat(getComputedStyle(document.documentElement).fontSize)); };
        function noSobreNav(dalt, senseDesc) {
            let navB = 0; document.querySelectorAll('.main-header nav > ul > li').forEach(li => { const r = li.getBoundingClientRect(); if (r.height) navB = Math.max(navB, r.bottom); }); navB = navB || 60;
            const rF = peuDreta.getBoundingClientRect(), altF = rF.height || 20, topF = parseFloat(peuDreta.style.top) || rF.top;
            const sobra = senseDesc ? dalt - (topF + altF) : 1e9;
            if (sobra < 34) fitxaFora = true; else if (sobra > 34 + 24) fitxaFora = false;
            const sobraT = dalt - navB; if (sobraT < 22) títolFora = true; else if (sobraT > 22 + 12) títolFora = false;
            const vF = fitxaFora || títolFora ? 'hidden' : '', vT = títolFora ? 'hidden' : '';
            if (peuDreta.style.visibility !== vF) peuDreta.style.visibility = vF; if (peu.style.visibility !== vT) peu.style.visibility = vT;
            return { vF, vT, navB, topF, altF };
        }
        const sobreContacte = () => { if (!contacte || !contacte.offsetHeight) return 0; const r = contacte.getBoundingClientRect(); return Math.max(0, Math.round(innerHeight - r.top - 16)); };
        function colocaPeu(dt) {
            if (peuP.style.display) { peuP.style.display = ''; descGal = 1; descObjGal = 1; }
            document.documentElement.classList.remove('galeria-justa');
            espurneja(performance.now(), dt);
            const ref = document.querySelector('.main-header nav ul');
            const esq = ref ? margeCasa() : 48;
            peu.style.left = esq + 'px'; peu.style.bottom = (esq + sobreContacte()) + 'px';
            const pp = document.querySelector('nav a[href$="papers.html"]'), rP = pp && pp.getBoundingClientRect(), hiÉs = !!rP && rP.width > 0;
            const rN = ref && ref.getBoundingClientRect();
            peuDreta.style.right = (hiÉs && rP.right > W * 0.6 ? Math.round(W - rP.right) : esq) + 'px';
            peuDreta.style.top = (hiÉs ? Math.round(rP.bottom + 22) : rN && rN.height ? Math.round(rN.bottom + 22) : 120) + 'px';
            peu.style.maxWidth = `min(46ch, ${W - 2 * esq}px)`;
            peuDreta.style.left = esq + 'px'; peuDreta.style.maxWidth = '';
            peuGeneral = càm.dist > (peuGeneral ? 1.7 : 2.0);
            if (window.CARTES_ESPAI && CARTES_ESPAI.encès) peuGeneral = !CARTES_ESPAI.aprop;
            const hiVa = peuVisible() && peuGeneral && !explica() && !mirant && tTorna === null;
            const vol = hiVa ? progCamí() : 0;
            peuA += Math.sign(vol - peuA) * Math.min(Math.abs(vol - peuA), dt * (vol > peuA || !peuVisible() ? 0.9 : 1.6));
            if (tTorna === null) { const kT = Math.min(1, entrada === null ? 1 : suau_(Math.min(1, Math.max(0, (performance.now() - entrada - 400) / 1800))));
                titLletres.forEach(sp => { const o = sp.llindar < kT ? '' : '0'; if (sp.style.opacity !== o) sp.style.opacity = o; });
                const sg_ = peu.querySelector('.segell'); if (sg_) sg_.style.opacity = kT < 1 ? (kT * kT).toFixed(3) : ''; }
            [...peuLletres, ...línLletres].forEach(sp => { const o = sp.llindar < peuA ? '0.85' : '0'; if (sp.style.opacity !== o) sp.style.opacity = o; });
            const baixa = !hiVa && peuA < 0.05 ? peuP.offsetHeight + 11 : 0;
            peuCap.style.transform = `translateY(${baixa}px)`;
            noSobreNav(peuCap.getBoundingClientRect().top, peuA < 0.05);
        }
        function ajustaAmplada() {
            const say = X.el.querySelector('.xf-say'), ext = X.extra; if (!say || !ext) return;
            ext.style.width = Math.max(220, say.getBoundingClientRect().width) + 'px';
        }
        function limitaText() {
            const say = X.el.querySelector('.xf-say'); if (!say) return;
            say.style.width = say.style.maxWidth = `min(38ch, ${W - 48}px)`;
        }
        const FITXA = [
            [/\b(quan|any|data)\b/, 'Any'], [/\b(qui ho|elabor|productor|fabrica)/, 'Elaborat'],
            [/\b(feina|que vas fer|que hi vas fer|paper)\b/, 'Feina'], [/\b(premi|guany|concurs)/, 'Distinció'],
            [/\b(producte|graus|cl|ampolla fa)\b/, 'Producte'], [/\b(on|context|per a qui|client)\b/, 'Context']];
        function pregunta(e) {
            e.preventDefault();
            const q = document.getElementById('cPregunta').value.trim(); if (!q) return;
            const n = XE.voice.norm(q);
            const f = FITXA.find(([re]) => re.test(n));
            const dada = f && C.fitxa.find(([k]) => k === f[1]);
            if (dada) { X.set('normal'); diu(`${dada[0]}: ${dada[1]}.`); return; }
            const r = TRIA.respon(q, B);
            if (!r) { X.set('think'); diu("D'això no en vaig parlar."); return; }
            X.set('normal'); diu(r.frase);
        }
        const barra = document.getElementById('barra');
        function pintaBarra() { barra.querySelectorAll('button').forEach((b, i) => i === V[on]?.b ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
        let arr = null, sota = null;
        cel.addEventListener('pointerdown', e => { arr = { x: e.clientX, y: e.clientY, mogut: 0 }; if (!e.__remot) cel.setPointerCapture(e.pointerId); cel.style.cursor = 'grabbing'; });
        const amolla = () => { arr = null; cel.style.cursor = 'grab'; };
        cel.addEventListener('pointercancel', amolla);
        cel.addEventListener('lostpointercapture', amolla);
        const explica = () => !lliure && !inici;
        const pista = document.getElementById('pista');
        let prosX = false;
        const sentit = { x: null, acc: 0, endavant: true, t: 0 };
        const CAP_ENRERE = 90, CAP_SEGUENT = 6, TORNA_SEGUENT = 1500;
        setInterval(() => { if (!sentit.endavant && performance.now() - sentit.t > TORNA_SEGUENT) { sentit.endavant = true; if (pista.classList.contains('hi')) { const últim = on >= V.length - 1; pista.textContent = últim ? "l'espai →" : 'següent →'; } } }, 200);
        function pintaPista(x, y) {
            const r = X.el.getBoundingClientRect();
            const m = 60, sobreX = x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m;
            const bS = document.getElementById('surt-x'), rX = bS ? bS.getBoundingClientRect() : null, aprop = !!bS && bS.style.display !== 'none' && Math.hypot(x - (rX.left + rX.width / 2), y - (rX.top + rX.height / 2)) < 32;
            if (aprop !== prosX) { prosX = aprop; if (bS) bS.style.transform = aprop ? 'scale(1.12)' : ''; }
            const hi = false && explica() && !sobreX && !viatge && !aprop;
            document.body.classList.toggle('explica', explica());
            pista.classList.toggle('hi', hi);
            if (!hi) return;
            if (sentit.x !== null) { const ara_ = performance.now(), dtm = Math.max(4, ara_ - (sentit.tm || ara_ - 16)); sentit.tm = ara_;
                const pes = dx => dx < 0 ? 1 + Math.min(2.5, Math.abs(dx) / dtm * 2.5) : 1;
                const dx = x - sentit.x; sentit.acc = Math.sign(dx) === Math.sign(sentit.acc) ? sentit.acc + dx * pes(dx) : dx * pes(dx);
                if (sentit.acc > CAP_SEGUENT) sentit.endavant = true; else if (sentit.acc < -CAP_ENRERE) sentit.endavant = false;
                if (!sentit.endavant && dx < 0) sentit.t = performance.now(); }
            sentit.x = x;
            const endavant = sentit.endavant, últim = on >= V.length - 1;
            pista.textContent = endavant ? (últim ? "l'espai →" : 'següent →') : (on > 0 ? '← enrere' : '← surt');
            pista.style.left = x + 'px'; pista.style.top = y + 'px';
        }
        addEventListener('pointermove', e => pintaPista(e.clientX, e.clientY), { passive: true });
        document.documentElement.addEventListener('pointerleave', () => pista.classList.remove('hi'));
        addEventListener('blur', () => pista.classList.remove('hi'));
        function clicaFora(x) {
            if (prosX) { surt(); return; }
            const endavant = sentit.endavant; sentit.endavant = true; sentit.acc = 0;
            if (endavant) { if (on >= V.length - 1) surt(); else ves(on + 1); } else if (on > 0) ves(on - 1); else surt();
        }
        cel.addEventListener('pointerup', e => { if (arr && arr.mogut < 5) { if (explica()) { if (prosX) surt(); } else clica();   } arr = null; cel.style.cursor = sota ? 'pointer' : 'grab'; });
        cel.addEventListener('pointermove', e => {
            if (arr && e.buttons === 0) amolla();
            if (arr) { const dx = e.clientX - arr.x, dy = e.clientY - arr.y; arr.mogut += Math.abs(dx) + Math.abs(dy);
                arr.x = e.clientX; arr.y = e.clientY;
                if (arr.mogut > 5 && !lliure) { lliure = true; calla(); deixa(); pintaControls(); }
                if (arr.mogut > 5 && !arr.centrat) { arr.centrat = true;
                    if (lliure && (meta.tx || meta.ty || meta.tz)) { mirant = null; relaxa();
                        Object.assign(meta, { tx: 0, ty: 0, tz: 0, cx: W / 2, cy: H / 2 + 20, dist: Math.max(meta.dist, 1.8) }); } }
                meta.yaw += dx * 0.006 * (Math.cos(meta.pitch) < 0 ? -1 : 1); meta.pitch += dy * 0.006; return; }
            sota = null; let dm = 1e9;
            FR.forEach(f => { const r = f.caixa; if (!r) return;
                if (e.clientX > r.x0 && e.clientX < r.x1 && e.clientY > r.y0 && e.clientY < r.y1 && r.z < dm) { dm = r.z; sota = f; } });
            cel.style.cursor = explica() ? 'pointer' : sota && sota.aquest ? 'pointer' : 'grab';
        });
        const DIST_MÍN = 0.9;
        cel.addEventListener('wheel', e => {
            e.preventDefault();
            if (explica()) return;
            if (mirant) { mirantK = Math.max(0.6, Math.min(30, mirantK * Math.exp(e.deltaY * 0.0015))); return; }
            if (meta.tx || meta.ty || meta.tz) { relaxa(); Object.assign(meta, { tx: 0, ty: 0, tz: 0, cx: W / 2, cy: H / 2 + 20 }); }
            let rF = 0; for (const f of FR) if (f.tipus === 'peça') rF = Math.max(rF, Math.hypot(f.x, f.y, f.z));
            const mín = Math.max(DIST_MÍN, rF + 0.25);
            meta.dist = Math.max(Math.min(mín, meta.dist), Math.min(6, meta.dist * Math.exp(e.deltaY * 0.0015)));
        }, { passive: false });
        let mirant = null, mirantK = 1;
        function enquadraMirant() {
            const f = mirant, F = FOCAL(), alt = ALT * (f.petita ?? 1), ample = alt * f.ràtio;
            Object.assign(meta, { tx: f.x + f.ox, ty: f.y + f.oy, tz: f.z + f.oz, cx: W / 2, cy: H / 2,
                dist: Math.min(6, mirantK * Math.max(0.12, alt * F / (H * 0.62), ample * F / (W * 0.8))) });
        }
        const PÀGINA_PROJECTES = '../../projectes.html', T_TORNA = 1700;
        const desfet = () => tTorna === null ? 0 : suau_(Math.min(1, (performance.now() - tTorna) / T_TORNA));
        let tTorna = null, tornaPer = 'link';
        const DE_PROJECTES = !!CAIXA_B;
        if (DE_PROJECTES) history.pushState({ projecte: PROJ }, '', location.href);
        addEventListener('popstate', () => { if (DE_PROJECTES && tTorna === null) { tornaPer = 'enrere'; tornaAProjectes(null); } });
        function tornaAProjectes(e) {
            if (e) e.preventDefault();
            if (tTorna !== null) return;
            tTorna = performance.now(); document.body.classList.add('torna');
            tallaEntrada();
            calla(); if (ESCENA && !ESCENA.surt) tancaEscena();
            Object.assign(meta, { tx: 0, ty: 0, tz: 0, dist: 2.6, cx: W / 2, cy: H / 2 + 20 });
        }
        document.querySelectorAll('nav a[href$="projectes.html"]').forEach(a => a.addEventListener('click', tornaAProjectes));
        document.querySelectorAll('a.nav-brand').forEach(a => a.addEventListener('click', e => { if (tTorna !== null) { e.preventDefault(); return; } tornaPer = 'home'; tornaAProjectes(e); }));
        let xatuTorna = null, xatuApartat = false;
        function desfàTítolIXatu(ara) {
            const k = desfet();
            titLletres.forEach(sp => { const o = sp.llindar < k ? '0' : ''; if (sp.style.opacity !== o) sp.style.opacity = o; });
            const sg = peu.querySelector('.segell'); if (sg) sg.style.opacity = (1 - k).toFixed(3);
            if (!xatuTorna) { xatuTorna = true;
                if (X.extra) { X.extra.style.transition = 'opacity .3s'; X.extra.style.opacity = '0'; setTimeout(() => { X.extra.innerHTML = ''; }, 320); }
                X.dockNav(); }
        }
        (function () {
            const PÀGINA = '../../about.html', T_FUGA = 260, MAX = 8000, CW = 7, CH = 12, MIDA = 11, RAMPA = '.:+*%#@';
            const estil = document.createElement('style');
            estil.textContent = 'body.cap-a-casa > :not(#escena):not(.main-header):not(#xatu-free):not(#cartes-espai):not(#cartes-pols){opacity:0!important;transition:opacity .25s}body.cap-a-casa #xatu-free .xf-say,body.cap-a-casa #xatu-free .xf-extra{opacity:0!important;transition:opacity .25s}';
            document.head.appendChild(estil);
            let tFuga = null, fet = false;
            function xatuAra() {
                const m = document.querySelector('#xatu-free pre'); if (!m) return null;
                const r = m.getBoundingClientRect(), ll = m.textContent.split('\n'), N = Math.max(...ll.map(l => l.length));
                const cw = r.width / N, lh = r.height / ll.length, signes = [];
                ll.forEach((l, j) => [...l].forEach((ch, i) => { if (ch !== ' ') signes.push([r.left + (i + 0.5) * cw, r.top + (j + 0.5) * lh, ch]); }));
                return signes.length ? { signes, mida: parseFloat(getComputedStyle(m).fontSize) } : null;
            }
            function matèria() {
                const nx = Math.ceil(W / CW), ny = Math.ceil(H / CH), c = document.createElement('canvas'); c.width = nx; c.height = ny;
                const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
                g.drawImage(cel, 0, 0, W * DPR, H * DPR, 0, 0, nx, ny);
                const d = g.getImageData(0, 0, nx, ny).data, b = BLAU.replace('#', ''), bR = parseInt(b.slice(0, 2), 16), bG = parseInt(b.slice(2, 4), 16), bB = parseInt(b.slice(4, 6), 16), signes = [];
                for (let j = 0; j < ny && signes.length < MAX; j++) for (let i = 0; i < nx; i++) {
                    const p = (j * nx + i) * 4, v = Math.hypot(d[p] - bR, d[p + 1] - bG, d[p + 2] - bB) / 441;
                    if (v < 0.07) continue;
                    signes.push([(i + 0.5) * CW, (j + 0.5) * CH, RAMPA[Math.min(RAMPA.length - 1, Math.floor(v * RAMPA.length * 1.4))], MIDA, Math.round(Math.min(1, 0.4 + v) * 100) / 100]);
                }
                return signes;
            }
            function línia() {
                const l = []; let ant = null;
                for (const q of CAMÍ.flat()) {
                    const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) { ant = null; continue; }
                    if (ant) { const d = Math.hypot(p.x - ant.x, p.y - ant.y), n = Math.max(1, Math.floor(d / 8));
                        for (let i = 1; i <= n; i++) { const x = ant.x + (p.x - ant.x) * i / n, y = ant.y + (p.y - ant.y) * i / n; if (x > 0 && x < W && y > 0 && y < H) l.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, '.', MIDA + 2, 1]); } }
                    ant = p;
                }
                let foco = null, millor = -1;
                for (let i = 0; i < l.length; i += 7) { let n = 0; for (const c of l) if (Math.abs(c[0] - l[i][0]) < 100 && Math.abs(c[1] - l[i][1]) < 88) n++; if (n > millor) { millor = n; foco = [l[i][0], l[i][1]]; } }
                return { l, foco };
            }
            function desa(d) {
                const prova = () => sessionStorage.setItem('relleu-about', JSON.stringify(d));
                try { prova(); return; } catch (e_) {}
                try { Object.keys(sessionStorage).filter(k => k.startsWith('relleu-')).forEach(k => sessionStorage.removeItem(k)); prova(); } catch (e_) { console.warn('[sobre mi] no s\'ha pogut desar el relleu', e_); }
            }
            const focoDe = l => { let f_ = null, millor = -1; for (let i = 0; i < l.length; i += 7) { let n = 0; for (const c of l) if (Math.abs(c[0] - l[i][0]) < 100 && Math.abs(c[1] - l[i][1]) < 88) n++; if (n > millor) { millor = n; f_ = [l[i][0], l[i][1]]; } } return f_; };
            function marxa() {
                if (fet) return; fet = true;
                let signes = [], foco = null; const CE = window.CARTES_ESPAI;
                if (CE && CE.encès && CE.signes) try { const l_ = CE.signes(), N_ = MAX * 1.75, pas = l_.length / N_; signes = pas <= 1 ? l_ : Array.from({ length: N_ }, (_, i) => l_[Math.floor(i * pas)]); foco = focoDe(signes); } catch (e_) {}
                if (!signes.length) try { const r_ = línia(); foco = r_.foco; signes = r_.l.concat(matèria()).slice(0, MAX); } catch (e_) {}
                let inici = null; try { inici = formaInici(); } catch (e_) {}
                desa({ t: Date.now(), W, H, signes, xatu: xatuAra(), llavor: NUCLI.LLAVOR, des: 'projecte', id: PROJ, foco, inici });
                location.href = PÀGINA + location.search.replace(/[?&]auto=1/, '').replace(/^&/, '?');
            }
            function capASobreMi() {
                if (tFuga !== null || tTorna !== null) return;
                tFuga = performance.now(); document.body.classList.add('cap-a-casa');
                setTimeout(() => requestAnimationFrame(marxa), T_FUGA);
            }
            document.querySelectorAll('.main-header a[href$="about.html"]').forEach(a => {
                a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); capASobreMi(); });
                a.addEventListener('pointerenter', () => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = PÀGINA; document.head.appendChild(l); }, { once: true });
            });
            addEventListener('pageshow', e => { if (!e.persisted) return; if (tFuga !== null) { location.reload(); return; } sessionStorage.removeItem('relleu-enrere'); });
            { const q_ = new URLSearchParams(location.search); if (q_.has('mesura') && q_.get('auto') === '1') setTimeout(capASobreMi, 9000); }
            addEventListener('pagehide', e => { if (e.persisted && tFuga !== null) document.body.style.visibility = 'hidden'; });
        })();
        function pintaTorna(ara) {
            if (tTorna === null) return;
            desfàTítolIXatu(ara);
            const k = Math.min(1, (ara - tTorna) / T_TORNA), e = k * k * (3 - 2 * k);
            const vel = suau_(Math.max(0, (k - 0.75) / 0.25));
            if (vel > 0) { ctx.globalAlpha = vel; ctx.fillStyle = getComputedStyle(document.body).backgroundColor || BLAU; ctx.fillRect(0, 0, W, H); }
            ctx.fillStyle = '#fff';
            const signes = [];
            for (const q of TRAM) {
                const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                const mida = Math.max(4, Math.min(14, p.s * 0.016)), a = q.alfa * 0.45 * e;
                ctx.globalAlpha = a; ctx.font = mida.toFixed(1) + 'px ' + LLETRA; ctx.fillText(q.ch, p.x, p.y);
                signes.push([Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, q.ch, Math.round(mida * 2) / 2, Math.round(a * 100) / 100, q.n]);
            }
            ctx.globalAlpha = 1;
            if (k >= 1 && !pintaTorna.fet) {
                pintaTorna.fet = true;
                try { sessionStorage.setItem('relleu-torna', JSON.stringify({ id: PROJ, t: Date.now(), W, H, signes, llavor: NUCLI.LLAVOR })); } catch (e_) {}
                if (tornaPer === 'home') {
                    try { sessionStorage.setItem('relleu-home', JSON.stringify({ t: Date.now(), llavor: NUCLI.LLAVOR, desDeProjecte: true })); } catch (e_) {}
                    location.href = '../../index.html';
                }
                else if (tornaPer === 'enrere') history.back();
                else if (DE_PROJECTES) history.go(-2);
                else location.href = PÀGINA_PROJECTES;
            }
        }
        function tornaGeneral() { mirant = null; Object.assign(meta, { tx: 0, ty: 0, tz: 0, dist: 2.6, cx: W / 2, cy: H / 2 + 20 }); }
        function clica() {
            if (!sota && mirant && (lliure || inici)) { tornaGeneral(); return; }
            if (!sota || !sota.aquest) return;
            const b = sota.tipus === 'paràgraf' ? sota.b : B.findIndex(x => x.fotos.some(f => f.src === sota.m.src));
            if (b < 0) return;
            if ((lliure || inici) && sota.tipus === 'peça') {
                if (mirant === sota) { tornaGeneral(); return; }
                mirant = sota; mirantK = 1; enquadraMirant();
                return;
            }
            if (!lliure && V[on].b === b && sota.vídeo) { if (sota.vídeo.paused) { sota.vídeo.play(); sota.pausatMà = false; } else { sota.vídeo.pause(); sota.pausatMà = true; } return; }
            on = -1; ves(V.findIndex(v => v.b === b));
        }
        { const q_ = new URLSearchParams(location.search), cada = +q_.get('recorre');
            if (q_.has('mesura') && cada > 0) setInterval(() => { if (!seguidor && !llistat && document.visibilityState === 'visible') ves(on >= V.length - 1 ? 0 : on + 1); }, cada * 1000); }
        addEventListener('keydown', e => {
            if (e.target.tagName === 'INPUT') return;
            if (e.key === 'ArrowRight') ves(Math.min(V.length - 1, on + 1));
            if (e.key === 'ArrowLeft') ves(Math.max(0, on - 1));
            if (e.key === ' ' && !inici && !lliure && on >= 0) {
                e.preventDefault();
                const seg = V.findIndex((v, i) => i > on && v.b !== V[on].b);
                if (seg >= 0) ves(seg); else { on = V.length - 1; surt(); }
                return;
            }
            if (e.key === 'Escape' && inici) return;
            if (e.key === 'Escape') { if (lliure) { const o = on; on = -1; ves(o); } else surt(); }
        });
        let fitaAra = [0, 0], tPrev = 0;
        let xMeta = null, xAra = null, tLloc = 0, tPassa = 0, ruta = [], tEstiraX = -1e9;
        const NX = 14, NY = 10;
        let ratolí = [-1e4, -1e4], aProp = false, tAprop = 0, tSalut = -1e9;
        addEventListener('pointermove', e => { ratolí = [e.clientX, e.clientY]; }, { passive: true });
        addEventListener('pointerdown', e => { ratolí = [e.clientX, e.clientY]; }, { passive: true });
        document.documentElement.addEventListener('pointerleave', () => { ratolí = [-1e4, -1e4]; });
        function miraCursor(ara) {
            const r = X.el.getBoundingClientRect(), m = 70;
            const dins = ratolí[0] > r.left - m && ratolí[0] < r.right + m && ratolí[1] > r.top - m && ratolí[1] < r.bottom + m;
            if (dins && !aProp && !QUIET && ara - tSalut > 4000) { tSalut = ara; caminant = false; X.react('salute'); }
            if (dins) tAprop = ara;
            aProp = dins;
            return dins || ara - tAprop < 1500;
        }
        let caixesCartes = null, tCaixes = 0;
        function tapa(x, y, w, h) {
            let s = 0;
            const CE = window.CARTES_ESPAI;
            if (CE && CE.encès && CE.caixes) {
                const ara_ = performance.now(); if (!caixesCartes || ara_ - tCaixes > 100) { caixesCartes = CE.caixes(); tCaixes = ara_; }
                for (const c of caixesCartes) { const ox = Math.min(x + w, c[2] + 10) - Math.max(x, c[0] - 10), oy = Math.min(y + h, c[3] + 10) - Math.max(y, c[1] - 10);
                    if (ox > 0 && oy > 0) s += ox * oy; }
                if (caixaAnys) { const c = caixaAnys, ox = Math.min(x + w, c.x1 + 14) - Math.max(x, c.x0 - 14), oy = Math.min(y + h, c.y1 + 14) - Math.max(y, c.y0 - 14);
                    if (ox > 0 && oy > 0) s += ox * oy * 3; }
                return s; }
            for (const f of FR) { const c = f.caixa; if (!c || (f.vis ?? 1) < 0.3) continue;
                const ox = Math.min(x + w, c.x1 + 12) - Math.max(x, c.x0 - 12), oy = Math.min(y + h, c.y1 + 12) - Math.max(y, c.y0 - 12);
                if (ox > 0 && oy > 0) s += ox * oy * (f.tipus === 'peça' ? 1 : 0.4); }
            if (caixaAnys && !document.documentElement.classList.contains('fitxa-fora')) { const c = caixaAnys;
                const ox = Math.min(x + w, c.x1 + 14) - Math.max(x, c.x0 - 14), oy = Math.min(y + h, c.y1 + 14) - Math.max(y, c.y0 - 14);
                if (ox > 0 && oy > 0) s += ox * oy * 3; }
            if (alfaS > 0.2 && !viatge) for (let k = 0; k < pts.length; k += 3) { const p = pts[k];
                if (p.x > x - 14 && p.x < x + w + 14 && p.y > y - 14 && p.y < y + h + 14) s += 60; }
            return s;
        }
        const fitaPer = (x, y, rx) => [x - 16, y + (rx.height || 0) / 2 - 1];
        function llocXatu(ara, dt) {
            const rx = X.el.getBoundingClientRect();
            if (!desfFix && ancoratFita && rx.width > 20) {
                const dx = rx.left - fitaAra[0], dy = rx.top - fitaAra[1];
                if (Math.abs(dx - desfX) < 1 && Math.abs(dy - desfY) < 1) { if (++desfQuiet > 3) desfFix = true; } else desfQuiet = 0;
                desfX = dx; desfY = dy;
            }
            const w = xatuApartat ? 72 : Math.min(W - 32, Math.max(rx.width, 200) + 16), h = xatuApartat ? 96 : Math.max(90, rx.height + 16);
            const peuDalt = (peuVisible() && peuA > 0.01 ? peu.getBoundingClientRect().top : peuCap.getBoundingClientRect().top) - 24;
            const hEl_ = document.documentElement.classList, ixVist_ = caixaAnys && !hEl_.contains('fitxa-fora') && !hEl_.contains('galeria-pp') && !hEl_.contains('segueix-pp');
            const rFt_ = ixVist_ ? null : peuDreta.getBoundingClientRect();
            const x0 = 16, y0 = ixVist_ ? Math.max(110, Math.round(caixaAnys.y1 + 14)) : rFt_.height > 30 ? Math.max(110, Math.round(rFt_.bottom + 14)) : 110, x1 = W - w - 16, y1 = Math.max(y0, peuDalt - h);
            if (!xAra) { xAra = [x1, y0 + (y1 - y0) * 0.4]; xMeta = xAra.slice(); }
            const vista = càm.yaw * 7 + càm.pitch * 5 + càm.dist * 3 + càm.tx + càm.ty + càm.tz;
            const mouEspai = (arr && arr.mogut > 5) || Math.abs(vista - vistaAnt) > 0.002;
            vistaAnt = vista;
            if (mouEspai) tEspai = ara;
            const espaiViu = ara - tEspai < 600;
            const quiet = espaiViu ? false : miraCursor(ara);
            if (viatge && MOU.pant) {
                const [qx, qy, qz] = puntDelViatge(Math.min(1, viatge.u + 0.03)), q = projecta({ x: qx, y: qy, z: qz, ox: 0, oy: 0, oz: 0 });
                if (q) { let dx = q.x - MOU.pant.x, dy = q.y - MOU.pant.y; const m = Math.hypot(dx, dy);
                    if (m > 0.5) { let nx = -dy / m, ny = dx / m; if (ny > 0) { nx = -nx; ny = -ny; }
                        costat[0] += (nx - costat[0]) * 0.15; costat[1] += (ny - costat[1]) * 0.15; } }
                const cm = Math.hypot(...costat) || 1, SEP = 80;
                xAra = [MOU.pant.x + costat[0] / cm * SEP - 22, MOU.pant.y + costat[1] / cm * SEP - 40]; ruta = [];
                if (destíPrevist) { const k = Math.max(0, Math.min(1, (viatge.u - 0.55) / 0.4)), e = k * k * (3 - 2 * k);
                    xAra = [xAra[0] + (destíPrevist[0] - xAra[0]) * e, xAra[1] + (destíPrevist[1] - xAra[1]) * e]; }
                if (!caminant && !QUIET && !gestant()) { caminant = true; const pas = () => { if (caminant) X.react(carregat() ? 'pasCarregat' : 'moonwalk', pas); else posaRepòs(); }; pas(); }
                xAra[1] = Math.min(xAra[1], y1);
                return fitaPer(xAra[0], xAra[1], rx);
            }
            const tapaReal = !viatge && !X.volant && rx.width > 20 && tapa(rx.left, rx.top, rx.width, rx.height) > 0;
            if (tapaReal && !ruta.length && !destíXatu) { xAra = [rx.left, rx.top]; tLloc = 0; }
            const ancorat = !tapaReal && (quiet || (!destíXatu && !inici && !lliure && arribat));
            if (destíXatu && (lliure || inici)) destíXatu = null;
            if (!destíXatu && !ancorat && ara - tLloc > (espaiViu ? 150 : 500) && performance.now() - tEstiraX > 400) {
                tLloc = ara;
                const pos = c => [x0 + (x1 - x0) * Math.floor(c / NY) / (NX - 1), y0 + (y1 - y0) * (c % NY) / (NY - 1)];
                const vora = (cx, cy) => { const u = (cx - x0) / ((x1 - x0) || 1), v = (cy - y0) / ((y1 - y0) || 1); return u < 0.2 || u > 0.8 || v < 0.2 || v > 0.8; };
                const punts = [];
                for (const q of CAMÍ.flat()) { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (p) punts.push(p); }
                for (let k = 0; k < TRAM.length; k += 5) { const q = TRAM[k], p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (p) punts.push(p); }
                const MF = 28, foraForma = (cx, cy) => !punts.some(p => p.x > cx - MF && p.x < cx + w + MF && p.y > cy - MF && p.y < cy + h + MF);
                const lliu = []; let algun = false;
                for (let c = 0; c < NX * NY; c++) { const [cx, cy] = pos(c); lliu[c] = (xatuApartat || vora(cx, cy)) && foraForma(cx, cy) && tapa(cx, cy, w, h) === 0; algun = algun || lliu[c]; }
                if (!algun) for (let c = 0; c < NX * NY; c++) { const [cx, cy] = pos(c); lliu[c] = (xatuApartat || vora(cx, cy)) && tapa(cx, cy, w, h) === 0; }
                const dist = (c, [x, y]) => { const [cx, cy] = pos(c); return Math.hypot(cx - x, cy - y); };
                let des = 0; for (let c = 1; c < NX * NY; c++) if (dist(c, xAra) < dist(des, xAra)) des = c;
                const ve = new Int32Array(NX * NY).fill(-2), cua = [des]; ve[des] = -1;
                while (cua.length) { const c = cua.shift(), a = Math.floor(c / NY), b = c % NY;
                    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const i2 = a + di, j2 = b + dj, n = i2 * NY + j2;
                        if ((di || dj) && i2 >= 0 && i2 < NX && j2 >= 0 && j2 < NY && ve[n] === -2 && lliu[n]) { ve[n] = c; cua.push(n); } } }
                const abast = []; for (let c = 0; c < NX * NY; c++) if (c !== des && ve[c] !== -2) abast.push(c);
                const fins = c => { const rr = []; while (c >= 0 && c !== des) { rr.unshift(pos(c)); c = ve[c]; } return rr; };
                if (!ruta.length && (tapa(xAra[0], xAra[1], w, h) > 0 || (!xatuApartat && !vora(xAra[0], xAra[1])) || (algun && !foraForma(xAra[0], xAra[1]))) && abast.length)
                    ruta = fins(abast.reduce((m, c) => dist(c, xAra) < dist(m, xAra) ? c : m, abast[0]));
                else if (!ruta.length && tapa(xAra[0], xAra[1], w, h) > 0 && !abast.length) {
                    let m = des, pm = Infinity;
                    for (let c = 0; c < NX * NY; c++) { const [cx, cy] = pos(c); if (!xatuApartat && !vora(cx, cy)) continue; const p = tapa(cx, cy, w, h) + dist(c, xAra) * 0.5; if (p < pm) { pm = p; m = c; } }
                    if ((!xatuApartat && !vora(xAra[0], xAra[1])) || tapa(...pos(m), w, h) < tapa(xAra[0], xAra[1], w, h) * 0.7) ruta = [pos(m)];
                }
                else if (inici && !ruta.length && ara - tPassa > 5200) {
                    tPassa = ara;
                    const lluny = abast.filter(c => dist(c, xAra) > Math.min(W, H) * 0.25);
                    if (lluny.length) ruta = fins(lluny[Math.floor(Math.random() * lluny.length)]);
                }
                if (abast.length && ruta.some(([x, y]) => tapa(x, y, w, h) > 0)) ruta = [];
            }
            if (ruta.length && !ancorat) {
                const [tx, ty] = ruta[0], dx = tx - xAra[0], dy = ty - xAra[1], d = Math.hypot(dx, dy), v = (espaiViu ? 650 : destíXatu ? 420 : inici ? 110 : 380) * dt;
                if (d <= v) { xAra = [tx, ty]; ruta.shift(); if (!ruta.length && destíXatu) destíXatu = null; } else { xAra[0] += dx / d * v; xAra[1] += dy / d * v; }
            }
            const mou = ruta.length > 0 && !ancorat;
            if (mou && !caminant && !QUIET && !gestant()) { caminant = true; const pas = () => { if (caminant) X.react(carregat() ? 'pasCarregat' : 'moonwalk', pas); else posaRepòs(); }; pas(); }
            if (!mou) caminant = false;
            const t = ara / 1000, sura = 0;
            xSura += ((sura ? 1 : 0) - xSura) * Math.min(1, dt * 3);
            return fitaPer(Math.max(x0, Math.min(x1, xAra[0])), Math.max(y0, Math.min(y1, xAra[1])), rx);
        }
        let vistaAnt = 0, tEspai = -1e9, costat = [0, -1];
        let xSura = 0, caminant = false, desfX = 0, desfY = 0, desfFix = false, desfQuiet = 0;
        function desencavalla(dt) {
            const cx = FR.filter(f => f.tipus === 'peça' && f.pant && !f.amagat && (!explica() || enfocades.includes(f))).map(f => { const p = f.pant, h = ALT * p.s, w = h * f.ràtio;
                const k = Math.max(0, Math.min(1, (h - 90) / 110));
                const torna = k > 0 ? 0.985 : 0.9;
                const àncora = f === mirant;
                return { f, x: p.x, y: p.y, w: w / 2 + 8, h: h / 2 + 8, k: àncora ? 1 : k, dx: àncora ? 0 : (f.sx || 0) * torna, dy: àncora ? 0 : (f.sy || 0) * torna }; });
            for (let pas = 0; pas < 6; pas++) for (let a = 0; a < cx.length; a++) for (let b = a + 1; b < cx.length; b++) {
                const A = cx[a], Bq = cx[b], k = Math.min(A.k, Bq.k); if (k <= 0) continue;
                const sx = (Bq.x + Bq.dx) - (A.x + A.dx), sy = (Bq.y + Bq.dy) - (A.y + A.dy);
                const ox = A.w + Bq.w - Math.abs(sx), oy = A.h + Bq.h - Math.abs(sy);
                if (ox <= 0 || oy <= 0) continue;
                const qa = A.f === mirant ? 0 : Bq.f === mirant ? 2 : 1, qb = 2 - qa;
                if (ox < oy) { const g = Math.sign(sx) || 1; A.dx -= g * ox / 2 * k * qa; Bq.dx += g * ox / 2 * k * qb; }
                else { const g = Math.sign(sy) || 1; A.dy -= g * oy / 2 * k * qa; Bq.dy += g * oy / 2 * k * qb; }
            }
            const màx = QUIET ? 1e9 : 900 * dt;
            cx.forEach(c => { const f = c.f, ddx = c.dx - (f.sx || 0), ddy = c.dy - (f.sy || 0), d = Math.hypot(ddx, ddy), q = d > màx ? màx / d : 1;
                f.sx = (f.sx || 0) + ddx * q; f.sy = (f.sy || 0) + ddy * q;
                f.pant.x += f.sx; f.pant.y += f.sy; });
        }
        if (typeof PRESENCIA !== 'undefined') {
            const CAMÍ_N = CAMÍ.flat().map(q => q.n), PAR_N = PARF.map(f => ({ b: f.b, n: f.car.n, ts: [...new Set(f.ts || [])] }));
            PRESENCIA.posa('mapa', { clau: PROJ + ':' + LLAVOR, camí: CAMÍ_N, par: PAR_N });
            PRESENCIA.diaNou(() => { if (NUCLI.LLAVOR === LLAVOR) return; const u = new URL(location.href); u.searchParams.set('llavor', NUCLI.LLAVOR); location.replace(u.href); });
            let aquíDes = null, tVesA = Date.now(), tObre = Date.now();
            setInterval(() => { const a = on >= 0 && V[on] ? V[on].b : -1; if (a !== aquíDes) { aquíDes = a; PRESENCIA.posa('aqui', a); } }, 200);
            let camíDit = -1, explicaDit = -2, girDit = 1e9;
            const camíFet = () => {
                const tot = CAMÍ_N.length || 1, ap_ = V[on]?.b ?? -1; let d = 0;
                const actiu_ = i => viatge && (viatge.endavant ? i === viatge.desti : i === viatge.desti + 1);
                CAMÍ.forEach((t, i) => { if (!lliure && i > ap_ && !actiu_(i)) return;
                    if (actiu_(i)) { d += t.length * (viatge.endavant ? viatge.u : 1 - viatge.u); return; } d += t.length; });
                return Math.min(d, progCamí() * (1 - desfet()) * tot) / tot; };
            let canalC = null; try { canalC = new BroadcastChannel('nissu-cami'); } catch (e_) {}
            const construcció = () => Math.round(progCamí() * (1 - desfet()) * 1000) / 1000;
            let cDitC = -1, eDitC = -2, yDitC = 1e9, pDitC = 1e9, pcDitC = -1; const bucleC = () => { const c = camíFet(), e = explica() && on >= 0 && V[on] ? V[on].b : -1, pc = construcció();
                if (canalC && (Math.abs(c - cDitC) > 0.0005 || e !== eDitC || Math.abs(càm.yaw - yDitC) > 0.002 || Math.abs(càm.pitch - pDitC) > 0.002 || pc !== pcDitC)) {
                    cDitC = c; eDitC = e; yDitC = càm.yaw; pDitC = càm.pitch; pcDitC = pc; canalC.postMessage({ id: PRESENCIA.id, c, e, y: càm.yaw, p: càm.pitch, pc }); } requestAnimationFrame(bucleC); };
            requestAnimationFrame(bucleC);
            setInterval(() => { const c_ = Math.round(camíFet() * 1000) / 1000; if (c_ !== camíDit) { camíDit = c_; PRESENCIA.posa('cami', c_); }
                const e_ = explica() && on >= 0 && V[on] ? V[on].b : -1; if (e_ !== explicaDit) { explicaDit = e_; PRESENCIA.posa('explica', e_); }
                if (Math.abs(càm.yaw - girDit) > 0.01) { girDit = càm.yaw; PRESENCIA.posa('gir', +càm.yaw.toFixed(3)); } }, 100);
            setInterval(() => { for (const f of PRESENCIA.finestres()) { const x = f.extra; if (!x) continue;
                if (x.vesA && x.vesA.id === (ÉS_PANTALLA ? rutaDelGrup() : PRESENCIA.id) && x.vesA.t > tVesA && !seguidor) { tVesA = x.vesA.t; const i = V.findIndex(v => v.b === x.vesA.b); if (i >= 0) { mirant = null; inici = false; clearTimeout(tPasseig); pila = []; on = -1; ves(i); } }
                if (x.obre && x.obre.id === PRESENCIA.id && x.obre.t > tObre) { tObre = x.obre.t; location.href = x.obre.url; } } }, 150);
        }
        let tVivaJo = document.hasFocus() ? Date.now() : 0;
        if (typeof PRESENCIA !== 'undefined') {
            const vivaAra = () => { if (document.hasFocus()) { tVivaJo = window.__tVivaPP = Date.now(); PRESENCIA.posa('tViva', tVivaJo); } };
            addEventListener('focus', vivaAra); addEventListener('pointerdown', () => { if (Date.now() - tVivaJo > 500) vivaAra(); }, true); vivaAra();
            const emissorsP = new Map(), imgsP = new Map();
            const claveP = p => p.k !== undefined ? 'k' + p.k : p.src + (p.m ? p.m.join() : '');
            try { new BroadcastChannel('nissu-peces').onmessage = e => { const d = e.data; if (!d || d.id === PRESENCIA.id) return;
                const ant = emissorsP.get(d.id), tm = d.t || (performance.timeOrigin + performance.now());
                if (ant && ant.tm && tm - ant.tm > 4 && tm - ant.tm < 120) { const dtm = tm - ant.tm, vell = new Map(ant.l.map(p => [claveP(p), p]));
                    for (const p of d.l) { const q = vell.get(claveP(p)); if (!q) continue;
                        const vx = (p.x - q.x) / dtm, vy = (p.y - q.y) / dtm, vw = (p.w - q.w) / dtm, vh = (p.h - q.h) / dtm;
                        p.v = q.v ? [vx * 0.7 + q.v[0] * 0.3, vy * 0.7 + q.v[1] * 0.3, vw * 0.7 + q.v[2] * 0.3, vh * 0.7 + q.v[3] * 0.3] : [vx, vy, vw, vh]; } }
                emissorsP.set(d.id, { l: d.l, t: performance.now(), tm }); }; } catch (e_) {}
            const imatgeP = src => { let im = imgsP.get(src); if (im) return im.llesta ? (im.bm || im) : null;
                im = new Image(); im.src = new URL(src, location.href).href; imgsP.set(src, im);
                im.decode().then(() => typeof createImageBitmap === 'function' ? createImageBitmap(im).then(bm => { im.bm = bm; }, () => {}) : null).then(() => { im.llesta = true; }, () => { im.llesta = !!im.naturalWidth; });
                return null; };
            let cvF = null, cxF = null, fBrut = false;
            window.__foraSobreCartes = () => {
                const amagat = cel.style.opacity !== '' && +cel.style.opacity < 0.5;
                if (!amagat) { if (fBrut) { cxF.setTransform(1, 0, 0, 1, 0, 0); cxF.clearRect(0, 0, cvF.width, cvF.height); fBrut = false; } return; }
                if (!cvF) { cvF = document.createElement('canvas'); cvF.id = 'peces-fora'; cvF.setAttribute('aria-hidden', 'true');
                    cvF.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none'; document.body.appendChild(cvF); cxF = cvF.getContext('2d'); }
                if (cvF.width !== Math.round(W * DPR) || cvF.height !== Math.round(H * DPR)) { cvF.width = Math.round(W * DPR); cvF.height = Math.round(H * DPR); }
                cxF.setTransform(1, 0, 0, 1, 0, 0); cxF.clearRect(0, 0, cvF.width, cvF.height); cxF.setTransform(DPR, 0, 0, DPR, 0, 0);
                window.__pintaForaPP(cxF); fBrut = true;
            };
            window.__pintaForaPP = (ctx = ctxEscena) => {
                const rects = [], jo = PRESENCIA.marc(); if (!jo || !jo.fiable) return rects; const ara_ = performance.now(), fs = PRESENCIA.finestres();
                const araAbs = performance.timeOrigin + ara_;
                for (const [id, e_] of emissorsP) {
                    if (ara_ - e_.t > 2000 || (ara_ - e_.t > 600 && !e_.l.length)) { emissorsP.delete(id); continue; }
                    const f = fs.find(x => x.id === id); if (!f || (f.vista === PRESENCIA.vista && !llistat)) continue;
                    const dA = Math.max(0, Math.min(50, araAbs - e_.tm));
                    for (const p of e_.l) { const im = imatgeP(p.src); const v = p.v || [0, 0, 0, 0];
                        const pw = p.w + v[2] * dA, ph = p.h + v[3] * dA, x = p.x + v[0] * dA - jo.x, y = p.y + v[1] * dA - jo.y;
                        if (x + pw < 0 || x > W || y + ph < 0 || y > H || !im || pw < 1 || ph < 1) continue;
                        const nw = im.naturalWidth || im.width, nh = im.naturalHeight || im.height;
                        ctx.globalAlpha = p.a; ctx.drawImage(im, p.m[0] * nw, p.m[1] * nh, p.m[2] * nw, p.m[3] * nh, x, y, pw, ph); rects.push([x, y, x + pw, y + ph]); }
                }
                ctx.globalAlpha = 1; return rects;
            };
        }
        let llistat = false, rutaId = null, aquíLl = -1, reclama = 0, decidit = false, tNeixLl = 0, solaObrir = false, tDecidit = 0;
        const àrea = m => m ? m.w * m.h : 0;
        function quiÉsRuta() {
            const jo_ = { id: PRESENCIA.id, des: PRESENCIA.des, rec: reclama, marc: PRESENCIA.marc(), visible: document.visibilityState === 'visible' };
            const visibles = [{ marc: PRESENCIA.marc() }, ...PRESENCIA.finestres().filter(f => f.visible)];
            const pestanyaDarrere = f => !f.visible && f.marc && visibles.some(v => v.marc && Math.abs(v.marc.x - f.marc.x) < 2 && Math.abs(v.marc.y - f.marc.y) < 2 && Math.abs(v.marc.w - f.marc.w) < 2 && Math.abs(v.marc.h - f.marc.h) < 2);
            const altres_ = PRESENCIA.finestres().filter(f => f.vista === PRESENCIA.vista && !pestanyaDarrere(f)).map(f => ({ id: f.id, des: f.des, rec: (f.extra && f.extra.reclama) || 0, marc: f.marc, extra: f.extra }));
            if (!jo_.visible) return { ruta: null, altres: altres_ };
            const tots = [jo_, ...altres_];
            if (decidit && solaObrir && performance.now() - tDecidit < 4000 && altres_.some(f => f.rec > 0 && f.des < PRESENCIA.des && !(f.extra && f.extra.grup))) {
                decidit = false; solaObrir = false; reclama = 0; jo_.rec = 0; PRESENCIA.posa('reclama', 0); }
            if (!decidit) {
                decidit = true;
                const ruta_ = altres_.filter(f => f.rec > 0 && !(f.extra && (f.extra.llistat || f.extra.grup))).sort((a, b) => b.rec - a.rec)[0], gal_ = altres_.find(f => f.extra && f.extra.llistat && !f.extra.grup);
                if (ruta_ && gal_ && jo_.marc) {
                    const lluny = m => !m ? 1e9 : Math.hypot(Math.max(0, m.x - (jo_.marc.x + jo_.marc.w), jo_.marc.x - (m.x + m.w)), Math.max(0, m.y - (jo_.marc.y + jo_.marc.h), jo_.marc.y - (m.y + m.h)));
                    const amb = lluny(ruta_.marc) <= lluny(gal_.marc) ? ruta_ : gal_;
                    grupE = ÉS_PANTALLA ? { g: 'vista', m: ruta_.id, gal: gal_.id } : { g: amb === ruta_ ? 'ruta' : 'galeria', m: amb.id }; PRESENCIA.posa('grup', grupE);
                    return { ruta: ruta_, altres: altres_ };
                }
                tDecidit = performance.now(); solaObrir = !altres_.length;
                if (!altres_.length) reclama = PRESENCIA.des;
                else { const r_ = altres_.slice().sort((a, b) => b.rec - a.rec || a.des - b.des)[0];
                    if (àrea(jo_.marc) > àrea(r_.marc) * 1.02) reclama = Date.now(); }
                jo_.rec = reclama; if (reclama) PRESENCIA.posa('reclama', reclama);
            }
            const ruta = tots.filter(f => !(f.extra && f.extra.grup) && !(f.id === PRESENCIA.id && grupE)).sort((a, b) => (b.rec > 0) - (a.rec > 0) || b.rec - a.rec || a.des - b.des)[0] || jo_;
            return { ruta, altres: altres_ };
        }
        let peuGal = 0, descGal = 1, descObjGal = 1, descHGal = 0, fitxaFora = false, títolFora = false;
        function posaPeuGaleria(dt) {
            peuGal = Math.min(1, peuGal + dt * 0.9);
            const ref = document.querySelector('.main-header nav ul'), rN = ref && ref.getBoundingClientRect(), esq = margeCasa();
            const gU = galU || { ux0: 0, uy0: 0, ux1: W, uy1: H };
            peu.style.left = (gU.ux0 + esq) + 'px'; peu.style.bottom = (H - gU.uy1 + esq + sobreContacte()) + 'px'; peu.style.maxWidth = `min(46ch, ${gU.ux1 - gU.ux0 - 2 * esq}px)`;
            peu.style.width = galU ? `min(46ch, ${gU.ux1 - gU.ux0 - 2 * esq}px)` : '';
            const pp = document.querySelector('nav a[href$="papers.html"]'), rP = pp && pp.getBoundingClientRect(), hiÉs = !!rP && rP.width > 0;
            if (galU) { peuDreta.style.right = (W - gU.ux1 + esq) + 'px'; peuDreta.style.left = (gU.ux0 + esq) + 'px'; peuDreta.style.top = (gU.uy0 + 83) + 'px'; }
            else { peuDreta.style.right = (hiÉs && rP.right > W * 0.6 ? Math.round(W - rP.right) : esq) + 'px';
            peuDreta.style.top = (hiÉs ? Math.round(rP.bottom + 22) : rN && rN.height ? Math.round(rN.bottom + 22) : 120) + 'px'; }
            { const amagada = peuP.style.display === 'none'; if (!amagada && peuP.offsetHeight) descHGal = peuP.offsetHeight + 11;
              const mig = H - parseFloat(peu.style.bottom || 0) - peu.offsetHeight - (amagada ? descHGal : 0) - peuDreta.getBoundingClientRect().bottom - 68, cal = H / (PHI * PHI);
              if (mig < cal) descObjGal = 0; else if (mig > cal + 24) descObjGal = 1;
              descGal = Math.max(0, Math.min(1, descGal + (descObjGal ? dt : -dt) * 1.4));
              if (!descObjGal && descGal === 0 && !amagada) peuP.style.display = 'none'; else if (descObjGal && amagada) { peuP.style.display = ''; descGal = 0; } }
            { const rT = peu.getBoundingClientRect(), { vF, vT, navB, topF, altF } = noSobreNav(rT.top, !descObjGal && peuP.style.display === 'none');
              const dalt = vF ? navB : topF + altF, baix = vT ? innerHeight - sobreContacte() - 30 : rT.top, justa = baix - dalt - 68 < 80;
              if (document.documentElement.classList.contains('galeria-justa') !== justa) document.documentElement.classList.toggle('galeria-justa', justa); }
            [...titLletres, ...peuLletres, ...línLletres].forEach(sp => { const o = sp.llindar < (peuLletres.includes(sp) ? Math.min(peuGal, descGal) : peuGal) ? (titLletres.includes(sp) ? '' : '0.85') : '0'; if (sp.style.opacity !== o) sp.style.opacity = o; });
            peuCap.style.transform = '';
            return esq;
        }
        const GAL = []; { const vistes = new Set();
            B.forEach(b => (b.fotos || []).forEach(m => { const f = peçaDe(m.src); if (!f || vistes.has(f)) return; vistes.add(f); GAL.push({ f, b: b.i, x: W / 2, y: H / 2, vx: 0, vy: 0, s: 0, vs: 0 }); })); }
        let galSota = null, galClau = '', galCursor = [-1e4, -1e4], darrerGal = null;
        let lletresGal = [], tLletresGal = 0;
        function casesGaleria(x0, y0, x1, y1) {
            const aw = x1 - x0, ah = y1 - y0, BUIT = 13;
            for (let h = Math.min(320, ah); h >= 24; h -= 2) {
                const files = [[]]; let amp = 0;
                for (const g of GAL) { const w = h * g.f.ràtio; if (amp + w > aw && files[files.length - 1].length) { files.push([]); amp = 0; } files[files.length - 1].push(g); amp += w + BUIT; }
                const alt = files.length * h + (files.length - 1) * BUIT;
                if (alt > ah) continue;
                let y = y0 + (ah - alt) / 2;
                files.forEach(fl => { const tot = fl.reduce((a, g) => a + h * g.f.ràtio, 0) + (fl.length - 1) * BUIT; let x = x0 + (aw - tot) / 2;
                    fl.forEach(g => { const w = h * g.f.ràtio; g.cx = x + w / 2; g.cy = y + h / 2; g.w = w; g.h = h; x += w + BUIT; }); y += h + BUIT; });
                return;
            }
        }
        function caràctersGal(g) {
            const cols = Math.max(4, Math.round(g.w / 7.8)), files = Math.max(3, Math.round(g.h / 13)), clau = cols + 'x' + files;
            if (g.gc && g.gc.clau === clau) return g.gc;
            const el = g.f.el, nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight, m = g.f.marc; if (!nw) return null;
            const c = document.createElement('canvas'); c.width = cols; c.height = files; const x = c.getContext('2d', { willReadFrequently: true });
            x.fillStyle = '#fff'; x.fillRect(0, 0, cols, files);
            let d; try { x.drawImage(el, m.x * nw, m.y * nh, m.w * nw, m.h * nh, 0, 0, cols, files); d = x.getImageData(0, 0, cols, files).data; } catch (e_) { return null; }
            const car = []; for (let i = 0; i < cols * files; i++) { const L = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
                car.push(RAMPA[Math.min(RAMPA.length - 1, Math.floor((1 - L) * RAMPA.length))]); }
            return (g.gc = { clau, cols, files, cw: g.w / cols, ch: g.h / files, car });
        }
        function pintaGaleria(dt) {
            pecesAra = [];
            galU = calculaEsp(grupE && grupE.g === 'galeria' ? grupE.m : PRESENCIA.id);
            const esq = posaPeuGaleria(dt), gU = galU || { ux0: 0, uy0: 0, ux1: W, uy1: H };
            const rD = peuDreta.style.visibility ? { bottom: 0 } : peuDreta.getBoundingClientRect(), rPeu = peu.style.visibility ? { top: H } : peu.getBoundingClientRect();
            const y0 = Math.max(rD.bottom + 34, gU.uy0 + 110), y1 = Math.min(gU.uy1 - 40, rPeu.top - 34), clau = [Math.round(gU.ux0), Math.round(gU.uy0), Math.round(gU.ux1), Math.round(gU.uy1), Math.round(y0), Math.round(y1), GAL.reduce((a, g) => a + (g.f.el ? g.f.ràtio : 0), 0).toFixed(3)].join(',');
            if (clau !== galClau) { galClau = clau; GAL.forEach(g => { g.cx = undefined; }); casesGaleria(gU.ux0 + esq, y0, gU.ux1 - esq, Math.max(y0 + 60, y1));
                if (GAL.length && GAL[0].cx === undefined) casesGaleria(gU.ux0 + esq, y0, gU.ux1 - esq, gU.uy1 - 20); }
            const K = 34, C_ = 2 * Math.sqrt(K) / PHI, aquí = new Set((B[aquíLl] && B[aquíLl].fotos || []).map(m => m.src));
            galSota = null;
            for (let i = GAL.length - 1; i >= 0; i--) { const g = GAL[i]; if (g.cx === undefined) continue; if (Math.abs(galCursor[0] - g.x) < g.w * g.s / 2 && Math.abs(galCursor[1] - g.y) < g.h * g.s / 2) { galSota = g; break; } }
            cel.style.cursor = galSota ? 'pointer' : 'default';
            const naixent = Math.min(1, (performance.now() - tNeixLl) / 1400);
            const jo_G = PRESENCIA.marc(), copia = grupE && grupE.g === 'galeria' && estatG && performance.now() - tEstatG < 1000 && jo_G;
            if (copia) GAL.forEach((g, i) => { const d = estatG.g[i]; if (!d) return; g.x = d[0] - jo_G.x; g.y = d[1] - jo_G.y; g.s = d[2]; g.w = d[3]; g.h = d[4]; g.cx = g.x; g.cy = g.y; });
            else {
            GAL.forEach((g, i) => { if (g.cx === undefined) return;
                const arriba = Math.max(0, Math.min(1, naixent * 2.2 - i / GAL.length));
                const sT = arriba * (g === galSota ? 1.3 : aquí.has(g.f.m.src) ? 1.12 : 1);
                g.vs += ((sT - g.s) * K - g.vs * C_) * dt; g.s += g.vs * dt;
                g.vx += ((g.cx - g.x) * K - g.vx * C_) * dt; g.vy += ((g.cy - g.y) * K - g.vy * C_) * dt; g.x += g.vx * dt; g.y += g.vy * dt; });
            const viatja = g => Math.abs(g.x - g.cx) > g.w * 0.3 || Math.abs(g.y - g.cy) > g.h * 0.3;
            for (let pas = 0; pas < 3; pas++) for (let a = 0; a < GAL.length; a++) for (let b = a + 1; b < GAL.length; b++) {
                const A = GAL[a], Bq = GAL[b]; if (A.cx === undefined || Bq.cx === undefined) continue;
                if ((A.s < 1.01 && Bq.s < 1.01) || viatja(A) || viatja(Bq)) continue;
                const ox = (A.w * A.s + Bq.w * Bq.s) / 2 + 8 - Math.abs(Bq.x - A.x), oy = (A.h * A.s + Bq.h * Bq.s) / 2 + 8 - Math.abs(Bq.y - A.y);
                if (ox <= 0 || oy <= 0) continue;
                const qa = A === galSota ? 0 : Bq === galSota ? 1 : 0.5, qb = 1 - qa;
                if (ox < oy) { const sg = Math.sign(Bq.x - A.x) || 1; A.x -= sg * ox * qa * 0.5; Bq.x += sg * ox * qb * 0.5; }
                else { const sg = Math.sign(Bq.y - A.y) || 1; A.y -= sg * oy * qa * 0.5; Bq.y += sg * oy * qb * 0.5; }
            }
            darrerGal = { g: GAL.map(g => g.cx === undefined ? null : [g.x, g.y, g.s, g.w, g.h]), peu: [rPeu.left, rPeu.top, rPeu.width], fitxa: [rD.left, rD.top, rD.width] };
            if (galU && canalE && jo_G) enviaGal();
            }
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = BLAU; ctx.fillRect(0, 0, W, H);
            const fora = (window.__pintaForaPP && window.__pintaForaPP()) || [];
            GAL.slice().sort((a, b) => (a === galSota) - (b === galSota) || a.s - b.s).forEach(g => { if (g.cx === undefined || g.s < 0.02 || !g.f.el) return;
                if (g.f.vídeo && g.f.vídeo.paused) g.f.vídeo.play().catch(() => {});
                const w = g.w * g.s, h = g.h * g.s, x0 = g.x - w / 2, y0 = g.y - h / 2;
                if (!(g.f.el.readyState === undefined || g.f.el.readyState >= 2)) return;
                ctx.globalAlpha = Math.min(1, g.s);
                const talls = fora.map(r => [Math.max(x0, r[0]), Math.max(y0, r[1]), Math.min(x0 + w, r[2]), Math.min(y0 + h, r[3])]).filter(t => t[2] > t[0] && t[3] > t[1]);
                if (!talls.length) { dibuixaPeça(g.f, x0, y0, w, h); return; }
                ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); talls.forEach(t => ctx.rect(t[0], t[1], t[2] - t[0], t[3] - t[1])); ctx.clip('evenodd');
                dibuixaPeça(g.f, x0, y0, w, h); ctx.restore();
                const gc = caràctersGal(g); if (!gc) return;
                const cw = gc.cw * g.s, ch = gc.ch * g.s;
                talls.forEach(t => { ctx.save(); ctx.beginPath(); ctx.rect(t[0], t[1], t[2] - t[0], t[3] - t[1]); ctx.clip(); ctx.globalCompositeOperation = 'difference';
                    ctx.fillStyle = '#fff'; ctx.globalAlpha = 1; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = (13 * g.s).toFixed(1) + 'px ' + LLETRA;
                    const c0 = Math.max(0, Math.floor((t[0] - x0) / cw)), c1 = Math.min(gc.cols - 1, Math.ceil((t[2] - x0) / cw)), f0 = Math.max(0, Math.floor((t[1] - y0) / ch)), f1 = Math.min(gc.files - 1, Math.ceil((t[3] - y0) / ch));
                    for (let fi = f0; fi <= f1; fi++) for (let ci = c0; ci <= c1; ci++) { const c_ = gc.car[fi * gc.cols + ci]; if (c_ !== ' ') ctx.fillText(c_, x0 + (ci + 0.5) * cw, y0 + (fi + 0.5) * ch); }
                    ctx.restore(); }); });
            const fotosAquí = window.CARTES_ESPAI && CARTES_ESPAI.encès ? [] : [...fora, ...GAL.filter(g => g.cx !== undefined && g.s > 0.05).map(g => [g.x - g.w * g.s / 2, g.y - g.h * g.s / 2, g.x + g.w * g.s / 2, g.y + g.h * g.s / 2])];
            if (fotosAquí.length) {
                if (performance.now() - tLletresGal > 300) { tLletresGal = performance.now();
                    lletresGal = [...titLletres, ...peuLletres, ...línLletres].map(sp => { const r = sp.getBoundingClientRect(), c_ = getComputedStyle(sp); return { sp, r, font: c_.fontSize + ' ' + c_.fontFamily }; }); }
                ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.globalAlpha = 1;
                for (const l of lletresGal) {
                    const r = l.r, toca = r.width > 0 && l.sp.style.opacity !== '0' ? fotosAquí.filter(q => r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3]) : [];
                    if (!toca.length) { if (l.sp.__neg) { l.sp.style.color = ''; l.sp.__neg = false; } continue; }
                    if (!l.sp.__neg) { l.sp.style.color = 'transparent'; l.sp.__neg = true; }
                    ctx.font = l.font; const y = r.top + r.height / 2;
                    ctx.save(); ctx.beginPath(); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip(); ctx.globalCompositeOperation = 'difference'; ctx.fillText(l.sp.textContent, r.left, y); ctx.restore();
                    if (!toca.some(q => r.left >= q[0] && r.right <= q[2] && r.top >= q[1] && r.bottom <= q[3])) {
                        ctx.save(); ctx.beginPath(); ctx.rect(r.left - 2, r.top - 2, r.width + 4, r.height + 4); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip('evenodd'); ctx.fillText(l.sp.textContent, r.left, y); ctx.restore(); }
                }
                ctx.restore();
            } else if (lletresGal.some(l => l.sp.__neg)) lletresGal.forEach(l => { if (l.sp.__neg) { l.sp.style.color = ''; l.sp.__neg = false; } });
            if (typeof DIFERENCIA !== 'undefined') { ctx.globalAlpha = 1; DIFERENCIA.pinta(ctx, fotosAquí); }
            ctx.globalAlpha = 1; pecesAra = []; rectsAra = [];
        }
        let galU = null;
        addEventListener('pointermove', e => { galCursor = [e.clientX, e.clientY];
            if (llistat && galU && canalE) { const jo = PRESENCIA.marc(); if (jo) canalE.postMessage({ tipus: 'cursor', id: PRESENCIA.id, vista: PRESENCIA.vista, x: e.clientX + jo.x, y: e.clientY + jo.y }); } }, { passive: true });
        document.documentElement.addEventListener('pointerleave', () => { galCursor = [-1e4, -1e4]; });
        for (const t of ['pointerdown', 'pointerup', 'wheel', 'dblclick'])
            addEventListener(t, e => { if (!llistat || e.target !== cel) return; e.stopPropagation(); if (t === 'wheel') e.preventDefault();
                if (t === 'pointerdown' && e.button === 0 && galSota && rutaId) { galSota.vs -= 3; PRESENCIA.posa('vesA', { id: rutaId, b: galSota.b, t: Date.now() }); } }, { capture: true, passive: false });
        function posaLlistat(sí) {
            if (sí === llistat) return; llistat = sí; window.__llistatPP = sí; PRESENCIA.posa('llistat', sí);
            if (sí) { tNeixLl = performance.now(); peuGal = 0; galClau = ''; GAL.forEach(g => { g.s = 0; g.vs = 0; g.x = W / 2; g.y = H / 2; g.vx = g.vy = 0; }); }
            else cel.style.cursor = '';
            document.documentElement.classList.toggle('galeria-pp', sí);
        }
        { const st = document.createElement('style');
            st.textContent = 'html.galeria-pp #xatu-free,html.galeria-pp #barra,html.galeria-pp #pista{display:none!important}html.ruta-pp #peu,html.ruta-pp #peu-dreta{visibility:hidden!important}';
            document.head.appendChild(st); }
        if (typeof PRESENCIA !== 'undefined') {
            { const st = document.createElement('style');
              st.textContent = '#peu,#peu-dreta{transition:opacity .45s,filter .45s}html.fitxa-fora #peu,html.fitxa-fora #peu-dreta{opacity:0!important;filter:blur(3px);pointer-events:none}';
              document.head.appendChild(st); }
            const diuFitxa = () => { const p = document.querySelector('#peu p'), d = document.querySelector('#peu-dreta .línia') || document.querySelector('#peu-dreta'), s = document.querySelector('#peu .segell:not([hidden]) .què');
                const f = { títol: C.títol, línia: d ? d.textContent.replace(/\s+/g, ' ').trim() : '', text: p ? p.textContent.replace(/\s+/g, ' ').trim() : '', segell: s ? s.textContent.trim() : '' };
                if (f.text || f.línia) PRESENCIA.posa('fitxa', f); else setTimeout(diuFitxa, 500); };
            setTimeout(diuFitxa, 800);
            let fitxaFora = false;
            setInterval(() => { const sí = PRESENCIA.finestres().some(f => f.vista === 'projectes' && f.extra && f.extra.fitxaAquí && f.extra.fitxaAquí.id === PRESENCIA.id);
                if (sí !== fitxaFora) { fitxaFora = sí; document.documentElement.classList.toggle('fitxa-fora', sí); } }, 100);
        }
        if (typeof PRESENCIA !== 'undefined') {
            setTimeout(() => setInterval(() => {
                if (ÉS_PANTALLA && document.visibilityState !== 'visible' && (téVistes() || grupE) && !llistat && !seguidor) enviaEstat();
                const { ruta, altres } = quiÉsRuta();
                if (!ruta) return;
                rutaId = ruta.id;
                if (grupE && !altres.some(f => f.id === grupE.m)) { grupE = null; PRESENCIA.posa('grup', null); }
                if (ÉS_PANTALLA && !grupE && llistat) { const galVella = altres.find(f => f.extra && f.extra.llistat && !f.extra.grup && f.des < PRESENCIA.des);
                    if (galVella && rutaId && rutaId !== PRESENCIA.id) { grupE = { g: 'vista', m: rutaId, gal: galVella.id }; PRESENCIA.posa('grup', grupE); } }
                if (grupE && grupE.g === 'vista' && !altres.some(f => f.id === grupE.gal)) { const g_ = altres.find(f => f.extra && f.extra.llistat && !f.extra.grup);
                    if (g_) { grupE = { ...grupE, gal: g_.id }; PRESENCIA.posa('grup', grupE); } }
                if (grupE && grupE.g === 'vista' && rutaId && rutaId !== PRESENCIA.id && rutaId !== grupE.m) { grupE = { ...grupE, m: rutaId }; estatM = null; PRESENCIA.posa('grup', grupE); }
                if (ÉS_PANTALLA && !llistat && rutaDelGrup() !== null) {
                    const rG = rutaDelGrup(), cands = [{ id: PRESENCIA.id, toc: tocJo }, ...altres.filter(f => f.id === rG || (f.extra && f.extra.grup && f.extra.grup.g === 'vista' && f.extra.grup.m === rG)).map(f => ({ id: f.id, toc: (f.extra && f.extra.toc) || 0 }))];
                    manaId = cands.sort((a, b) => b.toc - a.toc || (a.id === rG ? -1 : b.id === rG ? 1 : 0))[0].id;
                    if (manaId === PRESENCIA.id) prenComandament(); else posaSeguidor(true);
                    posaLlistat(false);
                }
                else if (grupE) { posaSeguidor(grupE.g === 'ruta' || grupE.g === 'vista'); posaLlistat(grupE.g === 'galeria'); }
                else { posaSeguidor(false); posaLlistat(ruta.id !== PRESENCIA.id); }
                document.documentElement.classList.toggle('vista-pp', !!(grupE && grupE.g === 'vista'));
                window.__vistaPP = grupE && grupE.g === 'vista' ? grupE : null;
                if (ÉS_PANTALLA && seguidor && manaId && performance.now() - tEstatM > 700) { const m = llegeix('estat', manaId); if (m && (!estatM || m.t > (estatM.t || 0))) estatM = m; }
                document.documentElement.classList.toggle('ruta-pp', !llistat && PRESENCIA.finestres().some(f => f.vista === PRESENCIA.vista && f.extra && f.extra.llistat));
                const r_ = altres.find(f => f.id === rutaId); aquíLl = llistat && r_ && r_.extra && r_.extra.aqui !== undefined ? r_.extra.aqui : -1;
                miralls(r_);
            }, 200), 600);
        }
        let filtreDit, cartesDit, cartesMirall = false, marcPosat = false;
        function miralls(r_) {
            const CE = window.CARTES_ESPAI; if (!CE || !Object.keys(JOCS_CARTES).length) return;
            CE.posaSol && CE.posaSol(llistat);
            if (!llistat) {
                if (cartesMirall) { cartesMirall = false; if (CE.encès) CE.apaga(); }
                if (FILTRE !== filtreDit) { filtreDit = FILTRE; PRESENCIA.posa('filtre', FILTRE); }
                if (CE.encès !== cartesDit) { cartesDit = CE.encès; PRESENCIA.posa('cartesObertes', CE.encès); }
                return; }
            if (!marcPosat) { marcPosat = true;
                CE.posaMarc(() => { if (!llistat) return null; const rD = peuDreta.style.visibility ? { bottom: 60 } : peuDreta.getBoundingClientRect(), rP = peu.style.visibility ? { top: H - 30 } : peu.getBoundingClientRect(); return { x0: 40, y0: rD.bottom + 34, x1: W - 40, y1: rP.top - 34 }; });   }
            const x = r_ && r_.extra; if (!x) return;
            const f = x.filtre === undefined ? FILTRE : x.filtre;
            if (f !== FILTRE) { const b = [...document.querySelectorAll('#anys button:not(.cartes)')].find(q => (q.textContent === 'tot' ? null : q.textContent) === f); if (b) b.click(); }
            const vol = !x.cartesObertes && hiHaCartes();
            if (vol && !CE.encès) { cartesMirall = true; CE.encén(JOCS_CARTES, FILTRE); }
            else if (!vol && CE.encès) { cartesMirall = false; CE.apaga(); }
        }
        let grupE = null, tEstatM = 0, estatG = null, tEstatG = 0, manaId = null, tocJo = 0;
        const ÉS_PANTALLA = true;
        const téVistes = () => typeof PRESENCIA !== 'undefined' && PRESENCIA.finestres().some(f => f.vista === PRESENCIA.vista && f.extra && f.extra.grup && f.extra.grup.g === 'vista');
        const canalE = (() => { try { return new BroadcastChannel('nissu-espai'); } catch (e_) { return null; } })();
        if (canalE) canalE.onmessage = e => { const d = e.data; if (!d || typeof PRESENCIA === 'undefined') return;
            if (d.tipus === 'estat' && seguidor && d.id === (ÉS_PANTALLA ? manaId : grupE && grupE.m)) { estatM = d; tEstatM = performance.now(); }
            if (d.tipus === 'gal' && llistat && grupE && d.id === grupE.m) { estatG = d; tEstatG = performance.now(); }
            if (d.tipus === 'cursor' && llistat && d.vista === PRESENCIA.vista && d.id !== PRESENCIA.id) { const jo = PRESENCIA.marc(); if (jo) galCursor = [d.x - jo.x, d.y - jo.y]; } };
        function grupDe(mestre) {
            if (typeof PRESENCIA === 'undefined') return [];
            const jo = PRESENCIA.marc(), tots = [{ id: PRESENCIA.id, marc: jo, extra: { grup: grupE } }, ...PRESENCIA.finestres().filter(f => f.visible && f.vista === PRESENCIA.vista)];
            return tots.filter(f => f.marc && f.marc.fiable && (f.id === mestre || (f.extra && f.extra.grup && f.extra.grup.m === mestre && f.extra.grup.g !== 'vista')));
        }
        function calculaEsp(mestre) {
            const g = grupDe(mestre), jo = typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null;
            if (g.length < 2 || !jo || !jo.fiable) return null;
            const x0 = Math.min(...g.map(f => f.marc.x)), y0 = Math.min(...g.map(f => f.marc.y)), x1 = Math.max(...g.map(f => f.marc.x + f.marc.w)), y1 = Math.max(...g.map(f => f.marc.y + f.marc.h));
            const hMín = Math.min(...g.map(f => f.marc.h));
            return { ux0: x0 - jo.x, uy0: y0 - jo.y, ux1: x1 - jo.x, uy1: y1 - jo.y, dx: (x0 + x1) / 2 - jo.x - W / 2, dy: (y0 + y1) / 2 - jo.y - H / 2, F: Math.min(x1 - x0, hMín) * 0.8 };
        }
        function posaSeguidor(sí) {
            if (sí === seguidor) return; seguidor = sí; window.__segueixPP = sí; PRESENCIA.posa('segueix', sí);
            if (sí && ESCENA) { ESCENA = null; const pre = X.el.querySelector('.xf-pre'); if (pre) pre.style.visibility = ''; }
            document.documentElement.classList.toggle('segueix-pp', sí); if (!sí) { estatM = null; progForçat = null; }
        }
        { const st = document.createElement('style');
            st.textContent = 'html.segueix-pp #xatu-free,html.segueix-pp #barra,html.segueix-pp #pista,html.segueix-pp #surt-x,html.segueix-pp #so{display:none!important}html.segueix-pp #peu,html.segueix-pp #peu-dreta{visibility:hidden!important}';
            document.head.appendChild(st); }
        function rutaDelGrup() { if (llistat) return null; if (grupE && grupE.g === 'vista') return grupE.m; if (!grupE && rutaId === PRESENCIA.id) return PRESENCIA.id; return null; }
        function prenComandament() {
            if (!seguidor) return;
            const jo = PRESENCIA.marc();
            if (estatM && estatM.sc && jo) { aplicaEstat(estatM);
                càm.cx = estatM.sc[0] - jo.x; càm.cy = estatM.sc[1] - jo.y; fHeretada = estatM.F || 0;
                Object.assign(meta, { yaw: càm.yaw, pitch: càm.pitch, dist: càm.dist, tx: càm.tx, ty: càm.ty, tz: càm.tz, cx: càm.cx, cy: càm.cy }); }
            posaSeguidor(false); manaId = PRESENCIA.id;
            { const fesla = !inici && !lliure && on >= 0 && V[on] && estatM && estatM.escA > 0.5 && B[V[on].b] && PARF[V[on].b];
                ESCENA = null; const pre = X.el.querySelector('.xf-pre'); if (pre) pre.style.visibility = '';
                if (fesla) ESCENA = escenaDe(B[V[on].b]); }
            if (inici) X.say("/T'explico el projecte?", 0); else if (!lliure && on >= 0 && V[on]) { arribat = true; limitaText(); diu(V[on].text); } else calla();
            pintaControls(); pintaBarra();
        }
        function toca() { if (!ÉS_PANTALLA || llistat || rutaDelGrup() === null) return; tocJo = Date.now(); PRESENCIA.posa('toc', tocJo); prenComandament(); }
        if (typeof PRESENCIA !== 'undefined') {
            for (const t of ['pointerdown', 'wheel'])
                addEventListener(t, e => { if (e.target !== cel && t === 'wheel') return; toca(); }, { capture: true, passive: true });
            addEventListener('focus', toca);
        }
        for (const t of ['pointerdown', 'pointerup', 'wheel', 'dblclick'])
            addEventListener(t, e => { if (!seguidor || e.target !== cel || e.__remot) return; e.stopPropagation(); if (t === 'wheel') e.preventDefault(); }, { capture: true, passive: false });
        function missatgeGal() {
            const jo = PRESENCIA.marc(); if (!darrerGal || !jo) return null;
            return { tipus: 'gal', id: PRESENCIA.id, t: Date.now(), g: darrerGal.g.map(d => d && [d[0] + jo.x, d[1] + jo.y, d[2], d[3], d[4]]),
                peu: [darrerGal.peu[0] + jo.x, darrerGal.peu[1] + jo.y, darrerGal.peu[2]], fitxa: [darrerGal.fitxa[0] + jo.x, darrerGal.fitxa[1] + jo.y, darrerGal.fitxa[2]] };
        }
        function enviaGal() { const m = missatgeGal(); if (canalE && m) canalE.postMessage(m); }
        const CLAU_DESA = t => 'pp-' + t + '-' + (typeof PRESENCIA !== 'undefined' ? PRESENCIA.vista : '');
        const tDesa = { gal: 0, estat: 0 };
        function desa(tipus, m) { const ara = performance.now(); if (!m || ara - tDesa[tipus] < 300) return; tDesa[tipus] = ara; try { localStorage.setItem(CLAU_DESA(tipus), JSON.stringify(m)); } catch (e_) {} }
        function llegeix(tipus, id) { try { const m = JSON.parse(localStorage.getItem(CLAU_DESA(tipus)) || 'null'); return m && m.id === id ? m : null; } catch (e_) { return null; } }
        function enviaEstat() {
            const pant = ÉS_PANTALLA && !llistat && !seguidor && rutaDelGrup() !== null;
            if (!pant && (!canalE || !espU)) return;
            if (pant && !espU && !téVistes() && !grupE && performance.now() - tDesa.estat < 300) return;
            const joE = PRESENCIA.marc();
            const m = { tipus: 'estat', id: PRESENCIA.id, t: Date.now(), càm: { yaw: càm.yaw, pitch: càm.pitch, dist: càm.dist, tx: càm.tx, ty: càm.ty, tz: càm.tz },
                dev: [càm.cx - W / 2, càm.cy - H / 2], F: FOCAL(), sc: joE ? [joE.x + càm.cx, joE.y + càm.cy] : null, on, lliure, inici, mir: mirant ? FR.indexOf(mirant) : -1, enf: enfocades.map(f => FR.indexOf(f)),
                fr: FR.map(f => [f.ox, f.oy, f.oz, f.amagat ? 1 : 0, f.deixada ? 1 : 0]), prog: progCamí(), escA, línA };
            if (pant) desa('estat', m);
            if (canalE && (espU || (pant && (téVistes() || grupE)))) canalE.postMessage(m);
        }
        function aplicaEstat(e) {
            Object.assign(càm, e.càm); on = e.on; lliure = e.lliure; inici = e.inici;
            mirant = e.mir >= 0 ? FR[e.mir] : null; enfocades = e.enf.map(i => FR[i]).filter(Boolean);
            FR.forEach((f, i) => { const a = e.fr[i]; if (!a) return; f.ox = a[0]; f.oy = a[1]; f.oz = a[2]; f.amagat = !!a[3]; f.deixada = !!a[4]; });
            progForçat = e.prog;
        }
        function bucle(ara) {
            requestAnimationFrame(bucle);
            if (llistat) { const dtG = Math.min(0.05, (ara - tPrev) / 1000 || 0.016); tPrev = ara; pintaGaleria(dtG); return; }
            espU = seguidor && grupE ? (grupE.g === 'vista' ? null : calculaEsp(grupE.m)) : calculaEsp(PRESENCIA.id); joV = typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null;
            const segueix = seguidor && estatM && (performance.now() - tEstatM < 1000 || ÉS_PANTALLA);
            if (!segueix) mouEspai(ara);
            if (window.__foraSobreCartes) window.__foraSobreCartes();
            const dt = Math.min(0.05, (ara - tPrev) / 1000 || 0.016); tPrev = ara;
            mouEstira(dt);
            if (segueix) aplicaEstat(estatM); else {
            avançaViatge(ara);
            const k = QUIET ? 1 : Math.min(1, dt * 2);
            let falta = 0;
            for (const c of ['yaw', 'pitch', 'dist', 'tx', 'ty', 'tz', 'cx', 'cy']) {
                const d = meta[c] - càm[c]; càm[c] += d * k; falta = Math.max(falta, Math.abs(d) / (c === 'cx' || c === 'cy' ? 400 : 1)); }
            const kd = QUIET ? 1 : Math.min(1, dt * 2.2);
            FR.forEach(f => { const mx = lliure ? 0 : f.mx, my = lliure ? 0 : f.my, mz = lliure ? 0 : f.mz;
                f.ox += (mx - f.ox) * kd; f.oy += (my - f.oy) * kd; f.oz += (mz - f.oz) * kd; });
            if (mirant && (lliure || inici)) enquadraMirant(); else if (mirant) mirant = null;
            if (reinicia && falta < 0.01) { reinicia = false; enArribar(); }
            }
            const tapada_ = window.CARTES_ESPAI && CARTES_ESPAI.encès && cel.style.opacity !== '' && +cel.style.opacity < 0.002;
            if (!tapada_) {
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
            ctx.globalAlpha = 1; ctx.fillStyle = BLAU; ctx.fillRect(0, 0, W, H);
            rectsAra = []; foraAra = (window.__pintaForaPP && window.__pintaForaPP()) || [];
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            FR.forEach(f => { f.pant = projecta(f); f.caixa = null; });
            { const dE = desfet(); if (dE > 0) FR.forEach(f => { if (!f.pant || !f.car) return;
                const q = projecta({ x: f.car.x, y: f.car.y, z: f.car.z, ox: 0, oy: 0, oz: 0 }); if (!q) return;
                f.pant = { ...f.pant, x: f.pant.x + (q.x - f.pant.x) * dE, y: f.pant.y + (q.y - f.pant.y) * dE, s: f.pant.s * (1 - dE) }; }); }
            desencavalla(dt);
            const boira = p => p ? Math.max(0.2, Math.min(1, (càm.dist + 1.6 - p.z) / 1.4)) : 0;
            const ap = V[on]?.b ?? -1;
            const focus = new Set(lliure ? [] : enfocades);
            viatA += ((viatge ? 1 : 0) - viatA) * Math.min(1, dt * 2);
            if (false && viatA > 0.01 && !VEURE_COS) {
                ctx.fillStyle = '#fff';
                for (const q of TRAM) { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                    ctx.globalAlpha = q.alfa * 0.35 * viatA * Math.min(1, p.z / 0.3);
                    ctx.font = Math.max(4, Math.min(22, p.s * 0.016)).toFixed(1) + 'px ' + LLETRA;
                    ctx.fillText(q.ch, p.x, p.y); }
            }
            if (VEURE_COS) {
                ctx.fillStyle = '#fff';
                for (const q of TRAM) {
                    const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                    ctx.globalAlpha = q.alfa * 0.32 * boira(p) * (focus.size ? 0.45 : 1) * fons;
                    ctx.font = Math.max(4, Math.min(14, p.s * 0.016)).toFixed(1) + 'px ' + LLETRA;
                    ctx.fillText(q.ch, p.x, p.y);
                }
            }
            ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 1;
            for (let i = 0; i < FR.length; i++) for (let j = i + 1; j < FR.length; j++) {
                const s = SEMB[i][j]; if (s < 0.1) continue;
                const a = FR[i].pant, b = FR[j].pant; if (!a || !b) continue;
                ctx.globalAlpha = Math.min(0.45, s * 0.8) * Math.min(boira(a), boira(b)) * (focus.size ? 0.5 : 1) * 0;
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
            escA += ((ESCENA && !ESCENA.surt ? 1 : 0) - escA) * Math.min(1, dt * 3);
            línA += ((escA > 0.5 || (explica() && !viatja && enfocades.length) ? 1 : 0) - línA) * Math.min(1, dt * 3);
            if (segueix) { escA = estatM.escA; línA = estatM.línA; }
            ctx.globalAlpha = 1 - 0.9 * Math.max(escA, línA); ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath();
            let primer = true;
            let queden = Math.round(progCamí() * LLARG * (1 - desfet()));
            const actiu = i => viatge && (viatge.endavant ? i === viatge.desti : i === viatge.desti + 1);
            const posa_ = (x, y, z) => { const p = projecta({ x, y, z, ox: 0, oy: 0, oz: 0 }); if (!p) return;
                primer ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); primer = false; };
            SUAU.forEach((tros, i) => { if (!lliure && i > ap && !actiu(i)) return;
                if (actiu(i)) {
                    const a0 = viatge.endavant ? 0 : viatge.u, a1 = viatge.endavant ? viatge.u : 1, M = 90;
                    for (let k = 0; k <= M; k++) posa_(...puntDelViatge(a0 + (a1 - a0) * k / M));
                    return;
                }
                tros.forEach(q => { if (queden-- <= 0) return; posa_(q[0], q[1], q[2]); }); });
            ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
            if (false && viatge) {
                ctx.globalAlpha = 1; ctx.lineWidth = 2.4; ctx.beginPath(); let pr = true;
                for (let k = 0; k <= 60; k++) { const uu = viatge.u + (1 - viatge.u) * k / 60, [x, y, z] = puntDelViatge(uu);
                    const p = projecta({ x, y, z, ox: 0, oy: 0, oz: 0 }); if (!p) { pr = true; continue; }
                    pr ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); pr = false; }
                ctx.stroke(); ctx.lineWidth = 1;
                                }
            FR.filter(f => f.pant).sort((a, b) => (b.tipus === 'paràgraf') - (a.tipus === 'paràgraf') || ((a.hov || 0) > 0.05) - ((b.hov || 0) > 0.05) || b.pant.z - a.pant.z).forEach(f => {
                const p = f.pant, lluny = f.aquest ? 1 : 0.45;
                const fora = focus.size && !focus.has(f) ? (p.z < càm.dist * 0.85 ? 0.08 : 0.35) : 1;
                if (f.tipus === 'paràgraf') {
                    const és = f.aquest && f.b === ap;
                    ctx.globalAlpha = Math.min(1, boira(p) * lluny * (és ? 1 : 0.7) * (és ? 1 : fora)) * aparegut(f) * (1 - 0.85 * escA);
                    ctx.font = (explica() ? 13 : Math.max(9, Math.min(22, p.s * 0.022))).toFixed(1) + 'px ' + LLETRA;
                    if (és) { const g = ctx.measureText(String(f.b + 1)).width / 2 + ctx.measureText('[').width * 0.9;
                        ctx.fillText(String(f.b + 1), p.x, p.y); ctx.fillText('[', p.x - g, p.y); ctx.fillText(']', p.x + g, p.y); }
                    else ctx.fillText(String(f.b + 1), p.x, p.y);
                    f.caixa = { x0: p.x - 14, x1: p.x + 14, y0: p.y - 10, y1: p.y + 10, z: p.z };
                    return;
                }
                if (explica() && !focus.has(f) && !(f.deixada && f.tipus === 'peça')) {
                    f.caixa = null;
                    f.marxa = Math.max(0, (f.marxa || 0) - dt * 0.9);
                    if (f.marxa <= 0.01 || !f.el || f.tipus !== 'peça') return;
                    const e = f.marxa * f.marxa * (3 - 2 * f.marxa), h = ALT * p.s * (0.35 + 0.65 * e), w = h * f.ràtio, m = f.marc;
                    const nw = f.el.naturalWidth || f.el.videoWidth;
                    if (!nw || w > W * 3 || (f.el.readyState !== undefined && f.el.readyState < 2)) return;
                    ctx.globalAlpha = e; dibuixaPeça(f, p.x - w / 2, p.y - h / 2, w, h);
                    return;
                }
                f.petita = (f.petita ?? 1) + (((explica() && !focus.has(f) && f.deixada) ? PETITA : 1) - (f.petita ?? 1)) * Math.min(1, dt * 2.5);
                const cr = creix(f);
                if (f.vídeo && entrada !== null) {
                    if (cr <= 0) { if (!f.vídeo.paused) f.vídeo.pause(); if (f.vídeo.currentTime) f.vídeo.currentTime = 0; f.espera = true; }
                    else if (f.espera) { f.espera = false; arrencaVídeo(f.vídeo); } }
                if (cr <= 0) { f.caixa = null; return; }
                f.hov = (f.hov || 0) + (((f === sota && f.aquest && !explica()) ? 1 : 0) - (f.hov || 0)) * Math.min(1, dt * 8);
                const h = ALT * p.s * (0.08 + 0.92 * cr) * (1 + 0.4 * f.hov * Math.max(0, Math.min(1, (300 - ALT * p.s) / 160)))     * (f.petita ?? 1), w = h * f.ràtio;
                if (w > W * 4) return;
                f.vis = f.vis ?? 1; f.vis += ((f.amagat ? 0 : 1) - f.vis) * Math.min(1, dt * 6);
                const mp = mirant && mirant !== f && mirant.pant, tapa_ = mp && p.z < mp.z && Math.abs(p.x - mp.x) < (w + ALT * mp.s * mirant.ràtio) / 2 && Math.abs(p.y - mp.y) < (h + ALT * mp.s) / 2;
                f.tapa = (f.tapa || 0) + ((tapa_ ? 1 : 0) - (f.tapa || 0)) * Math.min(1, dt * 6);
                ctx.globalAlpha = (1 - 0.92 * f.tapa) * lluny * fora * f.vis     * (focus.has(f) ? 1 : fonsP) * aparegut(f);
                if (f.el && (f.el.readyState === undefined || f.el.readyState >= 2)) {
                    dibuixaPeça(f, p.x - w / 2, p.y - h / 2, w, h);
                } else ctx.strokeRect(p.x - w / 2, p.y - h / 2, w, h);
                f.caixa = f.tapa > 0.5 ? null : { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - h / 2, y1: p.y + h / 2, z: p.z };
            });
            }
            fons += ((viatja ? 0.12 : 1) - fons) * Math.min(1, dt * 3);
            fonsP += ((explica() && !viatja ? 0.1 : 1) - fonsP) * Math.min(1, dt * 3);
            if (!tapada_) pintaPols(dt);
            if (!segueix) { if (!tapada_) { pintaPila(ara); pintaSignes(dt, ara); pintaFoto(ara); } pintaEscena(ara); colocaSo(); colocaSurt(); colocaPeu(dt); }
            if (window.MESURA && MESURA.mou) { const c0 = projecta({ x: 0, y: 0, z: 0, ox: 0, oy: 0, oz: 0 }); if (c0) MESURA.mou('figura', c0.x, c0.y);
                { let v_ = null, r_ = 0; for (const q of TRAM) { const d_ = Math.hypot(q.x, q.y, q.z); if (d_ > r_) { r_ = d_; v_ = q; } } const c1 = v_ && projecta({ x: v_.x, y: v_.y, z: v_.z, ox: 0, oy: 0, oz: 0 }); if (c1) MESURA.mou('vora', c1.x, c1.y); }
                const rf = peuDreta.getBoundingClientRect(); MESURA.mou('fitxa', rf.right, rf.top);
                const rx = X.el.getBoundingClientRect(); MESURA.mou('xatu', rx.left, rx.top);
                const pç = FR.find(f => f.tipus === 'peça' && f.pant); if (pç) MESURA.mou('peça', pç.pant.x, pç.pant.y); }
            if (!segueix) pintaTorna(ara);
            if (typeof DIFERENCIA !== 'undefined') { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.globalAlpha = 1; DIFERENCIA.pinta(ctx, tapada_ ? [] : [...rectsAra, ...foraAra]); }
            if (segueix) return; enviaEstat();
            if (tTorna === null && !!mirant !== xatuApartat) {
                xatuApartat = !!mirant;
                document.body.classList.toggle('xatu-apartat', xatuApartat);
                desfFix = false; desfQuiet = 0; ruta = []; destíXatu = null; tLloc = 0;
                { const rx_ = X.el.getBoundingClientRect(); xAra = [rx_.left, rx_.top]; }
            }
            ctx.globalAlpha = 1;
            const [fx, fy] = llocXatu(ara, dt);
            if (Math.abs(fx - fitaAra[0]) > 0.5 || Math.abs(fy - fitaAra[1]) > 0.5) {
                fitaAra = [fx, fy];
                fita.style.left = fx + 'px'; fita.style.top = fy + 'px';
                dispatchEvent(new Event('scroll'));
            }
        }
        tPrev = performance.now();
        requestAnimationFrame(bucle);
        if (DEPURA) window.DINS = { meta, càm, get lliure() { return lliure; }, get inici() { return inici; }, get on() { return on; }, get mirant() { return mirant; }, FR, B, V, imatgePer, get SIL_ACT() { return SIL_ACT; }, SIL };
        lliure = true;
        const SIGNE_ENT = 0.4, EXPANSIÓ = 3.4, POLS_ALFA = 0.16;
        const POLS = pts.map((p, i) => { const q = TRAM[Math.floor(i * TRAM.length / N)];
            return { x: q.x * EXPANSIÓ, y: q.y * EXPANSIÓ, z: q.z * EXPANSIÓ, ch: q.ch, alfa: q.alfa }; });
        let polsA = 0, polsMeta = 0;
        const ABSORBEIX = 700;
        const FORMA = TRAM.map((q, i) => ({ q, c: perN.get(q.n - ([FA, FB].includes(F_DIA) ? F_DIA : FA)) || q    , quan: (i + 1) / TRAM.length }));
        const RELLEU_T = 1900;
        function pintaRelleu(ara) {
            if (!RELLEU || entrada === null) return;
            const t = ara - entrada;
            if (t > RELLEU_T + 700) { RELLEU = null; return; }
            if (!RELLEU.fet) {
                const fs = FORMA.map(a => ({ a, p: projecta({ x: a.q.x, y: a.q.y, z: a.q.z, ox: 0, oy: 0, oz: 0 }) })).filter(o => o.p)
                    .sort((u, v) => (u.p.x + u.p.y * 0.15) - (v.p.x + v.p.y * 0.15));
                if (!fs.length) { RELLEU = null; return; }
                const ordre = RELLEU.slice().sort((u, v) => (u.x + u.y * 0.15) - (v.x + v.y * 0.15));
                ordre.forEach((g, i) => { g.a_ = fs[Math.floor(i * fs.length / ordre.length)].a; g.retard = atz(0.37, i) * 600; });
                RELLEU.fet = true;
            }
            ctx.fillStyle = '#fff';
            for (const g of RELLEU) {
                const u = Math.max(0, Math.min(1, (t - g.retard) / (RELLEU_T - 600))), e = u * u * (3 - 2 * u);
                if (e >= 1) continue;
                const q = g.a_.q, p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                const midaF = Math.max(4, Math.min(14, p.s * 0.016));
                ctx.globalAlpha = (g.a + (q.alfa * 0.45 - g.a) * e) * (1 - suau_(Math.max(0, (e - 0.75) / 0.25)));
                ctx.font = (g.mida + (midaF - g.mida) * e).toFixed(1) + 'px ' + LLETRA;
                ctx.fillText(e < 0.5 ? g.ch : q.ch, g.x + (p.x - g.x) * e, g.y + (p.y - g.y) * e);
            }
        }
        const suau_ = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
        let cuaVídeo = Promise.resolve();
        setInterval(() => { if (document.hidden) return; const ara_ = performance.now(); FR.forEach(f => { const v = f.vídeo; if (!v || f.espera || f.pausatMà || f.amagat || !f.el) return;
            if (ara_ - (f.vistT || 0) > 1000) { if (!v.paused) v.pause(); return; }
            if ((v.paused || v.ended) && v.readyState >= 2) v.play().catch(() => {}); }); }, 400);
        const arrencaVídeo = v => { cuaVídeo = cuaVídeo.then(() => { v.play().catch(() => {}); return new Promise(r_ => setTimeout(r_, 350)); }); };
        function ajustaCàmera(perN) {
            const parells = []; for (const a of FORMA) { const g = perN.get(a.q.n); if (g) parells.push([a.q, g]); }
            if (parells.length < 20) return;
            const mostra = parells.filter((_, i) => i % Math.max(1, Math.floor(parells.length / 90)) === 0);
            const desa = { ...càm }; sensEsp = true;
            const error = (yaw, pitch, dist) => {
                Object.assign(càm, { yaw, pitch, dist, cx: 0, cy: 0, tx: 0, ty: 0, tz: 0 });
                const P = []; let mx_ = 0, my_ = 0;
                for (const [q, g] of mostra) { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) return [1e18]; P.push(p); mx_ += g.x - p.x; my_ += g.y - p.y; }
                mx_ /= P.length; my_ /= P.length; let e = 0;
                mostra.forEach(([, g], i) => { e += (g.x - P[i].x - mx_) ** 2 + (g.y - P[i].y - my_) ** 2; });
                return [e, mx_, my_];
            };
            let millor = [1e18], vY = 0, vP = 0, vD = 0;
            for (let iy = 0; iy < 36; iy++) for (let ip = 0; ip < 7; ip++) for (let id = 0; id < 7; id++) {
                const yaw = iy / 36 * TAU, pitch = -1.3 + ip * 0.25, dist = 0.6 * Math.pow(1.33, id);
                const e = error(yaw, pitch, dist); if (e[0] < millor[0]) { millor = e; vY = yaw; vP = pitch; vD = dist; } }
            for (let pas = 2; pas > 0.01; pas *= 0.7) for (const [dy, dp, dd] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) {
                const e = error(vY + dy * pas * 0.09, vP + dp * pas * 0.09, vD * (1 + dd * pas * 0.12));
                if (e[0] < millor[0]) { millor = e; vY += dy * pas * 0.09; vP += dp * pas * 0.09; vD *= 1 + dd * pas * 0.12; } }
            sensEsp = false; Object.assign(càm, desa, { yaw: vY, pitch: vP, dist: vD, cx: millor[1], cy: millor[2], tx: 0, ty: 0, tz: 0 });
            meta.yaw = vY + ((((meta.yaw - vY) % TAU) + TAU + Math.PI) % TAU - Math.PI);
            CAIXA_B.ajustada = true;
            for (const [q, g] of parells) { const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (p) { g.rx = g.x - p.x; g.ry = g.y - p.y; } }
        }
        const MORF_B = 1800;
        function pintaForma(ara) {
            if (CAIXA_B && CAIXA_B.viu && entrada !== null) { CAIXA_B.viu = false; CAIXA_B.t0 = ara; ajustaCàmera(CAIXA_B.perN); }
            pintaRelleu(ara);
            if (entrada === null) return;
            const t = ara - entrada, ent = CAIXA_B || DE_SOBRE_MI ? 1 : RELLEU ? suau_((t - 500) / RELLEU_T) : Math.min(1, t / ENT.A), pr = progCamí();
            ctx.fillStyle = '#fff';
            for (const a of FORMA) {
                if (a.t0 === undefined && pr >= a.quan) a.t0 = ara;
                const u = a.t0 === undefined ? 0 : Math.min(1, (ara - a.t0) / ABSORBEIX);
                if (u >= 1) continue;
                const e = u * u * (3 - 2 * u), q = a.q, c = a.c;
                const p = projecta({ x: q.x + (c.x - q.x) * e, y: q.y + (c.y - q.y) * e, z: q.z + (c.z - q.z) * e, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                if (CAIXA_B) {
                    const g = CAIXA_B.perN.get(q.n);
                    const midaF = Math.max(4, Math.min(14, p.s * 0.016)), alfaF = q.alfa * 0.45 * (1 - e);
                    const u_ = Math.min(1, (ara - (CAIXA_B.t0 ?? ara)) / MORF_B), k = 1 - (1 - u_) * (1 - u_);
                    if (g && k < 1) {
                        ctx.globalAlpha = Math.min(1, g.a + (alfaF - g.a) * k);
                        ctx.font = (g.mida + (midaF - g.mida) * k).toFixed(1) + 'px ' + LLETRA;
                        if (CAIXA_B.ajustada && g.rx !== undefined) { const kr = 1 - suau_(Math.min(1, (ara - CAIXA_B.t0) / 700));
                            ctx.fillText(k < 0.5 ? g.ch : q.ch, p.x + g.rx * kr, p.y + g.ry * kr); }
                        else ctx.fillText(k < 0.5 ? g.ch : q.ch, g.x + (p.x - g.x) * k, g.y + (p.y - g.y) * k);
                        continue;
                    }
                    if (!g && k < 1) { ctx.globalAlpha = alfaF * k; ctx.font = midaF.toFixed(1) + 'px ' + LLETRA; ctx.fillText(q.ch, p.x, p.y); continue; }
                }                    ctx.globalAlpha = q.alfa * 0.45 * ent * (1 - e);
                ctx.font = Math.max(4, Math.min(14, p.s * 0.016)).toFixed(1) + 'px ' + LLETRA;
                ctx.fillText(q.ch, p.x, p.y);
            }
        }
        function pintaPols(dt) {
            pintaForma(performance.now());
            polsA += (polsMeta - polsA) * Math.min(1, dt * 1.5);
            if (polsA < 0.01) return;
            ctx.fillStyle = '#fff';
            for (const q of POLS) {
                const p = projecta({ x: q.x, y: q.y, z: q.z, ox: 0, oy: 0, oz: 0 }); if (!p) continue;
                ctx.globalAlpha = q.alfa * POLS_ALFA * polsA * fons;
                ctx.font = Math.max(4, Math.min(16, p.s * 0.016)).toFixed(1) + 'px ' + LLETRA;
                ctx.fillText(q.ch, p.x, p.y);
            }
        }
        const ENT = { A: 1400, B: 3800, C: 1700 };
        if (RELLEU) ENT.A = 2200;
        if (CAIXA_B) ENT.A = 1800;
        const LLARG = CAMÍ.reduce((s, t) => s + t.length, 0);
        { let acc = 0; CAMÍ.forEach((t, k) => { acc += t.length; PARF[k].arriba = acc / LLARG; });
          PARF.forEach(f => B[f.b].fotos.forEach(m => { const g = peçaFR(m); if (g) g.arriba = m.portada ? 0.03 : Math.min(g.arriba ?? 1, f.arriba); }));
          FR.forEach(g => { if (g.arriba !== undefined) g.arriba *= 0.82; });
          const soles = FR.filter(g => g.aquest && g.tipus === 'peça' && g.arriba === undefined).sort((a, b) => (a.car?.n ?? 0) - (b.car?.n ?? 0));
          soles.forEach((g, k) => { g.arriba = 0.15 + 0.65 * (k + 0.5) / soles.length; }); }
        let entrada = QUIET ? null : performance.now();
        let tallaE = null;
        const progCamí = () => progForçat !== null ? progForçat : entrada === null ? 1 : Math.max(0, Math.min(1, ((tallaE ?? performance.now()) - entrada - ENT.A) / ENT.B));
        function tallaEntrada() {
            if (entrada === null && !inici) return;
            if (entrada === null) entra();
            pasN++; tallaE = performance.now(); inici = false;
        }
        const creix = f => { if (entrada === null || f.arriba === undefined) return 1;
            const t = Math.max(0, Math.min(1, (progCamí() - f.arriba) * 5)); return 1 - (1 - t) ** 3; };
        const aparegut = f => entrada === null || f.arriba === undefined ? 1 : Math.max(0, Math.min(1, (progCamí() - f.arriba) * 12 + 1));
        async function entra() {
            entrada = performance.now(); tallaE = null;
            const meu = ++pasN;
            FORMA.forEach(a => { a.t0 = undefined; }); alfaSMeta = 0;
            await espera(ENT.A + ENT.B + ABSORBEIX + 200); if (meu !== pasN) return;
            acabaEntrada();
        }
        function acabaEntrada() {
            if (entrada === null) return;
            entrada = null; alfaSMeta = 0;
            FR.forEach(f => { if (f.espera) { f.espera = false; arrencaVídeo(f.vídeo); } });
            if (inici) { passeja(); if (!(window.CARTES_ESPAI && window.CARTES_ESPAI.encès)) X.say("/T'explico el projecte?", 0); pintaControls(); }
        }
        const salta = () => { if (entrada !== null && tallaE === null) { pasN++; acabaEntrada(); } };
        addEventListener('keydown', salta, true);
        const calma = () => new Promise(r_ => { let n = 0, a_ = performance.now();
            (function f_() { const b_ = performance.now(); n = b_ - a_ < 34 ? n + 1 : 0; a_ = b_; if (n >= 8) r_(); else requestAnimationFrame(f_); })(); });
        Promise.race([Promise.all([espera(400), ...DESCODIFICA]).then(calma), espera(3000)]).then(() => { if (inici) entra(); });
        let tR = null;
        addEventListener('resize', () => {
            const W0 = W, H0 = H, F0 = FOCAL(); mida();
            const dx = (W - W0) / 2, dy = (H - H0) / 2;
            càm.cx += dx; càm.cy += dy; meta.cx += dx; meta.cy += dy;
            if (W !== W0 || H !== H0) estiraVista(dx, dy, F0, FOCAL(), W - W0, H - H0);
            if (W0 > 0 && H0 > 0) { const kx = W / W0, ky = H / H0, esc = ([x, y]) => [x * kx, y * ky];
                if (xAra) xAra = esc(xAra); if (xMeta) xMeta = esc(xMeta); ruta = ruta.map(esc); }
            tEstiraX = performance.now();
            clearTimeout(tR); tR = setTimeout(() => { if (!lliure && on >= 0) { enquadra(); if (!viatge) lloXatuFinal(); } tLloc = 0; }, 200);
        });
    })();
