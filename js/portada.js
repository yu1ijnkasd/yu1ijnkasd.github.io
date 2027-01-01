
    (function () {
        "use strict";
        const ÉS_HOME = (window.PÀGINA || 'home') === 'home';
        const OBJ_ON = !ÉS_HOME && typeof OBJ !== 'undefined' && !!OBJ;
        let PER_FORA = false, PER_OBJ = false;
        let LP = null, kHome = 0, kLlei = 0, ESPS = [], genPeu = 0;
        if (ÉS_HOME && location.hash === '#projectes') { location.replace('projectes.html'); return; }
        let HOME = null, TUNEL = null;
        try { const e_ = JSON.parse(sessionStorage.getItem('relleu-enrere') || 'null'); sessionStorage.removeItem('relleu-enrere'); if (e_ && Date.now() - e_.t < 8000 && e_.llavor) NUCLI.sembra(e_.llavor); } catch (e) {}
        let DE_CASA = null;
        try { DE_CASA = JSON.parse(sessionStorage.getItem('relleu-sortida') || 'null'); sessionStorage.removeItem('relleu-sortida'); if (!DE_CASA || Date.now() - DE_CASA.t > 8000 || !DE_CASA.signes) DE_CASA = null; } catch (e) { DE_CASA = null; }
        if (DE_CASA && 'scrollRestoration' in history) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }
        if (ÉS_HOME) { const l_ = new URLSearchParams(location.search).get('llavor'); if (l_) NUCLI.sembra(+l_); }
        if (ÉS_HOME) try { HOME = JSON.parse(sessionStorage.getItem('relleu-home') || 'null'); sessionStorage.removeItem('relleu-home');
            if (HOME && Date.now() - HOME.t < 8000) NUCLI.sembra(HOME.llavor); else HOME = null; } catch (e) { HOME = null; }
        if (!ÉS_HOME) try { TUNEL = JSON.parse(sessionStorage.getItem('relleu-tunel') || 'null'); sessionStorage.removeItem('relleu-tunel');
            if (TUNEL && Date.now() - TUNEL.t < 8000) NUCLI.sembra(TUNEL.llavor); else TUNEL = null; } catch (e) { TUNEL = null; }
        const RELLEU = HOME || TUNEL;
        const DES_DE_PROJECTE = !!(HOME && HOME.desDeProjecte);
        const T_FRAG = 3.6;
        if (HOME && !DES_DE_PROJECTE) { history.scrollRestoration = 'manual'; const rail = document.getElementById('rail');
            scrollTo(0, Math.max(0, rail.offsetHeight - innerHeight - 2)); }
        let TORNA_PEND = false;
        try { const t_ = JSON.parse(sessionStorage.getItem('relleu-torna') || 'null'); TORNA_PEND = !!(t_ && Date.now() - t_.t < 8000); if (TORNA_PEND && t_.llavor) NUCLI.sembra(t_.llavor); } catch (e) {}
        const { PHI, TAU, ANGLE_AURI, PLASTIC, weyl, raig, w1, w2, w3, suau,
                CAPES, respira, RANG, tinta, LLEI, sorteigLlei } = NUCLI;
        const FONT = "'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace";
        const COS = NUCLI.FIBS[4], TITOL = NUCLI.FIBS[5];
        const LLISTA_BAIX = !ÉS_HOME;
        const SENSE_CREU = !ÉS_HOME;
        const peuDalt = () => { const f = document.querySelector('footer.contacte'); return f ? f.getBoundingClientRect().top : innerHeight - 40; };
        const BLAU = getComputedStyle(document.documentElement).getPropertyValue('--blau').trim() || '#0035d4';
        const CARREGA = (() => {
            const fets = new Map(), punts = {};
            const porta = urls => Promise.all(urls.map(u => { if (!fets.has(u))
                fets.set(u, fetch(u).then(r => r.ok ? r.blob() : null).catch(() => null)); return fets.get(u); }));
            return {
                prepara(clau, urls) { if (punts[clau]) return; const p = punts[clau] = { llest: false, t: null }; porta(urls).then(() => { p.llest = true; }); },
                pot(clau, max = 2500) { const p = punts[clau]; if (!p || p.llest) return true;
                    if (p.t === null) p.t = performance.now(); return performance.now() - p.t > max; }
            };
        })();
        const PROJECTES = [
            {
                nom: 'la prèvia hidromel', peu: 'packaging · 2024', obj: 'estrella',
                pagina: 'projects/project-01/project-01.html',
                ico: 'project-01', icoSrc: 'projects/project-01/img/web/project-01_p2.webp',
                contingut: 'projects/project-01/contingut.html'
            },
            {
                nom: 'pro trials cards', peu: 'identitat · 2022—2026', obj: 'baralla',
                pagina: 'projects/project-06/project-06.html',
                ico: 'project-06', icoSrc: 'projects/project-06/img/web/project-06_p3.webp',
                contingut: 'projects/project-06/contingut.html'
            },
            {
                nom: 'unedited (beta version)', peu: 'editorial · 2025', obj: 'llibre',
                pagina: 'projects/project-09/project-09.html',
                ico: 'project-09', icoSrc: 'projects/project-09/img/web/project-09_p2.webp',
                contingut: 'projects/project-09/contingut.html'
            }
        ];
        const FOTO_MAX = 900;
        const DPR_F = Math.min(devicePixelRatio || 1, 2);
        const N_PECES = 6;
        async function triaPeces(pr, i) {
            if (!pr.contingut) return;
            try {
                const doc = new DOMParser().parseFromString(await (await fetch(pr.contingut)).text(), 'text/html');
                const arrel = pr.contingut.replace(/[^/]*$/, '');
                const imgs = [...doc.querySelectorAll('article img')].map(e => arrel + e.getAttribute('src'));
                const vids = [...doc.querySelectorAll('article video[loop][muted]')].map(e => arrel + e.getAttribute('src'));
                const barreja = (l, k) => l.map((src, n) => [raig(n, 40 + 3 * i + k), src]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
                const v = barreja(vids, 1).slice(0, 1);
                pr.imgs = barreja(imgs, 0).slice(0, N_PECES - v.length); pr.vids = v;
                const dd = k => { const dt = [...doc.querySelectorAll('dl dt')].find(x => x.textContent.trim() === k), d = dt && dt.nextElementSibling;
                    return d ? (d.dataset.curt || d.textContent).trim() : ''; };
                const línia = [dd('Any'), dd('Client'), dd('Feina').toLowerCase()].filter(Boolean).join(' · ');
                if (línia) pr.peuLlarg = pr.peu.split(' · ')[0] + ' · ' + línia;
                pr.distinció = dd('Distinció');
            } catch (e) { pr.imgs = []; pr.vids = []; }
        }
        const PECES = Promise.all(PROJECTES.map(triaPeces));
        function encarregaVídeo(src) {
            const v = document.createElement('video'), o = { vid: v, ok: false, copia: null, tC: -1e9, ruta: src };
            Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'metadata' });
            v.addEventListener('loadedmetadata', () => { o.naturalWidth = v.videoWidth; o.naturalHeight = v.videoHeight; o.ok = true; });
            v.src = encodeURI(src);
            return o;
        }
        function fotogramaVídeo(o, dw) {
            const v = o.vid; o.vist = performance.now(); if (v.paused) v.play().catch(() => {});
            if (v.readyState < 2) return null;
            const cw = Math.min(v.videoWidth, Math.max(64, Math.ceil(dw / 32) * 32)), ara_ = performance.now();
            if (!o.copia) o.copia = document.createElement('canvas');
            if (o.copia.width !== cw || ara_ - o.tC > 125) {
                if (o.copia.width !== cw) { o.copia.width = cw; o.copia.height = Math.round(cw * v.videoHeight / v.videoWidth); }
                o.copia.getContext('2d').drawImage(v, 0, 0, o.copia.width, o.copia.height); o.tC = ara_; }
            return o.copia;
        }
        setInterval(() => PROJECTES.forEach(pr => (pr.fotos || []).forEach(o => {
            if (o.vid && !o.vid.paused && performance.now() - o.vist > 500) o.vid.pause(); })), 500);
        function encarregaFotos(pr) {
            pr.fotos = (pr.imgs || []).map(src => {
                const llenc = document.createElement('canvas');
                llenc.ok = false; llenc.ruta = src;
                const posa = (font, W0, H0, petita) => {
                    if (petita) {
                        llenc.bmp = font; llenc.bmpP = petita;
                        llenc.naturalWidth = W0; llenc.naturalHeight = H0; llenc.ok = true;
                        if (pr === PROJECTES[actiu] && ob < 0.55) colocaFotos();
                        return;
                    }
                    const k = Math.min(1, FOTO_MAX / Math.max(W0, H0));
                    llenc.width = Math.max(1, Math.round(W0 * k));
                    llenc.height = Math.max(1, Math.round(H0 * k));
                    llenc.getContext('2d').drawImage(font, 0, 0, llenc.width, llenc.height);
                    if (font.close) font.close();
                    llenc.naturalWidth = W0;
                    llenc.naturalHeight = H0;
                    llenc.ok = true;
                    createImageBitmap(llenc).then(b => { llenc.bmp = b; }).catch(() => {});
                    createImageBitmap(llenc, { resizeWidth: Math.max(1, Math.round(llenc.width / 3)), resizeHeight: Math.max(1, Math.round(llenc.height / 3)), resizeQuality: 'medium' })
                        .then(b => { llenc.bmpP = b; }).catch(() => {});
                    if (pr === PROJECTES[actiu] && ob < 0.55) colocaFotos();
                };
                const aQui = () => {
                    const im = new Image();
                    im.decoding = 'async';
                    im.addEventListener('load',
                        () => posa(im, im.naturalWidth, im.naturalHeight));
                    im.src = encodeURI(src);
                };
                if (PINTOR) {
                    const clau = 'foto' + (nEncarrec++);
                    ESPERA[clau] = { amb: posa, avall: aQui };
                    PINTOR.postMessage({
                        clau, foto: true, MOSTRA: FOTO_MAX,
                        ruta: new URL(src, location.href).href
                    });
                } else aQui();
                return llenc;
            }).concat((pr.vids || []).map(encarregaVídeo));
        }
        PROJECTES.forEach(pr => { pr.fotos = []; });
        setTimeout(() => PECES.then(() => PROJECTES.forEach(encarregaFotos)), TUNEL ? 0 : 250);
        const MIDA_OBJ = 0.27;
        const ESC_SIGNE = 1.35;
        const ESCENA = 0.38;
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
        function fesFamilia(M) {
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
            const talls = [];
            if (M > 1) {
                const SC = new Float64Array(iFi + 1);
                for (let i = 1; i <= iFi; i++) SC[i] = SC[i - 1] + Math.max(g.rho[i], 0) * Math.abs(g.alt[i] - g.alt[i - 1]);
                const ST = SC[iFi] || 1;
                for (let k = 1; k < M; k++) {
                    let i = 1; while (i < iFi && SC[i] < ST * k / M) i++;
                    const u = i / iFi;
                    const coll = cand.filter(c => Math.abs(c.s - u) < 0.04).sort((a, b) => Math.abs(a.s - u) - Math.abs(b.s - u))[0];
                    talls.push(coll ? coll.s : u);
                }
                talls.sort((a, b) => a - b);
            }
            const cossos = [];
            for (let k = 0; k < M; k++) cossos.push([]);
            const THM = angleSegur();
            LLEI.thm = THM;
            const ESQ_PAS = new URLSearchParams(location.search).get('lligams') === '34' ? null : (() => {
                let q = 34, e = Infinity;
                for (let F = 8; F <= 120; F++) { let d = (F * THM) % TAU; d -= TAU * Math.round(d / TAU); if (Math.abs(d) < e - 1e-9) { e = Math.abs(d); q = F; } }
                return { q, c: Math.max(1, Math.round(q * 2 / 34)) }; })();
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
                const lliga = ESQ_PAS ? (n % ESQ_PAS.q) < ESQ_PAS.c : (n % 34) < 2;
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
        function teixit(M, NP) {
            const compte = new Array(NP).fill(0), rang = new Array(M);
            for (let i = 0; i < M; i++) { rang[i] = compte[i % NP]++; }
            const th = LLEI.thm || ANGLE_AURI;
            return i => {
                const cara = i % NP;
                const x = (i * th) / TAU;
                return { cara, u: x - Math.floor(x), v: (rang[i] + 0.5) / compte[cara] };
            };
        }
        function signeEstrella(M) {
            const P = [], PUNTES = 5, RIN = 0.42, GRUIX = 0.15;
            const radi = a => {
                const s = (a / (TAU / (PUNTES * 2))) % (PUNTES * 2);
                const k = Math.floor(s), t = s - k;
                const A = (k % 2 === 0) ? 1 : RIN, B = (k % 2 === 0) ? RIN : 1;
                return A + (B - A) * t;
            };
            const T = teixit(M, 3);
            for (let i = 0; i < M; i++) {
                const { cara, u, v } = T(i), a = u * TAU, R = radi(a);
                if (cara < 2) {
                    const r = R * Math.sqrt(v);
                    P.push({ x: r * Math.cos(a), y: (cara ? 1 : -1) * GRUIX, z: r * Math.sin(a) });
                } else {
                    P.push({ x: R * Math.cos(a), y: (v * 2 - 1) * GRUIX, z: R * Math.sin(a) });
                }
            }
            return P;
        }
        function signeBaralla(M) {
            const P = [], CX = 0.30, CY = 0.13, CZ = 0.46;
            const AX = 0.26, AZ = 0.42, SURT = 0.46;
            const T = teixit(M, 6);
            for (let i = 0; i < M; i++) {
                const { cara, u, v } = T(i);
                const p = u * 2 - 1, q = v * 2 - 1;
                if (cara === 0)      P.push({ x:  CX, y: q * CY, z: p * CZ });
                else if (cara === 1) P.push({ x: -CX, y: q * CY, z: p * CZ });
                else if (cara === 2) P.push({ x: p * CX, y:  CY, z: q * CZ });
                else if (cara === 3) P.push({ x: p * CX, y: -CY, z: q * CZ });
                else if (cara === 4) P.push({ x: p * CX, y: q * CY, z: -CZ });
                else                 P.push({ x: p * AX, y: 0.02, z: SURT + v * AZ });
            }
            return P;
        }
        function signeLlibre(M) {
            const P = [], OBRE = 0.62, AMPLE = 0.80, ALT = 0.60;
            const T = teixit(M, 3);
            for (let i = 0; i < M; i++) {
                const { cara, u, v } = T(i), z = (v * 2 - 1) * ALT;
                if (cara < 2) {
                    const l = cara ? 1 : -1;
                    P.push({ x: l * u * AMPLE * Math.cos(OBRE), y: -u * AMPLE * Math.sin(OBRE), z });
                } else {
                    P.push({ x: (u * 2 - 1) * 0.045, y: 0.02 + u * 0.06, z });
                }
            }
            return P;
        }
        const ICONES = {};
        const PINTOR = (() => {
            if (!self.Worker || !self.OffscreenCanvas || !self.createImageBitmap) return null;
            const codi = `onmessage = async (e) => {
                const { clau, ruta, MOSTRA, foto } = e.data;
                try {
                    const b = await (await fetch(ruta)).blob();
                    const bm = await createImageBitmap(b);
                    const k = Math.min(foto ? 1 : Infinity, MOSTRA / Math.max(bm.width, bm.height));
                    const w = Math.max(1, Math.round(bm.width * k));
                    const h = Math.max(1, Math.round(bm.height * k));
                    if (foto) {
                        /* la foto torna com a imatge, no com a píxels:
                           ningú l'ha de llegir, només dibuixar-la */
                        const pt = await createImageBitmap(bm, {
                            resizeWidth: w, resizeHeight: h, resizeQuality: 'medium'
                        });
                        const W0 = bm.width, H0 = bm.height;
                        /* (D231) i la petita (un terç), també aquí: al fil principal no s'hi fa res */
                        const pp = await createImageBitmap(bm, {
                            resizeWidth: Math.max(1, Math.round(w / 3)), resizeHeight: Math.max(1, Math.round(h / 3)), resizeQuality: 'medium'
                        });
                        bm.close();
                        postMessage({ clau, foto: true, bm: pt, bp: pp, W0, H0 }, [pt, pp]);
                        return;
                    }
                    const c = new OffscreenCanvas(w, h);
                    const g = c.getContext('2d');
                    g.drawImage(bm, 0, 0, w, h);
                    bm.close();
                    const d = g.getImageData(0, 0, w, h).data;
                    postMessage({ clau, w, h, d }, [d.buffer]);
                } catch (err) { postMessage({ clau, error: String(err) }); }
            };`;
            try { return new Worker(URL.createObjectURL(new Blob([codi], { type: 'text/javascript' }))); }
            catch (e) { return null; }
        })();
        const ESPERA = {};
        if (PINTOR) PINTOR.onmessage = e => {
            const f = ESPERA[e.data.clau];
            if (!f) return;
            delete ESPERA[e.data.clau];
            if (e.data.error) f.avall();
            else if (e.data.foto) f.amb(e.data.bm, e.data.W0, e.data.H0, e.data.bp);
            else f.amb(e.data.d, e.data.w, e.data.h);
        };
        let nEncarrec = 0;
        const MOSTRA = 340;
        function carregaIcona(clau, ruta, fet) {
            const aQui = () => {
                const im = new Image();
                im.decoding = 'async';
                im.onload = () => {
                    const kk = MOSTRA / Math.max(im.width, im.height);
                    const w = Math.max(1, Math.round(im.width * kk));
                    const h = Math.max(1, Math.round(im.height * kk));
                    const c = document.createElement('canvas');
                    c.width = w; c.height = h;
                    const g = c.getContext('2d');
                    g.drawImage(im, 0, 0, w, h);
                    ambPixels(g.getImageData(0, 0, w, h).data, w, h);
                };
                im.onerror = () => fet && fet();
                im.src = ruta;
            };
            if (PINTOR) {
                ESPERA[clau] = { amb: (d, w, h) => ambPixels(d, w, h), avall: aQui };
                PINTOR.postMessage({ clau, ruta: new URL(ruta, location.href).href, MOSTRA });
            } else aQui();
            function ambPixels(d, w, h) {
                const A = new Float32Array(w * h);
                let ambAlfa = false;
                for (let i = 0, q = 3; i < A.length; i++, q += 4)
                    if (d[q] < 250) { ambAlfa = true; break; }
                for (let i = 0, q = 0; i < A.length; i++, q += 4)
                    A[i] = ambAlfa ? d[q + 3] / 255
                         : 1 - (0.2126 * d[q] + 0.7152 * d[q + 1] + 0.0722 * d[q + 2]) / 255;
                let x0 = w, x1 = -1, y0 = h, y1 = -1;
                for (let y = 0; y < h; y++)
                    for (let x = 0; x < w; x++)
                        if (A[y * w + x] > 0.30) {
                            if (x < x0) x0 = x; if (x > x1) x1 = x;
                            if (y < y0) y0 = y; if (y > y1) y1 = y;
                        }
                if (x1 < 0) return;
                const NX = 46;
                const asp = (y1 - y0) / Math.max(1, x1 - x0);
                const NY = Math.max(6, Math.round(NX * asp));
                const t = new Float32Array(NX * NY);
                const ox = new Float32Array(NX * NY);
                const oy = new Float32Array(NX * NY);
                const dins = new Uint8Array(NX * NY);
                for (let j = 0; j < NY; j++)
                    for (let i = 0; i < NX; i++) {
                        const X0 = Math.round(x0 + i / NX * (x1 - x0));
                        const X1 = Math.round(x0 + (i + 1) / NX * (x1 - x0));
                        const Y0 = Math.round(y0 + j / NY * (y1 - y0));
                        const Y1 = Math.round(y0 + (j + 1) / NY * (y1 - y0));
                        let s = 0, n = 0, sx = 0, sy = 0;
                        for (let y = Y0; y <= Y1; y++) {
                            if (y < 0 || y >= h) continue;
                            for (let x = X0; x <= X1; x++) {
                                if (x < 0 || x >= w) continue;
                                const a = A[y * w + x];
                                s += a; n++; sx += a * x; sy += a * y;
                            }
                        }
                        const q = j * NX + i;
                        if (!n) continue;
                        t[q] = s / n;
                        dins[q] = t[q] > 0.06 ? 1 : 0;
                        if (s > 1e-6 && X1 > X0 && Y1 > Y0) {
                            const lim = v => Math.max(-0.5, Math.min(0.5, v));
                            ox[q] = lim((sx / s - (X0 + X1) / 2) / (X1 - X0));
                            oy[q] = lim((sy / s - (Y0 + Y1) / 2) / (Y1 - Y0));
                        }
                    }
                const mira = (v, a) => (a + 1 < v) ? a + 1 : v;
                function fondaria(mascara) {
                    const D = new Float32Array(NX * NY);
                    for (let i = 0; i < D.length; i++) D[i] = mascara[i] ? 1e6 : 0;
                    for (let j = 0; j < NY; j++)
                        for (let i = 0; i < NX; i++) {
                            const q = j * NX + i; if (!D[q]) continue;
                            if (i > 0) D[q] = mira(D[q], D[q - 1]);
                            if (j > 0) D[q] = mira(D[q], D[q - NX]);
                            if (i > 0 && j > 0) D[q] = mira(D[q], D[q - NX - 1]);
                            if (i < NX - 1 && j > 0) D[q] = mira(D[q], D[q - NX + 1]);
                        }
                    for (let j = NY - 1; j >= 0; j--)
                        for (let i = NX - 1; i >= 0; i--) {
                            const q = j * NX + i; if (!D[q]) continue;
                            if (i < NX - 1) D[q] = mira(D[q], D[q + 1]);
                            if (j < NY - 1) D[q] = mira(D[q], D[q + NX]);
                            if (i < NX - 1 && j < NY - 1) D[q] = mira(D[q], D[q + NX + 1]);
                            if (i > 0 && j < NY - 1) D[q] = mira(D[q], D[q + NX - 1]);
                        }
                    return D;
                }
                const D = fondaria(dins);
                const pas = 1 / NX;
                let dMax = 0;
                for (let q = 0; q < D.length; q++) if (D[q] > dMax) dMax = D[q];
                const marge = Math.max(1e-3, dMax - 1);
                const ple = new Uint8Array(NX * NY).fill(1);
                const pila = [];
                for (let i = 0; i < NX; i++) { pila.push(i); pila.push((NY - 1) * NX + i); }
                for (let j = 0; j < NY; j++) { pila.push(j * NX); pila.push(j * NX + NX - 1); }
                while (pila.length) {
                    const q = pila.pop();
                    if (!ple[q] || dins[q]) continue;
                    ple[q] = 0;
                    const i = q % NX, j = (q - i) / NX;
                    if (i > 0) pila.push(q - 1);
                    if (i < NX - 1) pila.push(q + 1);
                    if (j > 0) pila.push(q - NX);
                    if (j < NY - 1) pila.push(q + NX);
                }
                const Dp = fondaria(ple);
                let dpMax = 0, nPle = 0, nTinta = 0;
                for (let q = 0; q < Dp.length; q++) {
                    if (ple[q]) { nPle++; if (Dp[q] > dpMax) dpMax = Dp[q]; }
                    if (dins[q]) nTinta++;
                }
                const margeP = Math.max(1e-3, dpMax - 1);
                const bufa = suau(((nPle ? nTinta / nPle : 1) - 0.42) / 0.34);
                const G_BAL = pas * 0.95 * Math.sqrt(dpMax);
                const cel = [];
                for (let j = 0; j < NY; j++)
                    for (let i = 0; i < NX; i++) {
                        const q = j * NX + i;
                        if (!dins[q]) continue;
                        const u = Math.max(0, D[q] - 1);
                        const local = pas * (0.95 * Math.sqrt(u)
                                           + 0.60 * Math.pow(u / marge, 0.65));
                        const s = Math.min(1, Math.max(0, Dp[q] - 1) / margeP);
                        const globus = G_BAL * Math.sqrt(2 * s - s * s);
                        cel.push({
                            x: (i + 0.5 + ox[q] - NX / 2) * pas,
                            z: -(j + 0.5 + oy[q] - NY / 2) * pas,
                            g: local + (globus - local) * bufa,
                            vora: u <= 0 ? 1 : 0
                        });
                    }
                if (!cel.length) return;
                ICONES[clau] = { cel, bufa };
                if (fet) fet();
            }
        }
        function signeIcona(M, ico) {
            const P = [], C = ico.cel, n = C.length;
            const th = LLEI.thm || ANGLE_AURI;
            const bufa = ico.bufa || 0;
            for (let i = 0; i < M; i++) {
                const x = (i * th) / TAU;
                const c = C[Math.min(n - 1, Math.floor((x - Math.floor(x)) * n))];
                const capa = i % 3;
                let y;
                if (capa === 0) y = c.g;
                else if (capa === 1) y = -c.g;
                else y = (w3(i) < 0.5 ? 1 : -1) * c.g * (1 - (1 - bufa) * w2(i));
                P.push({ x: c.x, y, z: c.z });
            }
            return P;
        }
        const SIGNES = { estrella: signeEstrella, baralla: signeBaralla, llibre: signeLlibre };
        function assigna(pts, dest, radi) {
            const N = pts.length;
            const FIB = [13, 21, 34, 55, 89];
            const F = FIB.reduce((a, b) =>
                Math.abs(b - Math.sqrt(N)) < Math.abs(a - Math.sqrt(N)) ? b : a);
            const perBraç = Math.ceil(N / F);
            let cx = 0, cy = 0, zmin = Infinity, zmax = -Infinity;
            for (const d of dest) { cx += d.x; cy += d.y; zmin = Math.min(zmin, d.z); zmax = Math.max(zmax, d.z); }
            cx /= dest.length; cy /= dest.length;
            const zc = (zmin + zmax) / 2;
            let rM = 0, sq = 0;
            for (const d of dest) {
                d.x -= cx; d.y -= cy; d.z -= zc;
                const rr = Math.hypot(d.x, d.y, d.z);
                rM = Math.max(rM, rr);
                sq += rr * rr;
            }
            const rQ = Math.sqrt(sq / Math.max(1, dest.length));
            const objectiu = radi;
            const md = Math.max(rQ / (objectiu * 0.62), rM / (objectiu * 1.20), 1e-6);
            for (const d of dest) { d.x /= md; d.y /= md; d.z /= md; }
            for (let i = 0; i < N; i++) {
                const p = pts[i], d = dest[i % dest.length];
                p.bx = d.x; p.by = d.y; p.bz = d.z;
                const c = (i % F) / F, j = Math.floor(i / F) / perBraç;
                p.brac = c;
                p.F = F;
                p.salt = 4 + Math.round(20 * c);
                p.sentit = pts[i].az >= 0 ? 1 : -1;
                p.arc = (0.22 + 0.60 * c) * (0.55 + 0.75 * LLEI.tanca);
                p.desgir = -(0.45 + 1.75 * c) * (0.60 + 0.80 * LLEI.tanca);
                p.dt = 0.040;
                p.t0 = (1 - Math.abs(2 * j - 1)) * 0.055 + c * 0.030;
                const zd = Math.abs(d.z) / Math.max(1e-6, radi);
                const cap = 1 - Math.min(1, zd);
                const trama = (i % F) < 2;
                const brut = trama ? 0.30 * cap : 0.34 + 0.66 * cap;
                const ordre = Math.pow(brut, 1.85);
                p.trama = trama;
                p.jj = j;
                p.voltes = 1 + Math.round(4 * c);
                p.da = 0.15;
                p.ordreArr = ordre;
                p.ta = 0.19 + 0.66 * ordre;
                p.tv0 = p.t0 + p.dt;
                if (p.ta < p.tv0 + 0.08) p.ta = p.tv0 + 0.08;
                if (p.ta + p.da > 0.999) p.ta = 0.999 - p.da;
            }
        }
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
        let cv, ctx, W, H;
        function desaRelleu(clau, dades) {
            let foto = null;
            try { const c = document.createElement('canvas'); c.width = W; c.height = H;
                c.getContext('2d').drawImage(cv, 0, 0, W * DPR_C, H * DPR_C, 0, 0, W, H); foto = c.toDataURL('image/jpeg', 0.8); } catch (e) {}
            try { sessionStorage.setItem(clau, JSON.stringify({ ...dades, foto })); }
            catch (e) { try { sessionStorage.setItem(clau, JSON.stringify(dades)); } catch (e2) {} }
        }
        const t0 = performance.now() - ((RELLEU && RELLEU.temps) || 0) * 1000;
        let passaFet = HOME ? 2 : 0;
        let punts = [], llocs = [], radis = [], obre = [], forcat = [-1, -1, -1];
        { const q = new URLSearchParams(location.search), n = +q.get('obre'); if (q.has('mesura') && n >= 1 && n <= 3) forcat[n - 1] = 1; }
        let actiu = -1, demana = -1, ob = 0, actiuDit = -2;
        const vistos = [];
        let entrant = false;
        const AMB_PÀGINA = new Set(['project-01', 'project-09']);
        const potEntrar = () => !entrant && actiu >= 0 && demana === actiu && AMB_PÀGINA.has(PROJECTES[actiu].ico);
        let camInit = false, zCv = 0, zoomEv = 1, icona = null, centreTram = null, tEntra = 0, entraK = 0, kEntra = -1, navegat = false, zoomFinal = 1, colXFinal = 0;
        let tornant = false, tallaTorna = false, tTorna = 0, TORNA_N = null, esperaMoure = false, ajustT = null;
        const T_ALLUNYA = 2.4, MORF_TORNA = 0.6;
        try { const t_ = JSON.parse(sessionStorage.getItem('relleu-torna') || 'null'); sessionStorage.removeItem('relleu-torna');
            if (t_ && Date.now() - t_.t < 8000 && t_.signes && t_.signes.length) {
                const k_ = PROJECTES.findIndex(p => p.ico === 'project-' + t_.id);
                if (k_ >= 0) { const kx = innerWidth / t_.W, ky = innerHeight / t_.H; TORNA_N = new Map();
                    for (const [x, y, ch, mida_, a, n] of t_.signes) TORNA_N.set(n, { x: x * kx, y: y * ky, ch, mida: mida_, a });
                    tornant = true; esperaMoure = true; kEntra = k_; entraK = 1; tTorna = performance.now(); } }
        } catch (e) { tornant = false; }
        let FRAG = null;
        if (DES_DE_PROJECTE && tornant) { FRAG = [...TORNA_N.values()]; tornant = false; TORNA_N = null; esperaMoure = false; entraK = 0; kEntra = -1; }
        let FRAG_LLOCS = FRAG ? [] : null, FRAG_PLA = null, FRAG_T0 = 0;
        function fragPlanifica() {
            const N = FRAG.length, M = FRAG_LLOCS.length, CEL = 28, graella = new Map();
            const posa = (n, x, y) => { const c = Math.floor(x / CEL) + ',' + Math.floor(y / CEL); (graella.get(c) || graella.set(c, []).get(c)).push(n); };
            const nodes = FRAG.map(q => ({ x: q.x, y: q.y, L: 0, lliure: true }));
            nodes.forEach((n, i) => posa(i, n.x, n.y));
            const C = [FRAG.reduce((s, q) => s + q.x, 0) / N, FRAG.reduce((s, q) => s + q.y, 0) / N];
            const dC = i => Math.hypot(FRAG_LLOCS[i][0] - C[0], FRAG_LLOCS[i][1] - C[1]);
            const ordre = FRAG_LLOCS.map((_, i) => i).sort((a, b) => dC(a) - dC(b));
            const proper = (x, y, lliures) => {
                const cx = Math.floor(x / CEL), cy = Math.floor(y / CEL);
                for (let r = 0; r < 80; r++) { let millor = -1, dm = Infinity;
                    for (let gx = cx - r; gx <= cx + r; gx++) for (let gy = cy - r; gy <= cy + r; gy++) {
                        if (r && Math.abs(gx - cx) < r && Math.abs(gy - cy) < r) continue;
                        const l = graella.get(gx + ',' + gy); if (!l) continue;
                        for (const n of l) { const o = nodes[n]; if (lliures && !o.lliure) continue;
                            const d = (o.x - x) ** 2 + (o.y - y) ** 2; if (d < dm) { dm = d; millor = n; } } }
                    if (millor >= 0) return millor; }
                return 0;
            };
            const pla = new Map();
            let lliures = N, Lmax = 1;
            const fills = [];
            for (const i of ordre) {
                const [x, y, p] = FRAG_LLOCS[i];
                const par = proper(x, y, lliures > 0);
                if (lliures > 0) { nodes[par].lliure = false; lliures--; }
                const L = nodes[par].L + Math.hypot(nodes[par].x - x, nodes[par].y - y);
                posa(nodes.push({ x, y, L, lliure: false }) - 1, x, y);
                fills.push([p, par, L]); Lmax = Math.max(Lmax, L);
            }
            const TS = T_FRAG * 0.88;
            for (const [p, par, L] of fills) { const neix = nodes[par].L / Lmax * TS;
                pla.set(p, { par: nodes[par], deFrag: par < N ? FRAG[par] : null, neix, arriba: Math.max(neix + 0.3, L / Lmax * TS) }); }
            return { pla, C, Lmax };
        }
        function fragAbans() {
            if (!FRAG) return;
            if (FRAG_LLOCS && FRAG_LLOCS.length && !FRAG_PLA) { FRAG_PLA = fragPlanifica(); FRAG_LLOCS = null; FRAG_T0 = performance.now(); }
            const τ = FRAG_PLA ? (performance.now() - FRAG_T0) / 1000 : 0;
            if (τ > T_FRAG) { FRAG = null; FRAG_PLA = null; return; }
            const a0 = ctx.globalAlpha, f0 = ctx.font; lletraBase();
            for (const q of FRAG) { if (FRAG_PLA && τ > 0) continue;
                ctx.globalAlpha = q.a; caràcter(q.ch, q.x, q.y, +q.mida.toFixed(1)); }
            lletraFi(); ctx.globalAlpha = a0; ctx.font = f0;
        }
        const LLETRA_BASE = 20;
        let escalat = false;
        function lletraBase() { ctx.font = LLETRA_BASE + 'px ' + FONT; }
        const ENGANXATS = new Map(), ENGANXA_MAX = 26, ATLES = 2048;
        const ENGANXA = (q => q === 'si' || (q !== 'no' && /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg/.test(navigator.userAgent)))(new URLSearchParams(location.search).get('enganxa'));
        let atles = null, ag = null, fx = 0, fy = 0, fh = 0;
        const PENDENTS = new Map();
        function afegeixPendents() { for (const [ch, mida, al, bl, fs] of PENDENTS.values()) enganxat(ch, mida, al, bl, fs); PENDENTS.clear(); }
        function enganxat(ch, mida, al = ctx.textAlign, bl = ctx.textBaseline, fs = ctx.fillStyle) {
            const k = ch + '|' + mida + '|' + al + '|' + bl + '|' + fs + '|' + DPR_C;
            let e = ENGANXATS.get(k); if (e) return e;
            const m = Math.ceil(mida * 1.6 + 4), mp = Math.ceil(m * DPR_C);
            if (!atles || fx + mp > ATLES && fy + fh + mp > ATLES) { atles = document.createElement('canvas'); atles.width = atles.height = ATLES;
                ag = atles.getContext('2d'); ENGANXATS.clear(); fx = fy = fh = 0; }
            if (fx + mp > ATLES) { fx = 0; fy += fh; fh = 0; }
            ag.setTransform(DPR_C, 0, 0, DPR_C, fx, fy); ag.font = mida + 'px ' + FONT;
            ag.textAlign = al; ag.textBaseline = bl; ag.fillStyle = fs; ag.fillText(ch, m / 2, m / 2);
            e = { sx: fx, sy: fy, sp: mp, m }; fx += mp + 1; fh = Math.max(fh, mp + 1);
            ENGANXATS.set(k, e); return e;
        }
        let capturant = false, morfIni = false, morfant = false, morfN = 0; const vistosAbout = [];
        if (DE_CASA) { morfant = true;
            const v_ = document.createElement('canvas'); v_.id = 'morf'; v_.style.cssText = 'position:fixed;left:0;top:0;z-index:10;pointer-events:none;width:100vw;height:100vh';
            document.body.appendChild(v_); DE_CASA.cv = v_;
            if (DE_CASA.des === '404') { const W_ = innerWidth, H_ = innerHeight, DP = Math.min(devicePixelRatio || 1, 2), g = v_.getContext('2d'), kx = W_ / DE_CASA.W, ky = H_ / DE_CASA.H; v_.width = Math.round(W_ * DP); v_.height = Math.round(H_ * DP);
                g.scale(DP, DP); g.fillStyle = BLAU; g.fillRect(0, 0, W_, H_); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let m_ = 0;
                for (const [x, y, ch, m, a] of DE_CASA.signes) { if (m !== m_) { m_ = m; g.font = m + 'px ' + FONT; } g.globalAlpha = a; g.fillText(ch, x * kx, y * ky); } } }
        function iniciaMorf() {
            morfIni = true; capturant = false;
            const desti = vistosAbout.slice(), W_ = innerWidth, H_ = innerHeight, DP = Math.min(devicePixelRatio || 1, 2), cv_ = DE_CASA.cv, g = cv_.getContext('2d'), kx = W_ / DE_CASA.W, ky = H_ / DE_CASA.H;
            vistosAbout.length = 0; cv_.width = Math.round(W_ * DP); cv_.height = Math.round(H_ * DP);
            const ve = DE_CASA.signes.map(([x, y, ch, m, a]) => ({ x: x * kx, y: y * ky, ch, m, a, us: false }));
            const CEL = 40, reixa = new Map(), clau = (x, y) => Math.floor(x / CEL) + ',' + Math.floor(y / CEL);
            ve.forEach(g_ => { const k = clau(g_.x, g_.y); (reixa.get(k) || reixa.set(k, []).get(k)).push(g_); });
            const parells = desti.map(([x, y, ch, m, a]) => {
                let millor = null, dm = 1e18; const cx = Math.floor(x / CEL), cy = Math.floor(y / CEL);
                for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const l = reixa.get((cx + i) + ',' + (cy + j)); if (!l) continue;
                    for (const o of l) { if (o.us) continue; const d = (o.x - x) ** 2 + (o.y - y) ** 2; if (d < dm) { dm = d; millor = o; } } }
                if (millor) millor.us = true;
                return { o: millor, x, y, ch, m, a, q: millor ? Math.min(0.3, Math.sqrt(dm) / 900) : 0.2 };
            });
            const aProp = l => { const d = l.map(p => p.o ? Math.hypot(p.x - p.o.x, p.y - p.o.y) : 999).sort((a, b) => a - b); if (window.MESURA && MESURA.tall) MESURA.tall({ morfMediana: d[d.length >> 1] }); return d[d.length >> 1] < 10; };
            const sobren = ve.filter(o => !o.us), T_M = !ÉS_HOME && aProp(parells) ? 500 : 1250,
                t0_ = performance.now(), BL = BLAU;
            { const R_ = 60, rx = new Map(), cl = (x, y) => Math.floor(x / R_) + ',' + Math.floor(y / R_);
              parells.forEach(p => { const k = cl(p.x, p.y); (rx.get(k) || rx.set(k, []).get(k)).push(p); });
              for (const o of sobren) { let m_ = null, dm = 1e18; const cx = Math.floor(o.x / R_), cy = Math.floor(o.y / R_);
                  for (let r_ = 0; r_ < 12 && !m_; r_++) for (let i = -r_; i <= r_; i++) for (let j = -r_; j <= r_; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r_) continue;
                      const l = rx.get((cx + i) + ',' + (cy + j)); if (!l) continue; for (const p of l) { const d = (p.x - o.x) ** 2 + (p.y - o.y) ** 2; if (d < dm) { dm = d; m_ = p; } } }
                  o.cap = m_; o.q = 0.12 * ((((o.x * 7.31 + o.y * 3.17) % 1) + 1) % 1); } }
            const atl = document.createElement('canvas'); atl.width = atl.height = 2048; const ag = atl.getContext('2d'); ag.textAlign = 'center'; ag.textBaseline = 'middle'; ag.fillStyle = '#fff';
            const GL = new Map(); let fx = 0, fy = 0, fh = 0;
            const glif = (ch, mi) => { const k = ch + '|' + mi; let e = GL.get(k); if (e !== undefined) return e; const m = Math.ceil(mi * 1.6 + 4), mp = Math.ceil(m * DP);
                if (fx + mp > 2048) { fx = 0; fy += fh; fh = 0; } if (fy + mp > 2048) { GL.set(k, null); return null; }
                ag.setTransform(DP, 0, 0, DP, fx, fy); ag.font = mi + 'px ' + FONT; ag.fillText(ch, m / 2, m / 2); e = { sx: fx, sy: fy, sp: mp, m }; fx += mp + 1; fh = Math.max(fh, mp + 1); GL.set(k, e); return e; };
            const pinta = (e, x, y, esc) => { if (!e) return; const m = e.m * esc; g.drawImage(atl, e.sx, e.sy, e.sp, e.sp, x - m / 2, y - m / 2, m, m); };
            for (const p of parells) { p.gA = glif(p.ch, p.m); if (p.o) p.gO = glif(p.o.ch, p.o.m); } for (const o of sobren) o.gl = glif(o.ch, o.m);
            if (window.MESURA && MESURA.tall) MESURA.tall({ morfParells: parells.length, morfSobren: sobren.length });
            const lliure = () => { morfant = false; DE_CASA = null; if (diaPendent) { diaPendent = false; setTimeout(diaNou, 0); } cv_.style.transition = 'opacity .3s ease'; cv_.style.opacity = 0; setTimeout(() => cv_.remove(), 340); };
            const cicle = ara => {
                const k = Math.min(1, (ara - t0_) / T_M);
                g.setTransform(DP, 0, 0, DP, 0, 0); g.globalAlpha = 1; g.fillStyle = BL; g.fillRect(0, 0, W_, H_);
                for (const o of sobren) { const u = suau((k - o.q) / (0.85 - o.q)); if (u >= 1) continue; const c_ = o.cap;
                    g.globalAlpha = o.a * (1 - u * u); pinta(o.gl, c_ ? o.x + (c_.x - o.x) * u : o.x, c_ ? o.y + (c_.y - o.y) * u : o.y, 1); }
                for (const p of parells) {
                    const u = suau((k - p.q) / (1 - p.q));
                    if (!p.o) { g.globalAlpha = p.a * u; pinta(p.gA, p.x, p.y, 1); continue; }
                    g.globalAlpha = p.o.a + (p.a - p.o.a) * u;
                    pinta(u < 0.5 ? p.gO : p.gA, p.o.x + (p.x - p.o.x) * u, p.o.y + (p.y - p.o.y) * u, u < 0.5 ? 1 + (p.m / p.o.m - 1) * u : 1);
                }
                g.globalAlpha = 1;
                if (k < 1) requestAnimationFrame(cicle); else lliure();
            };
            cicle(t0_);
        }
        function caràcter(ch, x, y, mida) {
            if (PER_FORA) { const o_ = FORA.passa(ch, x, y, mida, ctx.globalAlpha); if (!o_) return; x = o_.x; y = o_.y; mida = o_.mida; ctx.globalAlpha = Math.max(0, Math.min(1, o_.alfa)); }
            if (OBJ_ON) OBJ.vist(ch, x, y, mida, ctx.globalAlpha);
            if (capturant && vistosAbout.length < 8000) vistosAbout.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, ch, Math.round(mida * 2) / 2, Math.round(ctx.globalAlpha * 100) / 100]);
            if (window.ONA) { const d = ONA.desplaça(x, y); x += d[0]; y += d[1]; }
            if (ENGANXA && mida <= ENGANXA_MAX) { const kE = ch + '|' + mida + '|' + ctx.textAlign + '|' + ctx.textBaseline + '|' + ctx.fillStyle + '|' + DPR_C, e = ENGANXATS.get(kE);
                if (e) { if (escalat) lletraFi(); ctx.drawImage(atles, e.sx, e.sy, e.sp, e.sp, x - e.m / 2, y - e.m / 2, e.m, e.m); return; }
                if (!PENDENTS.has(kE)) PENDENTS.set(kE, [ch, mida, ctx.textAlign, ctx.textBaseline, ctx.fillStyle]); }
            const k = DPR_C * mida / LLETRA_BASE; ctx.setTransform(k, 0, 0, k, DPR_C * x, DPR_C * y); escalat = true; ctx.fillText(ch, 0, 0); }
        function lletraFi() { ctx.setTransform(DPR_C, 0, 0, DPR_C, 0, 0); escalat = false; }
        function fragSigne(p, x, y, mida) {
            if (!FRAG_PLA) { FRAG_LLOCS.push([x, y, p]); return true; }
            const τ = (performance.now() - FRAG_T0) / 1000, e = FRAG_PLA.pla.get(p);
            if (!e) {
                const d = Math.hypot(x - FRAG_PLA.C[0], y - FRAG_PLA.C[1]);
                return τ < d / FRAG_PLA.Lmax * T_FRAG * 0.88;
            }
            if (τ < e.neix) return true;
            const v = (τ - e.neix) / (e.arriba - e.neix), q = v >= 1 ? 1 : v * v * (3 - 2 * v);
            caràcter(e.deFrag && q < 0.5 ? e.deFrag.ch : p.ch, e.par.x + (x - e.par.x) * q, e.par.y + (y - e.par.y) * q, mida);
            return true;
        }
        addEventListener('pageshow', e => { if (e.persisted && sessionStorage.getItem('relleu-torna')) location.reload(); });
        const PÀGINA_ABOUT = 'about.html', T_FUGA = 120;
        let tFuga = null, fugaFet = false;
        function xatuAra() {
            const m = document.querySelector('.nav-brand-ascii'); if (!m) return null;
            const r = m.getBoundingClientRect(), ll = m.textContent.split('\n'), N = Math.max(...ll.map(l => l.length));
            const cw = r.width / N, lh = r.height / ll.length, signes = [];
            ll.forEach((l, j) => [...l].forEach((ch, i) => { if (ch !== ' ') signes.push([r.left + (i + 0.5) * cw, r.top + (j + 0.5) * lh, ch]); }));
            return { signes, mida: parseFloat(getComputedStyle(m).fontSize) };
        }
        function desaAbout(d) {
            const prova = () => sessionStorage.setItem('relleu-about', JSON.stringify(d));
            try { prova(); return; } catch (e_) {}
            try { Object.keys(sessionStorage).filter(k => k.startsWith('relleu-')).forEach(k => sessionStorage.removeItem(k)); prova(); return; } catch (e_) {}
            try { d.signes = d.signes.filter((_, i) => i % 2 === 0); prova(); } catch (e_) { console.warn('[sobre mi] no s\'ha pogut desar el relleu', e_); }
        }
        function capASobreMi() {
            if (tFuga !== null || entrant) return;
            tFuga = performance.now();
            const apaga = () => {
                const k = (performance.now() - tFuga) / T_FUGA; UI_A = Math.max(0, 1 - k);
                if (k < 1) return requestAnimationFrame(apaga);
                capturant = true;
                requestAnimationFrame(() => { if (fugaFet) return; fugaFet = true;
                    desaAbout({ t: Date.now(), W, H, signes: vistosAbout, xatu: xatuAra(), llavor: NUCLI.LLAVOR, azim, temps: (performance.now() - t0) / 1000, des: ÉS_HOME ? 'home' : 'projectes', M: PROJECTES.length });
                    location.href = PÀGINA_ABOUT + location.search.replace(/[?&]auto=1/, '').replace(/^&/, '?'); });
            };
            requestAnimationFrame(apaga);
        }
        document.querySelectorAll('.main-header a[href$="about.html"]').forEach(a => a.addEventListener('click', e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); capASobreMi(); }));
        addEventListener('pageshow', e => { if (!e.persisted) return; try { const s_ = JSON.parse(sessionStorage.getItem('relleu-sortida') || 'null'); if ((s_ && Date.now() - s_.t < 8000) || tFuga !== null) { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0); location.reload(); return; } } catch (e_) {}
            ['relleu-tunel', 'relleu-enrere', 'relleu-sortida'].forEach(k => sessionStorage.removeItem(k)); if (tFuga !== null) { tFuga = null; fugaFet = false; capturant = false; vistosAbout.length = 0; UI_A = 1; } });
        { const q_ = new URLSearchParams(location.search); if (q_.has('mesura') && q_.get('auto') === '1') setTimeout(capASobreMi, 9000); }
        addEventListener('pagehide', e => { if (e.persisted && tFuga !== null) document.body.style.visibility = 'hidden'; });
        document.querySelectorAll('.main-header a[href$="about.html"]').forEach(a => a.addEventListener('pointerenter', () => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = PÀGINA_ABOUT; document.head.appendChild(l); }, { once: true }));
        const apropat = () => entrant || tornant;
        const restaVisible = () => tornant ? 1 - suau(Math.min(1, entraK * 1.4)) : 1 - suau(Math.min(1, Math.max(0, entraK - 0.3) / 0.45));
        const T_ACOSTA = 2.8;
        const MIDA_FORMA = 9;
        function paraEntrada() { if (entrant && !navegat) { entrant = false; tornant = true; tallaTorna = true; TORNA_N = null; if (typeof PRESENCIA !== 'undefined') PRESENCIA.posa('tria', null); } }
        addEventListener('pointerdown', paraEntrada);
        addEventListener('keydown', e => { if (e.key === 'Escape') paraEntrada(); });
        function entraAlProjecte() {
            entrant = true; kEntra = actiu; tEntra = performance.now();
            if (typeof PRESENCIA !== 'undefined') PRESENCIA.posa('tria', PROJECTES[kEntra].ico);
            if (!history.state || !history.state.entrant) history.pushState({ entrant: true }, '');
            { const pr = PROJECTES[kEntra], arrel = pr.pagina.replace(/[^/]*$/, ''), id = pr.ico.replace('project-', '');
              CARREGA.prepara('p' + kEntra, [pr.pagina, arrel + `img/web/project-${id}_p2.webp`, ...(pr.imgs || [])]); }
            icona = new Map(vistos.map(([x, y, ch, mida, al, n]) => [n, { x, y, ch, mida, al }])); ob = 0;
            if (tornant) { tornant = false; TORNA_N = null; tEntra = performance.now() - entraK * T_ACOSTA * 1000; }
        }
        addEventListener('popstate', () => { if (entrant && !navegat) { entrant = false; tornant = true; tallaTorna = true; TORNA_N = null; if (typeof PRESENCIA !== 'undefined') PRESENCIA.posa('tria', null); actiu = demana = -1; } });
        function acabaEntrar() {
            if (navegat) return; navegat = true;
            const id = PROJECTES[kEntra].ico.replace('project-', '');
            try { sessionStorage.setItem('relleu-B', JSON.stringify({ id, t: Date.now(), W, H, signes: vistos.slice(),
                vZoom: (zoomFinal - 1) / (zoomFinal * T_ACOSTA * 0.7), centre: [colXFinal, H / 2] })); } catch (e) {}
            location.replace(`${adreça(kEntra)}?llavor=${NUCLI.LLAVOR}`);
        }
        let sortints = [], torna = [], obAbans = 0, fugida = 0;
        const fora = [], T_FORA = 1.6;
        let mapaHits = [], cursorMapa = false, mxM = -1e9, myM = -1e9, mapaDes = 0;
        const posMapa = new Map();
        const construCanal = new Map();
        const necessari = [];
        const laDarrera = l => l.reduce((a, f) => !a || f.des > a.des || (f.des === a.des && f.id > a.id) ? f : a, null);
        const finestraDe = k => typeof PRESENCIA === 'undefined' || !PROJECTES[k] ? null : laDarrera(PRESENCIA.finestres().filter(f => f.vista === PROJECTES[k].ico && f.extra && f.extra.mapa));
        const adreça = k => PROJECTES[k].pagina;
        const ENLLAÇ_D = ÉS_HOME ? null : (() => { const a = document.createElement('a');
            a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; a.draggable = false;
            a.style.cssText = 'position:fixed;left:0;top:0;width:55px;height:55px;margin:-27px 0 0 -27px;z-index:1;display:none;cursor:inherit;-webkit-user-drag:none;-webkit-touch-callout:none';
            for (const t of ['click', 'auxclick', 'dragstart']) a.addEventListener(t, e => e.preventDefault());
            document.body.appendChild(a); return a; })();
        let kEnllaç = -1;
        function posaEnllaç(k) {
            if (!ENLLAÇ_D) return;
            if (k !== kEnllaç) { kEnllaç = k; ENLLAÇ_D.style.display = k >= 0 ? 'block' : 'none';
                if (k >= 0) ENLLAÇ_D.href = new URL(adreça(k), document.baseURI).href + '?llavor=' + NUCLI.LLAVOR; }
            if (k >= 0) ENLLAÇ_D.style.transform = `translate(${mx}px,${my}px)`;
        }
        function destíFora() {
            if (typeof PRESENCIA === 'undefined') return null;
            const jo = PRESENCIA.marc(), tots = PRESENCIA.finestres(), vistes = [jo, ...tots.filter(f => f.visible).map(f => f.marc)].filter(Boolean);
            const darrere = f => !f.visible && f.marc && vistes.some(v => Math.abs(v.x - f.marc.x) < 2 && Math.abs(v.w - f.marc.w) < 2 && Math.abs(v.h - f.marc.h) < 2);
            const projecte = laDarrera(tots.filter(f => /^project-/.test(f.vista) && f.extra && f.extra.mapa && !darrere(f)));
            return projecte ? laDarrera(tots.filter(f => f.vista === 'projectes' && f.visible)) || projecte : null;
        }
        function obreAllà(k) {
            const allà = destíFora(); if (!allà) return false;
            if (finestraDe(k)) return false;
            PRESENCIA.posa('obre', { id: allà.id, k, url: new URL(adreça(k), document.baseURI).href + '?llavor=' + NUCLI.LLAVOR, t: Date.now() }); return true;
        }
        function entraAquí(k) {
            if (!AMB_PÀGINA.has(PROJECTES[k].ico)) { location.href = PROJECTES[k].pagina; return; }
            if (actiu !== k) actiu = demana = k;
            entraAlProjecte();
        }
        if (typeof PRESENCIA !== 'undefined') { let tObre = Date.now();
            setInterval(() => { for (const f of PRESENCIA.finestres()) { const x = f.extra && f.extra.obre;
                if (x && x.id === PRESENCIA.id && x.t > tObre) { tObre = x.t; if (!entrant) entraAquí(x.k); } } }, 150); }
        let opcions = [];
        const opcióSota = (x, y) => { for (const o of opcions) if (y > o.y0 && y < o.y1 && x > o.x0 && x < o.x1) return o; return null; };
        const mapaA = [];
        const emissors = new Map(); let pecesFora = [];
        try { new BroadcastChannel('nissu-peces').onmessage = e => { emissors.set(e.data.id, { l: e.data.l, t: performance.now() }); }; } catch (e_) {}
        const imgsFora = new Map(); let rectsFora = [], rectsNav = [];
        function pintaPecesFora() {
            rectsFora = []; const jo = typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null; if (!jo) return;
            const ara_ = performance.now(); pecesFora = []; for (const [id, e_] of emissors) { if (ara_ - e_.t > 600 && !e_.l.length || ara_ - e_.t > 2000) emissors.delete(id); else pecesFora.push(...e_.l); }
            for (const p of pecesFora) {
                let im = imgsFora.get(p.src); if (!im) { im = new Image(); im.src = p.src; imgsFora.set(p.src, im); }
                const x = p.x - jo.x, y = p.y - jo.y; if (x + p.w < 0 || x > W || y + p.h < 0 || y > H || !im.complete || !im.naturalWidth) continue;
                ctx.globalAlpha = p.a; ctx.drawImage(im, p.m[0] * im.naturalWidth, p.m[1] * im.naturalHeight, p.m[2] * im.naturalWidth, p.m[3] * im.naturalHeight, x, y, p.w, p.h);
                rectsFora.push([x, y, x + p.w, y + p.h]);
            }
            ctx.globalAlpha = 1;
        }
        const sobreFoto = (x, y) => { for (const r of rectsFora) if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) return true; return false; };
        const FITXA_D = ÉS_HOME ? null : (() => { const d = document.createElement('div');
            d.style.cssText = `position:fixed;max-width:46ch;color:#fff;font:${COS}px/1.55 ${FONT};pointer-events:none;z-index:2`;
            d.innerHTML = '<p style="margin:0"></p>';
            document.body.appendChild(d); return d; })();
        let fitxaDe = null;
        const lletres = (el, t) => { el.textContent = ''; for (const ch of t) { const s_ = document.createElement('span'); s_.textContent = ch;
            s_.style.cssText = `opacity:0;transition:opacity .25s ${(Math.random() * 0.7).toFixed(2)}s`; el.appendChild(s_); } };
        function posaFitxa(f) {
            if (!FITXA_D) return;
            const id = f ? f.id : null;
            if (f) { const xt = vora(LAT, 40); FITXA_D.style.bottom = (innerHeight - peuDalt() + NUCLI.FIBS[5]) + 'px';
                if (LAT > 0) { FITXA_D.style.left = ''; FITXA_D.style.right = (innerWidth - xt) + 'px'; FITXA_D.style.textAlign = 'left'; }
                else { FITXA_D.style.right = ''; FITXA_D.style.left = xt + 'px'; FITXA_D.style.textAlign = 'left'; } }
            if (id === fitxaDe) return; fitxaDe = id;
            if (typeof PRESENCIA !== 'undefined') PRESENCIA.posa('fitxaAquí', f ? { id: f.id, ico: f.vista, t: Date.now() } : null);
            if (f) { const x = f.extra.fitxa; lletres(FITXA_D.querySelector('p'), x.text || '');
                requestAnimationFrame(() => requestAnimationFrame(() => FITXA_D.querySelectorAll('span').forEach(s_ => { s_.style.opacity = '1'; }))); }
            else FITXA_D.querySelectorAll('span').forEach(s_ => { s_.style.transitionDelay = (Math.random() * 0.3).toFixed(2) + 's'; s_.style.opacity = '0'; });
        }
        const ESPURNA = ['·', '+', '×', '*', '+', '·', '*', '×'], esp = { ch: '*', prop: 0, destell: null, propDestell: 1.5 + Math.random() * 1.5 };
        const partFitxa = t => { const MAX = 46; if (t.length <= MAX) return [t];
            const ms = t.split(' '), ls = []; let l = '';
            for (let i_ = 0; i_ < ms.length; i_++) { const m = ms[i_], amb = l ? l + ' ' + m : m;
                if (amb.length > MAX && l && m !== '·') { ls.push(l); l = m; } else l = amb; }
            if (l) ls.push(l); return ls; };
        function pintaDistinció(pr, xS, xQ, a, UI_DALT) {
            const t = performance.now() / 1000; let ch = esp.ch, esc = 1, gir = 0, brilla = 0;
            if (esp.destell === null && t > esp.propDestell) esp.destell = t;
            if (esp.destell !== null) { const k = (t - esp.destell) / 0.9;
                if (k >= 1) { esp.destell = null; esp.propDestell = t + 6 + Math.random() * 12; }
                else { const puja = Math.sin(Math.PI * Math.min(1, k * 1.4)); ch = k < 0.15 ? '+' : k < 0.75 ? '✳' : '*'; esc = 1 + 1.3 * puja; gir = k * Math.PI / 2; brilla = 6 * puja; } }
            else if (t > esp.prop) { esp.ch = ch = ESPURNA[Math.floor(Math.random() * ESPURNA.length)]; esp.prop = t + 0.18 + Math.random() * (Math.random() < 0.2 ? 2.4 : 0.6); }
            const yS = UI_DALT - TITOL * 0.32, sobre = Math.hypot(mxM - xS, myM - yS) < 14;
            esp.sobre = (esp.sobre || 0) + ((sobre ? 1 : 0) - (esp.sobre || 0)) * 0.25;
            ctx.save();
            if (esp.sobre > 0.01) { ctx.font = COS + 'px ' + FONT; ctx.fillStyle = '#fff'; ctx.globalAlpha = a * 0.85 * esp.sobre; ctx.textBaseline = 'middle';
                if (xQ === null) { ctx.textAlign = 'left'; ctx.fillText(pr.distinció, xS + COS / 2 + NUCLI.FIBS[3], yS); }
                else { ctx.textAlign = 'right'; ctx.fillText(pr.distinció, xQ, yS); } }
            ctx.translate(xS, yS); ctx.rotate(gir); ctx.scale(esc, esc); ctx.font = COS + 'px ' + FONT;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = a; ctx.fillStyle = '#ffd21f';
            if (brilla > 0.05) { ctx.shadowColor = '#ffd21f'; ctx.shadowBlur = brilla; }
            ctx.fillText(ch, 0, 0); ctx.restore();
        }
        function pintaMapa() {
            mapaHits = [];
            for (let k = 0; k < PROJECTES.length; k++) {
                const f = finestraDe(k); if (!f) { necessari[k] = null; continue; }
                const M = f.extra.mapa;
                if (!necessari[k] || necessari[k].clau !== M.clau) { necessari[k] = new Set([...M.camí, ...M.par.map(p => p.n)]); necessari[k].clau = M.clau; }
                ctx.save(); ctx.globalAlpha = 0.75; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath(); let d = false;
                const pc_ = construCanal.has(f.id) ? construCanal.get(f.id) : 1, prog_ = pc_ < 1 ? Math.min(pc_, mapaA[k] || 0 ? 1 : 0) : (mapaA[k] || 0);
                const fins = Math.floor(prog_ * M.camí.length);
                if (!M.índex) { M.índex = new Map(); M.camí.forEach((n, i_) => { if (!M.índex.has(n)) M.índex.set(n, i_); }); }
                for (let i_ = 0; i_ < fins; i_++) { const p = posMapa.get(k + ':' + M.camí[i_]); if (!p) continue; if (d) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); d = true; } }
                ctx.stroke(); ctx.restore();
                const aquí = f.extra.aqui === undefined ? -1 : f.extra.aqui;
                ctx.font = COS + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
                for (const q of M.par) { const p = posMapa.get(k + ':' + q.n); if (!p) continue;
                    const és = q.b === aquí, sobre = Math.hypot(mxM - p[0], myM - p[1]) < 16, t = String(q.b + 1);
                    const ix_ = M.índex.has(q.n) ? M.índex.get(q.n) : 0, am = suau(mapaA[k] || 0) * (ix_ < fins || prog_ >= 1 ? 1 : 0);
                    if (am < 0.01) continue;
                    ctx.fillStyle = BLAU; ctx.globalAlpha = am; ctx.fillRect(p[0] - 11, p[1] - 9, 22, 18); ctx.fillStyle = '#fff';
                    ctx.globalAlpha = (és || sobre ? 1 : 0.7) * am; ctx.fillText(és ? '[' + t + ']' : t, p[0], p[1]);
                    mapaHits.push({ k, b: q.b, x: p[0], y: p[1] }); }
                ctx.globalAlpha = 1;
                if (window.MESURA && MESURA.tall) MESURA.tall({ mapaPar: mapaHits.length, mapaAqui: aquí, mapaA: mapaA[k] || 0, pecesFora: pecesFora.length, pecesAqui: rectsFora.length, emissors: emissors.size });
            }
            const sobre = mapaHits.some(h => Math.hypot(mxM - h.x, myM - h.y) < 16); if (sobre !== cursorMapa) { cursorMapa = sobre; document.body.style.cursor = sobre ? 'pointer' : ''; }
        }
        addEventListener('pointermove', e => { mxM = e.clientX; myM = e.clientY; }, { passive: true });
        function vesAlMapa(h) { const f = finestraDe(h.k); if (f) PRESENCIA.posa('vesA', { id: f.id, ico: PROJECTES[h.k].ico, b: h.b, t: Date.now() }); }
        addEventListener('pointerdown', e => { if (e.button !== 0) return; const h = mapaHits.find(h_ => Math.hypot(e.clientX - h_.x, e.clientY - h_.y) < 16); if (!h) return; e.stopPropagation(); e.preventDefault(); vesAlMapa(h); }, true);
        addEventListener('click', e => { if (mapaHits.some(h_ => Math.hypot(e.clientX - h_.x, e.clientY - h_.y) < 16)) { e.stopPropagation(); e.preventDefault(); } }, true);
        function ésFora(k) {
            if (typeof PRESENCIA === 'undefined' || !PROJECTES[k]) return false;
            if (PRESENCIA.oberts().get(PROJECTES[k].ico)) return false;
            if (PRESENCIA.vista !== 'projectes' || entrant) return false;
            const jo = { jo: true, marc: PRESENCIA.marc(), des: PRESENCIA.des }, totes = [jo, ...PRESENCIA.finestres().filter(f => f.vista === 'projectes')];
            return totes.some(f => !f.jo && f.extra && f.extra.tria);
        }
        let navAra = '1:0', elsNavC = null;
        let midaSignes = 0, tSignes = 0;
        const midaRef = () => espL && espL.compartit ? Math.min(espL.w, espL.hMin) : Math.min(W, H);
        let espS = null, espL = null, espT = null, tCursor = 0, cursorDit = -2, tDit = 0;
        addEventListener('pointermove', () => { tCursor = Date.now(); });
        function espai() {
            const jo = typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null, ox = jo && jo.fiable ? jo.x : 0, oy = jo && jo.fiable ? jo.y : 0;
            let A = { x: ox, y: oy, w: W, h: H, hMin: H }, compartit = false, finestres = null, idx = 0, n = 1;
            if (jo && PRESENCIA.vista === 'projectes' && !entrant) {
                const altres = PRESENCIA.finestres().filter(f => f.vista === 'projectes' && f.visible && f.marc && f.marc.fiable && !(f.extra && f.extra.tria));
                if (jo.fiable && altres.length) {
                    const totes = [{ ...jo, id: PRESENCIA.id }, ...altres.map(f => ({ ...f.marc, id: f.id }))].sort((a, b) => a.x - b.x);
                    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
                    for (const f of totes) { x0 = Math.min(x0, f.x); y0 = Math.min(y0, f.y); x1 = Math.max(x1, f.x + f.w); y1 = Math.max(y1, f.y + f.h); }
                    A = { x: x0, y: y0, w: x1 - x0, h: y1 - y0, hMin: Math.min(...totes.map(f => f.h)) };
                    compartit = true; finestres = totes; idx = totes.findIndex(f => f.id === PRESENCIA.id); n = totes.length;
                }
            }
            const ara_ = performance.now(), k = espS && compartit && !(typeof PRESENCIA !== 'undefined' && PRESENCIA.estima) ? 1 - Math.exp(-Math.min(0.1, (ara_ - espS.t) / 1000) * 14) : 1;
            if (!espS) espS = { ...A, t: ara_ };
            for (const c of ['x', 'y', 'w', 'h', 'hMin']) espS[c] += (A[c] - espS[c]) * k;
            espS.t = ara_;
            const L = { x: espS.x - ox, y: espS.y - oy, w: espS.w, h: espS.h, hMin: espS.hMin, compartit, llista: true,
                        finestres: finestres && finestres.map(f => ({ x: f.x - ox, y: f.y - oy, w: f.w, h: f.h })) };
            espT = { x: A.x - ox, y: A.y - oy, w: A.w, h: A.h, compartit, finestres: finestres && finestres.map(f => ({ id: f.id, x: f.x - ox, y: f.y - oy, w: f.w, h: f.h })) };
            espL = L;
            const mr = midaRef();
            if (midaSignes && Math.abs(mr - midaSignes) / midaSignes > 0.03 && ara_ - tSignes > 150) { tSignes = ara_; midaSignes = mr; assignaSignes(); }
            if (!midaSignes) midaSignes = mr;
            return L;
        }
        let menuProp = 0;
        let volSurt = false;
        const T_FUGIDA = 0.85;
        const T_DES = 1.05, T_TORNA = 0.75;
        const T_OBRE = 3.60, T_SURT = 2.10, T_RELLEU = 0.70;
        let RREF = 1;
        let mx = -1e9, my = -1e9, azim = (RELLEU && RELLEU.azim) || 0, tPrev = performance.now();
        let layout = 0, ABAST = 2;
        let sessio = 0, fotoPos = [], radiReal = [];
        let LAT = 1;
        const ESQUELET = new URLSearchParams(location.search).get('esquelet') !== '0';
        const ESQ = (() => { const S = 0.30, FI = 0.95, D_MÍN = 0.30, O_MÀX = 0.14;
            return M => { const O = M > 1 ? Math.min(O_MÀX, (FI - S - D_MÍN) / (M - 1)) : 0; return { S, O, D: FI - S - (M - 1) * O }; }; })();
        const T_NEIX = ÉS_HOME ? 1.30 : 2.10;
        let naix = 1, muntaPendent = false;
        let colXAra = 0;
        let tMou = performance.now(), haMogut = false, demanaMeu = true;
        const XN = window.XatuNav && window.XatuNav.arrenca({
            estat: () => ({
                actiu, demana, naix,
                obert: layout > 0.02 || demana >= 0,
                disfressa: (actiu >= 0 && PROJECTES[actiu]) ? PROJECTES[actiu].obj : null,
                mirarX: colXAra,
                tanca: LLEI.tanca
            })
        });
        function actua(anim) { if (XN) XN.actua(anim); }
        let tEstira = -1e9;
        const ESTIRA = new Map();
        let tEstiraAnt = 0;
        function estirat(fig, p, x, y, ara) {
            const clau = fig * 100000 + p.n, dt = Math.min(0.05, (ara - tEstiraAnt) / 1000);
            let m = ESTIRA.get(clau);
            if (!m) { ESTIRA.set(clau, m = { x: p._x ?? x, y: p._y ?? y, vx: 0, vy: 0 }); }
            const k = 26 + (p.n % 7) * 5;
            m.vx += ((x - m.x) * k - m.vx * 8.5) * dt; m.vy += ((y - m.y) * k - m.vy * 8.5) * dt;
            m.x += m.vx * dt; m.y += m.vy * dt;
            return m;
        }
        let cvW = 0, cvH = 0, DPR_C = 1;
        function mesura() {
            cv = document.getElementById('escena');
            W = innerWidth; H = innerHeight;
            const dpr = Math.min(devicePixelRatio || 1, 2);
            if (W > cvW || H > cvH || dpr !== DPR_C || !ctx) {
                DPR_C = dpr; cvW = Math.max(W, screen.width || 0); cvH = Math.max(H, screen.height || 0);
                cv.width = Math.round(cvW * dpr); cv.height = Math.round(cvH * dpr);
                cv.style.width = cvW + 'px'; cv.style.height = cvH + 'px';
                ctx = cv.getContext('2d');
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
        }
        function assignaSignes() {
            const UNI1 = midaRef() * ESCENA / Math.max(0.5, ABAST);
            const RSIGNE = MIDA_OBJ * midaRef() / Math.max(1e-6, UNI1 / 0.62);
            PROJECTES.forEach((pr, i) => {
                if (!punts[i]) return;
                const ico = ICONES[pr.ico];
                assigna(punts[i],
                        (ico && ico.cel.length) ? signeIcona(punts[i].length, ico)
                                                : SIGNES[pr.obj](punts[i].length),
                        RSIGNE);
                const forts = [];
                for (let j = 0; j < punts[i].length; j++)
                    if (punts[i][j].ch === '@' && !punts[i][j].lliga) forts.push(j);
                const K = Math.min(5, Math.max(3, (pr.fotos || []).length));
                for (let j = 0; j < K && forts.length; j++) {
                    const idx = forts[Math.floor(forts.length * (j + 0.5) / K)];
                    punts[i][idx].ancIdx = j;
                }
            });
            if (ENTRADA) { buscaParastiquia(); sembraEntrada(); }
        }
        function munta(nou) {
            mesura();
            if (nou || !LLEI.theta) sorteigLlei();
            const F = fesFamilia(PROJECTES.length);
            punts = F.cossos; llocs = F.llocs; radis = F.radis; obre = [];
            torna = punts.map(() => 1);
            RREF = 0;
            for (const r of radis) RREF = Math.max(RREF, r);
            RREF = Math.max(RREF * 0.72, 0.2);
            for (let i = 0; i < PROJECTES.length; i++) obre.push(0);
            assignaSignes();
            if (nou) LAT = NUCLI.LLAVOR % 2 ? -1 : 1;
            ABAST = 0;
            for (let k = 0; k < llocs.length; k++)
                ABAST = Math.max(ABAST, Math.abs(llocs[k].z) + radis[k] * 1.15);
            const cua = [];
            for (let k = 0; k < punts.length; k++) {
                for (const p of punts[k]) {
                    p.kBloc = k;
                    const zc = Math.min(1, Math.abs(llocs[k].z + p.az) / Math.max(1e-6, ABAST));
                    const cap = 1 - zc;
                    p.brut = p.trama ? 0.26 * cap : 0.30 + 0.70 * cap;
                    cua.push(p);
                }
            }
            cua.sort((a, b) => a.brut - b.brut);
            const nCua = Math.max(1, cua.length - 1);
            const dinsBloc = new Map();
            { const cK = punts.map(P_ => P_.length), vist = punts.map(() => 0);
              for (const p of cua) dinsBloc.set(p, vist[p.kBloc]++ / Math.max(1, cK[p.kBloc] - 1)); }
            for (let i = 0; i < cua.length; i++) {
                const p = cua[i];
                const ordre = i / nCua;
                p.tn = 0.70 * ordre;
                p.dn = 0.20 + 0.10 * (p.brac || 0);
                { const M_ = punts.length;
                  p.tn = 0.76 * (p.kBloc + 0.55 * dinsBloc.get(p)) / M_;
                  p.dn = 0.12 + 0.06 * (p.brac || 0); }
                p.saltN = 3 + Math.round(11 * (p.brac || 0));
            }
            if (ESQUELET) {
                const M_ = punts.length, { S, O, D } = ESQ(M_);
                let n0 = Infinity, n1 = -Infinity;
                for (const P_ of punts) for (const p of P_) if (p.lliga) { if (p.n < n0) n0 = p.n; if (p.n > n1) n1 = p.n; }
                const sp = Math.max(1, n1 - n0);
                for (let k = 0; k < M_; k++) {
                    const P_ = punts[k], L = P_.filter(p => p.lliga);
                    const ossos = L.length ? L : punts.flatMap(Q => Q.filter(p => p.lliga));
                    for (const p of P_) {
                        p.ori = null;
                        if (p.lliga) { p.tn = DE_CASA && !ÉS_HOME ? 0 : S * 0.85 * (p.n - n0) / sp; p.dn = 0.10; continue; }
                        p.tn = S + O * k + D * 0.55 * dinsBloc.get(p);
                        p.dn = Math.min(D * 0.45, 0.12 + 0.06 * (p.brac || 0));
                        let mill = null, dM = Infinity;
                        for (const q of ossos) { const dz = q.az + llocs[q.kBloc].z - llocs[k].z - p.az, dx = q.ax - p.ax, dy = q.ay - p.ay, d2 = dx * dx + dy * dy + dz * dz;
                            if (d2 < dM) { dM = d2; mill = q; } }
                        if (mill) p.ori = { r: Math.hypot(mill.ax, mill.ay), a: Math.atan2(mill.ay, mill.ax), z: mill.az + llocs[mill.kBloc].z - llocs[k].z };
                    }
                }
            }
            if (typeof sembraEntrada === 'function') { buscaParastiquia(); sembraEntrada(); }
        }
        function vora(costat, marge) {
            const E = espL && espL.compartit ? espL : { x: 0, w: W };
            return costat > 0 ? E.x + E.w - marge : E.x + marge;
        }
        let puntaY = null, tPunta = 0, llY = null, llPrev = null;
        const aparició = [];
        const nomQueEs = k => { const ap = aparició[k] ?? 1, nom = PROJECTES[k].nom; if (ap >= 0.999) return nom;
            const fins = Math.min(1, ap * 1.15) * nom.length; let r = '';
            for (let i = 0; i < nom.length; i++) r += raig(i, 71 + 5 * k) * nom.length < fins ? nom[i] : ' ';
            return r; };
        addEventListener('resize', () => { puntaY = null; });
        const navSobre = costat => { let r = null; for (const a of document.querySelectorAll('.main-header a')) { const q = a.getBoundingClientRect(); if (!q.height) continue;
            if (!r || (costat > 0 ? q.right > r.right : q.left < r.left)) r = q; } return r ? r.bottom : 108; };
        const marcaBaix = () => { const a = document.querySelector('.main-header a'), r = a && a.getBoundingClientRect(); return r && r.height ? r.bottom : 108; };
        function zonaSurt(px, py) {
            if (SENSE_CREU) return false;
            if (actiu < 0) return false;
            const x = vora(-LAT, 40);
            return Math.hypot(px - x, py - H * 0.13) < 26;
        }
        const MARGE = 0.11;
        const TALL_CAMP = 0.40;
        const PROF_SIGNE_REF = 1;
        let fotosClau = '', nColoca = 0, tFotosMestra = 0, fotosCanviades = false;
        function fotosMestra() {
            if (typeof PRESENCIA === 'undefined' || !espT || !espT.compartit || actiu < 0) return null;
            let m = null;
            for (const f of PRESENCIA.finestres()) { const L = f.extra && f.extra.fotos;
                if (!L || L.p !== actiu || L.dia !== NUCLI.LLAVOR || f.vista !== 'projectes' || !f.visible || !f.marc || !f.marc.fiable || f.extra.tria) continue;
                if (!(f.des < PRESENCIA.des || (f.des === PRESENCIA.des && f.id < PRESENCIA.id))) continue;
                if (!m || f.des < m.des) m = f; }
            return m && m.extra.fotos;
        }
        function publicaFotos() {
            if (typeof PRESENCIA === 'undefined') return;
            PRESENCIA.posa('fotos', actiu >= 0 && fotoPos.length ? { p: actiu, dia: NUCLI.LLAVOR, clau: fotosClau,
                f: fotoPos.map(F => ({ ruta: F.im.ruta, anc: F.anc, prof: F.prof, ...F.casa })) } : null);
        }
        function adoptaFotos(L) {
            const pr = PROJECTES[actiu], P = espT; if (!pr || !P) return false;
            const nou = [];
            for (const x of L.f) {
                const im = (pr.fotos || []).find(o => o.ruta === x.ruta && o.ok && o.naturalWidth); if (!im) continue;
                const f = P.finestres && P.finestres.find(q => q.id === x.fid);
                nou.push({ im, x: f ? f.x - P.x + x.fu * f.w : x.u * P.w, y: f ? f.y - P.y + x.fv * f.h : x.v * P.h, w: 1, h: 1, velX: 0, velY: 0, anc: x.anc,
                           ràtio: im.naturalHeight / im.naturalWidth, casa: { u: x.u, v: x.v, s: x.s, k: x.k, fid: x.fid, fu: x.fu, fv: x.fv }, vis: 1, prof: x.prof });
            }
            if (!nou.length) return false;
            fotoPos = nou; fotosClau = L.clau; publicaFotos(); return true;
        }
        function colocaFotos() {
            fotoPos = [];
            const pr = PROJECTES[actiu]; if (!pr) return;
            const bones = (pr.fotos || []).filter(im => im.ok && im.naturalWidth);
            if (!bones.length) return;
            const M_ = fotosMestra(); if (M_ && adoptaFotos(M_)) return;
            fotosClau = (typeof PRESENCIA !== 'undefined' ? PRESENCIA.id : '') + ':' + (++nColoca);
            const P = espT && espT.compartit ? espT : { x: 0, y: 0, w: W, h: H };
            const G = geoFotos(P.w, P.h), M = G.M;
            const ancX = P.x + G.ancX, ancY = P.y + G.ancY, x0 = P.x + G.x0, y0 = P.y + G.y0, ample = G.ample, alt = G.alt;
            let g = sessio * 977 + 13;
            const NB = Math.min(5, bones.length);
            const imsV = [...Array(NB).keys()].map(j => bones[(sessio * NB + j) % bones.length]);
            const ssV = imsV.map((im, j) => 0.20 + w1(g + j * 7) * 0.13), rsV = imsV.map(im => im.naturalHeight / im.naturalWidth);
            const wsV = midesFotos(G, ssV, rsV);
            const NLL = quantesHiCaben(G, wsV.map((w, j) => w * w * rsV[j]));
            const posades = [];
            const xocaTitol = (x, y, w, h) => x + w / 2 > P.x + G.tit.x0 && x - w / 2 < P.x + G.tit.x1 && y - h / 2 < P.y + G.tit.y1;
            const xocaObjecte = (x, y, w, h) => {
                const cx = Math.max(x - w / 2, Math.min(ancX, x + w / 2));
                const cy = Math.max(y - h / 2, Math.min(ancY, y + h / 2));
                return Math.hypot(ancX - cx, ancY - cy) < G.rAnc;
            };
            const xocaJuntura = (x, y, w, h) => !!(P.finestres && !P.finestres.some(f =>
                x - w / 2 >= f.x + MJ && x + w / 2 <= f.x + f.w - MJ && y - h / 2 >= f.y + MJ && y + h / 2 <= f.y + f.h - MJ));
            const xocaAltres = (x, y, w, h) => posades.some(r =>
                Math.abs(r.x - x) < (r.w + w) / 2 + G.sep &&
                Math.abs(r.y - y) < (r.h + h) / 2 + G.sep);
            for (let j = 0; j < NLL; j++) {
                const im = imsV[j];
                let w = wsV[j];
                let posat = false;
                for (let ronda = 0; ronda < 4 && !posat; ronda++, w *= 0.80) {
                    const h = w * (im.naturalHeight / im.naturalWidth);
                    if (h > alt || w > ample) continue;
                    for (let i = 0; i < 160; i++) {
                        const x = x0 + w / 2 + w2(g++) * (ample - w);
                        const y = y0 + h / 2 + w3(g++) * (alt - h);
                        if (xocaObjecte(x, y, w, h) || xocaAltres(x, y, w, h) || xocaJuntura(x, y, w, h) || xocaTitol(x, y, w, h)) continue;
                        posades.push({ x, y, w, h });
                        const fC = P.finestres && P.finestres.find(f => x >= f.x && x <= f.x + f.w);
                        fotoPos.push({ im, x: x - P.x, y: y - P.y, w, h, velX: 0, velY: 0, anc: j, ràtio: im.naturalHeight / im.naturalWidth,
                                       casa: { u: (x - P.x) / P.w, v: (y - P.y) / P.h, s: ssV[j], k: w / wsV[j],
                                               fid: fC && fC.id, fu: fC ? (x - fC.x) / fC.w : 0, fv: fC ? (y - fC.y) / fC.h : 0 }, vis: 1,
                                       prof: PROF_SIGNE_REF * (0.80 + w1(j * 3 + sessio) * 0.62) });
                        posat = true; break;
                    }
                }
            }
            publicaFotos();
        }
        function geoFotos(a, b) {
            const M = Math.min(a, b);
            const pr = PROJECTES[actiu], pad = M * 0.02;
            let ampT = 0; if (pr && ctx) { const f = ctx.font; ctx.font = TITOL + 'px ' + FONT; ampT = ctx.measureText(pr.nom).width; ctx.font = f; }
            const tit = { x0: (LAT > 0 ? a - 40 - ampT : 40) - pad, x1: (LAT > 0 ? a - 40 : 40 + ampT) + pad, y0: 0, y1: 112 + 28 + pad };
            const rAnc = radiReal[actiu] ? radiReal[actiu] * M : MIDA_OBJ * M * 0.78 * 1.2;
            const Y0 = Math.max(b * 0.05, 96);
            return { M, rAnc, ancX: a / 2 + LAT * a * 0.21, ancY: b * 0.47, sep: M * 0.012,
                     x0: LAT > 0 ? a * TALL_CAMP : a * 0.03, ample: a * (1 - TALL_CAMP - 0.03), y0: Y0, alt: (LLISTA_BAIX ? Math.min(b * 0.95, b - (innerHeight - peuDalt()) - NUCLI.FIBS[4]) : b * 0.95) - Y0, tit };
        }
        function lliureFotos(G) {
            const xT = Math.max(0, Math.min(G.x0 + G.ample, G.tit.x1) - Math.max(G.x0, G.tit.x0)) * Math.max(0, Math.min(G.y0 + G.alt, G.tit.y1) - G.y0);
            return G.ample * G.alt - Math.PI * G.rAnc * G.rAnc - xT;
        }
        const MJ = 12;
        function lliureRegio(G, r) {
            let fig = 0; const fx0 = Math.max(r.x0, G.ancX - G.rAnc), fx1 = Math.min(r.x1, G.ancX + G.rAnc), dx = (fx1 - fx0) / 24;
            if (fx1 > fx0) for (let i = 0; i < 24; i++) { const x = fx0 + (i + 0.5) * dx, hh = Math.sqrt(Math.max(0, G.rAnc * G.rAnc - (x - G.ancX) ** 2));
                fig += Math.max(0, Math.min(r.y1, G.ancY + hh) - Math.max(r.y0, G.ancY - hh)) * dx; }
            const tit = Math.max(0, Math.min(r.x1, G.tit.x1) - Math.max(r.x0, G.tit.x0)) * Math.max(0, Math.min(r.y1, G.tit.y1) - Math.max(r.y0, G.tit.y0));
            return (r.x1 - r.x0) * (r.y1 - r.y0) - fig - tit;
        }
        function midesFotos(G, ss, ràtios) {
            const suma = ss.reduce((t, s, j) => t + s * s * ràtios[j], 0) || 1, K = Math.sqrt(0.32 * Math.max(0, lliureFotos(G)) / suma);
            return ss.map((s, j) => Math.max(G.M * 0.16, Math.min(s * K, G.ample * 0.5, G.alt * 0.5 / ràtios[j])));
        }
        function quantesHiCaben(G, arees) {
            const lliure = lliureFotos(G);
            let n = 0, suma = 0;
            for (const a of arees) { suma += a; if (n && suma > 0.42 * lliure) break; n++; }
            return n;
        }
        function mouFotos(dt, a, b, fins) {
            if (!fotoPos.length) return;
            const G = geoFotos(a, b), camp = { x0: G.x0, x1: G.x0 + G.ample, y0: G.y0, y1: G.y0 + G.alt };
            const dins = (F, r) => { F.x = Math.max(r.x0 + F.w / 2, Math.min(r.x1 - F.w / 2, F.x)); F.y = Math.max(r.y0 + F.h / 2, Math.min(r.y1 - F.h / 2, F.y)); };
            for (const F of fotoPos) {
                let f = fins && fins.find(q => q.id === F.casa.fid);
                if (fins && !f) { let md = Infinity; const tx = F.casa.u * a, ty = F.casa.v * b;
                    for (const q of fins) { const d = Math.hypot(Math.max(q.x - tx, 0, tx - q.x - q.w), Math.max(q.y - ty, 0, ty - q.y - q.h)); if (d < md) { md = d; f = q; } }
                    Object.assign(F.casa, { fid: f.id, fu: (tx - f.x) / f.w, fv: (ty - f.y) / f.h }); fotosCanviades = true; }
                F.fin = f || null;
                if (f && F.finAnt && F.finAnt.id === f.id) { F.x += f.x - F.finAnt.x; F.y += f.y - F.finAnt.y; }
                F.finAnt = f ? { id: f.id, x: f.x, y: f.y } : null;
                F.reg = f ? { x0: Math.max(camp.x0, f.x + MJ), x1: Math.max(Math.max(camp.x0, f.x + MJ), Math.min(camp.x1, f.x + f.w - MJ)),
                              y0: Math.max(camp.y0, f.y + MJ), y1: Math.max(Math.max(camp.y0, f.y + MJ), Math.min(camp.y1, f.y + f.h - MJ)) } : camp;
            }
            const ws = midesFotos(G, fotoPos.map(F => F.casa.s), fotoPos.map(F => F.ràtio));
            fotoPos.forEach((F, j) => { F.w = Math.min(ws[j] * F.casa.k, F.reg.x1 - F.reg.x0, (F.reg.y1 - F.reg.y0) / F.ràtio); F.h = F.w * F.ràtio; });
            const grups = new Map();
            for (const F of fotoPos) { const k = F.fin ? F.fin.id : ''; if (!grups.has(k)) grups.set(k, []); grups.get(k).push(F); }
            for (const [k, Fs] of grups) {
                const lliure = k ? lliureRegio(G, Fs[0].reg) : lliureFotos(G);
                let suma = 0, ple = false;
                Fs.forEach((F, j) => { suma += F.w * F.h; if (j && suma > 0.42 * lliure) ple = true; F.hiCap = !ple && (!F.fin || F.w > G.M * 0.08); });
            }
            fotoPos.forEach(F => { F.vis += ((F.hiCap ? 1 : 0) - F.vis) * Math.min(1, dt * 4); });
            const vives = fotoPos.filter(F => F.hiCap);
            for (let sp = 0; sp < 2; sp++) {
                const h = dt / 2;
                for (const F of fotoPos) { const f = F.fin, c = f ? { x: f.x + F.casa.fu * f.w, y: f.y + F.casa.fv * f.h, w: F.w, h: F.h } : { x: F.casa.u * a, y: F.casa.v * b, w: F.w, h: F.h };
                    dins(c, F.reg); F.fx = (c.x - F.x) * 40; F.fy = (c.y - F.y) * 40; }
                for (let i = 0; i < vives.length; i++) {
                    const A = vives[i];
                    for (let j = i + 1; j < vives.length; j++) {
                        const B = vives[j];
                        const px = (A.w + B.w) / 2 + G.sep - Math.abs(A.x - B.x), py = (A.h + B.h) / 2 + G.sep - Math.abs(A.y - B.y);
                        if (px <= 0 || py <= 0) continue;
                        if (px < py) { const d = px / 2 * (A.x < B.x ? -1 : 1) * 260; A.fx += d; B.fx -= d; }
                        else { const d = py / 2 * (A.y < B.y ? -1 : 1) * 260; A.fy += d; B.fy -= d; }
                    }
                    const cx = Math.max(A.x - A.w / 2, Math.min(G.ancX, A.x + A.w / 2)), cy = Math.max(A.y - A.h / 2, Math.min(G.ancY, A.y + A.h / 2));
                    let dx = cx - G.ancX, dy = cy - G.ancY; const dist = Math.hypot(dx, dy);
                    if (dist < G.rAnc) { if (dist < 1e-3) { dx = A.x - G.ancX || 1; dy = A.y - G.ancY; }
                        const L = Math.hypot(dx, dy) || 1, o = (G.rAnc - dist) * 260; A.fx += dx / L * o; A.fy += dy / L * o; }
                    const tx = Math.min(A.x + A.w / 2 - G.tit.x0, G.tit.x1 - (A.x - A.w / 2)), ty = G.tit.y1 - (A.y - A.h / 2);
                    if (tx > 0 && ty > 0) { if (ty < tx) A.fy += ty * 260; else A.fx += (A.x < (G.tit.x0 + G.tit.x1) / 2 ? -tx : tx) * 260; }
                }
                for (const F of fotoPos) {
                    F.velX += (F.fx - F.velX * 13) * h; F.velY += (F.fy - F.velY * 13) * h;
                    F.x += F.velX * h; F.y += F.velY * h; dins(F, F.reg);
                }
            }
        }
        const buf = [];
        const CERCA_E = new URLSearchParams(location.search);
        const tornaPend = TORNA_PEND;
        const DIRECTE = !ÉS_HOME || (tornaPend && !HOME);
        const ENTRADA = !DIRECTE && CERCA_E.get('e') !== '0';
        let UI_A = 1, uiT = ENTRADA ? 0 : 1, sE = ENTRADA ? 0 : 1;
        let tSurt = null, surtFet = false;
        if (!ÉS_HOME) document.querySelectorAll('a.nav-brand').forEach(a => a.addEventListener('click', e => {
            e.preventDefault(); if (tSurt === null) { tSurt = performance.now(); actiu = demana = -1;
                if (entrant && !navegat) { entrant = false; tornant = true; tallaTorna = true; TORNA_N = null; if (typeof PRESENCIA !== 'undefined') PRESENCIA.posa('tria', null); } } }));
        function miraSurt(temps) {
            if (tSurt === null) return;
            UI_A = Math.max(0, 1 - (performance.now() - tSurt) / 350);
            if (UI_A > 0 || ob > 0.02 || entrant || tornant || surtFet) return;
            surtFet = true;
            desaRelleu('relleu-home', { t: Date.now(), W, H, llavor: NUCLI.LLAVOR, azim, temps });
            location.href = 'index.html';
        }
        let peuFlat = [];
        let ANELL_LIM = [];
        const CUR_E = CERCA_E.get('cur') !== '0' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        const CUR_G = CERCA_E.has('cg') ? +CERCA_E.get('cg') : [3, 5, 8][Math.floor(raig(0, 14) * 3)],
              CUR_R = +CERCA_E.get('cr') || PHI ** -[6, 5, 4][Math.floor(raig(0, 15) * 3)],
              CUR_T = CERCA_E.has('ct') ? +CERCA_E.get('ct') : PHI ** -2;
        let curX = 0, curY = 0, curDins = false, curViu = false, tCurHome = 0;
        addEventListener('pointermove', e => { if (e.pointerType === 'touch') return;
            curX = e.clientX; curY = e.clientY; tCurHome = Date.now();
            curDins = !(e.target.closest && e.target.closest('.main-header a'));
            if (curDins) curViu = true; }, { passive: true });
        document.documentElement.addEventListener('pointerleave', () => { curDins = false; });
        function rampE(a, b, x) {
            const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
            return t * t * (3 - 2 * t);
        }
        let sondaE = null;
        let DIAG_E = 1;
        function sembraEntrada() {
            peuFlat = []; relH = null; genPeu++;
            { let c_ = 0; const lim = []; for (let k = 0; k < punts.length; k++) { c_ += punts[k].length; lim.push(c_); } ANELL_LIM = lim; }
            if (!punts.length) return;
            DIAG_E = Math.hypot(W, H);
            const LLEI = LP || NUCLI.LLEI;
            const cFlat = (DIAG_E / 2 / 0.48) / Math.pow(NTOT, LLEI.pow);
            RMAX_E = cFlat * Math.pow(NTOT, LLEI.pow);
            for (let k = 0; k < punts.length; k++) {
                const Lz = llocs[k] ? llocs[k].z : 0;
                for (const p of punts[k]) {
                    const n = p.n;
                    const r0 = cFlat * Math.pow(n, LLEI.pow);
                    const a0 = n * LLEI.theta + LLEI.fase;
                    const r1 = Math.hypot(p.ax, p.ay);
                    const a1 = Math.atan2(p.ay, p.ax);
                    let da = (a1 - a0) % TAU;
                    if (da > Math.PI) da -= TAU;
                    if (da < -Math.PI) da += TAU;
                    const nv = n + PAS_F;
                    const rv = cFlat * Math.pow(nv, LLEI.pow);
                    let av = (nv * LLEI.theta + LLEI.fase - a0) % TAU;
                    if (av > Math.PI) av -= TAU;
                    if (av < -Math.PI) av += TAU;
                    const fre = suau((r0 / RMAX_E) / 0.12);
                    peuFlat.push({ p, k, kr: (() => { let k_ = 0; while (k_ < ANELL_LIM.length - 1 && n > ANELL_LIM[k_]) k_++; return k_; })(), r0, a0, r1, da, h1: p.az + Lz, ux: Math.cos(a0), uy: Math.sin(a0), ex: 0,
                                   zl: capaDe(n, r0, a0),
                                   dv: (rv - r0) * fre, av: av * fre,
                                   fa: (n / PAS_F) * ONA_FILA });
                }
            }
            let dm = Infinity; for (const q of peuFlat) { const d = Math.abs(q.r0 - RMAX_E * 0.3); if (d < dm) { dm = d; sondaE = q.p; } }
        }
        const CAPES_E = 250, ZFAR0 = 4000, ZNEAR0 = 40, F0 = 700;
        const FILA = CERCA_E.has('f') ? +CERCA_E.get('f') : 0.16;
        const FILA_RIT = 0.75;
        function onada(t, fase) {
            return 0.62 * Math.sin(t * FILA_RIT + fase)
                 + 0.38 * Math.sin(t * FILA_RIT * PHI + fase * PLASTIC);
        }
        const ONA_FILA = CERCA_E.has('o') ? +CERCA_E.get('o') : 0.10;
        const ONA_FONS = CERCA_E.has('z') ? +CERCA_E.get('z') : 0.055;
        const FONS_MES = CERCA_E.has('zm') ? +CERCA_E.get('zm') : 0.9;
        let PAS_F = 8;
        let PAS_F2 = 34;
        let CAPA_MENA = 'r', VOLTES = 3, PENDENT = 1, ENDINS = 1, CAPA_LLEI = 1;
        const CAM_FI = CERCA_E.has('cf') ? +CERCA_E.get('cf') : 0.78;
        function sortejaTunel() {
            const m = weyl(7, 2);
            CAPA_MENA = CERCA_E.has('c') ? CERCA_E.get('c')
                      : m < 0.46 ? 'r' : m < 0.76 ? 'f' : 'n';
            const v = weyl(11, 3);
            VOLTES = CERCA_E.has('vt') ? +CERCA_E.get('vt')
                                       : 1.7 + v * v * 6.1;
            PENDENT = CERCA_E.has('pd') ? +CERCA_E.get('pd')
                                        : -0.30 + weyl(17, 4) * 3.10;
            ENDINS = weyl(23, 5) < 0.5 ? 1 : -1;
            CAPA_LLEI = CERCA_E.has('k') ? +CERCA_E.get('k')
                                         : 0.45 + weyl(29, 6) * 0.55;
            window.__tunel = { mena: CAPA_MENA, voltes: +VOLTES.toFixed(2),
                               pendent: +PENDENT.toFixed(2), endins: ENDINS,
                               k: +CAPA_LLEI.toFixed(2), F: PAS_F, F2: PAS_F2 };
        }
        function capaDe(n, r0, a0) {
            const rifa = weyl(n, 5);
            if (CAPA_LLEI <= 0) return rifa;
            if (CAPA_MENA === 'n') return rifa;
            if (CAPA_MENA === 'f') {
                const uf = (n % PAS_F2) / PAS_F2;
                const llf = ENDINS > 0 ? uf : 1 - uf;
                return rifa * (1 - CAPA_LLEI) + llf * CAPA_LLEI;
            }
            const rn = ENDINS > 0 ? r0 / RMAX_E : 1 - r0 / RMAX_E;
            const u = rn * VOLTES + PENDENT * (a0 % TAU) / TAU;
            const llei = ((u % 1) + 1) % 1;
            return rifa * (1 - CAPA_LLEI) + llei * CAPA_LLEI;
        }
        function residu(F) {
            let d = (F * (LP || LLEI).theta) % TAU;
            if (d > Math.PI) d -= TAU;
            if (d < -Math.PI) d += TAU;
            return Math.abs(d);
        }
        function buscaParastiquia() {
            let millor = 8, err = Infinity;
            for (const F of [3, 5, 8, 13, 21, 34, 55, 89]) {
                const d = residu(F);
                if (d < err) { err = d; millor = F; }
            }
            PAS_F = millor;
            let m2 = 34, e2 = Infinity;
            for (const F of [21, 34, 55, 89, 144]) {
                if (F === PAS_F) continue;
                const d = residu(F);
                if (d < e2) { e2 = d; m2 = F; }
            }
            PAS_F2 = m2;
            sortejaTunel();
        }
        let RMAX_E = 1;
        const ordreE = [];
        const MOLLA = CERCA_E.get('molla') !== '0';
        const MK_COR = +CERCA_E.get('mk') || [34, 55, 89][Math.floor(raig(0, 12) * 3)],
              MK_VORA = +CERCA_E.get('mv') || 13,
              MOLLA_A = +CERCA_E.get('ma') || 1 / PHI;
        const NF = 34, FX = new Float64Array(NF), FY = new Float64Array(NF), FD = new Float64Array(NF),
              FVX = new Float64Array(NF), FVY = new Float64Array(NF), FVD = new Float64Array(NF);
        let tMollaAnt = performance.now(), mollaQuieta = true, mollaIni = false;
        function mouFranges(cx, cy, D, dt) {
            if (!mollaIni) { FX.fill(cx); FY.fill(cy); FD.fill(D); mollaIni = true; }
            if (mollaQuieta && FX[0] === cx && FY[0] === cy && FD[0] === D && FX[NF - 1] === cx && FY[NF - 1] === cy && FD[NF - 1] === D) return;
            let lluny = 0;
            for (let b = 0; b < NF; b++) {
                const k = MK_VORA + (MK_COR - MK_VORA) * (1 - b / (NF - 1)) ** PHI, c = 2 * Math.sqrt(k) * MOLLA_A;
                FVX[b] += ((cx - FX[b]) * k - FVX[b] * c) * dt; FX[b] += FVX[b] * dt;
                FVY[b] += ((cy - FY[b]) * k - FVY[b] * c) * dt; FY[b] += FVY[b] * dt;
                FVD[b] += ((D - FD[b]) * k - FVD[b] * c) * dt; FD[b] += FVD[b] * dt;
                lluny = Math.max(lluny, Math.abs(cx - FX[b]) + Math.abs(cy - FY[b]) + Math.abs(D - FD[b]) + Math.abs(FVX[b]) + Math.abs(FVY[b]) + Math.abs(FVD[b]));
            }
            if (lluny < 0.05) { FX.fill(cx); FY.fill(cy); FD.fill(D); FVX.fill(0); FVY.fill(0); FVD.fill(0); mollaQuieta = true; }
            else mollaQuieta = false;
        }
        const PER_ONA = 13, G_ONA = 0.45;
        const llavorHome = k => k === 0 ? NUCLI.LLAVOR : ((NUCLI.LLAVOR + k * 4801) % 9973) + 1;
        function lleiHome(llavor) {
            const dia = NUCLI.LLAVOR; NUCLI.sembra(llavor);
            const l = { pow: NUCLI.LLEI.pow, theta: NUCLI.LLEI.theta, fase: NUCLI.LLEI.fase };
            NUCLI.sembra(dia); return l;
        }
        function espiralAltra(f, k) {
            const L = lleiHome(llavorHome(k)), diag = Math.hypot(f.marc.w, f.marc.h), c = (diag / 2 / 0.48) / Math.pow(NTOT, L.pow);
            const n_ = peuFlat.length, r = new Float32Array(n_), a = new Float32Array(n_), dv = new Float32Array(n_), av = new Float32Array(n_);
            peuFlat.forEach((q, i) => { const n = q.p.n; r[i] = c * Math.pow(n, L.pow); a[i] = n * L.theta + L.fase;
                let v = ((n + PAS_F) * L.theta - n * L.theta) % TAU; if (v > Math.PI) v -= TAU; if (v < -Math.PI) v += TAU;
                const fre = suauE((r[i] / (c * Math.pow(NTOT, L.pow))) / 0.12); dv[i] = (c * Math.pow(n + PAS_F, L.pow) - r[i]) * fre; av[i] = v * fre; });
            return { id: f.id, k, llavor: L, R: 0.70 * c * Math.pow(NTOT, L.pow), r, a, dv, av, n: n_, marc: f.marc, pla: 1 };
        }
        const suauE = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
        const recordades = new Map();
        const tapa = (a, b) => b.x <= a.x + 2 && b.y <= a.y + 2 && b.x + b.w >= a.x + a.w - 2 && b.y + b.h >= a.y + a.h - 2;
        const mateix = (a, b) => Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2 && Math.abs(a.w - b.w) < 2 && Math.abs(a.h - b.h) < 2;
        function finestresHome() {
            const jo = PRESENCIA.marc(), ara = PRESENCIA.finestres().filter(f => f.vista === PRESENCIA.vista && f.marc && f.marc.fiable);
            const vistes = ara.filter(f => f.visible), marcsVistos = [jo, ...vistes.map(f => f.marc)];
            for (const f of vistes) recordades.set(f.id, f);
            const amagades = new Map(ara.filter(f => !f.visible).map(f => [f.id, f]));
            for (const [id, f] of recordades) { if (vistes.some(v => v.id === id)) continue;
                const g = amagades.get(id) || f, m = g.marc;
                if (!jo || marcsVistos.some(v => v && mateix(m, v)) || !marcsVistos.some(v => v && tapa(m, v))) { recordades.delete(id); continue; }
                recordades.set(id, g); }
            return [...vistes, ...[...recordades.values()].filter(f => !vistes.some(v => v.id === f.id))];
        }
        if (ÉS_HOME && typeof PRESENCIA !== 'undefined') setInterval(() => {
            const totes = [{ id: PRESENCIA.id, des: PRESENCIA.des }, ...finestresHome()].sort((a, b) => a.des - b.des);
            const k = totes.findIndex(f => f.id === PRESENCIA.id);
            if (k !== kHome) { kHome = k; ESPS = []; }
            const ambProjecte = PRESENCIA.finestres().some(f => /^project-/.test(f.vista) && f.extra && f.extra.mapa && String(f.extra.mapa.clau).split(':').pop() === String(NUCLI.LLAVOR));
            const kL = ambProjecte ? 0 : k;
            if (kL !== kLlei) { kLlei = kL; LP = kL > 0 ? lleiHome(llavorHome(kL)) : null; buscaParastiquia(); sembraEntrada(); }
            const nous = [];
            totes.forEach((f, i) => { if (f.id === PRESENCIA.id) return; let e = ESPS.find(x => x.id === f.id && x.k === i && x.n === peuFlat.length);
                if (!e || Math.abs(e.marc.w - f.marc.w) > 1 || Math.abs(e.marc.h - f.marc.h) > 1) e = espiralAltra(f, i);
                e.marc = f.marc; e.pla = f.extra && f.extra.pla !== undefined ? f.extra.pla : 1; nous.push(e); });
            ESPS = nous;
            for (const id of frAltres.keys()) if (!ESPS.some(e => e.id === id)) frAltres.delete(id);
            const totesL = [{ ll: llavorHome(kHome), L: LP || NUCLI.LLEI }, ...ESPS.map(e => ({ ll: llavorHome(e.k), L: e.llavor }))];
            for (let i = 0; i < totesL.length; i++) for (let j = i + 1; j < totesL.length; j++) lleiFillHome(totesL[i].ll, totesL[i].L, totesL[j].ll, totesL[j].L);
        }, 250);
        let plaDit = 1;
        const Q_BOLA = new URLSearchParams(location.search), BOLA_FORÇADA = ÉS_HOME && Q_BOLA.has('bola');
        const R_BOLA = +Q_BOLA.get('r') || 0.62, G_BOLA = 1.7;
        const BD = +Q_BOLA.get('bd') || 1.5;
        let guardaB = 1;
        let zB = 0;
        function diuPla(pla) { if (Math.abs(pla - plaDit) > 0.05 || (pla === 0) !== (plaDit === 0)) { plaDit = pla; PRESENCIA.posa('pla', +pla.toFixed(2)); } }
        const T_FILL = 1.2;
        const ANELL = new Float64Array(16); let anellJo = -1, anellDit = -2, tAnellDit = 0;
        function veïnsHome(M, kr) {
            const vei = new Map(), C = 8, g = new Map(), clau = (x, y) => Math.floor(x / C) + ':' + Math.floor(y / C);
            const R = RMAX_E / 60;
            for (const q of peuFlat) if (q.kr === kr) { const x = q.r0 * Math.cos(q.a0) / R, y = q.r0 * Math.sin(q.a0) / R, k_ = clau(x, y); let l = g.get(k_); if (!l) g.set(k_, l = []); l.push([x, y, q.p.n]); }
            const perN = new Map(); for (const q of peuFlat) perN.set(q.p.n, q);
            for (const n of [...M.camí, ...M.par.map(q_ => q_.n)]) { if (vei.has(n)) continue; const q = perN.get(n); if (!q) continue;
                const a1 = q.a0 + q.da, x = q.r0 * Math.cos(a1) / R, y = q.r0 * Math.sin(a1) / R, gx = Math.floor(x / C), gy = Math.floor(y / C);
                let millor = n, dm = Infinity;
                for (let rr = 0; rr < 6 && dm === Infinity; rr++) for (let u = -rr; u <= rr; u++) for (let v = -rr; v <= rr; v++) { if (Math.max(Math.abs(u), Math.abs(v)) !== rr) continue;
                    const l = g.get((gx + u) + ':' + (gy + v)); if (!l) continue; for (const e_ of l) { const d_ = (e_[0] - x) ** 2 + (e_[1] - y) ** 2; if (d_ < dm) { dm = d_; millor = e_[2]; } } }
                vei.set(n, millor); }
            return vei;
        }
        const FRG = { k: -1, v: 0, sobre: false, dp: 0 }, posH = new Map();
        const FRGS = new Map(), FRG_REC = new Map();
        const nouFrag = () => ({ v: 0, vv: 0, f: null, nec: null, clau: '', kVei: -1, vei: null, par: null, aquí: -1, exp: 0, expB: -1, pos: new Map(), g: 0, gIni: false, camí: 0, idCamí: null, pRef: null, dp: 0, respon: null, alt: 0, ox: 0, oy: 0, esc: 1 });
        const GIR_S = +new URLSearchParams(location.search).get('gs') || 1, PIT_S = +new URLSearchParams(location.search).get('ps') || 1;
        const camíCanal = new Map(), explicaCanal = new Map(), càmCanal = new Map(); try { new BroadcastChannel('nissu-cami').onmessage = e => { if (e.data && e.data.id) { camíCanal.set(e.data.id, e.data.c); if (typeof e.data.pc === 'number') construCanal.set(e.data.id, e.data.pc); if (typeof e.data.e === 'number') explicaCanal.set(e.data.id, e.data.e); if (typeof e.data.y === 'number') càmCanal.set(e.data.id, [e.data.y, e.data.p]); } }; } catch (e_) {}
        const Q_REL = new URLSearchParams(location.search), RELLEU_ON = Q_REL.get('relleu') !== '0',
              REL_INCL = (+Q_REL.get('ri') || 25) * Math.PI / 180, REL_H = +Q_REL.get('rh') || 0.6, REL = { v: 0, vv: 0 },
              REL_CRESTA_K = +Q_REL.get('rc') || 0.8, R_PROJ = +Q_REL.get('rp') || 0.46;
        let relH = null;
        const rètolAnell = document.createElement('div');
        rètolAnell.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;color:#fff;font-family:'Nissu Vayreda Signes', 'Nissu Vayreda Text',monospace;font-size:.8rem;white-space:nowrap;opacity:0;transition:opacity .25s;z-index:5";
        let anellMostrat = -1;
        function mostraAnell(k) {
            if (!document.body) return;
            if (!rètolAnell.parentNode) document.body.appendChild(rètolAnell);
            if (k !== anellMostrat) { anellMostrat = k; if (k >= 0 && PROJECTES[k]) rètolAnell.textContent = '→ ' + PROJECTES[k].nom; }
            rètolAnell.style.opacity = k >= 0 ? 1 : 0; document.documentElement.style.cursor = k >= 0 ? 'pointer' : '';
            if (k >= 0) rètolAnell.style.transform = `translate(${Math.round(curX + 14)}px, ${Math.round(curY + 10)}px)`;
        }
        if (ÉS_HOME && typeof PRESENCIA !== 'undefined') addEventListener('click', e => {
            if (anellMostrat < 0 || (e.target.closest && e.target.closest('.main-header a'))) return;
            const pr = PRESENCIA.finestres().filter(f => f.vista === 'projectes' && f.visible).sort((a, b) => b.des - a.des)[0]; if (!pr) return;
            e.preventDefault();
            PRESENCIA.posa('obre', { id: pr.id, k: anellMostrat, url: new URL(PROJECTES[anellMostrat].pagina, document.baseURI).href + '?llavor=' + NUCLI.LLAVOR, t: Date.now() });
        });
        let sJo = null, t0Jo = 0, frDites = 0, frQuietes = true;
        const frAltres = new Map(), fillsHome = new Map(), lleisFill = new Map();
        function molla1(st, cl, obj, T, dt) { const w = 4.6 / T, a = w * w * (obj - st[cl]) - 2 * w * st['v' + cl]; st['v' + cl] += a * dt; st[cl] += st['v' + cl] * dt; }
        function lleiFillHome(llA, LA, llB, LB) {
            const ll = ((Math.min(llA, llB) * 7919 + Math.max(llA, llB)) % 9973) + 1; let L = lleisFill.get(ll); if (L) return L;
            const dia = NUCLI.LLAVOR; NUCLI.sembra(ll); const tinter = []; for (let n = 1; n <= NTOT; n++) tinter.push(NUCLI.tinta(n)); NUCLI.sembra(dia);
            L = { theta: (LA.theta + LB.theta) / 2, pow: (LA.pow + LB.pow) / 2, fase: Math.atan2(Math.sin(LA.fase) + Math.sin(LB.fase), Math.cos(LA.fase) + Math.cos(LB.fase)), tinter };
            lleisFill.set(ll, L); return L;
        }
        function frangesAltra(f, dt) {
            const d = f.extra && f.extra.franges; let s_ = frAltres.get(f.id);
            const k0 = Math.min(1, R_BOLA * Math.min(f.marc.w, f.marc.h) / f.R);
            if (!s_) frAltres.set(f.id, s_ = { x: new Float64Array(NF), y: new Float64Array(NF), k: new Float64Array(NF).fill(k0) });
            const a = 1 - Math.exp(-dt / 0.08);
            for (let b = 0; b < NF; b++) { s_.x[b] += ((d ? d.x[b] : 0) - s_.x[b]) * a; s_.y[b] += ((d ? d.y[b] : 0) - s_.y[b]) * a; s_.k[b] += ((d ? d.k[b] : k0) - s_.k[b]) * a; }
            return s_;
        }
        function dibuixaEntrada(s, cam) {
            const { FOC, DIST, UNI, azim, ce, se, TEMPS_E } = cam; let { cx, cy } = cam;
            const araM = performance.now(), dtM = Math.min(0.05, (araM - tMollaAnt) / 1000); tMollaAnt = araM;
            const DM = Math.hypot(W, H);
            const joCru = ÉS_HOME && typeof PRESENCIA !== 'undefined' ? PRESENCIA.marc() : null;
            let ambProj = false, kObj = -1, ambProjViu = false;
            if (joCru) { const pr = PRESENCIA.finestres().filter(f => f.vista === 'projectes' && f.visible && f.marc && f.marc.fiable);
                ambProj = pr.length > 0; ambProjViu = ambProj && performance.now() > 1800;
                for (const f of pr) if (f.extra && f.extra.actiu >= 0) kObj = f.extra.actiu;
                if (anellJo >= 0 && ambProj) kObj = anellJo; }
            const visiblesM = joCru ? [joCru, ...PRESENCIA.finestres().filter(f_ => f_.visible && f_.marc).map(f_ => f_.marc)] : [];
            const projecteVist = f => f.visible || (f.marc && visiblesM.some(v => v && v !== f.marc && tapa(f.marc, v)));
            const delDia = f => f && f.extra && f.extra.mapa && String(f.extra.mapa.clau).split(':').pop() === String(NUCLI.LLAVOR);
            const frags = new Map();
            if (joCru) for (const f of PRESENCIA.finestres().sort((a_, b_) => a_.des - b_.des)) if (/^project-/.test(f.vista) && projecteVist(f) && delDia(f)) {
                const k_ = PROJECTES.findIndex(p_ => p_.ico === f.vista); if (k_ >= 0) frags.set(k_, f); }
            for (const [k_, f] of FRG_REC) if (!frags.has(k_)) { if (delDia(f) && f.marc && visiblesM.some(v => v && tapa(f.marc, v))) frags.set(k_, f); else FRG_REC.delete(k_); }
            for (const [k_, f] of frags) FRG_REC.set(k_, f);
            const hiHaProjectes = frags.size > 0;
            let grup = null; const altres = new Map();
            if (joCru && frags.size) { const homes = [{ id: PRESENCIA.id, marc: joCru, des: PRESENCIA.des }, ...finestresHome()].filter(h => h.marc)
                    .sort((a_, b_) => a_.marc.x - b_.marc.x || a_.des - b_.des);
                const nH = homes.length, jo_ = homes.findIndex(h => h.id === PRESENCIA.id);
                if (nH > 1 && jo_ >= 0) { const nG = Math.min(frags.size, nH), gJo = Math.floor(jo_ * nG / nH), ks = [...frags.keys()].sort((a_, b_) => a_ - b_);
                    ks.forEach((k_, i_) => { const g_ = i_ % nG; if (g_ !== gJo) altres.set(k_, homes.filter((h, j_) => Math.floor(j_ * nG / nH) === g_)); });
                    grup = homes.filter((h, i_) => Math.floor(i_ * nG / nH) === gJo); } }
            if (frags.size) { if (kObj < 0) kObj = [...frags.keys()][0]; if (performance.now() > 1800) ambProjViu = true; }
            let fFrag = null, kFrag = -1;
            FRG.v = 0;
            for (const k_ of new Set([...frags.keys(), ...FRGS.keys()])) {
                let st = FRGS.get(k_); const f = frags.get(k_) || null;
                if (!st) { if (!f) continue; st = nouFrag(); FRGS.set(k_, st); }
                st.f = f; molla1(st, 'v', f ? 1 : 0, 1.4, dtM); if (st.v < 0) st.v = 0;
                if (!f && st.v < 0.002) { FRGS.delete(k_); continue; }
                FRG.v = Math.max(FRG.v, st.v);
                if (!f) { st.exp += (0 - st.exp) * (1 - Math.exp(-dtM / 0.35)); continue; }
                fFrag = f; kFrag = k_;
                const M = f.extra.mapa;
                if (!st.nec || st.clau !== M.clau || st.kVei !== k_ || st.gen !== genPeu) { st.vei = veïnsHome(M, k_); st.kVei = k_; st.gen = genPeu;
                    st.nec = new Set([...M.camí, ...M.par.map(q_ => q_.n)].map(n_ => st.vei.get(n_))); st.par = new Map(M.par.map(q_ => [st.vei.get(q_.n), q_.b])); st.clau = M.clau; }
                st.aquí = f.extra.aqui === undefined ? -1 : f.extra.aqui;
                st.expB = explicaCanal.has(f.id) ? explicaCanal.get(f.id) : typeof f.extra.explica === 'number' ? f.extra.explica : -1;
                st.exp += ((st.expB >= 0 ? 1 : 0) - st.exp) * (1 - Math.exp(-dtM / 0.35));
                const càmP = càmCanal.get(f.id), girObj = càmP ? càmP[0] : f.extra.gir;
                if (càmP) { if (st.pRef === null) st.pRef = càmP[1]; st.pRef += (càmP[1] - st.pRef) * (1 - Math.exp(-dtM / 1.6)); }
                const dP = càmP && st.pRef !== null ? Math.max(-0.35, Math.min(0.35, càmP[1] - st.pRef)) : 0;
                st.dp += (dP - st.dp) * (1 - Math.exp(-dtM / 0.12)); FRG.dp = st.dp;
                if (typeof girObj === 'number') { let dg = (girObj - st.g) % TAU; if (dg > Math.PI) dg -= TAU; if (dg < -Math.PI) dg += TAU;
                    if (!st.gIni) { st.g = girObj; st.gIni = true; } else st.g += dg * (1 - Math.exp(-dtM / 0.25)); }
                if (st.idCamí !== f.id) { st.idCamí = f.id; st.camí = 0; }
                const C_ = camíCanal.get(f.id); const c_ = C_ !== undefined ? C_ : typeof f.extra.cami === 'number' ? f.extra.cami : 0;
                st.camí += (c_ - st.camí) * (1 - Math.exp(-dtM / 0.03));
            }
            FRG.k = kFrag;
            posH.clear();
            for (const [, st] of FRGS) st.respon = null;
            for (const [kA, A] of FRGS) { if (!A.f || A.expB < 0) continue; const parA = A.f.extra.mapa.par, seu = parA.find(q_ => q_.b === A.expB); if (!seu || !seu.ts) continue;
                for (const [kB, B] of FRGS) { if (kB === kA || !B.f || !B.f.extra.mapa.par.some(q_ => q_.ts)) continue;
                    const tots = [...parA, ...B.f.extra.mapa.par], df = new Map(); tots.forEach(q_ => (q_.ts || []).forEach(t => df.set(t, (df.get(t) || 0) + 1)));
                    const idf = t => Math.log(tots.length / (df.get(t) || 1)), seus = new Set(seu.ts), r = new Map(); let màx = 0;
                    for (const q_ of B.f.extra.mapa.par) { let sc = 0; for (const t of new Set(q_.ts || [])) if (seus.has(t)) sc += idf(t); if (sc > 0) { r.set(B.vei.get(q_.n), sc); màx = Math.max(màx, sc); } }
                    if (màx > 0) { for (const [n_, sc] of r) r.set(n_, sc / màx * A.exp); B.respon = r; } } }
            for (let k = 0; k < ANELL.length; k++) ANELL[k] += ((k === kObj || (FRGS.get(k) && FRGS.get(k).f) ? 1 : 0) - ANELL[k]) * (1 - Math.exp(-dtM / 0.18));
            let anellMàx = 0; for (let k = 0; k < ANELL.length; k++) anellMàx = Math.max(anellMàx, ANELL[k]);
            let anellD = 40 * 40, anellK = -1;
            const numsH = [];
            if (joCru) { if (!sJo || !joCru.fiable || araM - t0Jo < 1500 || Math.abs(joCru.x - sJo.x) + Math.abs(joCru.y - sJo.y) > 120) { if (!sJo) t0Jo = araM; sJo = { x: joCru.x, y: joCru.y }; }
                const a_ = 1 - Math.exp(-dtM / 0.06), nx = sJo.x + (joCru.x - sJo.x) * a_, ny = sJo.y + (joCru.y - sJo.y) * a_;
                if (MOLLA && mollaIni) { const dx = nx - sJo.x, dy = ny - sJo.y;
                    if (dx || dy) { for (let b = 0; b < NF; b++) { FX[b] -= dx; FY[b] -= dy; } mollaQuieta = false; } }
                sJo.x = nx; sJo.y = ny; }
            const centreGrup = hs => { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, hMin = Infinity;
                for (const h of hs) { const m = h.id === PRESENCIA.id ? { x: sJo.x, y: sJo.y, w: W, h: H } : h.marc;
                    x0 = Math.min(x0, m.x); y0 = Math.min(y0, m.y); x1 = Math.max(x1, m.x + m.w); y1 = Math.max(y1, m.y + m.h); hMin = Math.min(hMin, m.h); }
                return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, m: hs.length > 1 ? Math.min(x1 - x0, hMin) : Math.min(hs[0].marc.w, hs[0].marc.h) }; };
            let mRef = Math.min(W, H);
            if (grup && grup.length > 1 && sJo) { const c_ = centreGrup(grup); cx = c_.x - sJo.x; cy = c_.y - sJo.y; mRef = c_.m; }
            const altK = new Float64Array(16), oxK = new Float64Array(16), oyK = new Float64Array(16), escK = new Float64Array(16).fill(1);
            for (const [k_, st] of FRGS) { const hs = sJo ? altres.get(k_) : null;
                if (hs) { const c_ = centreGrup(hs); st.ox = c_.x; st.oy = c_.y; st.esc = Math.min(1, R_PROJ * c_.m / (0.70 * RMAX_E * DM / DIAG_E)); }
                st.alt += ((hs ? 1 : 0) - st.alt) * (1 - Math.exp(-dtM / 0.3)); if (st.alt < 1e-3) st.alt = 0;
                if (st.alt > 0 && sJo) { altK[k_] = st.alt; oxK[k_] = st.ox - sJo.x; oyK[k_] = st.oy - sJo.y; escK[k_] = st.esc; } }
            const ambHomes = ESPS.length && !hiHaProjectes;
            const escT = BOLA_FORÇADA || ambHomes || ambProjViu ? Math.min(1, (ambHomes || BOLA_FORÇADA ? R_BOLA : R_PROJ) * mRef / (0.70 * RMAX_E * DM / DIAG_E)) : 1;
            if (MOLLA) mouFranges(cx, cy, DM * escT, dtM);
            const ambMolla = MOLLA && (!mollaQuieta || escT !== 1);
            if (joCru && ESPS.length && MOLLA) {
                const ara = performance.now();
                if (ara - frDites > (mollaQuieta ? 1000 : 50) || (mollaQuieta && !frQuietes)) { frDites = ara;
                    PRESENCIA.posa('franges', { x: Array.from(FX, v => Math.round(v - cx)), y: Array.from(FY, v => Math.round(v - cy)), k: Array.from(FD, v => +(v / DM).toFixed(3)) }); }
                frQuietes = mollaQuieta; }
            const k = FOC / F0;
            const ZFAR = ZFAR0 * k, ZNEAR = ZNEAR0 * k, PROP = 300 * k;
            const Z_CAM_FI = ZFAR * CAM_FI;
            const camZ = rampE(0.04, 0.65, s) ** 2 * Z_CAM_FI;
            const Z_FIG = Z_CAM_FI + DIST;
            const pla = 1 - rampE(0.00, 0.14, s);
            const girK = new Float64Array(16), dyK = new Float64Array(16);
            for (const [k_, st] of FRGS) { girK[k_] = st.g * GIR_S * st.v * pla; dyK[k_] = st.dp * PIT_S * 0.08 * mRef * st.v * pla; }
            const T0 = 0.36, T1 = 1.00, SOL = 0.20;
            const RETARD = (T1 - T0) * (1 - SOL);
            const kDiag = Math.hypot(W, H) / DIAG_E;
            ordreE.length = 0;
            zB += ((BOLA_FORÇADA || ambHomes ? 1 : 0) - zB) * (1 - Math.exp(-1.6 * dtM));
            if (zB < 1e-3) zB = 0;
            const KP = 0.70 * (MOLLA ? FD[NF - 1] / DM : escT), KC = 0.70, GO = G_ONA * (1 + (G_BOLA - 1) * zB);
            if (escT < 1) guardaB = Math.min(1, BD * escT * escT);
            const marxa = n => guardaB < 1 && w2(n) >= guardaB ? 1 - zB * pla : 1;
            const joM = joCru ? sJo : null;
            if (joM && ESPS.length) diuPla(pla);
            if (joM && ESPS.length) { const ara = new Map(PRESENCIA.finestres().map(f => [f.id, f]));
                for (const e of ESPS) { const f = ara.get(e.id); if (!f || !f.marc) continue; e.marc = f.marc; e.extra = f.extra;
                    e.pla = f.extra && f.extra.pla !== undefined ? f.extra.pla : 1; } }
            const fonts = joM && ESPS.length && !hiHaProjectes && pla > 0.01 ? [
                { x: MOLLA ? FX[0] : cx, y: MOLLA ? FY[0] : cy, R: KP * RMAX_E * kDiag, pla: 1, ll: llavorHome(kHome), L: LP || NUCLI.LLEI },
                ...ESPS.map(e => { const fr = frangesAltra(e, dtM), x = e.marc.x + e.marc.w / 2 - joM.x, y = e.marc.y + e.marc.h / 2 - joM.y;
                    return { x: x + fr.x[0], y: y + fr.y[0], x0: x, y0: y, fr, R: e.R * fr.k[NF - 1], k: 0.7, kc: 0.7, pla: e.pla, e, ll: llavorHome(e.k), L: e.llavor }; })] : null;
            const FILLS = [];
            if (fonts) fonts.forEach((f, i) => { f.ix = i; });
            if (fonts) { const vius = new Set(), parelles = [];
                for (let i = 0; i < fonts.length; i++) for (let j = i + 1; j < fonts.length; j++) {
                    const A = fonts[i], C = fonts[j], clau = (i === 0 ? 'jo' : A.e.id) + '|' + C.e.id; vius.add(clau);
                    const dx = C.x - A.x, dy = C.y - A.y, d = Math.hypot(dx, dy), ux = d > 1e-6 ? dx / d : 1, uy = d > 1e-6 ? dy / d : 0;
                    const toca = d < A.R + C.R, t0 = Math.max(-A.R, d - C.R), t1 = Math.min(A.R, d + C.R);
                    const Robj = toca && A.pla > 0.01 && C.pla > 0.01 ? Math.max(0, (t1 - t0) / 2) : 0, tm = toca ? (t0 + t1) / 2 : A.R;
                    parelles.push({ i, j, A, C, clau, Robj, ox: A.x + ux * tm + joM.x, oy: A.y + uy * tm + joM.y });
                }
                const fetes = new Set();
                for (const P of [...parelles].sort((a, b) => b.Robj - a.Robj)) {
                    if (P.Robj > 0 && !fetes.has(P.i) && !fetes.has(P.j)) { fetes.add(P.i); fetes.add(P.j); } else P.Robj = 0; }
                for (const { i: mi, j: mj, A, C, clau, Robj, ox, oy } of parelles) {
                    let f = fillsHome.get(clau);
                    if (!f) { if (Robj < 1) continue;
                        const L = lleiFillHome(A.ll, A.L, C.ll, C.L);
                        fillsHome.set(clau, f = { x: ox, vx: 0, y: oy, vy: 0, R: 0, vR: 0, L, c: (A.R + C.R) / 2 / Math.pow(NTOT, L.pow) }); }
                    molla1(f, 'x', ox, T_FILL, dtM); molla1(f, 'y', oy, T_FILL, dtM); molla1(f, 'R', Robj, T_FILL, dtM);
                    if (f.R < 0) f.R = 0;
                    if (f.R < 0.5 && Robj === 0) { fillsHome.delete(clau); continue; }
                    FILLS.push({ f, mi, mj, x: f.x - joM.x, y: f.y - joM.y, R: f.R, pla: suauE(f.R / (0.35 * Math.min(A.R, C.R))) });
                }
                for (const k_ of fillsHome.keys()) if (!vius.has(k_)) fillsHome.delete(k_);
                for (const F of FILLS) fonts.push(F); }
            const CEL_F = 14, GRAELLA = FILLS.length && pla > 0.01 ? new Map() : null;
            const deixa = (x, y, m, p) => { for (const F of FILLS) if ((F.mi === m || F.mj === m) && Math.hypot(x - F.x, y - F.y) < F.R * 1.05) {
                const k_ = Math.floor(x / CEL_F) + ':' + Math.floor(y / CEL_F); let g = GRAELLA.get(k_); if (!g) GRAELLA.set(k_, g = []); g.push(x, y, m, p); return; } };
            const CAL = { '%': 0, '#': 1, '@': 2, '*': 2 }, PES = ['%', '#', '@'];
            const esvaeix = (x, y) => { let a_ = 1; for (const F of FILLS) { const r = Math.hypot(x - F.x, y - F.y) / Math.max(1, F.R); if (r < 1) a_ *= 1 - F.pla * (1 - suauE((r - 0.55) / 0.45)); } return a_; };
            const tOna = Date.now() / 1000 * TAU / PER_ONA;
            const llum = so => 0.8 + 0.2 * Math.abs(so);
            molla1(REL, 'v', RELLEU_ON && ambProjViu ? 1 : 0, 1.8, dtM); if (REL.v < 0) REL.v = 0;
            const dyF = 0;
            const relP = REL.v * pla, relT = relP * REL_INCL + FRG.dp * PIT_S * 0.25 * FRG.v * pla, relC = Math.cos(relT), relS = Math.sin(relT), relR = 0.70 * RMAX_E * kDiag, relP0 = 1.6 * DM;
            if (relP > 0.001 && !relH) { let mn = Infinity, mx = -Infinity; const mnK = [], mxK = [];
                for (const q of peuFlat) { if (q.h1 < mn) mn = q.h1; if (q.h1 > mx) mx = q.h1; mnK[q.kr] = Math.min(mnK[q.kr] ?? Infinity, q.r0); mxK[q.kr] = Math.max(mxK[q.kr] ?? -Infinity, q.r0); }
                relH = { mn, sp: Math.max(1e-6, mx - mn), mnK, spK: mxK.map((v, k) => Math.max(1e-6, v - mnK[k])) }; }
            const ones = (x, y) => { let s_ = 0; for (const f of fonts) { if (f.pla < 0.01) continue; const d = Math.hypot(x - f.x, y - f.y);
                if (d >= f.R * 1.15) continue;
                s_ += f.pla * Math.sin(tOna - TAU * d / (f.R / 2.5)) * (1 - suauE((d / f.R - 1) / 0.15)); } return Math.tanh(s_); };
            const hiHaCur = CUR_E && curViu, curP = curDins ? pla : 0, cuX = (curX - cx) / 0.7, cuY = (curY - cy) / 0.7,
                  cuR = DM * CUR_R / 0.7, cuR2 = cuR * cuR, cuTall = cuR2 * 9, puja = 1 - Math.exp(-13 * dtM);
            let cuMàx = 0;
            for (let i = 0; i < peuFlat.length; i++) {
                const q = peuFlat[i], p = q.p;
                let ini = T0 + RETARD * Math.min(1, q.r0 / RMAX_E);
                if (ANELL_LIM && ANELL_LIM.length) {
                    const nA = ANELL_LIM.length, n0 = q.kr ? ANELL_LIM[q.kr - 1] : 0, n1 = ANELL_LIM[q.kr];
                    ini = T0 + RETARD * (q.kr + 0.35 * Math.min(1, Math.max(0, (p.n - n0) / Math.max(1, n1 - n0)))) / nA;
                }
                if (ESQUELET && ANELL_LIM && ANELL_LIM.length) {
                    const nA = ANELL_LIM.length, { S, O, D } = ESQ(nA), n0 = q.kr ? ANELL_LIM[q.kr - 1] : 0, n1 = ANELL_LIM[q.kr];
                    ini = T0 + RETARD * (p.lliga ? S * 0.85 * p.n / ANELL_LIM[nA - 1]
                        : S + O * q.kr + D * 0.55 * Math.min(1, Math.max(0, (p.n - n0) / Math.max(1, n1 - n0))));
                }
                const ve = rampE(ini, ini + (T1 - T0) * SOL, s);
                const dins = 1 - pla;
                if (hiHaCur) {
                    const rk = q.r0 * kDiag, dx_ = rk * q.ux - cuX, dy_ = rk * q.uy - cuY, d2 = dx_ * dx_ + dy_ * dy_;
                    const obj = curP > 0 && d2 < cuTall ? curP * Math.exp(-d2 / cuR2) : 0;
                    q.ex += (obj - q.ex) * (obj > q.ex ? puja : 1 - Math.exp(-(1 / PHI) * (1 + p.capa * PHI) * dtM));
                    if (q.ex > cuMàx) cuMàx = q.ex;
                }
                let fl = FILA * (1 + FONS_MES * dins) * (1 - ve) * (1 + CUR_G * q.ex) *
                           onada(TEMPS_E, -q.fa - q.zl * PAS_F2 * ONA_FONS * dins + q.ex * PHI);
                if (fonts) { q.so = ones(cx + KP * q.r0 * kDiag * q.ux, cy + KP * q.r0 * kDiag * q.uy);
                    fl = fl * (1 - pla) + GO * q.so * pla * (1 - ve); } else q.so = undefined;
                const r = (q.r0 + q.dv * fl) * kDiag * (1 - ve) + q.r1 * UNI * ve;
                const a = q.a0 + q.av * fl + q.da * ve + azim * ve + girK[q.kr];
                const sp = r * Math.sin(a);
                const hw = q.h1 * UNI;
                const gy = -(hw * ce - sp * se);
                const gz = -(sp * ce + hw * se);
                const px = r * Math.cos(a);
                const py = sp * (1 - ve) + gy * ve;
                const zw = q.zl * ZFAR * (1 - ve) + (Z_FIG + gz) * ve;
                const prof = zw - camZ;
                if (prof <= ZNEAR) continue;
                ordreE.push({ q, p, px, py, prof, ve, vz: gz / Math.max(1e-6, UNI) });
            }
            ordreE.sort((a, b) => b.prof - a.prof);
            if (hiHaCur && cuMàx < 0.002 && !curDins) { for (const q of peuFlat) q.ex = 0; curViu = false; }
            let esqGlow = 0, esqFosc = 0;
            if (ESQUELET && ANELL_LIM && ANELL_LIM.length) {
                const { S } = ESQ(ANELL_LIM.length), tS = T0 + RETARD * S, tFi = T0 + RETARD * 0.95 + (T1 - T0) * SOL;
                esqGlow = 1 - rampE(T0 + RETARD * 0.65, tFi, s);
                esqFosc = rampE(T0 - 0.04, T0 + RETARD * S * 0.5, s) * (1 - rampE(tS, tS + RETARD * 0.35, s));
            }
            const GLOW_A = 0.9, GLOW_C = 0.9, FOSC = 0.65;
            let dib = 0;
            fragAbans();
            for (let i = 0; i < ordreE.length; i++) {
                const o = ordreE[i], p = o.p, ve = o.ve;
                const esc = FOC / o.prof;
                const e = 0.70 * pla + esc * (1 - pla);
                let sx = cx + o.px * e, sy = cy + o.py * e, relF = 1, rdx = 0, rdy = 0, kvU = 1;
                if (relP > 0.001) {
                    const X = o.px * e, Y = o.py * e, Z = ((o.q.h1 - relH.mn) / relH.sp - 1) * relR * REL_H * relP * (1 - 0.6 * FRG.v);
                    const proj = Zz => { const Y2 = Y * relC - Zz * relS, d = Y * relS + Zz * relC, f = relP0 / (relP0 - d); return [cx + X * f, cy + Y2 * f, f]; };
                    const A = proj(Z); sx = A[0]; sy = A[1]; relF = A[2];
                    const lit = ANELL[o.q.kr] * relP;
                    if (lit > 0.001) {
                        const t = (o.q.r0 - relH.mnK[o.q.kr]) / relH.spK[o.q.kr], B = proj(Z + Math.sin(Math.PI * t) * relH.spK[o.q.kr] * 0.70 * kDiag * REL_CRESTA_K * lit);
                        rdx = B[0] - A[0]; rdy = B[1] - A[1]; relF = B[2]; } }
                const sx0 = sx, sy0 = sy;
                if (ambMolla) {
                    const u = Math.min(1, o.q.r0 / RMAX_E) * (NF - 1), b = Math.min(NF - 2, u | 0), f = u - b;
                    const fx = FX[b] + (FX[b + 1] - FX[b]) * f, fy = FY[b] + (FY[b + 1] - FY[b]) * f, kd = (FD[b] + (FD[b + 1] - FD[b]) * f) / DM;
                    const kv = kd / escT * (1 + (escT - 1) * pla); kvU = kv;
                    sx = fx + (sx - cx) * kv; sy = fy + (sy - cy) * kv; }
                else if (escT !== 1) { const kv = 1 + (escT - 1) * pla; kvU = kv; sx = cx + (sx - cx) * kv; sy = cy + (sy - cy) * kv; }
                { const aK = altK[o.q.kr]; if (aK > 0) { const kv2 = 1 + (escK[o.q.kr] - 1) * pla;
                    sx += (oxK[o.q.kr] + (sx0 - cx) * kv2 - sx) * aK; sy += (oyK[o.q.kr] + (sy0 - cy) * kv2 - sy) * aK; kvU += (kv2 - kvU) * aK; } }
                const hx = sx, hy = sy; sx += rdx * kvU; sy += rdy * kvU + dyK[o.q.kr];
                if (p === sondaE && window.MESURA && MESURA.mou) MESURA.mou('patró', sx, sy);
                { const sK_ = FRGS.get(o.q.kr); if (sK_ && sK_.nec && sK_.nec.has(p.n)) posH.set(p.n, [sx, sy]); }
                if (sx < -80 || sx > W + 80 || sy < -80 || sy > H + 80) continue;
                if (ambProj && curDins && pla > 0.5) { const dd = (hx - curX) ** 2 + (hy - curY) ** 2; if (dd < anellD) { anellD = dd; anellK = o.q.kr; } }
                const aT = o.prof < PROP ? Math.max(0, o.prof / PROP)
                                         : 0.30 + 0.70 * (1 - Math.min(1, o.prof / ZFAR));
                const aV = 0.16 + 0.84 * Math.pow(Math.max(0, 0.5 - o.vz * 0.5), 1.35);
                const mT = p.cos * (KC * pla + esc * (1 - pla)) * relF;
                const mF = p.cos * (0.62 + 0.76 * p.capa) * (RREF * UNI * e / 190) * 0.80;
                let cos = (mT * (1 - ve) + mF * ve) * (1 + o.q.ex * CUR_T) * (1 + 0.25 * ANELL[o.q.kr] * pla);
                const stK = FRGS.get(o.q.kr);
                let numR = -1, numE = 0;
                if (stK && stK.par) { const b_ = stK.par.get(p.n); if (b_ !== undefined) { cos *= 1 + stK.v * pla * (b_ === stK.aquí ? 1.6 : 1.2) * (1 - stK.exp);
                    if (stK.v > 0.5 && stK.exp > 0.02) { numR = b_; numE = stK.exp; } } }
                const resp = stK && stK.respon ? stK.respon.get(p.n) || 0 : 0; if (resp) cos *= 1 + 1.6 * resp * pla;
                const iT = p.alfa;
                let iF = p.alfa * (0.34 + 0.66 * p.capa);
                if (p.lliga) iF = Math.max(iF, p.alfa * 0.42);
                const tinta0 = iT * (1 - ve) + iF * ve;
                let alfa = tinta0 * (pla + (1 - pla) * (aT * (1 - ve) + aV * ve));
                alfa += (1 - alfa) * o.q.ex * CUR_T;
                if (o.q.so !== undefined) alfa *= 1 - pla + pla * llum(o.q.so);
                if (GRAELLA) deixa(sx, sy, 0, p);
                if (FILLS.length) alfa *= 1 - pla + pla * esvaeix(sx, sy);
                alfa *= marxa(p.n);
                if (anellMàx > 0.001) { const lit = ANELL[o.q.kr] * pla; alfa *= 1 - 0.5 * (anellMàx * pla - lit); alfa += (1 - alfa) * 0.6 * lit; }
                if (FRG.v > 0.001) alfa *= 1 - Math.max(0, FRG.v - (stK ? stK.v : 0)) * pla;
                if (stK && stK.exp > 0.001 && !(stK.par && stK.par.get(p.n) === stK.aquí)) alfa *= 1 - 0.72 * stK.exp * pla;
                if (resp) alfa += (1 - alfa) * resp * pla;
                if (esqGlow > 0 && p.lliga) { const g_ = esqGlow * ve; alfa += (1 - alfa) * GLOW_A * g_; cos *= 1 + GLOW_C * g_; }
                else if (esqFosc > 0 && !p.lliga) alfa *= 1 - FOSC * esqFosc * (1 - ve);
                                if (alfa < 0.03 || cos < 1.0) continue;
                ctx.globalAlpha = Math.min(1, alfa);
                ctx.fillStyle = '#fff';
                const mida = Math.round(cos * 2) / 2;
                if (numR >= 0) { numsH.push([sx, sy, numR, numE, stK.aquí, stK.v]); alfa *= 1 - numE; if (alfa < 0.03) continue; ctx.globalAlpha = Math.min(1, alfa); }
                const sobreF = FRG.v > 0.01 && rectsFora.length && sobreFoto(sx, sy);
                if (sobreF) ctx.globalCompositeOperation = 'difference';
                if (!FRAG || !fragSigne(p, sx, sy, mida)) caràcter(p.ch, sx, sy, mida);
                if (sobreF) ctx.globalCompositeOperation = 'source-over';
                dib++;
            }
            if (fonts) for (const f of fonts) { const e = f.e; if (!e || f.pla < 0.01 || e.n !== peuFlat.length) continue;
                const RT = e.R / 0.7;
                { let mk = 0, mo = 0; for (let b = 0; b < NF; b++) { if (f.fr.k[b] > mk) mk = f.fr.k[b]; mo = Math.max(mo, Math.abs(f.fr.x[b]) + Math.abs(f.fr.y[b])); }
                  const Rb = f.k * mk * RT * 1.1 + mo + 40, qx = Math.max(-40, Math.min(W + 40, f.x0)), qy = Math.max(-40, Math.min(H + 40, f.y0));
                  if (Math.hypot(f.x0 - qx, f.y0 - qy) > Rb) continue; }
                for (let i = 0; i < e.n; i++) {
                    const q = peuFlat[i], p = q.p, ca = Math.cos(e.a[i]), sa = Math.sin(e.a[i]);
                    const u = Math.min(1, e.r[i] / RT) * (NF - 1), b = Math.min(NF - 2, u | 0), fu = u - b, fr = f.fr;
                    const fxo = fr.x[b] + (fr.x[b + 1] - fr.x[b]) * fu, fyo = fr.y[b] + (fr.y[b + 1] - fr.y[b]) * fu, kd = fr.k[b] + (fr.k[b + 1] - fr.k[b]) * fu;
                    const cxf = f.x0 + fxo, cyf = f.y0 + fyo;
                    const x0 = cxf + f.k * kd * e.r[i] * ca, y0 = cyf + f.k * kd * e.r[i] * sa; if (x0 < -40 || x0 > W + 40 || y0 < -40 || y0 > H + 40) continue;
                    const so = ones(x0, y0), fl = GO * so, r = f.k * kd * (e.r[i] + e.dv[i] * fl), a = e.a[i] + e.av[i] * fl;
                    if (GRAELLA) deixa(cxf + r * Math.cos(a), cyf + r * Math.sin(a), f.ix, p);
                    const alfa = p.alfa * pla * f.pla * llum(so) * (FILLS.length ? esvaeix(x0, y0) : 1) * marxa(p.n), cos = p.cos * f.kc;
                    if (alfa < 0.03 || cos < 1) continue;
                    ctx.globalAlpha = Math.min(1, alfa); ctx.fillStyle = '#fff';
                    caràcter(p.ch, cxf + r * Math.cos(a), cyf + r * Math.sin(a), Math.round(cos * 2) / 2); dib++; } }
            for (const F of FILLS) { const L = F.f.L, c = F.f.c;
                for (let n = 1; n <= NTOT; n++) { const r0 = c * Math.pow(n, L.pow); if (r0 > F.R) break;
                    const a0 = n * L.theta + L.fase, X = F.x + r0 * Math.cos(a0), Y = F.y + r0 * Math.sin(a0);
                    if (X < -40 || X > W + 40 || Y < -40 || Y > H + 40) continue;
                    const mf = marxa(n); if (mf < 0.03) continue;
                    const rv = c * Math.pow(n + PAS_F, L.pow), av = (n + PAS_F) * L.theta + L.fase, fre = suauE((r0 / Math.max(1, F.R)) / 0.12);
                    const so = ones(X, Y), g = GO * so * fre, tt = L.tinter[n - 1];
                    let pa = null, pb = null, da = CEL_F * 1.2, db = da;
                    if (GRAELLA) { const gx = Math.floor(X / CEL_F), gy = Math.floor(Y / CEL_F);
                        for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const gg = GRAELLA.get((gx + u) + ':' + (gy + v)); if (!gg) continue;
                            for (let z = 0; z < gg.length; z += 4) { const d = Math.hypot(gg[z] - X, gg[z + 1] - Y);
                                if (gg[z + 2] === F.mi) { if (d < da) { da = d; pa = gg[z + 3]; } } else if (gg[z + 2] === F.mj && d < db) { db = d; pb = gg[z + 3]; } } } }
                    let ch = tt.ch, al = tt.alfa, co = tt.cos;
                    if (pa && pb) { const prop = 1 - (da + db) / (2 * CEL_F * 1.2);
                        ch = PES[Math.min(2, Math.round((CAL[pa.ch] + CAL[pb.ch]) / 2 + 0.6 * prop))]; al = (pa.alfa + pb.alfa) / 2; co = (pa.cos + pb.cos) / 2; }
                    else if (pa || pb) { const q_ = pa || pb; ch = q_.ch; al = q_.alfa; co = q_.cos; }
                    const alfa = al * pla * F.pla * (1 - suauE((r0 / F.R - 0.8) / 0.2)) * llum(so) * mf, cos = co * KC;
                    if (alfa < 0.03 || cos < 1) continue;
                    ctx.globalAlpha = Math.min(1, alfa); ctx.fillStyle = '#fff';
                    caràcter(ch, X + (F.x + rv * Math.cos(av) - X) * g, Y + (F.y + rv * Math.sin(av) - Y) * g, Math.round(cos * 2) / 2); dib++; } }
            if (joCru && ambProj) { anellJo = anellK; mostraAnell(anellK >= 0 && pla > 0.5 ? anellK : -1);
                const ara = Date.now(); if (anellK !== anellDit || (tCurHome > tAnellDit && ara - tAnellDit > 250)) { anellDit = anellK; tAnellDit = ara; PRESENCIA.posa('anell', { k: anellK, t: tCurHome || ara }); } }
            else { anellJo = -1; mostraAnell(-1); }
            if (ÉS_HOME) mapaHits = [];
            let sobreN = false;
            for (const [kF, FR_] of FRGS) { if (!FR_.f || FR_.v <= 0.05 || pla <= 0.5) continue; lletraFi(); const M = FR_.f.extra.mapa, am = suauE((FR_.v - 0.3) / 0.7) * pla;
                const camíFet = FR_.camí;
                const finsF = am * camíFet * M.camí.length, fins = Math.floor(finsF), part = finsF - fins;
                const traça = () => { ctx.beginPath(); let d = false, ant = null;
                    for (let i_ = 0; i_ < fins; i_++) { const pp = posH.get(FR_.vei.get(M.camí[i_])); if (!pp) { d = false; ant = null; continue; }     if (d) ctx.lineTo(pp[0], pp[1]); else { ctx.moveTo(pp[0], pp[1]); d = true; } ant = pp; }
                    const nx = fins < M.camí.length ? posH.get(FR_.vei.get(M.camí[fins])) : null;
                    if (ant && nx && part > 0) ctx.lineTo(ant[0] + (nx[0] - ant[0]) * part, ant[1] + (nx[1] - ant[1]) * part); };
                ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.globalAlpha = 0.85 * am; ctx.strokeStyle = BLAU; ctx.lineWidth = 7; traça(); ctx.stroke();
                ctx.globalAlpha = am; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 + 0.6 * FR_.exp; ctx.lineCap = 'butt'; ctx.setLineDash([3, 3]); traça();
                ctx.stroke(); ctx.restore();
                for (const q_ of M.par) { const pp = posH.get(FR_.vei.get(q_.n)); if (!pp) continue;
                    if (Math.hypot(curX - pp[0], curY - pp[1]) < 16) sobreN = true;
                    mapaHits.push({ k: kF, b: q_.b, x: pp[0], y: pp[1] }); }
            }
            if (numsH.length) { lletraFi(); ctx.font = COS + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
                for (const [x_, y_, b_, e_, aq_, v_] of numsH) { const és = b_ === aq_, t_ = String(b_ + 1);
                    ctx.globalAlpha = suauE((v_ - 0.3) / 0.7) * pla * (és ? 1 : 0.7) * e_;
                    if (és) { const g = ctx.measureText(t_).width / 2 + ctx.measureText('[').width * 0.9; ctx.fillText(t_, x_, y_); ctx.fillText('[', x_ - g, y_); ctx.fillText(']', x_ + g, y_); }
                    else ctx.fillText(t_, x_, y_); } }
            if (FRGS.size || FRG.sobre) { ctx.globalAlpha = 1; if (sobreN !== FRG.sobre) { FRG.sobre = sobreN; document.body.style.cursor = sobreN ? 'pointer' : ''; } }
            lletraFi();
            return dib;
        }
        function bucle() {
            rectsNav = [];
            if (PENDENTS.size) afegeixPendents();
            if (DE_CASA && !morfIni) {
                if (vistosAbout.length > 200 || ++morfN > 90) iniciaMorf(); else { vistosAbout.length = 0; capturant = true; }
            } else if (capturant) vistosAbout.length = 0;
            PER_OBJ = OBJ_ON && OBJ.abans(W, H, ob);
            const tall0 = performance.now();
            const temps = (performance.now() - t0) / 1000;
            miraSurt(temps);
            ctx.globalAlpha = 1;
            ctx.globalAlpha = 1; ctx.fillStyle = BLAU;
            ctx.fillRect(0, 0, W, H);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const dt = Math.min(0.05, (performance.now() - tPrev) / 1000);
            tPrev = performance.now();
            if (!ENTRADA && !document.body.classList.contains('arribat')) {
                document.body.classList.add('arribat');
            }
            if (ENTRADA) {
                const rail = document.getElementById('rail');
                const tot = Math.max(1, rail.offsetHeight - innerHeight);
                sE = document.body.classList.contains('arribat') ? 1
                   : Math.max(0, Math.min(1, scrollY / tot));
                azim += dt * 0.085;
                naix = 1; muntaPendent = false;
                uiT = Math.max(0, Math.min(1, uiT +
                      dt / 0.55 * (document.body.classList.contains('arribat') ? 1 : -3)));
                UI_A = suau(uiT);
                if (sE > 0.02) CARREGA.prepara('projectes', ['projectes.html', ...PROJECTES.flatMap(pr => pr.imgs || [])]);
                if (passaFet === 2 && sE < 0.9) passaFet = 0;
                if (sE < 1) {
                    const UNI_E = Math.min(W, H) * 0.44 / Math.max(0.5, ABAST);
                    const D_E = Math.min(W, H) * 3.10;
                    if (ÉS_HOME && FRG.v > 0.01) pintaPecesFora();
                    PER_FORA = ÉS_HOME && typeof FORA !== 'undefined' && !!FORA; if (PER_FORA) FORA.abans(W, H, 1 - Math.min(1, sE / 0.14));
                    lletraBase();
                    dibuixaEntrada(sE, {
                        FOC: D_E, DIST: D_E, UNI: UNI_E, azim,
                        ce: Math.cos(-0.13), se: Math.sin(-0.13),
                        cx: W / 2, cy: H / 2, TEMPS_E: temps
                    });
                    if (PER_FORA) { PER_FORA = false; lletraFi(); FORA.despres(ctx); }
                    ctx.globalAlpha = 1;
                    requestAnimationFrame(bucle);
                    return;
                }
                if (!document.body.classList.contains('arribat')) {
                    if (passaFet === 0) passaFet = 1;
                    else if (passaFet === 1 && CARREGA.pot('projectes')) { passaFet = 2;
            desaRelleu('relleu-tunel', { t: Date.now(), W, H, llavor: NUCLI.LLAVOR, azim, temps });
                        location.href = 'projectes.html';
                    }
                }
            }
            if (naix < 1 && !(OBRA && morfant)) {
                naix = Math.min(1, naix + dt / T_NEIX);
                if (naix >= 1 && muntaPendent) { muntaPendent = false; assignaSignes(); }
            }
            const construint = naix < 0.88;
            obAbans = ob;
            if (tornant) {
                if (tallaTorna) entraK = Math.max(0, entraK - dt / 0.5);
                else entraK = Math.max(0, 1 - (performance.now() - tTorna) / 1000 / T_ALLUNYA);
                if (entraK <= 0) { tornant = false; tallaTorna = false; TORNA_N = null; }
            }
            if (entrant) {
                entraK = Math.min(1, (performance.now() - tEntra) / 1000 / T_ACOSTA);
                demana = actiu = kEntra; fugida = 0;
                ob = 0;
                if (entraK >= 1 && CARREGA.pot('p' + kEntra)) acabaEntrar();
            }
            const relleu = !entrant && actiu >= 0 && demana >= 0 && demana !== actiu;
            if (entrant) {} else if (relleu) {
                sortints.push({ k: actiu, ob: 0.30 * suau(ob) + 0.70 * ob,
                                dis: 0, fotos: fotoPos });
                const ja = sortints.findIndex(x => x.k === demana);
                if (ja >= 0) { torna[demana] = 0; sortints.splice(ja, 1); }
                fugida = 0;
                sessio++; actiu = demana; ob = 0;
                colocaFotos();
            } else if (actiu >= 0 && demana === actiu) {
                fugida = 0;
                ob = Math.min(1, ob + dt / T_OBRE);
            } else {
                ob = Math.max(0, ob - dt / (demana >= 0 ? T_RELLEU : T_SURT));
                if (ob <= 0) {
                    if (demana >= 0 && demana !== actiu) { sessio++; }
                    actiu = demana; ob = 0; fugida = 0;
                    if (actiu >= 0) colocaFotos();
                }
            }
            for (let i = sortints.length - 1; i >= 0; i--) {
                const S = sortints[i];
                S.dis += dt / T_DES;
                if (S.dis >= 1) { torna[S.k] = 0; sortints.splice(i, 1); }
            }
            for (let k = 0; k < torna.length; k++)
                if (torna[k] < 1) torna[k] = Math.min(1, torna[k] + dt / T_TORNA);
            for (let k = 0; k < PROJECTES.length; k++) {
                { const v_ = finestraDe(k) && naix > 0.6 ? 1 : 0; mapaA[k] = (mapaA[k] || 0) + Math.max(-dt / 1.3, Math.min(dt / 1.3, v_ - (mapaA[k] || 0))); }
                const vol = ésFora(k) && !(entrant && k === kEntra) ? 1 : 0;
                fora[k] = (fora[k] || 0) + Math.max(-dt / T_FORA, Math.min(dt / T_FORA, vol - (fora[k] || 0)));
            }
            const oE = 0.30 * suau(ob) + 0.70 * ob;
            for (let k = 0; k < obre.length; k++)
                obre[k] = (k === actiu) ? oE : 0;
            for (const S of sortints) if (S.k !== actiu) obre[S.k] = S.ob;
            const volLayout = apropat() ? 0 : (demana >= 0 || ob > 0.02 || sortints.length) ? 1 : 0;
            layout += (volLayout - layout) * (1 - Math.pow(0.004, dt));
            const atencio = oE;
            if (!morfant) azim += dt * 0.085 * (apropat() ? 1 - suau(entraK) : 1);
            const ca = Math.cos(azim), sa = Math.sin(azim);
            const ELEV = -0.13, ce = Math.cos(ELEV), se = Math.sin(ELEV);
            const ESP = espai(), MESP = Math.min(ESP.w, ESP.hMin);
            const UNI = MESP * (0.44 - 0.06 * layout) / Math.max(0.5, ABAST);
            const DIST = MESP * 3.10;
            const FOC = MESP * 3.10;
            const TALL = TALL_CAMP;
            const costatLlista = -LAT;
            const colX = ESP.x + ESP.w / 2 - LAT * ESP.w * ((ESP.compartit ? 0.25 : 0) + 0.30 * layout * (ESP.compartit ? 0.4 : 1));
            colXAra = colX;
            const fCol = ESP.compartit && ESP.finestres ? ESP.finestres.find(f => colX >= f.x && colX <= f.x + f.w) : null;
            const colY = fCol ? fCol.y + fCol.h / 2 : ESP.y + ESP.h / 2;
            const MARGE_NAV = 40;
            const UI_DALT = 112;
            const ancX = ESP.x + ESP.w / 2 + LAT * ESP.w * 0.21, ancY = ESP.y + ESP.h * 0.47;
            const PROF_SIGNE = DIST * 0.62;
            const kZ = entrant ? Math.max(0, (entraK - 0.3) / 0.7) : entraK;
            const eK = apropat() ? kZ * kZ * (2 - kZ) : 0;
            const zCm = apropat() ? llocs[kEntra].z * (entrant ? suau(Math.min(1, entraK / 0.45)) : eK) : 0;
            zoomFinal = entrant ? 1 + (Math.min(W, H) * 0.31 / Math.max(1, (radis[kEntra] || RREF) * UNI) - 1) : 1; colXFinal = colX;
            const zoomEm = apropat() ? 1 + eK * (Math.min(W, H) * 0.31 / Math.max(1, (radis[kEntra] || RREF) * UNI) - 1) : 1;
            const kc = camInit ? 1 - Math.pow(0.0005, dt) : 1; camInit = true;
            zCv += (zCm - zCv) * kc; zoomEv += (zoomEm - zoomEv) * kc;
            const zC = zCv, zoomE = zoomEv;
            function projecta(x, y, z) {
                z -= zC;
                const wx = x * ca - y * sa, wy = x * sa + y * ca;
                const cy2 = z * ce - wy * se;
                const cz2 = wy * ce + z * se;
                const X = wx * UNI, Y = cy2 * UNI, Z = cz2 * UNI;
                const prof = DIST / zoomE - Z;
                const e = FOC / Math.max(60, prof);
                const kA = ajustT ? 1 - suau(Math.min(1, (performance.now() - tTorna) / 1000 / 1.1)) : 0;
                const mA = 1 + (ajustT ? ajustT.m - 1 : 0) * kA, dxA = ajustT ? ajustT.dx * kA : 0, dyA = ajustT ? ajustT.dy * kA : 0;
                return { sx: colX + X * e * mA + dxA, sy: colY - Y * e * mA + dyA, prof, e: e * mA };
            }
            if (tornant && !ajustT && TORNA_N) {
                const P = punts[kEntra], Lz = llocs[kEntra].z, parells = [];
                for (const p of P) { const g = TORNA_N.get(p.n); if (g && !p.lliga) parells.push([p, g]); }
                const mostra = parells.filter((_, i) => i % Math.max(1, Math.floor(parells.length / 240)) === 0);
                const veu = (az, p) => { const c = Math.cos(az), s_ = Math.sin(az), z = Lz + p.az - zC;
                    const wx = p.ax * c - p.ay * s_, wy = p.ax * s_ + p.ay * c, cy2 = z * ce - wy * se, cz2 = wy * ce + z * se;
                    const e = FOC / Math.max(60, DIST / zoomE - cz2 * UNI); return [colX + wx * UNI * e, colY - cy2 * UNI * e]; };
                let millor = null;
                if (mostra.length > 20) for (let i = 0; i < 360; i++) {
                    const az = i / 360 * TAU, V = mostra.map(([p]) => veu(az, p));
                    let vx = 0, vy = 0, gx = 0, gy = 0; V.forEach((v, j) => { vx += v[0]; vy += v[1]; gx += mostra[j][1].x; gy += mostra[j][1].y; });
                    vx /= V.length; vy /= V.length; gx /= V.length; gy /= V.length;
                    let uu = 0, uv = 0; V.forEach((v, j) => { const ux = v[0] - vx, uy = v[1] - vy; uu += ux * ux + uy * uy; uv += ux * (mostra[j][1].x - gx) + uy * (mostra[j][1].y - gy); });
                    const m = uu > 0 ? uv / uu : 1; let e = 0;
                    V.forEach((v, j) => { e += (gx + (v[0] - vx) * m - mostra[j][1].x) ** 2 + (gy + (v[1] - vy) * m - mostra[j][1].y) ** 2; });
                    if (!millor || e < millor.e) millor = { e, az, m, dx: gx - colX - (vx - colX) * m, dy: gy - colY - (vy - colY) * m };
                }
                ajustT = millor || { m: 1, dx: 0, dy: 0 };
                if (millor) azim = millor.az;
            }
            const eSigne = FOC / PROF_SIGNE;
            const rAnc = RREF * UNI * eSigne;
            const SORTIDA = 0.13;
            const yFora0 = H * SORTIDA, yFora1 = H * (1 - SORTIDA);
            const xSurt = vora(costatLlista, MARGE_NAV);
            const ySurt = yFora0 + 30;
            const SURT_R = 26;
            const dSurt = SENSE_CREU ? Infinity : Math.hypot(mx - xSurt, my - ySurt);
            const prSurt = layout * (1 - Math.min(1, dSurt / (SURT_R * 3.2)));
            const zones = [];
            let xMax = 0, yMin = 1e9, yMax = -1e9;
            for (let k = 0; k < punts.length; k++) {
                const c = projecta(0, 0, llocs[k].z);
                const r = radis[k] * UNI * c.e;
                zones.push({ x: colX, y: c.sy, r });
                xMax = Math.max(xMax, r);
                yMin = Math.min(yMin, c.sy - r); yMax = Math.max(yMax, c.sy + r);
            }
            const N = punts.length;
            const MENU_COS = COS, MENU_PAS = Math.round(MENU_COS * 1.25);
            const menuBloc = N * MENU_PAS;
            const yDaltLl = UI_DALT - MENU_PAS / 2, yPuntaLl = Math.max(navSobre(costatLlista) + NUCLI.FIBS[5], (puntaY !== null ? puntaY : yMin) - MENU_PAS * (N - 1) - MENU_PAS / 2);
            const yLlVol = yPuntaLl + (yDaltLl - yPuntaLl) * layout;
            const sobreLl = llPrev && my > llPrev.y0 - 6 && my < llPrev.y1 + 6 && (llPrev.dreta ? mx > llPrev.x - llPrev.w - 40 && mx < llPrev.x + 20 : mx > llPrev.x - 20 && mx < llPrev.x + llPrev.w + 40);
            if (llY === null) llY = yLlVol; else if (!sobreLl) llY += (yLlVol - llY) * (1 - Math.pow(0.0005, dt));
            const menuY0 = LLISTA_BAIX ? llY : H / 2 - menuBloc / 2;
            const menuX = vora(costatLlista, MARGE_NAV);
            const dreta = costatLlista > 0;
            ctx.font = MENU_COS + 'px ' + FONT;
            let ampleMenu = 0;
            for (let k = 0; k < N; k++)
                ampleMenu = Math.max(ampleMenu, ctx.measureText(PROJECTES[k].nom).width);
            llPrev = { x: menuX, w: ampleMenu, dreta, y0: menuY0, y1: menuY0 + N * MENU_PAS };
            const vNomAra = LLISTA_BAIX ? 1 : Math.max(1 - layout, menuProp);
            const ampleZona = 26 + (20 + ampleMenu) * vNomAra;
            const menuFila = (px, py) => {
                const d = dreta ? menuX - px : px - menuX;
                if (d < -14 || d > ampleZona) return -1;
                if (py < menuY0 - 6 || py > menuY0 + menuBloc + 6) return -1;
                const f = Math.floor((py - menuY0) / MENU_PAS);
                return Math.max(0, Math.min(N - 1, N - 1 - f));
            };
            function bandaEntre(py, y0, y1) {
                const f = Math.floor((py - y0) / ((y1 - y0) / N));
                return Math.max(0, Math.min(N - 1, N - 1 - f));
            }
            let dem = -1;
            if (layout > 0.02) {
                const fMenu = menuFila(mx, my);
                const costatObjecte = LAT > 0 ? (mx > ESP.x + ESP.w * TALL) : (mx < ESP.x + ESP.w * (1 - TALL));
                if (dSurt < SURT_R || volSurt) {
                    dem = -1;
                } else if (fMenu >= 0) {
                    dem = fMenu;
                } else if (costatObjecte) {
                    dem = actiu >= 0 ? actiu : demana;
                } else if (my >= yFora0 && my <= yFora1) {
                    dem = bandaEntre(my, yFora0, yFora1);
                }
            } else {
                const ampla = Math.max(xMax * 1.45, Math.min(W, H) * 0.20);
                const alt0 = Math.max(yFora0, yMin - H * 0.05);
                const alt1 = Math.min(yFora1, yMax + H * 0.05);
                if (alt1 > alt0 && Math.abs(mx - colX) <= ampla
                    && my >= alt0 && my <= alt1)
                    dem = bandaEntre(my, alt0, alt1);
                if (dem < 0) dem = menuFila(mx, my);
            }
            { const o_ = opcióSota(mx, my); if (o_) dem = o_.k; }
            posaEnllaç(dem >= 0 && PROJECTES[dem] && PROJECTES[dem].pagina && !encaraNo() && !entrant && tSurt === null && !esperaMoure && !zonaSurt(mx, my) ? dem : -1);
            for (let k = 0; k < forcat.length; k++) if (forcat[k] >= 0) dem = k;
            if (construint) dem = -1;
            if (tSurt !== null) dem = -1;
            if (esperaMoure) dem = -1;
            if (tornant && dem >= 0) tallaTorna = true;
            const demLocal = dem;
            if (typeof PRESENCIA !== 'undefined' && espL && espL.compartit) {
                const remot = PRESENCIA.finestres().filter(f => f.vista === 'projectes' && f.extra && f.extra.cursor).sort((a, b) => b.extra.cursor.t - a.extra.cursor.t)[0];
                if (remot && remot.extra.cursor.t > tCursor) dem = remot.extra.cursor.k;
                else if (tCursor && (dem !== cursorDit || (tCursor > tDit && Date.now() - tDit > 250))) { cursorDit = dem; tDit = Date.now(); PRESENCIA.posa('cursor', { k: dem, t: tCursor }); }
            }
            if (typeof PRESENCIA !== 'undefined' && !ÉS_HOME && !construint && tSurt === null && !esperaMoure) {
                const h = PRESENCIA.finestres().filter(f => f.vista === 'index' && f.extra && f.extra.anell).sort((a, b) => b.extra.anell.t - a.extra.anell.t)[0];
                if (h && h.extra.anell.t > tCursor) { const kk = h.extra.anell.k; dem = kk >= 0 && kk < PROJECTES.length ? kk : -1; } }
            demanaMeu = dem === demLocal;
            demana = dem;
            if (typeof PRESENCIA !== 'undefined' && !ÉS_HOME && actiu !== actiuDit) { actiuDit = actiu; PRESENCIA.posa('actiu', actiu); }
            if (sE >= 1) {
                const porta = dem >= 0 && PROJECTES[dem] && PROJECTES[dem].pagina;
                document.body.style.cursor = porta ? 'pointer' : 'crosshair';
            }
            const volMenu = menuFila(mx, my) >= 0 ? 1 : 0;
            menuProp += (volMenu - menuProp) * (1 - Math.pow(0.004, dt));
            const obs = [];
            if (vNomAra > 0.02) {
                for (let k = 0; k < N; k++) {
                    const y = menuY0 + MENU_PAS * (N - 1 - k) + MENU_PAS / 2;
                    const amp = (34 + ctx.measureText(PROJECTES[k].nom).width) * vNomAra;
                    const cua = 12 * vNomAra;
                    obs.push({
                        x0: dreta ? menuX - amp : menuX - cua,
                        x1: dreta ? menuX + cua : menuX + amp,
                        y: y
                    });
                }
            }
            const OB_JUNT = MENU_PAS * 1.35;
            const OB_R = Math.min(W, H) * 0.034;
            const OB_A0 = OB_R * 2.6, OB_A1 = OB_R * 7.0;
            const OB_ONA = 0.013;
            const tall1 = performance.now();
            buf.length = 0;
            const ancora = [];
            for (let k = 0; k < punts.length; k++) {
                const P = punts[k], o = obre[k], Lz = llocs[k].z;
                const Sk = (k !== actiu) ? sortints.find(x => x.k === k) : null;
                const gir = temps * 0.42;
                const cg = Math.cos(gir), sg = Math.sin(gir);
                for (let i = 0; i < P.length; i++) {
                    const p = P[i];
                    const viu = o > 0 && !p.lliga;
                    const us = viu ? suau((o - p.t0) / p.dt) : 0;
                    const ua = viu ? suau((o - p.ta) / p.da) : 0;
                    const fv = viu ? suau((o - p.tv0) / Math.max(0.02, p.ta - p.tv0)) : 0;
                    const u = fv;
                    let desp = 0;
                    const naixK = Math.min(naix, 1 - (fora[k] || 0));
                    if (naixK < 1) desp = 1 - suau((naixK - p.tn) / p.dn);
                    const vida = 1 - suau((desp - 0.62) / 0.38);
                    let X = p.ax, Y = p.ay, Z = Lz + p.az;
                    if (desp > 0.001 && ESQUELET && p.ori) {
                        const r0 = Math.hypot(p.ax, p.ay), a0 = Math.atan2(p.ay, p.ax);
                        let da = p.ori.a - a0; da -= TAU * Math.round(da / TAU);
                        const e_ = desp * desp * (3 - 2 * desp), r_ = r0 + (p.ori.r - r0) * e_, a_ = a0 + da * e_;
                        X = r_ * Math.cos(a_); Y = r_ * Math.sin(a_); Z = Lz + p.az + (p.ori.z - p.az) * e_;
                    } else if (desp > 0.001) {
                        const pasN = Math.round(desp * p.saltN) * p.F * p.sentit;
                        const gN = P[((i + pasN) % P.length + P.length) % P.length];
                        const os_ = ESQUELET && p.lliga;
                        const bo = os_ ? 1 : 1 + desp * (0.55 + p.arc * 1.10);
                        const gg = os_ ? 0 : p.desgir * desp * 0.85;
                        const cN = Math.cos(gg), sN = Math.sin(gg);
                        X = (gN.ax * cN - gN.ay * sN) * bo;
                        Y = (gN.ax * sN + gN.ay * cN) * bo;
                        Z = os_ ? Lz + gN.az : Lz + gN.az * (1 + desp * 0.35) + desp * p.arc * 0.45;
                    }
                    if (us > 0) {
                        const pas = Math.round(us * p.salt) * p.F * p.sentit;
                        const g2 = P[Math.min(P.length - 1, Math.max(0, i + pas))];
                        const w = Math.sin(us * Math.PI);
                        const bo = 1 + w * p.arc * 0.75;
                        const gg = p.desgir * w * 0.5, cgg = Math.cos(gg), sgg = Math.sin(gg);
                        X = (g2.ax * cgg - g2.ay * sgg) * bo;
                        Y = (g2.ax * sgg + g2.ay * cgg) * bo;
                        Z = Lz + g2.az + w * p.arc * 0.30;
                    }
                    const qa = projecta(X, Y, Z);
                    let sx = qa.sx, sy = qa.sy, prof = qa.prof, ddAra = 0;
                    if (fv > 0) {
                        const pas2 = Math.round((1 - ua) * p.salt) * p.F * p.sentit;
                        const g3 = P[Math.min(P.length - 1, Math.max(0, i + pas2))];
                        const dd = Sk ? suau((Sk.dis - 0.45 * p.ordreArr) / 0.55) : 0;
                        ddAra = dd;
                        const kk = (1 - fv) + dd * 1.05;
                        const gA = kk * p.voltes * (LLEI.thm || ANGLE_AURI);
                        const cA = Math.cos(gA), sA = Math.sin(gA);
                        const infla = 1 + kk * (0.85 + 1.60 * p.brac);
                        const ix = g3.bx * infla, iy = g3.by * infla, iz = g3.bz * infla;
                        const jx = ix * cA - iy * sA, jy = ix * sA + iy * cA;
                        const tomba = kk * 1.15 * (0.35 + p.jj);
                        const cT = Math.cos(tomba), sT = Math.sin(tomba);
                        const ky = jy * cT - iz * sT, kz = jy * sT + iz * cT;
                        const bx = jx * cg - ky * sg;
                        const by = jx * sg + ky * cg;
                        const vy = kz * ce - by * se;
                        const vz = by * ce + kz * se;
                        const pb = PROF_SIGNE - vz * UNI;
                        const eb = FOC / Math.max(60, pb);
                        const dx = ancX + bx * UNI * eb;
                        const dy = ancY - vy * UNI * eb;
                        sx += (dx - sx) * fv;
                        sy += (dy - sy) * fv;
                        prof += (pb - prof) * fv;
                    }
                    if (obs.length) {
                        let pes = 0, dS = 0, ux = 0, uy = 0;
                        for (let o = 0; o < obs.length; o++) {
                            const ob2 = obs[o];
                            const qx = Math.max(ob2.x0, Math.min(ob2.x1, sx));
                            const vx = sx - qx, vy = sy - ob2.y;
                            const d1 = Math.hypot(vx, vy);
                            const w = Math.exp(-d1 / OB_JUNT);
                            pes += w; dS += w * d1;
                            const inv = w / Math.max(1e-3, d1);
                            ux += vx * inv; uy += vy * inv;
                        }
                        const dd2 = dS / pes;
                        const nn = Math.hypot(ux, uy);
                        if (nn > 1e-6 && dd2 < OB_A1) {
                            ux /= nn; uy /= nn;
                            const r0 = OB_R
                                * (0.50 + 0.90 * p.capa)
                                * (1 + 0.20 * Math.sin(sy * OB_ONA + LLEI.fase))
                                * (0.90 + 0.20 * w1(p.n * 3));
                            let emp = Math.sqrt(dd2 * dd2 + r0 * r0) - dd2;
                            emp *= 1 - suau((dd2 - OB_A0) / (OB_A1 - OB_A0));
                            sx += ux * emp; sy += uy * emp;
                        }
                    }
                    const e = FOC / Math.max(60, prof);
                    if (k === actiu && p.ancIdx !== undefined)
                        ancora[p.ancIdx] = { sx, sy, prof };
                    const qh = necessari[k] && necessari[k].has(p.n) && us > 0 ? projecta(p.ax, p.ay, Lz + p.az) : qa;
                    buf.push({ sx, sy, prof, e, p, fig: k, u, dd: ddAra, vida, fx: qh.sx, fy: qh.sy,
                               dim: 1 - 0.30 * Math.sin(u * Math.PI) });
                }
            }
            if (OBJ_ON) OBJ.creix(buf, projecta, punts, llocs);
            buf.sort((a, b) => b.prof - a.prof);
            if (naix < 1) { const tot = [], viu = []; for (const b of buf) { tot[b.fig] = (tot[b.fig] || 0) + 1; if (b.vida > 0.5) viu[b.fig] = (viu[b.fig] || 0) + 1; }
                for (let k = 0; k < PROJECTES.length; k++) aparició[k] = tot[k] ? (viu[k] || 0) / tot[k] : 0; }
            else for (let k = 0; k < PROJECTES.length; k++) aparició[k] = 1;
            if (LLISTA_BAIX && naix >= 1 && layout < 0.05 && !entrant && performance.now() - tPunta > 250) { tPunta = performance.now();
                const ys = []; for (const b of buf) if (b.vida > 0.95 && !b.dd) ys.push(b.sy);
                if (ys.length > 200) { ys.sort((a, b) => a - b); const v = ys[Math.floor(ys.length * 0.003)]; puntaY = puntaY === null ? v : puntaY + (v - puntaY) * 0.5; } }
            const tall2 = performance.now();
            const fotos = [];
            function fuig(F, s) {
                if (F.lw === undefined || F.lw < 1) return;
                const x0 = F.lx, y0 = F.ly, w0 = F.lw;
                const ux = x0 - W / 2, uy = y0 - H / 2;
                const m = Math.hypot(ux, uy) || 1;
                const d = s * s * (Math.max(W, H) * 1.35 + w0);
                fotos.push({ im: F.im, prof: F.prof,
                             x: x0 + ux / m * d, y: y0 + uy / m * d,
                             w: w0, alfa: F.vis === undefined ? 1 : F.vis });
            }
            if (actiu >= 0 && demana < 0 && ob < obAbans - 1e-6 && fugida < 0.001) fugida = 0.0001;
            if (fugida > 0) fugida = Math.min(1, fugida + dt / T_FUGIDA);
            if (actiu >= 0 && ob > 0.95 && !entrant && !tornant && performance.now() - (bucle.tRadi || 0) > 250) { bucle.tRadi = performance.now();
                const ds = []; for (const b of buf) if (b.fig === actiu) ds.push(Math.hypot(b.sx - ancX, b.sy - ancY));
                if (ds.length > 50) { ds.sort((x, y) => x - y); const r = ds[Math.floor(ds.length * 0.85)] / Math.min(espT ? espT.w : W, espT ? espT.h : H);
                    radiReal[actiu] = radiReal[actiu] ? radiReal[actiu] + (r - radiReal[actiu]) * 0.3 : r; } }
            if (actiu >= 0 && fugida <= 0 && performance.now() - tFotosMestra > 250) { tFotosMestra = performance.now();
                const L = fotosMestra(); if (L && L.clau !== fotosClau) adoptaFotos(L);
                if (fotosCanviades) { fotosCanviades = false; publicaFotos(); } }
            if (actiu >= 0 && fugida <= 0) mouFotos(dt, espT ? espT.w : W, espT ? espT.h : H, espT && espT.compartit && espT.finestres ? espT.finestres.map(f => ({ id: f.id, x: f.x - espT.x, y: f.y - espT.y, w: f.w, h: f.h })) : null);
            const OF = espT || ESP;
            if (actiu >= 0 && (ob > 0.02 || fugida > 0) && !finestraDe(actiu)) {
                for (let j = 0; j < fotoPos.length; j++) {
                    const F = fotoPos[j];
                    if (fugida > 0) {
                        const f2 = suau(Math.min(1, fugida * (1 + j * 0.12)));
                        if (f2 < 1) fuig(F, f2);
                        continue;
                    }
                    const v = suau((ob - 0.26 - j * 0.07) / 0.40);
                    if (v <= 0.001) continue;
                    if (!F.orig) {
                        const A0 = ancora[F.anc % Math.max(1, ancora.length)] || ancora[0];
                        F.orig = A0 ? { x: A0.sx - OF.x, y: A0.sy - OF.y } : { x: ancX - OF.x, y: ancY - OF.y };
                    }
                    F.vx = F.orig.x + (F.x - F.orig.x) * v; F.vy = F.orig.y + (F.y - F.orig.y) * v; F.vw = F.w * v;
                    F.lx = OF.x + F.vx;
                    F.ly = OF.y + F.vy;
                    F.lw = F.vw;
                    fotos.push({ im: F.im, prof: F.prof,
                                 x: F.lx, y: F.ly, w: F.lw, alfa: F.vis });
                }
            }
            for (const S of sortints) {
                const s2 = suau(S.dis);
                for (const F of S.fotos) fuig(F, s2);
            }
            fotos.sort((a, b) => b.prof - a.prof);
            const cTram = [0, 0, 0];
            const kF = entrant && centreTram ? suau(Math.min(1, (performance.now() - tEntra) / 800)) : 0;
            for (const f of fotos) {
                const h = f.w * (f.im.naturalHeight / f.im.naturalWidth), sF = 1 - 0.94 * kF;
                const fx = kF ? f.x + (centreTram[0] - f.x) * kF : f.x, fy = kF ? f.y + (centreTram[1] - f.y) * kF : f.y;
                ctx.globalAlpha = Math.min(1, f.alfa) * (1 - kF * kF);
                if (ctx.globalAlpha > 0.01) { const dw = f.w * sF * DPR_F, src = f.im.vid ? fotogramaVídeo(f.im, dw) : f.im.bmpP && dw <= f.im.bmpP.width ? f.im.bmpP : f.im.bmp || f.im;
                    if (src) { ctx.drawImage(src, fx - f.w * sF / 2, fy - h * sF / 2, f.w * sF, h * sF); rectsNav.push([fx - f.w * sF / 2, fy - h * sF / 2, fx + f.w * sF / 2, fy + h * sF / 2]); } }
            }
            const tall3 = performance.now();
            const desaVistos = !entrant || entraK > 0.9, araF = performance.now();
            pintaPecesFora();
            lletraBase(); ctx.fillStyle = '#fff';
            if (desaVistos) vistos.length = 0;
            posMapa.clear();
            for (const b of buf) if (necessari[b.fig] && necessari[b.fig].has(b.p.n)) posMapa.set(b.fig + ':' + b.p.n, [b.fx, b.fy]);
            if (TUNEL && buf.length > 200 && !bucle.relleuFet) { bucle.relleuFet = true; const im = document.getElementById('relleu-tunel');
                if (im) { im.style.opacity = '0'; setTimeout(() => im.remove(), 400); } }
            const estirant = !entrant && !tornant && araF - tEstira < 2500;
            if (!estirant && ESTIRA.size) ESTIRA.clear();
            for (let i = 0; i < buf.length; i++) {
                const b = buf[i];
                const p = b.p;
                const cos = p.cos * (0.62 + 0.76 * p.capa) * (RREF * UNI * b.e / 190) * 0.80;
                let a = p.alfa * (0.34 + 0.66 * p.capa) * b.dim;
                if (b.fig !== actiu) a *= 1 - 0.58 * layout;
                if (apropat() && (b.fig !== kEntra || p.lliga)) a *= restaVisible();
                a *= 1 - 0.62 * menuProp * (1 - b.u);
                if (b.dd) a *= (1 - b.dd) * (1 - b.dd);
                const tk = torna[b.fig];
                if (tk !== undefined && tk < 1) a *= tk;
                if (p.lliga) a = Math.max(a, p.alfa * 0.42 * (1 - 0.25 * layout)) * (apropat() ? restaVisible() : 1);
                a *= b.vida;
                let cosE = apropat() ? Math.min(cos, 2 * MIDA_FORMA) : cos;
                if (ESQUELET && naix < 1 && p.lliga) { const g_ = (1 - suau((naix - 0.65) / 0.30)) * b.vida; a += (1 - a) * 0.9 * g_; cosE *= 1 + 0.9 * g_; }
                if (apropat() && b.fig === kEntra && !p.lliga) { const k = suau(Math.min(1, entraK * 1.25));
                    a += (p.alfa * 0.45 - a) * k; cosE = cos + (Math.max(4, Math.min(14, MIDA_FORMA)) - cos) * k; }
                if (a < 0.03 || cos < 1.0) continue;
                ctx.globalAlpha = Math.min(1, a);
                let xD = b.sx, yD = b.sy, chD = p.ch;
                if (estirant) { const m = estirat(b.fig, p, b.sx, b.sy, araF); xD = m.x; yD = m.y; }
                const gT = tornant && TORNA_N && b.fig === kEntra && !p.lliga ? TORNA_N.get(p.n) : null;
                if (gT) { const kT = suau(Math.min(1, (araF - tTorna) / 1000 / MORF_TORNA));
                    if (kT < 1) { xD = gT.x + (b.sx - gT.x) * kT; yD = gT.y + (b.sy - gT.y) * kT; a = gT.a + (a - gT.a) * kT;
                        cosE = gT.mida + (cosE - gT.mida) * kT; if (kT < 0.5) chD = gT.ch; ctx.globalAlpha = Math.min(1, a); } }
                if (entrant && b.fig === kEntra && !p.lliga) {
                    const kI = suau(Math.min(1, (araF - tEntra) / 850)), g = icona && icona.get(p.n);
                    if (g && kI < 1) { xD = g.x + (b.sx - g.x) * kI; yD = g.y + (b.sy - g.y) * kI; a = g.al + (a - g.al) * kI;
                        cosE = g.mida + (cosE - g.mida) * kI; if (kI < 0.5) chD = g.ch; }
                    else if (!g) a *= kI;
                    ctx.globalAlpha = Math.min(1, a);
                    cTram[0] += b.sx; cTram[1] += b.sy; cTram[2]++;
                }
                if (xD < -60 || xD > W + 60 || yD < -60 || yD > H + 60) { p._x = xD; p._y = yD; continue; }
                { const ma_ = (mapaA[b.fig] || 0) * (1 - b.u), ga_ = ctx.globalAlpha, fo_ = rectsFora.length && sobreFoto(xD, yD);
                  if (ma_ < 0.99) { if (ma_ > 0.01) ctx.globalAlpha = ga_ * (1 - ma_); if (fo_) ctx.globalCompositeOperation = 'difference'; caràcter(chD, xD, yD, Math.round(cosE * 2) / 2); if (fo_) ctx.globalCompositeOperation = 'source-over'; if (ma_ > 0.01) ctx.globalAlpha = ga_; } }
                p._x = xD; p._y = yD;
                if (desaVistos && b.fig === actiu && !(entrant && p.lliga) && vistos.length < 4000) vistos.push([Math.round(b.sx * 10) / 10, Math.round(b.sy * 10) / 10, p.ch, Math.round(cosE * 2) / 2, Math.round(Math.min(1, a) * 100) / 100, p.n]);
            }
            lletraFi();
            pintaMapa();
            { const kF = actiu >= 0 && demana === actiu && ob > 0.35 && !entrant ? actiu : -1, fF = kF >= 0 ? finestraDe(kF) : null;
              posaFitxa(fF && fF.extra.fitxa ? fF : null); }
            const tall4 = performance.now();
            tEstiraAnt = araF;
            if (cTram[2]) centreTram = [cTram[0] / cTram[2], cTram[1] / cTram[2]];
            const uiA = apropat() ? Math.max(0, 1 - entraK * 3) : 1;
            if (uiA < 1) { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'globalAlpha');
                Object.defineProperty(ctx, 'globalAlpha', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v * uiA); } }); }
            if (uiA > 0) {
            ctx.font = MENU_COS + 'px ' + FONT;
            opcions = [];
            const xNom = dreta ? menuX - 20 : menuX + 20;
            for (let k = 0; k < N; k++) {
                const y = menuY0 + MENU_PAS * (N - 1 - k) + MENU_PAS / 2;
                const aqui = (actiu >= 0) ? (k === actiu) : (k === demana);
                const sobre = k === demana;
                ctx.fillStyle = '#fff';
                const ampCel = ctx.measureText('·').width;
                ctx.textAlign = 'center';
                ctx.globalAlpha = UI_A * Math.min(1, (aparició[k] ?? 1) * 8);
                ctx.fillText(aqui ? '×' : '·',
                             menuX + (dreta ? -ampCel / 2 : ampCel / 2), y);
                ctx.textAlign = dreta ? 'right' : 'left';
                const vNom = LLISTA_BAIX ? 1 : Math.max(1 - layout, menuProp);
                if (vNom > 0.01) {
                    ctx.globalAlpha = vNom * UI_A * (1 - 0.5 * (fora[k] || 0));
                    ctx.fillText(nomQueEs(k), xNom, y);
                    if (k === demana && destíFora() && !finestraDe(k)) {
                        const ga_ = ctx.globalAlpha, am_ = ctx.measureText(PROJECTES[k].nom).width, BUIT = NUCLI.FIBS[4], mots = ['allà', 'aquí', 'nova'];
                        const ws = mots.map(m => ctx.measureText(m).width), tot = ws.reduce((a_, b_) => a_ + b_, 0) + BUIT * (mots.length - 1), ta_ = ctx.textAlign;
                        let x_ = dreta ? xNom - am_ - BUIT - tot : xNom + am_ + BUIT;
                        ctx.fillStyle = BLAU; ctx.globalAlpha = 1; ctx.fillRect(x_ - 6, y - 9, tot + 12, 18); ctx.fillStyle = '#fff'; ctx.globalAlpha = ga_; ctx.textAlign = 'left';
                        const o_ = { k, y0: y - MENU_PAS / 2, y1: y + MENU_PAS / 2 };
                        mots.forEach((m, i_) => { ctx.fillText(m, x_, y);
                            opcions.push({ ...o_, què: m, x0: i_ ? x_ - BUIT / 2 : x_ - 8, x1: i_ < mots.length - 1 ? x_ + ws[i_] + BUIT / 2 : x_ + ws[i_] + 8 }); x_ += ws[i_] + BUIT; });
                        ctx.textAlign = ta_;
                    }
                }
            }
            if (layout > 0.01 && !SENSE_CREU) {
                ctx.textAlign = 'center';
                ctx.fillStyle = '#fff';
                ctx.globalAlpha = layout * UI_A;
                ctx.font = Math.round(COS + (TITOL - COS) * prSurt) + 'px ' + FONT;
                ctx.fillText('×', xSurt, ySurt);
            }
            if (actiu >= 0 && layout > 0.01) {
                const v = suau((ob - 0.15) / 0.30) * layout;
                if (v > 0.01) {
                    const xt = vora(LAT, MARGE_NAV);
                    ctx.textAlign = LAT > 0 ? 'right' : 'left';
                    ctx.fillStyle = '#fff';
                    ctx.globalAlpha = v * UI_A;
                    ctx.font = TITOL + 'px ' + FONT;
                    const PR_ = PROJECTES[actiu], ESP_ = PR_.distinció ? NUCLI.FIBS[3] + COS : 0, xN = LAT > 0 ? xt - ESP_ : xt;
                    ctx.fillText(PR_.nom, xN, UI_DALT);
                    ctx.globalAlpha = v * UI_A;
                    ctx.font = COS + 'px ' + FONT;
                    const línies = partFitxa(PR_.peuLlarg || PR_.peu);
                    línies.forEach((l_, i_) => ctx.fillText(l_, xt, UI_DALT + 24 + i_ * Math.round(COS * 1.5)));
                    if (PR_.distinció) { ctx.font = TITOL + 'px ' + FONT; const wN = ctx.measureText(PR_.nom).width; ctx.font = COS + 'px ' + FONT;
                        pintaDistinció(PR_, LAT > 0 ? xt - COS / 2 : xt + wN + NUCLI.FIBS[3] + COS / 2, LAT > 0 ? xN - wN - NUCLI.FIBS[3] : null, v * UI_A, UI_DALT); }
                }
            }
            ctx.textAlign = 'center';
            if (window.MESURA && MESURA.comp) MESURA.comp(!!ESP.compartit);
            if (window.MESURA && MESURA.mou) { if (actiu >= 0 && ob > 0.99 && fugida <= 0) { MESURA.mou('figura', ancX, ancY); fotos.forEach((f, j) => { if (f.alfa > 0.5 && f.x + f.w / 2 > 0 && f.x - f.w / 2 < W) MESURA.mou('foto' + j, f.x, f.y); else MESURA.oblida('foto' + j); }); }
                else { MESURA.oblida('figura'); for (let j = 0; j < 5; j++) MESURA.oblida('foto' + j); } }
            if (window.MESURA && MESURA.escena && araF - (bucle.tEscena || 0) > 250) { bucle.tEscena = araF;
                const caixa = (pts) => { if (pts.length < 20) return null; const xs = pts.map(p => p[0]).sort((a, b) => a - b), ys = pts.map(p => p[1]).sort((a, b) => a - b), q = (v, f) => v[Math.floor(f * (v.length - 1))];
                    return { x0: q(xs, .02), x1: q(xs, .98), y0: q(ys, .02), y1: q(ys, .98), n: pts.length }; };
                const obj = [], col = [];
                for (const b of buf) (b.fig === actiu ? obj : col).push([b.sx, b.sy]);
                const Gf = geoFotos(espT ? espT.w : W, espT ? espT.h : H);
                const r90 = obj.length ? obj.map(p => Math.hypot(p[0] - ancX, p[1] - ancY)).sort((a, b) => a - b)[Math.floor(obj.length * 0.9)] : 0;
                ctx.font = TITOL + 'px ' + FONT; const ampT = actiu >= 0 ? ctx.measureText(PROJECTES[actiu].nom).width : 0, xt = vora(LAT, MARGE_NAV);
                const rectsF = fotos.filter(f => f.alfa > 0.5).map(f => { const h = f.w * (f.im.naturalHeight / f.im.naturalWidth); return [f.x - f.w / 2, f.x + f.w / 2, f.y - h / 2, f.y + h / 2]; });
                const tapa = pts => pts.length ? +(pts.filter(p => rectsF.some(r => p[0] > r[0] && p[0] < r[1] && p[1] > r[2] && p[1] < r[3])).length / pts.length).toFixed(3) : 0;
                MESURA.escena({ W, H, LAT, actiu, objecteTapat: tapa(obj), columnaTapada: tapa(col), ob: +ob.toFixed(2), layout: +layout.toFixed(2), compartit: !!ESP.compartit, finestres: espT && espT.finestres,
                    anc: { x: ancX, y: ancY, rAnc: Gf.rAnc, r90 }, objecte: caixa(obj), columna: caixa(col),
                    camp: { x0: ESP.x + Gf.x0, x1: ESP.x + Gf.x0 + Gf.ample, y0: ESP.y + Gf.y0, y1: ESP.y + Gf.y0 + Gf.alt },
                    fotos: fotos.map(f => { const h = f.w * (f.im.naturalHeight / f.im.naturalWidth); return { x0: f.x - f.w / 2, x1: f.x + f.w / 2, y0: f.y - h / 2, y1: f.y + h / 2, alfa: +f.alfa.toFixed(2) }; }),
                    títol: actiu >= 0 ? { x0: LAT > 0 ? xt - ampT : xt, x1: LAT > 0 ? xt : xt + ampT, y0: UI_DALT - 18, y1: UI_DALT + 28 } : null,
                    menú: { x0: dreta ? menuX - ampleMenu - 34 : menuX, x1: dreta ? menuX : menuX + ampleMenu + 34, y0: menuY0, y1: menuY0 + menuBloc } });
            }
            ctx.textAlign = 'center';
            ctx.globalAlpha = 1;
            if (window.MESURA && MESURA.tall) MESURA.tall({ prep: tall1 - tall0, punts: tall2 - tall1, fotos: tall3 - tall2, dibuix: tall4 - tall3, resta: performance.now() - tall4 });
            }
            delete ctx.globalAlpha; ctx.globalAlpha = 1;
            if (typeof DIFERENCIA !== 'undefined') { ctx.setTransform(DPR_C, 0, 0, DPR_C, 0, 0); ctx.globalAlpha = 1; DIFERENCIA.pinta(ctx, [...rectsNav, ...rectsFora]); }
            document.body.style.cursor = potEntrar() && !zonaSurt(mx, my) ? 'pointer' : '';
            requestAnimationFrame(bucle);
        }
        munta(true);
        let diaPendent = false;
        const diaNou = () => { if (entrant || tornant) return; if (morfant) { diaPendent = true; return; } actiu = demana = -1; munta(true); naix = 0; };
        if (typeof PRESENCIA !== 'undefined') PRESENCIA.diaNou(diaNou);
        naix = tornant || TUNEL ? 1 : 0;
        const OBRA = !!(DE_CASA && !ÉS_HOME && ESQUELET && !tornant && !TUNEL), OBRA_NAIX = 0.31;
        if (OBRA) naix = OBRA_NAIX;
        let iPendents = PROJECTES.filter(p => p.ico).length;
        PROJECTES.forEach(pr => {
            if (!pr.ico) return;
            carregaIcona(pr.ico, pr.icoSrc, () => {
                if (--iPendents === 0) {
                    if (naix < 1) muntaPendent = true; else assignaSignes();
                }
            });
        });
        const encaraNo = () => sE < 1 || naix < 0.88;
        addEventListener('pointermove', e => {
            if (encaraNo()) return;
            if (e.target.closest && e.target.closest('.main-header a, footer.contacte a')) return;
            esperaMoure = false;
            mx = e.clientX; my = e.clientY; volSurt = false;
            tMou = performance.now(); haMogut = true;
        });
        function projecteSotaCursor() {
            if (encaraNo()) return -1;
            const k = demana;
            return (k >= 0 && PROJECTES[k] && PROJECTES[k].pagina) ? k : -1;
        }
        addEventListener('pointerdown', e => {
            if (encaraNo()) return;
            if (e.target.closest && e.target.closest('footer.contacte a')) return;
            const sense = !haMogut || !demanaMeu || Math.hypot(e.clientX - mx, e.clientY - my) > 4;
            mx = e.clientX; my = e.clientY; tCursor = Date.now(); tMou = performance.now(); haMogut = true; esperaMoure = false;
            if (sense) { const { button, metaKey, ctrlKey, shiftKey, clientX, clientY } = e;
                if (button === 1) e.preventDefault();
                if (button === 1 || metaKey || ctrlKey || shiftKey)
                    requestAnimationFrame(() => requestAnimationFrame(() => clic({ button, metaKey, ctrlKey, shiftKey, clientX, clientY, preventDefault() {} })));
                return; }
            clic(e);
        });
        function clic(e) {
            mx = e.clientX; my = e.clientY;
            if (e.button === 2 || (e.ctrlKey && /Mac/i.test(navigator.platform))) return;
            if (zonaSurt(mx, my)) { volSurt = true; return; }
            const k = projecteSotaCursor();
            if (k >= 0 && (e.button === 1 || (e.button === 0 && (e.metaKey || e.ctrlKey || e.shiftKey)))) { e.preventDefault();
                open(`${adreça(k)}?llavor=${NUCLI.LLAVOR}`, '_blank'); return; }
            { const o_ = e.button === 0 && !entrant && opcióSota(e.clientX, e.clientY); if (o_) { if (o_.què === 'nova') open(`${adreça(o_.k)}?llavor=${NUCLI.LLAVOR}`, '_blank'); else if (o_.què === 'allà') obreAllà(o_.k); else entraAquí(o_.k); return; } }
            if (k >= 0 && AMB_PÀGINA.has(PROJECTES[k].ico) && e.button === 0 && !entrant) { entraAquí(k); return; }
            if (k >= 0 && PROJECTES[k].pagina) entraAquí(k);
        }
        addEventListener('keydown', e => {
            for (let d = 1; d <= 3; d++) if (e.code === 'Digit' + d) {
                const ja = forcat[d - 1] >= 0;
                for (let i = 0; i < forcat.length; i++) forcat[i] = -1;
                if (!ja) forcat[d - 1] = 1;
            }
        });
        let tt = null;
        addEventListener('resize', () => {
            mesura();
            tEstira = performance.now();
            clearTimeout(tt);
            tt = setTimeout(() => { assignaSignes(); midaSignes = midaRef(); }, 180);
        });
        (function imant() {
            if (!ENTRADA || CERCA_E.get('m') === '0') return;
            const A0 = 0.36, A1 = 1.00;
            const ESPERA = 700, ARRENCA = 500, FRENA = 220;
            const VEL = +CERCA_E.get('v') || 620;
            let ultim = 0, sentit = 1, viu = false, des = 0, anterior = scrollY, quan = 0;
            const VEL_VIATGE = +CERCA_E.get('vp') || 980;
            let viatjant = false;
            function viatja() {
                if (document.body.classList.contains('arribat')) return;
                viatjant = true;
                viu = false;
            }
            let pujant = !!HOME && !DES_DE_PROJECTE;
            const atura = () => { viatjant = false; pujant = false; };
            addEventListener('wheel', atura, { passive: true });
            addEventListener('touchstart', atura, { passive: true });
            addEventListener('keydown', atura);
            const bo = document.getElementById('cap-a-projectes');
            if (bo) bo.addEventListener('click', e => { e.preventDefault(); viatja(); });
            function toca() { ultim = performance.now(); viu = false; }
            addEventListener('wheel', toca, { passive: true });
            addEventListener('touchstart', toca, { passive: true });
            addEventListener('touchmove', toca, { passive: true });
            addEventListener('keydown', toca);
            addEventListener('pointerdown', toca);
            addEventListener('scroll', () => {
                if (viu) { anterior = scrollY; return; }
                if (Math.abs(scrollY - anterior) > 0.5) sentit = scrollY > anterior ? 1 : -1;
                anterior = scrollY;
            }, { passive: true });
            (function pas() {
                requestAnimationFrame(pas);
                const ara = performance.now(), dt = Math.min(0.05, (ara - quan) / 1000);
                quan = ara;
                if (document.body.classList.contains('arribat')) { viu = false; viatjant = false; return; }
                const rail = document.getElementById('rail');
                const T = Math.max(1, rail.offsetHeight - innerHeight);
                if (pujant) {
                    scrollTo(0, Math.max(0, scrollY - VEL_VIATGE * dt));
                    anterior = scrollY;
                    if (scrollY <= 0) pujant = false;
                    return;
                }
                if (viatjant) {
                    const nou = Math.min(T, scrollY + VEL_VIATGE * dt);
                    scrollTo(0, nou);
                    anterior = scrollY;
                    if (scrollY >= T - 1) viatjant = false;
                    return;
                }
                const s = scrollY / T;
                if (s <= A0 || s >= A1) { viu = false; return; }
                if (!viu) {
                    if (ara - ultim < ESPERA) return;
                    viu = true; des = ara;
                }
                const desti = (sentit > 0 ? A1 : A0) * T;
                const d = desti - scrollY;
                if (Math.abs(d) < 1) { scrollTo(0, desti); viu = false; return; }
                const puja = suau(Math.min(1, (ara - des) / ARRENCA));
                const baixa = sentit > 0 ? 1
                            : suau(Math.min(1, Math.abs(d) / FRENA));
                scrollTo(0, scrollY + Math.sign(d) *
                         (Math.min(Math.abs(d), VEL * puja * baixa * dt) + 0.5));
                anterior = scrollY;
            })();
        })();
        bucle();
        if (HOME) setTimeout(() => { const im = document.getElementById('relleu-home'); if (im) { im.style.opacity = '0'; setTimeout(() => im.remove(), 400); } }, 120);
    })();
