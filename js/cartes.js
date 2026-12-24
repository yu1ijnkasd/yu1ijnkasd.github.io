
(function () {
    'use strict';
    const CAT_2023 = { 'copa-del-mon': 'World Cup Winner', femenina: "Women's Elite", 20: 'Men\'s Elite 20"', 26: 'Men\'s Elite 26"' };
    const NOMS_CAT = { 'copa-del-mon': 'World Cup Champion', 'campions-del-mon': 'World Champion', europeu: 'European Champion', femenina: 'Women Elite', 20: 'Men Elite 20"', 26: 'Men Elite 26"' };
    const categoria = k => (String(k.any) === '2023' && CAT_2023[k.cat]) || NOMS_CAT[k.cat] || '';
    const RÀTIO = 1064 / 733, PHI = (1 + Math.sqrt(5)) / 2, TAU = Math.PI * 2;
    const K = 34, C_ = 2 * Math.sqrt(K) / PHI;
    const PAS_X = RÀTIO + 0.16, PAS_Y = RÀTIO + 0.16, F = 1000;
    const st = document.createElement('style');
    st.textContent = `
#cartes-espai { position: fixed; inset: 0; z-index: 2; pointer-events: none; perspective: 1400px; font: var(--cos, 13px)/1.5 var(--mono, 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace); color: #fff; }
#cartes-espai.focus { z-index: 1800; }
#cartes-pols { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; }
#cartes-espai .fons { position: absolute; inset: 0; pointer-events: none; cursor: grab; touch-action: none; }
#cartes-espai.viu .fons { pointer-events: auto; }
#cartes-espai.arrossega .fons, #cartes-espai.arrossega .carta { cursor: grabbing; }
#cartes-espai .carta { position: absolute; left: 0; top: 0; transform-style: preserve-3d; cursor: pointer; will-change: transform; touch-action: none; visibility: hidden; }
#cartes-espai .cara { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden;
    background: transparent center / cover no-repeat; }
#cartes-espai .cara.darrere { transform: rotateY(180deg); }
#cartes-espai .daurat { position: absolute; inset: 0; pointer-events: none; -webkit-mask: center / 100% 100% no-repeat; mask: center / 100% 100% no-repeat; }
#cartes-espai .daurat.sota { background-size: 100% 100%; background-blend-mode: multiply; }
#cartes-espai .lluu { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light; }
#cartes-graella { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
#cartes-espai .vel { position: absolute; inset: 0; z-index: 9000; background: rgba(0, 20, 110, 0); pointer-events: none; transition: background .35s; }
#cartes-espai .vel.encès { background: rgba(0, 20, 110, .6); pointer-events: auto; }
#cartes-espai .nom { position: absolute; z-index: 9500; transform: translateX(-50%); opacity: 0; transition: opacity .3s; pointer-events: none; white-space: nowrap; }
#cartes-espai .nom.vist { opacity: .9; }
/* (v34) LES FLETXES: amb una carta oberta, als extrems de la pantalla, per passar a l'anterior o a la següent */
/* (v35) més grans: en Nissu no les veia. (v36) De traç prim: amb la lletra gran eren massa gruixudes; ara un dibuix de línia */
#cartes-espai .fletxa svg { width: 26px; height: 16px; overflow: visible; fill: none; stroke: currentColor; stroke-width: 1.2; }
#cartes-espai .fletxa { position: absolute; top: 0; bottom: 0; width: 112px; z-index: 9700; display: flex; align-items: center; justify-content: center;
    padding: 0; border: 0; background: none; color: #fff; font: inherit; line-height: 0; cursor: pointer; opacity: 0; pointer-events: none; transition: opacity .3s; }
#cartes-espai .fletxa.ant { left: 0; } #cartes-espai .fletxa.seg { right: 0; }
#cartes-espai.passa .fletxa { opacity: .35; pointer-events: auto; }   /* (v37) discretes; a sobre, senceres */
#cartes-espai.passa .fletxa:hover, #cartes-espai.passa .fletxa:focus-visible { opacity: 1; }
html.cartes #escena { pointer-events: none; }
/* (v42) D'UNA EN UNA (la secundària): sense vel que enfosqueixi, i les fletxes, només a l'alçada del marc */
#cartes-espai.sol .vel { background: transparent !important; pointer-events: none !important; }`;
    document.head.appendChild(st);
    let mot = null, jocsClau = '', filtre = null, CARTES = [], PART = [], capa, pols, graella = null, px, fons, vel, nom, focus = null, tib = null, arr = null;
    let polsBrut = true;
    const REB_FOTOGRAMA = 10; let rebFotograma = REB_FOTOGRAMA;
    const MIDES_PART = new Map();
    let GLP = null;
    const CEL_GL = 32, LLETRA_GL = 24;
    function iniciaGL(c) {
        try {
            const g = c.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); if (!g) return null;
            const sh = (t, src) => { const o = g.createShader(t); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
            const pr = g.createProgram();
            g.attachShader(pr, sh(g.VERTEX_SHADER, `attribute vec2 p; attribute vec3 d; uniform vec2 res; uniform float dpr; varying float a; varying float n;
                void main() { vec2 q = floor(p * dpr + 0.5) / dpr; gl_Position = vec4(q.x / res.x * 2.0 - 1.0, 1.0 - q.y / res.y * 2.0, 0.0, 1.0); gl_PointSize = d.x * dpr; a = d.y; n = d.z; }`));
            g.attachShader(pr, sh(g.FRAGMENT_SHADER, `precision mediump float; uniform sampler2D tex; varying float a; varying float n;
                void main() { vec2 c = vec2(mod(n, 16.0), floor(n / 16.0)); float t = smoothstep(0.06, 0.5, texture2D(tex, (c + gl_PointCoord) / 16.0).a); gl_FragColor = vec4(t * a); }`));
            g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null; g.useProgram(pr);
            const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf);
            const lp = g.getAttribLocation(pr, 'p'), ld = g.getAttribLocation(pr, 'd');
            g.enableVertexAttribArray(lp); g.vertexAttribPointer(lp, 2, g.FLOAT, false, 20, 0);
            g.enableVertexAttribArray(ld); g.vertexAttribPointer(ld, 3, g.FLOAT, false, 20, 8);
            const tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
            g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
            const at = document.createElement('canvas'); at.width = at.height = CEL_GL * 16;
            return { g, uRes: g.getUniformLocation(pr, 'res'), uDpr: g.getUniformLocation(pr, 'dpr'), dades: new Float32Array(5 * 4096), n: 0,
                at, ax: at.getContext('2d'), lloc: new Map(), clau: '', brut: true, màx: g.getParameter(g.ALIASED_POINT_SIZE_RANGE)[1] || 64 };
        } catch (e) { return null; }
    }
    function glifGL(ch) {
        let i = GLP.lloc.get(ch); if (i !== undefined) return i;
        i = GLP.lloc.size; if (i >= 256) return 0; GLP.lloc.set(ch, i);
        const x = GLP.ax; x.font = `${LLETRA_GL}px ${GLP.clau.split('|')[0]}`; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(ch, (i % 16 + 0.5) * CEL_GL, (Math.floor(i / 16) + 0.5) * CEL_GL); GLP.brut = true; return i;
    }
    function preparaGL() {
        const lletra = LLETRA(), clau = lletra + '|' + (document.fonts && document.fonts.check('12px ' + lletra) ? 1 : 0);
        if (GLP.clau !== clau) { GLP.clau = clau; GLP.lloc.clear(); GLP.ax.clearRect(0, 0, GLP.at.width, GLP.at.height); GLP.brut = true; }
        GLP.n = 0;
    }
    function posaGL(x, y, f, a, ch) {
        const D = GLP; if ((D.n + 1) * 5 > D.dades.length) { const nou = new Float32Array(D.dades.length * 2); nou.set(D.dades); D.dades = nou; }
        const o = D.n * 5; D.dades[o] = x; D.dades[o + 1] = y; D.dades[o + 2] = Math.min(D.màx / (DPR || 1), f * CEL_GL / LLETRA_GL); D.dades[o + 3] = a; D.dades[o + 4] = glifGL(ch); D.n++;
    }
    function dibuixaGL(W, H) {
        const D = GLP, g = D.g; g.viewport(0, 0, pols.width, pols.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
        if (!D.n) return;
        if (D.brut) { D.brut = false; g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, D.at); g.generateMipmap(g.TEXTURE_2D); }
        g.uniform2f(D.uRes, W, H); g.uniform1f(D.uDpr, DPR || 1);
        g.bufferData(g.ARRAY_BUFFER, D.dades.subarray(0, D.n * 5), g.DYNAMIC_DRAW); g.drawArrays(g.POINTS, 0, D.n);
    }
    let GLG = null;
    const CAPA_W = 260, CAPA_H = 377;
    const BIAIX = -0.5;
    function iniciaGraella(c) {
        try {
            const g = c.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false }); if (!g) return null;
            const sh = (t, src) => { const o = g.createShader(t); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
            const pr = g.createProgram();
            g.attachShader(pr, sh(g.VERTEX_SHADER, `#version 300 es
                in vec2 q; in vec4 r; in vec4 a; in vec4 b; uniform vec2 res; uniform float dpr;
                out vec2 pp; flat out vec4 R; flat out vec4 A; flat out vec4 B;
                void main() { float m = 1.0 / dpr; vec2 p = r.xy - m + q * (r.zw + 2.0 * m); pp = p - r.xy; R = r; A = a; B = b;
                    gl_Position = vec4(p.x / res.x * 2.0 - 1.0, 1.0 - p.y / res.y * 2.0, 0.0, 1.0); }`));
            g.attachShader(pr, sh(g.FRAGMENT_SHADER, `#version 300 es
                precision highp float; precision highp sampler2DArray;
                uniform sampler2DArray tex; uniform float dpr; uniform float biaix; in vec2 pp; flat in vec4 R; flat in vec4 A; flat in vec4 B; out vec4 o;
                float linia(vec2 p, vec2 wh, float an) { float t = radians(an); vec2 d = vec2(sin(t), -cos(t));
                    return dot(p - wh * 0.5, d) / (abs(wh.x * d.x) + abs(wh.y * d.y)) * 100.0 + 50.0; }
                vec3 metall(float s) {
                    const vec3 c0 = vec3(78., 56., 10.) / 255., c1 = vec3(156., 116., 32.) / 255., c2 = vec3(216., 181., 90.) / 255., c3 = vec3(255., 244., 210.) / 255.,
                               c4 = vec3(230., 195., 106.) / 255., c5 = vec3(168., 126., 36.) / 255., c6 = vec3(90., 65., 13.) / 255.;
                    if (s < -95.) return c0; if (s < -50.) return mix(c0, c1, (s + 95.) / 45.); if (s < -18.) return mix(c1, c2, (s + 50.) / 32.);
                    if (s < 0.) return mix(c2, c3, (s + 18.) / 18.); if (s < 12.) return mix(c3, c4, s / 12.); if (s < 42.) return mix(c4, c5, (s - 12.) / 30.);
                    if (s < 90.) return mix(c5, c6, (s - 42.) / 48.); return c6; }
                vec3 suau(vec3 c) { return mix(sqrt(c), ((16.0 * c - 12.0) * c + 4.0) * c, step(c, vec3(0.25))); }   // el D(Cb) del soft-light
                void main() {
                    vec2 wh = R.zw, p = clamp(pp, vec2(0.0), wh), u = p / wh; float f = A.z;
                    vec2 st = mod(f, 2.0) >= 1.0 ? vec2(1.0 - u.y, u.x) : u;
                    vec4 t = texture(tex, vec3(st, A.y), biaix); vec3 c = t.rgb;
                    if (mod(floor(f / 2.0), 2.0) >= 1.0) { vec3 m = metall(linia(p, wh, B.z) - B.w); if (f >= 4.0) m *= c; c = mix(c, m, t.a); }
                    float la = B.y * max(0.0, 1.0 - abs(linia(p, wh, A.w) - B.x) / 30.0); c = mix(c, suau(c), la);
                    vec2 v = min(pp, wh - pp) * dpr; float al = A.x * clamp(v.x + 0.5, 0.0, 1.0) * clamp(v.y + 0.5, 0.0, 1.0);
                    o = vec4(c * al, al); }`));
            g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null; g.useProgram(pr);
            const vao = g.createVertexArray(); g.bindVertexArray(vao);
            const bq = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bq); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW);
            const lq = g.getAttribLocation(pr, 'q'); g.enableVertexAttribArray(lq); g.vertexAttribPointer(lq, 2, g.FLOAT, false, 0, 0);
            const bi = g.createBuffer(), ll = ['r', 'a', 'b'].map(n => g.getAttribLocation(pr, n));
            g.bindBuffer(g.ARRAY_BUFFER, bi); ll.forEach(l => { g.enableVertexAttribArray(l); g.vertexAttribDivisor(l, 1); });
            g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
            g.uniform1i(g.getUniformLocation(pr, 'tex'), 0);
            const cv = document.createElement('canvas'); cv.width = CAPA_W; cv.height = CAPA_H;
            return { g, bi, ll, uRes: g.getUniformLocation(pr, 'res'), uDpr: g.getUniformLocation(pr, 'dpr'), uBiaix: g.getUniformLocation(pr, 'biaix'), dades: new Float32Array(12 * 256), n: 0, trams: [], ara: null, sota: null,
                cv, cx: cv.getContext('2d', { willReadFrequently: true }), buit: true };
        } catch (e) { return null; }
    }
    function texGraella(n) {
        const g = GLG.g, tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D_ARRAY, tex);
        g.texStorage3D(g.TEXTURE_2D_ARRAY, Math.floor(Math.log2(CAPA_H)) + 1, g.RGBA8, CAPA_W, CAPA_H, Math.max(1, n));
        g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        return { tex, brut: false };
    }
    const CUA = [[], []]; let buidant = false;
    const torn = (fn, ordre = 0) => new Promise((res, rej) => { CUA[ordre].push(() => { try { res(fn()); } catch (e) { rej(e); } }); if (!buidant) { buidant = true; segueixCua(); } });
    const segueixCua = () => (document.hidden ? setTimeout(buida, 16) : requestAnimationFrame(buida));
    function buida() { const t = performance.now(); do { const f = CUA[0].shift() || CUA[1].shift(); if (!f) { buidant = false; return; } f(); } while (performance.now() - t < 6); segueixCua(); }
    const imatge = src => new Promise(res => { const im = new Image(); im.onload = () => im.decode().catch(() => {}).then(() => res(im)); im.onerror = () => res(null); im.src = src; });
    async function capaGraella(k, T, i) {
        const [im, ms] = await Promise.all([imatge(`${k.arrel}p/${k.id}-1.webp?v=${k.v}`), k.d1 ? imatge(`${k.arrel}p/${k.id}-1-d.webp?v=${k.v}`) : null]);
        if (!im || !GLG) return;
        await torn(() => pintaCapa(k, T, i, im, ms), 1);
    }
    function pintaCapa(k, T, i, im, ms) {
        const x = GLG.cx, gira = im.naturalWidth > im.naturalHeight;
        const posa = img => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, CAPA_W, CAPA_H);
            if (gira) { x.setTransform(0, 1, -1, 0, CAPA_W, 0); x.drawImage(img, 0, 0, CAPA_H, CAPA_W); } else x.drawImage(img, 0, 0, CAPA_W, CAPA_H);
            return x.getImageData(0, 0, CAPA_W, CAPA_H).data; };
        const d = new Uint8Array(posa(im)); if (ms) { const m = posa(ms); for (let j = 3; j < d.length; j += 4) d[j] = m[j]; } else for (let j = 3; j < d.length; j += 4) d[j] = 255;
        const g = GLG.g; g.bindTexture(g.TEXTURE_2D_ARRAY, T.tex); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, i, CAPA_W, CAPA_H, 1, g.RGBA, g.UNSIGNED_BYTE, d);
        T.brut = true; k.glT = T; k.glI = i; k.glF = (gira ? 1 : 0) + (k.d1 ? 2 : 0) + (k.d1 && k.sota ? 4 : 0);
    }
    function posaGraella(k, x, y, w, h, op, ll) {
        if (k === sota) { GLG.sota = [k, x, y, w, h, op, ll]; return; }
        afegeix(k, x, y, w, h, op, ll);
    }
    function afegeix(k, x, y, w, h, op, ll) {
        const D = GLG; if ((D.n + 1) * 12 > D.dades.length) { const nou = new Float32Array(D.dades.length * 2); nou.set(D.dades); D.dades = nou; }
        if (!D.ara || D.ara.T !== k.glT) D.trams.push(D.ara = { T: k.glT, i: D.n, n: 0 });
        D.dades.set([x - w / 2, y - h / 2, w, h, op, k.glI, k.glF, ll.an, ll.pos, ll.força, ll.anD, ll.pD], D.n * 12); D.n++; D.ara.n++;
    }
    function dibuixaGraella(W, H) {
        const D = GLG, g = D.g; if (D.sota) { afegeix(...D.sota); D.sota = null; }
        if (!D.n && D.buit) { D.trams = []; D.ara = null; return; }
        g.viewport(0, 0, graella.width, graella.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); D.buit = !D.n;
        if (D.n) {
            g.uniform2f(D.uRes, W, H); g.uniform1f(D.uDpr, DPR || 1); g.uniform1f(D.uBiaix, BIAIX);
            g.bindBuffer(g.ARRAY_BUFFER, D.bi); g.bufferData(g.ARRAY_BUFFER, D.dades.subarray(0, D.n * 12), g.DYNAMIC_DRAW);
            for (const t of D.trams) {
                g.bindTexture(g.TEXTURE_2D_ARRAY, t.T.tex); if (t.T.brut) { t.T.brut = false; g.generateMipmap(g.TEXTURE_2D_ARRAY); }
                D.ll.forEach((l, j) => g.vertexAttribPointer(l, 4, g.FLOAT, false, 48, t.i * 48 + j * 16));
                g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, t.n); }
        }
        D.n = 0; D.trams = []; D.ara = null;
    }
    function llum(k, x, y, w, h) {
        const ry = k.ry * Math.PI / 180, rx = k.rx * Math.PI / 180;
        const ll = { an: 105 + k.rx * 0.8, pos: 50 - Math.sin(ry) * 160 + rx * 60, força: 0.2 + Math.min(0.55, Math.abs(Math.sin(ry)) * 0.9 + Math.abs(Math.sin(rx)) * 0.6), anD: 0, pD: 0 };
        if (k.d1 || k.d2) {
            const fo = punter[0] < -1e3, lim = v => Math.max(-1, Math.min(1, v));
            const lx = fo ? 0 : lim((punter[0] - x) / vista.W), ly = fo ? 0 : lim((punter[1] - y) / vista.H);
            const L = Math.hypot(w, h) || 1;
            const pR = 50 + (Math.sin(ry) * 1.2 - Math.sin(rx) * 0.8 + lx * 0.9 + ly * 0.5) * 40, anR = 118 + k.rx * 0.6 - lx * 20;
            if (k.pLl === undefined || Math.abs(pR - k.pLl) * L / 100 >= 1.5 || Math.abs(anR - k.anLl) * Math.PI / 180 * L / 2 >= 1.5) { k.pLl = pR; k.anLl = anR; }
            ll.pD = Math.round(k.pLl * 2) / 2; ll.anD = Math.round(k.anLl);
        }
        return ll;
    }
    let llestes = false;
    let aprop = false, encès = false, viu = false, sota = null, punter = [-1e4, -1e4], tEncès = 0, vista = null, opEscena = 1, DPR = 1, límits = null;
    const càm = { x: 0, y: 0, z: -12, vx: 0, vy: 0, vz: 0 }, meta = { x: 0, y: 0, z: -12 }, inèrcia = { x: 0, y: 0 };
    const connecta = m => { mot = m; };
    const escena = () => document.getElementById('escena');
    const avisa = () => dispatchEvent(new Event('cartes-canvi'));
    const RAMPA = () => (mot && mot.rampa) || ' .:-=+*#%@';
    const LLETRA = () => (mot && mot.lletra && mot.lletra()) || 'monospace';
    const matèria = () => (mot && mot.matèria ? mot.matèria() : []);
    function caselles(src) {
        return imatge(src).then(im => (im ? torn(() => llegeixCaselles(im)) : { cel: [], ra: RÀTIO, cols: 14 }));
    }
    function llegeixCaselles(im) {
            const ra = im.naturalHeight / im.naturalWidth, COLS = ra > 1 ? 14 : 20, FILES = Math.round(COLS * ra * 7.8 / 13);
            const c = document.createElement('canvas'); c.width = COLS; c.height = FILES; const x = c.getContext('2d', { willReadFrequently: true });
            x.fillStyle = '#fff'; x.fillRect(0, 0, COLS, FILES); x.drawImage(im, 0, 0, COLS, FILES);
            const d = x.getImageData(0, 0, COLS, FILES).data, R = RAMPA(), out = [];
            for (let f = 0; f < FILES; f++) for (let co = 0; co < COLS; co++) { const i = f * COLS + co, L = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
                const ch = R[Math.min(R.length - 1, Math.floor((1 - L) * R.length))]; if (ch === ' ') continue;
                out.push({ dx: (co + 0.5) / COLS - 0.5, dy: ((f + 0.5) / FILES - 0.5) * ra, ch }); }
            return { cel: out, ra, cols: COLS };
    }
    function forma(N) {
        const a = [2, 3, 5].map((n, i) => ({ n, a: Math.random() * [0.32, 0.2, 0.1][i], f: Math.random() * TAU }));
        const estira = 0.75 + Math.random() * 0.6, gir = Math.random() * TAU;
        const R = θ => Math.max(0.35, 1 + a.reduce((s, o) => s + o.a * Math.cos(o.n * θ + o.f), 0));
        const M = Math.ceil(Math.sqrt(N) * 1.6), cases = [];
        for (let r = -M; r <= M; r++) for (let c = -M; c <= M; c++) {
            const X = c * PAS_X, Y = r * PAS_Y, u = X * Math.cos(gir) + Y * Math.sin(gir), v = -X * Math.sin(gir) + Y * Math.cos(gir);
            const θ = Math.atan2(v, u * estira); cases.push({ X, Y, q: Math.hypot(u * estira, v) / R(θ) + θ * 1e-6 }); }
        cases.sort((p, q) => p.q - q.q);
        const tria = cases.slice(0, N), mx = tria.reduce((s, c) => s + c.X, 0) / N, my = tria.reduce((s, c) => s + c.Y, 0) / N;
        const dx = Math.round(mx / PAS_X) * PAS_X, dy = Math.round(my / PAS_Y) * PAS_Y;
        for (let i = tria.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [tria[i], tria[j]] = [tria[j], tria[i]]; }
        return tria.map(c => ({ X: c.X - dx, Y: c.Y - dy, Z: 0 }));
    }
    function colloca(salta) {
        const abans = new Set(CARTES.filter(k => k.vis && k.fa > 0.5));
        CARTES.forEach(k => { k.vis = !filtre || k.any === filtre; });
        const V = CARTES.filter(k => k.vis), llocs = forma(V.length);
        if (salta) V.forEach((k, i) => { k.X = llocs[i].X; k.Y = llocs[i].Y; k.Z = 0; }); else assigna(V, llocs, abans);
        if (salta) CARTES.forEach(k => { k.Xa = k.X; k.Ya = k.Y; k.vXa = k.vYa = 0; k.fa = k.vis ? 1 : 0; });
        const xs = V.map(k => k.X), ys = V.map(k => k.Y);
        límits = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), zProp: 0 };
    }
    function assigna(V, llocs, abans) {
        const velles = V.filter(k => abans.has(k)), noves = V.filter(k => !abans.has(k)), lliures = new Set(llocs.map((_, i) => i));
        const d = (k, l) => Math.hypot(k.Xa - l.X, k.Ya - l.Y), d2 = (k, l) => (k.Xa - l.X) ** 2 + (k.Ya - l.Y) ** 2, cas = new Map();
        const P = []; velles.forEach(k => llocs.forEach((l, j) => P.push([d(k, l), k, j]))); P.sort((a, b) => a[0] - b[0]);
        for (const [, k, j] of P) if (!cas.has(k) && lliures.has(j)) { cas.set(k, j); lliures.delete(j); }
        for (let volta = 0; volta < 30; volta++) { let millor = false;
            for (let a = 0; a < velles.length; a++) for (let b = a + 1; b < velles.length; b++) {
                const ka = velles[a], kb = velles[b], la = llocs[cas.get(ka)], lb = llocs[cas.get(kb)];
                if (d2(ka, lb) + d2(kb, la) < d2(ka, la) + d2(kb, lb) - 1e-9) { const t = cas.get(ka); cas.set(ka, cas.get(kb)); cas.set(kb, t); millor = true; } }
            if (!millor) break; }
        const resta = [...lliures]; noves.forEach((k, i) => cas.set(k, resta[i]));
        for (const k of V) { const l = llocs[cas.get(k)]; k.X = l.X; k.Y = l.Y; k.Z = 0; if (!abans.has(k)) { k.Xa = k.X; k.Ya = k.Y; k.vXa = k.vYa = 0; } }
    }
    async function construeix() {
        capa = document.createElement('div'); capa.id = 'cartes-espai';
        pols = document.createElement('canvas'); GLP = iniciaGL(pols); if (!GLP) { pols = document.createElement('canvas'); px = pols.getContext('2d'); }
        pols.id = 'cartes-pols';
        graella = document.createElement('canvas'); graella.id = 'cartes-graella'; GLG = iniciaGraella(graella);
        fons = document.createElement('div'); fons.className = 'fons';
        vel = document.createElement('div'); vel.className = 'vel';
        nom = document.createElement('div'); nom.className = 'nom';
        const fletxa = (cl, ch, dir, nomA) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'fletxa ' + cl;
            b.innerHTML = `<svg viewBox="0 0 26 16" aria-hidden="true"><path d="${dir > 0 ? 'M1 8H25M18 1.5L25 8L18 14.5' : 'M25 8H1M8 1.5L1 8L8 14.5'}"/></svg>`;
            b.setAttribute('aria-label', nomA); b.addEventListener('pointerdown', e => e.stopPropagation()); b.addEventListener('click', e => { e.stopPropagation(); passa(dir); }); return b; };
        if (GLG) capa.append(graella);
        capa.append(fons, vel, nom, fletxa('ant', '←', -1, 'carta anterior'), fletxa('seg', '→', 1, 'carta següent')); document.body.append(capa, pols); capa.classList.toggle('sol', sol);
        vel.addEventListener('pointerdown', e => { const k = focus;
            if (k) { const w = k.gw, h = w * k.ra, x0 = vista.cx - w / 2, y0 = innerHeight / 2 + 20 - h / 2;
                if (e.clientX > x0 && e.clientX < x0 + w && e.clientY > y0 && e.clientY < y0 + h) { premut(k, e); return; } }
            torna(); });
        fons.addEventListener('pointerdown', e => { const k = GLG ? sotaDe(e.clientX, e.clientY) : null; premut(k && k.glT && k.el.style.visibility === 'hidden' ? k : null, e); });
        capa.addEventListener('wheel', roda, { passive: false });
        addEventListener('keydown', e => { if (e.key === 'Escape' && focus && !sol) torna();
            else if (focus && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); passa(e.key === 'ArrowLeft' ? -1 : 1); } });
        addEventListener('pointermove', mou, { passive: true });
        addEventListener('pointerup', deixa); addEventListener('pointercancel', deixa);
        document.documentElement.addEventListener('pointerleave', () => { punter = [-1e4, -1e4]; });
    }
    const JOCS = new Map();
    const url_ = (k, f) => `url("${k.arrel}${f.split('/').map(encodeURIComponent).join('/')}?v=${k.v}")`;
    async function carrega(a, any) {
        if (JOCS.has(a)) return JOCS.get(a);
        const llista = await (await fetch(a + 'cartes.json', { cache: 'no-store' })).json();
        const T = GLG ? texGraella(llista.length) : null;
        const joc = await Promise.all(llista.map(async (c, i) => {
            const el = document.createElement('div'); el.className = 'carta';
            const davant = document.createElement('div'), darrere = document.createElement('div');
            davant.className = 'cara davant'; darrere.className = 'cara darrere';
            davant.style.backgroundImage = `url("${a}p/${c.id}-1.webp?v=${c.v}")`;
            const l1 = document.createElement('div'), l2 = document.createElement('div'); l1.className = l2.className = 'lluu';
            const daurat = (cara, n) => { const d = document.createElement('div'); d.className = 'daurat'; cara.appendChild(d);
                d.style.webkitMaskImage = d.style.maskImage = `url("${a}p/${c.id}-${n}-d.webp?v=${c.v}")`;
                if (c.sota) { d.classList.add('sota'); d.dataset.imatge = `url("${a}p/${c.id}-${n}.webp?v=${c.v}")`; }
                return d; };
            const d1 = c.dD ? daurat(davant, 1) : null, d2 = c.dR ? daurat(darrere, 2) : null;
            davant.appendChild(l1); darrere.appendChild(l2); el.append(davant, darrere); capa.appendChild(el);
            const mat = await caselles(`${a}p/${c.id}-1.webp?v=${c.v}`);
            const k = { ...c, src: new URL(`${a}p/${c.id}-1.webp?v=${c.v}`, document.baseURI).href, d1, d2, dAra: '', any, arrel: a, gira: !!c.dors_original, vis: true, fa: 1, Xa: 0, Ya: 0, fD: c.davant, fR: c.darrere, i, el, davant, darrere, l1, l2, gran: false, X: 0, Y: 0, Z: 0, cel: mat.cel, ra: mat.ra, cols: mat.cols, W: mat.ra > 1 ? 1 : 1 / mat.ra,
                px: 0, py: 0, pw: 0, pd: 1, hov: 0, ex: 0, ey: 0, vex: 0, vey: 0, qx: null, qy: null, ox: 0, oy: 0, vox: 0, voy: 0, x: 0, y: 0, s: 1, vs: 0, rx: 0, ry: 0, vrx: 0, vry: 0, r: 0, tR: 0, ara: false,
                gx: 0, gy: 0, gw: 0, vgx: 0, vgy: 0, vgw: 0, g: 0, vg: 0, o: { ry: 0 } };
            el.addEventListener('pointerdown', e => premut(k, e));
            if (T) capaGraella(k, T, i);
            return k;
        }));
        JOCS.set(a, joc); return joc;
    }
    const textNom = k => k.nom + (categoria(k) ? ' · ' + categoria(k) : '') + (k.daurada ? ' · Shiny' : '')     + (filtre ? '' : ' · ' + k.any);
    function posaVista() { const W = innerWidth, H = innerHeight; vista = { W, H, cx: W / 2, cy: H / 2 + 20 }; }
    let càmeraZ0 = -12;
    let marcFn = null, clauMarc = '', tMarc = 0, centreM = null;
    let sol = false;
    function posaSol(sí) { sí = !!sí; if (sí === sol) return; sol = sí; if (capa) capa.classList.toggle('sol', sol); if (!sol && focus) torna(); }
    const marcAra = () => { const m = marcFn && marcFn(); return m && m.x1 - m.x0 > 100 && m.y1 - m.y0 > 80 ? m : null; };
    function enquadra() {
        const amp = límits.x1 - límits.x0 + RÀTIO, alt = límits.y1 - límits.y0 + RÀTIO, m = marcAra();
        const d = m ? Math.max(amp * F / ((m.x1 - m.x0) * 0.94), alt * F / ((m.y1 - m.y0) * 0.94)) : Math.max(amp * F / (vista.W * 0.62), alt * F / (vista.H * 0.7));
        meta.x = (límits.x0 + límits.x1) / 2; meta.y = (límits.y0 + límits.y1) / 2; meta.z = -d; càmeraZ0 = -d;
        if (m) { meta.x -= ((m.x0 + m.x1) / 2 - vista.cx) * d / F; meta.y -= ((m.y0 + m.y1) / 2 - vista.cy) * d / F; clauMarc = [m.x0, m.y0, m.x1, m.y1].map(Math.round).join(','); }
        centreM = m ? { x: meta.x, y: meta.y } : null;
    }
    function posaMarc(fn) { marcFn = fn; clauMarc = ''; if (encès && límits && vista) enquadra(); }
    function càmeraInicial() {
        enquadra(); càm.x = meta.x; càm.y = meta.y; càm.z = meta.z;
        càm.vx = càm.vy = càm.vz = 0; inèrcia.x = inèrcia.y = 0; CARTES.forEach(k => { k.ox = k.oy = k.ex = k.ey = k.vex = k.vey = 0; k.wx = k.wy = k.vwx = k.vwy = 0; k.u = k.vu = 0; k.qx = k.qy = null; k.hov = 0; k.s = 1; }); FEIX.clau = BLAT.clau = AIRE.clau = MALLA.clau = ''; }
    const projecta = (X, Y, Z) => { const d = Z - càm.z; if (d < 0.2) return null; const s = F / d; return { x: vista.cx + (X - càm.x) * s, y: vista.cy + (Y - càm.y) * s, s, d }; };
    const dRef = () => Math.max(0.5, -meta.z);
    const dMàx = () => Math.max(34, 3 * -càmeraZ0);
    function limita() {
        meta.z = Math.max(-dMàx(), Math.min(límits.zProp - 1.4, meta.z));
        meta.x = Math.max(límits.x0 - 1, Math.min(límits.x1 + 1, meta.x));
        meta.y = Math.max(límits.y0 - 1, Math.min(límits.y1 + 1, meta.y));
    }
    function roda(e) {
        if (!encès || focus) return; e.preventDefault();
        const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; tMà = performance.now(); inèrcia.x = inèrcia.y = 0;
        if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(dy) * 0.6) {
            meta.x += e.deltaX * dRef() / F; limita(); return; }
        const d0 = dRef(), d1 = Math.max(1.6, Math.min(dMàx(), d0 * Math.exp(dy * (e.ctrlKey ? 0.01 : 0.0018))));
        const mx = e.clientX - vista.cx, my = e.clientY - vista.cy, wx = meta.x + mx * d0 / F, wy = meta.y + my * d0 / F;
        meta.z += d0 - d1; meta.x = wx - mx * d1 / F; meta.y = wy - my * d1 / F; limita();
    }
    const aPantalla = (x, y, m = 0) => x > -m && x < vista.W + m && y > -m && y < vista.H + m;
    function sembra(enTornar) {
        const M = matèria(), vius = M.map((m, i) => m ? i : -1).filter(i => i >= 0);
        const W = innerWidth, H = innerHeight;
        PART = []; let n = 0;
        CARTES.forEach(k => {
            const p_ = projecta(k.Xa, k.Ya, k.Z), esVeu = k.vis && p_ && aPantalla(p_.x, p_.y, p_.s);
            if (!enTornar) { k.r = 0; k.tR = esVeu ? 0 : 0.8 + Math.random() * 0.8; }
            if (!esVeu) return;
            k.cel.forEach(c => { const src = vius.length ? vius[Math.floor(((n++ * 0.6180339887) % 1) * vius.length)] : -1, m = src >= 0 ? M[src] : null;
                const sw = p_.s * k.W * k.s, x = enTornar ? k.x + c.dx * sw : m ? m.x : W / 2, y = enTornar ? k.y + c.dy * sw : m ? m.y : H / 2;
                PART.push({ k, c, src, x, y, vx: 0, vy: 0, ch0: m ? m.ch : c.ch, a0: m ? m.a : 0.3, f0: m ? m.f : 6,
                    t0: enTornar ? 0 : 0.35 + Math.random() * 0.9, d: 1e9 }); }); });
    }
    function obre(k) {
        if (focus === k) return; if (focus) torna();
        focus = k; k.gran = true; k.fuig = 0; k.o.ry = 0; capa.classList.add('focus', 'passa'); vel.classList.add('encès'); fixa(k, 'z', k.el, 'zIndex', '9600');
        nom.textContent = textNom(k); nom.classList.add('vist');
        k.gx = k.x; k.gy = k.y; k.gw = k.pw * k.s;
        k.davant.style.backgroundImage = `${url_(k, k.fD)}, url("${k.arrel}p/${k.id}-1.webp?v=${k.v}")`;
        k.darrere.style.backgroundImage = `${url_(k, k.fR)}, url("${k.arrel}p/${k.id}-2.webp?v=${k.v}")`;
        for (const [d, f] of [[k.d1, k.dD], [k.d2, k.dR]]) if (d && !d.dataset.gran) { const u = url_(k, f), im = new Image();
            im.onload = () => { d.style.webkitMaskImage = d.style.maskImage = u; d.dataset.gran = 1;
                if (k.sota) { const ui = url_(k, d === k.d1 ? k.fD : k.fR), im2 = new Image();
                    im2.onload = () => { d.dataset.imatge = ui; k.dAra = ''; }; im2.src = ui.slice(5, -2); } }; im.src = u.slice(5, -2); }
    }
    let ANELL = null, anellClau = '';
    function anell() {
        const V = CARTES.filter(k => k.vis), clau = (filtre || 'tot') + ':' + V.length + ':' + (typeof NUCLI !== 'undefined' ? NUCLI.LLAVOR : 0);
        if (ANELL && clau === anellClau) return ANELL;
        const R = (n, c) => (typeof NUCLI !== 'undefined' ? NUCLI.raig(n, c) : Math.random());
        const per = new Map(); V.forEach(k => { (per.get(k.any) || per.set(k.any, []).get(k.any)).push(k); });
        for (const L of per.values()) { L.forEach(k => { k.ordre = R(+k.any * 1000 + k.i, 5); }); L.sort((a, b) => a.ordre - b.ordre); }
        const anys = [...per.keys()], pes = new Map(anys.map(a => [a, per.get(a).length])), deute = new Map(anys.map(a => [a, R(+a, 6)]));
        const A = []; let ant = null;
        while (A.length < V.length) {
            const vius = anys.filter(a => per.get(a).length), alt = vius.filter(a => !ant || a !== ant.any), tria_ = alt.length ? alt : vius;
            vius.forEach(a => deute.set(a, deute.get(a) + pes.get(a)));
            const a = tria_.reduce((m, b) => deute.get(b) > deute.get(m) ? b : m); deute.set(a, deute.get(a) - V.length);
            const L = per.get(a), j = Math.max(0, L.findIndex(k => !ant || k.nom !== ant.nom)); ant = L.splice(j, 1)[0]; A.push(ant); }
        anellClau = clau; return (ANELL = A);
    }
    function passa(dir) { if (!focus) return; const A = anell(); if (A.length < 2) return;
        const vella = focus, i = Math.max(0, A.indexOf(vella)), nova = A[(i + dir + A.length) % A.length];
        const gw = vella.gw;
        vella.fuig = dir; obre(nova);
        nova.gx = vista.cx + dir * (vista.W / 2 + gw / 2); nova.gy = vella.gy; nova.gw = gw; nova.vgx = nova.vgy = nova.vgw = 0;
        nova.g = 1; nova.vg = 0; nova.ry = nova.rx = 0; nova.vry = nova.vrx = 0; }
    function torna() { const k = focus; if (!k) return; focus = null; k.gran = false; vel.classList.remove('encès'); capa.classList.remove('passa');
        fixa(k, 'z', k.el, 'zIndex', '9500');
        k.ry = ((k.ry % 360) + 540) % 360 - 180;
        setTimeout(() => { if (!focus) capa.classList.remove('focus'); }, 600); }
    function premut(k, e) {
        if (!encès) return;
        e.preventDefault(); e.stopPropagation();
        if (k && k.gran) { k.el.setPointerCapture(e.pointerId); tib = { k, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now(), mogut: 0 }; return; }
        if (focus) return;
        arr = { k, x: e.clientX, y: e.clientY, t: performance.now(), mogut: 0, vx: 0, vy: 0 }; inèrcia.x = inèrcia.y = 0;
        (k && k.el.style.visibility !== 'hidden' ? k.el : fons).setPointerCapture(e.pointerId);
    }
    function mou(e) {
        punter = [e.clientX, e.clientY];
        if (arr) { const ara = performance.now(), dx = e.clientX - arr.x, dy = e.clientY - arr.y, dt = Math.max(8, ara - arr.t) / 1000;
            arr.mogut += Math.abs(dx) + Math.abs(dy);
            if (arr.mogut > 5) { capa.classList.add('arrossega'); const d = dRef(); tMà = ara;
                meta.x -= dx * d / F; meta.y -= dy * d / F; limita();
                arr.vx = arr.vx * 0.6 + (-dx * d / F / dt) * 0.4; arr.vy = arr.vy * 0.6 + (-dy * d / F / dt) * 0.4; }
            arr.x = e.clientX; arr.y = e.clientY; arr.t = ara; return; }
        if (!tib) return; const ara = performance.now(), dx = e.clientX - tib.x, dy = e.clientY - tib.y, dt = Math.max(8, ara - tib.t);
        tib.mogut += Math.abs(dx) + Math.abs(dy);
        const k = tib.k, lim = v => Math.max(-1400, Math.min(1400, v));
        k.ry += dx * 0.45; k.rx = Math.max(-35, Math.min(35, k.rx - dy * 0.35));
        k.vry = lim(k.vry * 0.5 + dx * 0.45 / dt * 1000 * 0.5); k.vrx = 0;
        tib.x = e.clientX; tib.y = e.clientY; tib.t = ara;
    }
    function deixa() {
        if (arr) { capa.classList.remove('arrossega');
            if (arr.mogut <= 5 && arr.k && arr.k.r > 0.9 && arr.k.vis) obre(arr.k);
            else if (!MOV.cadena && performance.now() - arr.t < 80) { inèrcia.x = arr.vx; inèrcia.y = arr.vy; }
            arr = null; return; }
        if (!tib) return; const k = tib.k; k.o.ry = tib.mogut < 6 ? Math.round(k.ry / 180) * 180 + 180 : null; tib = null;
    }
    const KC = 64, CC = 2 * Math.sqrt(KC), KF = 4 * KC, CF = 2 * Math.sqrt(KF);
    let font = null, ordre = [], dins = [], clauCadena = '';
    function cadena(dt) {
        const f = triaFont(font);
        if (!f) return;
        const clau = f.id + f.any + filtre;
        if (clau !== clauCadena) {
            clauCadena = clau; font = f;
            const cel = k => [Math.round(k.X / PAS_X), Math.round(k.Y / PAS_Y)], lloc = new Map();
            for (const k of CARTES) if (k.vis) lloc.set(cel(k).join(), k);
            const [c0, r0] = cel(f); dins = [];
            for (const k of CARTES) { if (!k.vis) { k.mare = null; continue; }
                const [c, r] = cel(k), sF = Math.sign(c - c0), sC = Math.sign(r - r0);
                const dF = sF ? lloc.get([c - sF, r].join()) : null, dC = sC ? lloc.get([c, r - sC].join()) : null;
                if (dF || dC) dins.push({ k, dF, dC, sF, sC, n: Math.abs(c - c0) + Math.abs(r - r0) });
                if (k === f) { k.mare = null; continue; }
                const sx = Math.sign(c - c0), sy = Math.sign(r - r0);
                k.baula = Math.max(Math.abs(c - c0), Math.abs(r - r0));
                k.mare = lloc.get([c - sx, r - sy].join()) || lloc.get([c - sx, r].join()) || lloc.get([c, r - sy].join()) || f; }
            f.baula = 0; ordre = CARTES.filter(k => k.vis).sort((a, b) => a.baula - b.baula);
            dins.sort((a, b) => a.n - b.n);
        }
        font.vex += (-font.ex * KF - font.vex * CF) * dt; font.vey += (-font.ey * KF - font.vey * CF) * dt;
        font.ex += font.vex * dt; font.ey += font.vey * dt;
        for (const k of ordre) { const m = k.mare; if (!m) continue;
            k.vex += ((m.ex - k.ex) * KC - k.vex * CC) * dt; k.vey += ((m.ey - k.ey) * KC - k.vey * CC) * dt;
            k.ex += k.vex * dt; k.ey += k.vey * dt; }
        const lliga = (k, e, d) => { if (!d) return;
            const aire = e === 'ex' ? PAS_X - Math.max(k.W, d.W) : PAS_Y - Math.max(k.W * k.ra, d.W * d.ra);
            const L = 0.35 * aire * (k.pw / k.W), v = 'v' + e;
            const lo = d[e] - L, hi = d[e] + L;
            if (k[e] < lo) { k[e] = lo; if (k[v] < d[v]) k[v] = d[v]; } else if (k[e] > hi) { k[e] = hi; if (k[v] > d[v]) k[v] = d[v]; } };
        for (const { k, dF, dC } of dins) {
            lliga(k, 'ex', dC); lliga(k, 'ex', dF);
            lliga(k, 'ey', dF); lliga(k, 'ey', dC); }
    }
    function triaFont(ant) {
        if (arr && arr.mogut > 5 && ant && ant.vis) return ant;
        const [pX, pY] = punter[0] < -1e3 ? [vista.cx, vista.cy] : punter;
        let dM = 1e18, f = null;
        for (const k of CARTES) if (k.vis && k.ara) { const d = (k.px - pX) ** 2 + (k.py - pY) ** 2; if (d < dM) { dM = d; f = k; } }
        return f;
    }
    const cel = k => [Math.round(k.X / PAS_X), Math.round(k.Y / PAS_Y)];
    const MOV = (() => { const m = new URLSearchParams(location.search).get('mov') || '';
        const feix = /feix/.test(m), blat = /blat/.test(m), cadena = /cadena/.test(m), rígid = /rigid/.test(m), reac = /mida/.test(m), aire = /aire/.test(m);
        const malla = /malla/.test(m);
        return { feix, blat, cadena, reac, aire, malla, cos: !feix && !blat && !cadena && !rígid && !reac && !aire && !malla }; })();
    const FRENA = 6;
    const FEIX = { files: new Map(), cols: new Map(), clau: '' };
    function feix(dt, mx, my) {
        const f = triaFont(font); if (!f) return; font = f;
        if (FEIX.clau !== filtre + '') { FEIX.clau = filtre + ''; FEIX.files.clear(); FEIX.cols.clear(); }
        const V = CARTES.filter(k => k.vis);
        for (const k of V) { const [c, r] = cel(k);
            if (!FEIX.files.has(r)) FEIX.files.set(r, { e: 0, v: 0 });
            if (!FEIX.cols.has(c)) FEIX.cols.set(c, { e: 0, v: 0 }); }
        const [c0, r0] = cel(f);
        const mou = (mapa, o, d) => {
            const claus = [...mapa.keys()].sort((a, b) => Math.abs(a - o) - Math.abs(b - o));
            for (const i of claus) { const t = mapa.get(i); t.e -= d;
                if (i === o) { t.v += (-t.e * KF - t.v * CF) * dt; t.e += t.v * dt; continue; }
                const s = Math.sign(i - o); let m = null;
                for (let j = i - s; !m && Math.sign(j - o) !== -s; j -= s) m = mapa.get(j);
                const me = m ? m.e : 0;
                t.v += ((me - t.e) * KC - t.v * CC) * dt; t.e += t.v * dt; } };
        mou(FEIX.files, r0, mx); mou(FEIX.cols, c0, my);
        const esc = f.pw / f.W;
        const aX = (PAS_X - Math.max(...V.map(k => k.W))) * esc, aY = (PAS_Y - Math.max(...V.map(k => k.W * k.ra))) * esc;
        const marge = m => { let lo = 1e9, hi = -1e9; for (const t of m.values()) { lo = Math.min(lo, t.e); hi = Math.max(hi, t.e); } return [lo, hi]; };
        const [xl, xh] = marge(FEIX.files), [yl, yh] = marge(FEIX.cols), nX = (xh - xl) / aX, nY = (yh - yl) / aY;
        if (nX > 0.9 && nY > 0.9) { const [m, lo, hi, a] = nX < nY ? [FEIX.files, xl, xh, aX] : [FEIX.cols, yl, yh, aY];
            const mig = (lo + hi) / 2;
            for (const t of m.values()) { const e = Math.max(mig - 0.45 * a, Math.min(mig + 0.45 * a, t.e)); if (e !== t.e) { t.e = e; t.v = 0; } } }
        for (const k of CARTES) { if (!k.vis) { k.ex = k.ey = 0; continue; } const [c, r] = cel(k);
            k.ex = FEIX.files.get(r).e; k.ey = FEIX.cols.get(c).e; }
    }
    const BLAT = { clau: '', veïnes: new Map() }, ONA = { c2: 80, torna: 5, frena: 1.6, mà: 40 };
    let velPla = { x: 0, y: 0 };
    function blat(dt, vx, vy) {
        const f = triaFont(font); if (!f) return; font = f;
        if (BLAT.clau !== filtre + '') { BLAT.clau = filtre + ''; BLAT.veïnes.clear();
            const lloc = new Map(); for (const k of CARTES) if (k.vis) lloc.set(cel(k).join(), k);
            for (const k of CARTES) { k.wx = k.wy = k.vwx = k.vwy = 0; if (!k.vis) continue; const [c, r] = cel(k);
                BLAT.veïnes.set(k, [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].map(p => lloc.get(p.join())).filter(Boolean)); } }
        const lim = v => Math.max(-25, Math.min(25, v));
        const vol = { x: lim(-vy * 0.03), y: lim(vx * 0.03) };
        const [pX, pY] = punter[0] < -1e3 ? [vista.cx, vista.cy] : punter, cas = PAS_X * f.pw / f.W;
        const n = 2, h = dt / n;
        for (let i = 0; i < n; i++) for (const e of ['x', 'y']) {
            const w = 'w' + e, vw = 'vw' + e;
            for (const [k, vs] of BLAT.veïnes) { let lap = 0; for (const q of vs) lap += q[w] - k[w];
                const d2 = ((k.px - pX) ** 2 + (k.py - pY) ** 2) / (cas * cas), mà = Math.exp(-d2 / 2.5);
                k['a' + e] = ONA.c2 * lap - ONA.torna * k[w] - ONA.frena * k[vw] + ONA.mà * mà * (vol[e] - k[w]); }
            for (const k of BLAT.veïnes.keys()) { k[vw] += k['a' + e] * h; k[w] += k[vw] * h; } }
    }
    const REAC = { G: 1.25, AMAX: 0.25, K: 40, Z: 0.5, KF: 60, ZF: 0.4, A0: 0.09 };
    let clauReac = '', ordreR = [], zAnt = null, pAnt = null, vPunt = 0;
    function reacció(dt, vPla) {
        const f = triaFont(font); if (!f) return;
        if (f !== font || clauReac !== filtre + '') { font = f; clauReac = filtre + '';
            const lloc = new Map(); for (const k of CARTES) if (k.vis) lloc.set(cel(k).join(), k);
            const [c0, r0] = cel(f);
            for (const k of CARTES) { if (!k.vis || k === f) { k.mare = null; continue; } const [c, r] = cel(k), sx = Math.sign(c - c0), sy = Math.sign(r - r0);
                k.baula = Math.max(Math.abs(c - c0), Math.abs(r - r0));
                k.mare = lloc.get([c - sx, r - sy].join()) || lloc.get([c - sx, r].join()) || lloc.get([c, r - sy].join()) || f; }
            f.baula = 0; ordreR = CARTES.filter(k => k.vis).sort((a, b) => a.baula - b.baula); }
        const vz = zAnt === null || dt <= 0 ? 0 : (càm.z - zAnt) / dt / dRef(); zAnt = càm.z;
        const pV = punter[0] > -1e3;
        if (pV && pAnt && dt > 0) vPunt += (Math.hypot(punter[0] - pAnt[0], punter[1] - pAnt[1]) / dt - vPunt) * Math.min(1, dt * 10); else vPunt = 0;
        pAnt = pV ? punter.slice() : null;
        const S = REAC.A0 * (Math.tanh((vPla + 0.4 * vPunt) / 800) + Math.tanh(vz * 2));
        const pas_ = (k, T, K, Z) => { k.vu = (k.vu || 0) + ((T - (k.u || 0)) * K - (k.vu || 0) * 2 * Z * Math.sqrt(K)) * dt; k.u = (k.u || 0) + k.vu * dt; };
        pas_(f, S, REAC.KF, REAC.ZF);
        for (const k of ordreR) { const m = k.mare; if (!m) continue; pas_(k, REAC.AMAX * Math.tanh((m.u || 0) * REAC.G / REAC.AMAX), REAC.K, REAC.Z); }
        for (const k of CARTES) if (!k.vis) k.u = k.vu = 0;
    }
    const AIRE = { cols: new Map(), files: new Map(), clau: '', A: 0.5 };
    function aire(dt) {
        const f = triaFont(font); if (!f) return; font = f;
        if (AIRE.clau !== filtre + '') { AIRE.clau = filtre + ''; AIRE.cols.clear(); AIRE.files.clear(); }
        const V = CARTES.filter(k => k.vis), dC = new Map(), dR = new Map();
        let gx = 0, gy = 0, n = 0;
        for (const k of V) { const [c, r] = cel(k);
            if (!AIRE.cols.has(c)) AIRE.cols.set(c, { e: 0, v: 0 });
            if (!AIRE.files.has(r)) AIRE.files.set(r, { e: 0, v: 0 });
            if (k.dq) { const a = dC.get(c) || [0, 0], b = dR.get(r) || [0, 0]; a[0] += k.dq[0]; a[1]++; b[0] += k.dq[1]; b[1]++; dC.set(c, a); dR.set(r, b);
                gx += k.dq[0]; gy += k.dq[1]; n++; } }
        const delta = (d, i, g) => { const a = d.get(i); return a ? a[0] / a[1] : (n ? g / n : 0); };
        const esc = f.pw / f.W;
        const aX = AIRE.A * (PAS_X - Math.max(...V.map(k => k.W))) * esc, aY = AIRE.A * (PAS_Y - Math.max(...V.map(k => k.W * k.ra))) * esc;
        const mou = (mapa, o, d, g, a) => {
            const claus = [...mapa.keys()].sort((p, q) => Math.abs(p - o) - Math.abs(q - o));
            for (const i of claus) { const t = mapa.get(i); t.e -= delta(d, i, g);
                if (i === o) { t.v += (-t.e * KF - t.v * CF) * dt; t.e += t.v * dt; continue; }
                const s = Math.sign(i - o); let m = null;
                for (let j = i - s; !m && Math.sign(j - o) !== -s; j -= s) m = mapa.get(j);
                const me = m ? m.e : 0, mv = m ? m.v : 0;
                t.v += ((me - t.e) * KC - (t.v - mv) * CC) * dt; t.e += t.v * dt;
                if (t.e > me + a) { t.e = me + a; if (t.v > mv) t.v = mv; } else if (t.e < me - a) { t.e = me - a; if (t.v < mv) t.v = mv; } } };
        const [c0, r0] = cel(f);
        mou(AIRE.cols, c0, dC, gx, aX); mou(AIRE.files, r0, dR, gy, aY);
        for (const k of CARTES) { if (!k.vis) { k.ex = k.ey = 0; continue; } const [c, r] = cel(k); k.ex = AIRE.cols.get(c).e; k.ey = AIRE.files.get(r).e; }
    }
    const MALLA = { clau: '', lligams: [], k: 300, c: 4, frena: 8, k0: 30, A: 0.6, kMà: 4000 };
    function malla(dt) {
        const f = triaFont(font); if (!f) return; font = f;
        const esc = f.pw / f.W;
        if (MALLA.clau !== filtre + '') { MALLA.clau = filtre + ''; MALLA.lligams = [];
            const lloc = new Map(); for (const k of CARTES) { k.mx = k.my = k.vex = k.vey = 0; if (k.vis) lloc.set(cel(k).join(), k); }
            for (const k of CARTES) { if (!k.vis) continue; const [c, r] = cel(k);
                for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const q = lloc.get([c + dc, r + dr].join()); if (!q) continue;
                    const eix = dr === 0 ? 'x' : dc === 0 ? 'y' : null;
                    const bx = dc ? PAS_X - (k.W + q.W) / 2 : 0, by = dr ? PAS_Y - (k.W * k.ra + q.W * q.ra) / 2 : 0;
                    MALLA.lligams.push({ a: k, b: q, eix, pes: eix ? 1 : 0.5, dc, dr, bx, by }); } } }
        const n = 4, h = dt / n, { k: K, c: C, frena, k0, kMà } = MALLA, cMà = 2 * Math.sqrt(kMà);
        for (let i = 0; i < n; i++) {
            for (const k of CARTES) { k.fx = -k0 * k.mx - frena * k.vex; k.fy = -k0 * k.my - frena * k.vey; }
            for (const l of MALLA.lligams) { const { a, b } = l;
                const fx = (K * (b.mx - a.mx) + C * (b.vex - a.vex)) * l.pes, fy = (K * (b.my - a.my) + C * (b.vey - a.vey)) * l.pes;
                a.fx += fx; a.fy += fy; b.fx -= fx; b.fy -= fy; }
            for (const k of CARTES) { if (!k.vis) { k.mx = k.my = k.vex = k.vey = 0; continue; }
                if (k === f) { k.fx += -k.mx * kMà - k.vex * cMà; k.fy += -k.my * kMà - k.vey * cMà; }
                k.vex += k.fx * h; k.vey += k.fy * h; k.mx += k.vex * h; k.my += k.vey * h; }
        }
        let rho = 0;
        for (const l of MALLA.lligams) { const dx = l.b.mx - l.a.mx, dy = l.b.my - l.a.my;
            const rx = l.dc ? Math.abs(dx) / (MALLA.A * l.bx * esc) : 0, ry = l.dr ? Math.abs(dy) / (MALLA.A * l.by * esc) : 0;
            rho = Math.max(rho, l.eix === 'x' ? rx : l.eix === 'y' ? ry : Math.min(rx, ry)); }
        const g = rho > 1e-6 ? Math.tanh(rho) / rho : 1;
        for (const k of CARTES) { if (!k.vis) { k.ex = k.ey = 0; continue; } k.ex = (k.mx - f.mx) * g; k.ey = (k.my - f.my) * g; }
    }
    const COS = { JOC: 0.85, T1: 0.035, B: 1.3, TMAX: 0.42, TORNA: 0.55, ENLLAÇ: 0.32, OBRE_X: 4.5, OBRE_Y: 1.15, LAMBDA: 3.2, TCAMP: 0.11, VIATGE_A: 0.03, VIATGE_T: 0.2, clau: '', parells: [], veïnes: new Map() };
    function cossos(dt) {
        font = triaFont(font);
        for (const k of CARTES) { if (k.bx === undefined || !isFinite(k.bx + k.by)) k.bx = k.by = 0; if (!isFinite((k.cbx || 0) + (k.cby || 0))) k.cbx = k.cby = 0; }
        if (COS.clau !== filtre + '|' + CARTES.length) { COS.clau = filtre + '|' + CARTES.length; COS.parells = []; COS.veïnes = new Map();
            const lloc = new Map(); for (const k of CARTES) { k.bx = k.by = 0; k.cbx = k.cby = 0; if (k.vis) lloc.set(cel(k).join(), k); }
            for (const k of CARTES) { if (!k.vis) continue; const [c, r] = cel(k), v = [];
                for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { if (!dc && !dr) continue; const q = lloc.get([c + dc, r + dr].join()); if (q) v.push(q); }
                COS.veïnes.set(k, v);
                for (let dc = 0; dc <= 2; dc++) for (let dr = -2; dr <= 2; dr++) { if (dc === 0 && dr <= 0) continue; const q = lloc.get([c + dc, r + dr].join()); if (q) COS.parells.push({ a: k, b: q }); } } }
        const V = CARTES.filter(k => k.vis && !k.gran && k.pw > 0);
        const mà = font && font.vis && !font.gran ? font : null, esc = V.length ? V[0].pw / V[0].W : 1, pasP = PAS_X * esc;
        const arrossega = !!(arr && arr.mogut > 5);
        const perMà = arrossega || !!(inèrcia.x || inèrcia.y) || performance.now() - tMà < 250;
        const dMà = new Map();
        for (const k of V) {
            const d = mà ? Math.hypot(k.px - mà.px, k.py - mà.py) / pasP : 0; dMà.set(k, d);
            if (k.pes === undefined) { const h = ((k.i + 1) * 0.6180339887 + (k.any ? +k.any : 0) * 0.1234) % 1; k.pes = 0.8 + 0.4 * h; }
            const τ = k === mà ? 0 : Math.min(COS.TMAX, COS.T1 * Math.pow(COS.B, d)) * k.pes * (arrossega ? 1 : COS.TORNA);
            if (k.dq && k !== mà && perMà) { k.bx -= k.dq[0]; k.by -= k.dq[1]; }
            const fr = τ > 0 ? Math.exp(-dt / τ) : 0; k.bx *= fr; k.by *= fr; }
        if (mà) { mà.bx = mà.by = 0; const L = COS.ENLLAÇ * pasP;
            const clauM = COS.clau + '|' + mà.i + ':' + mà.any;
            if (COS.clauM !== clauM) { COS.clauM = clauM; const [c0, r0] = cel(mà), dK = new Map();
                for (const k of V) { const [c, r] = cel(k); dK.set(k, Math.hypot(c - c0, r - r0)); }
                COS.ordre = V.filter(k => k !== mà).sort((a, b) => dK.get(a) - dK.get(b)).map(k => { const dk = dK.get(k); let m = null, dm = 1e9;
                    for (const q of COS.veïnes.get(k) || []) { const dq = dK.get(q); if (dq !== undefined && dq < dk - 1e-6 && dq < dm) { m = q; dm = dq; } }
                    return [k, m]; }); }
            for (const [k, m] of COS.ordre) {
                if (!m || !(k.pw > 0) || !(m.pw > 0)) continue;
                const rx = k.bx - m.bx, ry = k.by - m.by, rl = Math.hypot(rx, ry);
                if (rl > L) { k.bx = m.bx + rx / rl * L; k.by = m.by + ry / rl * L; } } }
        let o = null; for (const k of V) if (k.s > 1.001 && (!o || k.s > o.s)) o = k;
        const kc = 1 - Math.exp(-dt / COS.TCAMP), creixen = V.filter(g => g.s > 1.001);
        for (const k of V) { let tx = 0, ty = 0;
            if (!creixen.length && !k.cbx && !k.cby) continue;
            if (!creixen.length && Math.abs(k.cbx) + Math.abs(k.cby) < 0.01) { k.cbx = k.cby = 0; continue; }
            for (const g of creixen) { if (g === k) continue;
                const dx = k.px - g.px, dy = k.py - g.py, r = Math.max(1, Math.hypot(dx, dy)), cX = (g.s - 1) * g.pw / 2, cY = cX * g.ra;
                const u = 1 - Math.exp(-r / (COS.LAMBDA * pasP));
                tx += dx / r * u * cX * COS.OBRE_X; ty += dy / r * u * cY * COS.OBRE_Y; }
            k.cbx = (k.cbx || 0) + (tx - (k.cbx || 0)) * kc; k.cby = (k.cby || 0) + (ty - (k.cby || 0)) * kc; }
        for (const k of V) { k.cqx = k.px + k.bx + k.cbx; k.cqy = k.py + k.by + k.cby; }
        const centre = o || mà;
        const clauP = COS.clau + '|' + (centre ? centre.i + ':' + centre.any : '-') + '|' + (focus ? focus.i + ':' + focus.any : '');
        if (COS.clauP !== clauP) { COS.clauP = clauP;
            const [c0, r0] = centre ? cel(centre) : [0, 0], dC = k => { const [c, r] = cel(k); return Math.hypot(c - c0, r - r0); };
            COS.P = COS.parells.filter(p => p.a.vis && p.b.vis && !p.a.gran && !p.b.gran)
                .map(p => dC(p.a) <= dC(p.b) ? { i: p.a, f: p.b, n: dC(p.a) } : { i: p.b, f: p.a, n: dC(p.b) }).sort((u, v) => u.n - v.n); }
        const P = COS.P;
        const viatgen = V.some(k => Math.abs(k.X - k.Xa) + Math.abs(k.Y - k.Ya) > 0.02);
        COS.w4 = COS.w4 === undefined ? 1 : COS.w4 + ((viatgen ? 0 : 1) - COS.w4) * (1 - Math.exp(-dt / 0.25));
        if (COS.w4 > 0.999) COS.w4 = 1; else if (COS.w4 < 0.001) COS.w4 = 0;
        for (const k of V) { k.wqx = k.cqx; k.wqy = k.cqy; }
        for (let pas_ = 0; pas_ < (COS.w4 ? 4 : 0); pas_++) { let mogut = false; for (const { i, f } of P) {
            if (!(i.pw > 0 && f.pw > 0)) continue;
            const dX = f.cqx - i.cqx, dY = f.cqy - i.cqy;
            const aX = Math.abs(f.px - i.px) - (i.pw + f.pw) / 2, aY = Math.abs(f.py - i.py) - (i.pw * i.ra + f.pw * f.ra) / 2;
            const nX = (i.pw * i.s + f.pw * f.s) / 2 + COS.JOC * Math.max(0, aX), nY = (i.pw * i.s * i.ra + f.pw * f.s * f.ra) / 2 + COS.JOC * Math.max(0, aY);
            const fX = nX - Math.abs(dX), fY = nY - Math.abs(dY);
            if (fX <= 0 || fY <= 0) continue;
            const sx = Math.sign(Math.round((f.px - i.px) / (0.5 * pasP))), sy = Math.sign(Math.round((f.py - i.py) / (0.5 * pasP)));
            let t = Infinity;
            if (sx) t = Math.min(t, fX); if (sy) t = Math.min(t, fY);
            if (!isFinite(t)) continue;
            f.cqx += sx * t; f.cqy += sy * t; mogut = true; }
            if (!mogut) break; }
        if (COS.w4 < 1) for (const k of V) { k.cqx = k.wqx + (k.cqx - k.wqx) * COS.w4; k.cqy = k.wqy + (k.cqy - k.wqy) * COS.w4; }
        for (const k of V) { k.vqx = k.cqx; k.vqy = k.cqy; }
        if (viatgen) {
            for (const k of V) if (k.uid === undefined) k.uid = COS.uid = (COS.uid || 0) + 1;
            const M = V.filter(k => k.fa > 0.05), mida = pasP * 1.25, aire = (PAS_Y - RÀTIO) * esc * COS.JOC;
            for (let volta = 0; volta < 6; volta++) { const q = new Map(); let toca = false;
                for (const k of M) { const c = Math.floor(k.cqx / mida) + ',' + Math.floor(k.cqy / mida); (q.get(c) || q.set(c, []).get(c)).push(k); }
                for (const k of M) { const cx = Math.floor(k.cqx / mida), cy = Math.floor(k.cqy / mida);
                    for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) for (const o of q.get((cx + ix) + ',' + (cy + iy)) || []) {
                        if (o.uid <= k.uid) continue;
                        const dX = o.cqx - k.cqx, dY = o.cqy - k.cqy;
                        const fX = (k.pw * k.s + o.pw * o.s) / 2 + aire - Math.abs(dX), fY = (k.pw * k.s * k.ra + o.pw * o.s * o.ra) / 2 + aire - Math.abs(dY);
                        if (fX <= 0 || fY <= 0) continue;
                        const l = Math.hypot(dX, dY) || 1, ux = dX / l || 1, uy = dY / l;
                        const t = Math.min(Math.abs(ux) > 0.05 ? fX / Math.abs(ux) : Infinity, Math.abs(uy) > 0.05 ? fY / Math.abs(uy) : Infinity) / 2;
                        if (!isFinite(t)) continue;
                        k.cqx -= ux * t; k.cqy -= uy * t; o.cqx += ux * t; o.cqy += uy * t; toca = true; } }
                if (!toca) break; } }
        const kA = 1 - Math.exp(-dt / COS.VIATGE_A), kT = 1 - Math.exp(-dt / COS.VIATGE_T), cap = (a, o) => (Math.abs(o) > Math.abs(a) && o * a >= 0 ? kA : kT);
        for (const k of V) { const ox = k.cqx - k.vqx, oy = k.cqy - k.vqy; k.vsx = k.vsx || 0; k.vsy = k.vsy || 0;
            k.vsx += (ox - k.vsx) * cap(k.vsx, ox); k.vsy += (oy - k.vsy) * cap(k.vsy, oy);
            if (Math.abs(k.vsx) + Math.abs(k.vsy) < 0.05) k.vsx = k.vsy = 0;
            k.cqx = k.vqx + k.vsx; k.cqy = k.vqy + k.vsy; }
        for (const k of CARTES) { if (!k.vis || k.gran || !(k.pw > 0)) { k.bx = k.by = 0; k.cbx = k.cby = 0; k.ex = k.ey = 0; k.ox = k.oy = 0; k.x = k.px; k.y = k.py; continue; }
            k.ex = k.cqx - k.px; k.ey = k.cqy - k.py; k.ox = k.oy = 0; k.x = k.cqx; k.y = k.cqy; }
    }
    function reparteix() {
        const eC = new Map(), eR = new Map();
        for (const k of CARTES) { if (!k.vis || k.gran) continue; const [c, r] = cel(k), gx = (k.s - 1) * k.pw / 2, gy = gx * k.ra;
            eC.set(c, Math.max(eC.has(c) ? eC.get(c) : -1e9, gx)); eR.set(r, Math.max(eR.has(r) ? eR.get(r) : -1e9, gy)); }
        const acumula = e => { const P = new Map(); if (!e.size) return P; const ks = [...e.keys()], lo = Math.min(...ks), hi = Math.max(...ks);
            let a = 0; for (let i = lo; i <= hi; i++) { const v = e.get(i) || 0; P.set(i, a + v); a += 2 * v; } return P; };
        const PC = acumula(eC), PR = acumula(eR), f = font;
        const ancora = (P, v) => { if (!P.size) return 0; const ks = [...P.keys()], lo = Math.min(...ks), hi = Math.max(...ks);
            const x = Math.max(lo, Math.min(hi, v)), i = Math.floor(x), j = Math.min(hi, i + 1), t = x - i; return P.get(i) * (1 - t) + P.get(j) * t; };
        let aC = 0, aR = 0;
        if (f && f.vis) { const [c0, r0] = cel(f), esc = f.pw / f.W, [pX, pY] = punter[0] < -1e3 ? [f.px, f.py] : punter;
            aC = ancora(PC, c0 + (pX - f.px) / (PAS_X * esc)); aR = ancora(PR, r0 + (pY - f.py) / (PAS_Y * esc)); }
        for (const k of CARTES) { k.ox = k.oy = 0;
            if (k.vis && !k.gran) { const [c, r] = cel(k); k.ox = (PC.get(c) || 0) - aC; k.oy = (PR.get(r) || 0) - aR; }
            k.x = k.px + k.ox + k.ex; k.y = k.py + k.oy + k.ey; }
    }
    const molla = (k, p, o, rig, mort, dt) => { const v = 'v' + p; k[v] += ((o - k[p]) * rig - k[v] * mort) * dt; k[p] += k[v] * dt; };
    const VIATGE_W = 4.5;
    let tAnt = 0, tMà = -1e9;
    function sotaDe(x, y) { let s = null, dMin = 1e9; for (const k of CARTES) { if (k.r < 0.9 || !k.ara || !k.vis || k.fa < 0.5) continue;
        if (Math.abs(x - k.x) < k.pw * k.s / 2 && Math.abs(y - k.y) < k.pw * k.ra * k.s / 2 && k.pd < dMin) { s = k; dMin = k.pd; } } return s; }
    function pas(ara) {
        const dt = Math.min(0.033, (ara - tAnt) / 1000); tAnt = ara; rebFotograma = REB_FOTOGRAMA;
        posaVista();
        if (marcFn && encès && límits && ara - tMarc > 500) { tMarc = ara; const m = marcAra(), c = m ? [m.x0, m.y0, m.x1, m.y1].map(Math.round).join(',') : ''; if (c !== clauMarc) { enquadra(); clauMarc = c; } }
        const W = vista.W, H = vista.H, t = (ara - tEncès) / 1000;
        const dpr = devicePixelRatio || 1;
        if (dpr !== DPR || pols.width !== Math.round(W * dpr) || pols.height !== Math.round(H * dpr)) { DPR = dpr; pols.width = Math.round(W * dpr); pols.height = Math.round(H * dpr); }
        if (GLG && (graella.width !== pols.width || graella.height !== pols.height)) { graella.width = pols.width; graella.height = pols.height; GLG.buit = false; }
        if (inèrcia.x || inèrcia.y) {
            const x0 = meta.x, y0 = meta.y; meta.x += inèrcia.x * dt; meta.y += inèrcia.y * dt; limita();
            const fr = Math.exp(-FRENA * dt); inèrcia.x = meta.x === x0 + inèrcia.x * dt ? inèrcia.x * fr : 0; inèrcia.y = meta.y === y0 + inèrcia.y * dt ? inèrcia.y * fr : 0;
            if (Math.hypot(inèrcia.x, inèrcia.y) * F / dRef() < 8) inèrcia.x = inèrcia.y = 0; }
        if (MOV.cos && !arr && !inèrcia.x && !inèrcia.y && !focus && ara - tMà > 350) {
            const w = Math.max(0, Math.min(1, ((-meta.z) / (-càmeraZ0) - 0.5) / 0.5));
            const cx_ = centreM ? centreM.x : (límits.x0 + límits.x1) / 2, cy_ = centreM ? centreM.y : (límits.y0 + límits.y1) / 2;
            if (w > 0) { const kc = 1 - Math.exp(-dt * 1.6 * w); meta.x += (cx_ - meta.x) * kc; meta.y += (cy_ - meta.y) * kc; } }
        const kC = Math.min(1, dt * (ara - tMà < 180 ? 6 : 4));
        const kCm = MOV.cos && arr && arr.mogut > 5 ? Math.min(1, dt * 30) : kC;
        for (const c of ['x', 'y', 'z']) càm[c] += (meta[c] - càm[c]) * (c === 'z' ? kC : kCm);
        aprop = encès && (!!focus || -càm.z < -càmeraZ0 * (aprop ? 0.9 : 0.78));
        const [pX, pY] = punter[0] < -1e3 ? [vista.cx, vista.cy] : punter;
        const kF = Math.min(1, dt * 9);
        const marxen = CARTES.some(k => !k.vis && k.fa > 0.03);
        for (const k of CARTES) { if (!(marxen && k.vis && k.fa < 1)) { k.fa += ((k.vis ? 1 : 0) - k.fa) * kF; if (Math.abs((k.vis ? 1 : 0) - k.fa) < 0.004) k.fa = k.vis ? 1 : 0; }
            const xa = k.Xa, ya = k.Ya;
            if (!marxen) { const w = VIATGE_W; k.vXa = (k.vXa || 0) + (w * w * (k.X - k.Xa) - 2 * w * (k.vXa || 0)) * dt; k.vYa = (k.vYa || 0) + (w * w * (k.Y - k.Ya) - 2 * w * (k.vYa || 0)) * dt;
                k.Xa += k.vXa * dt; k.Ya += k.vYa * dt;
                if (Math.abs(k.X - k.Xa) + Math.abs(k.Y - k.Ya) < 0.002 && Math.abs(k.vXa) + Math.abs(k.vYa) < 0.01) { k.Xa = k.X; k.Ya = k.Y; k.vXa = k.vYa = 0; } }
            k.dXa = k.Xa - xa; k.dYa = k.Ya - ya; }
        let sDx = 0, sDy = 0, nD = 0;
        for (const k of CARTES) { const p_ = projecta(k.Xa, k.Ya, k.Z);
            k.ara = !!p_ && aPantalla(p_.x, p_.y, p_.s * 1.2);
            if (!p_) continue;
            if (k.ara && k.vis && k.qx !== null) { const dx = p_.x - k.qx - (k.dXa || 0) * p_.s, dy = p_.y - k.qy - (k.dYa || 0) * p_.s;
                if (MOV.cadena) { k.ex -= dx; k.ey -= dy; } else { sDx += dx; sDy += dy; nD++; } k.dq = [dx, dy]; }
            else { k.dq = null; if (MOV.cadena) k.ex = k.ey = k.vex = k.vey = 0; }
            k.qx = p_.x; k.qy = p_.y;
            k.px = p_.x; k.py = p_.y; k.pw = p_.s * k.W; k.pd = p_.d; }
        if (MOV.cadena) cadena(dt);
        else { const mx = nD ? sDx / nD : 0, my = nD ? sDy / nD : 0, kV = Math.min(1, dt * 10);
            velPla.x += ((dt > 0 ? mx / dt : 0) - velPla.x) * kV; velPla.y += ((dt > 0 ? my / dt : 0) - velPla.y) * kV;
            if (MOV.feix) feix(dt, mx, my); else if (MOV.aire) aire(dt); else if (MOV.cos) {   } else if (MOV.malla) { for (const k of CARTES) if (k.dq) { k.mx = (k.mx || 0) - k.dq[0]; k.my = (k.my || 0) - k.dq[1]; } malla(dt); } else for (const k of CARTES) k.ex = k.ey = 0;
            if (MOV.blat) blat(dt, velPla.x, velPla.y);
            if (MOV.reac) reacció(dt, Math.hypot(velPla.x, velPla.y)); }
        sota = null;
        if (!focus && encès && !(arr && arr.mogut > 5)) sota = sotaDe(punter[0], punter[1]);
        if (GLG) fixa(capa, 'cursor', fons, 'cursor', sota && !arr ? 'pointer' : '');
        if (sota && !focus) { nom.textContent = textNom(sota); nom.classList.add('vist'); } else if (!focus) nom.classList.remove('vist');
        nom.style.left = vista.cx + 'px'; nom.style.top = (H - 34) + 'px';
        if (sol && encès) { const m = marcAra();
            if (!focus && CARTES.length && t > 0.2) { const A = anell(); if (A.length) obre(A[0]); }
            if (focus && m) { nom.style.left = focus.gx + 'px'; nom.style.top = Math.round(focus.gy + focus.gw * focus.ra / 2 + 12) + 'px'; }
            for (const b of capa.querySelectorAll('.fletxa')) { b.style.top = m ? m.y0 + 'px' : ''; b.style.bottom = m ? (H - m.y1) + 'px' : ''; } }
        const kH = Math.min(1, dt * (MOV.cos ? 14 : 8));
        for (const k of CARTES) { k.hov += (((k === sota && !focus) ? 1 : 0) - k.hov) * kH;
            k.s = (1 + 0.4 * k.hov * Math.max(0, Math.min(1, (300 - k.pw * k.ra) / 160))) * (MOV.reac && k.vis ? 1 + (k.u || 0) : 1); }
        if (MOV.cos) cossos(dt); else if (MOV.reac) reparteix(); else {
        const G = CARTES.filter(k => k.vis && !k.gran && k.s > 1.001).map(k => ({ c: Math.round(k.X / PAS_X), r: Math.round(k.Y / PAS_Y), gx: (k.s - 1) / 2 * k.pw, k }));
        for (const k of CARTES) {
            let tx = 0, ty = 0;
            if (G.length && !k.gran && k.vis) { const c = Math.round(k.X / PAS_X), r = Math.round(k.Y / PAS_Y);
                for (const g of G) if (g.k !== k) { tx += Math.sign(c - g.c) * g.gx; ty += Math.sign(r - g.r) * g.gx * g.k.ra; } }
            k.ox = tx; k.oy = ty;
            k.x = k.px + k.ox + k.ex; k.y = k.py + k.oy + k.ey;
        } }
        const M = encès ? null : matèria();
        CARTES.forEach(k => { k.dSum = 0; k.n = 0; });
        let lluny = 0;
        if (encès && PART.length && t > 1 && CARTES.every(k => !k.vis || !k.ara || k.r >= 1)) PART = [];
        for (const p of PART) { const k = p.k;
            if (encès && k.r >= 1) { p.d = 0; k.n++; lluny++; continue; }
            let tx, ty;
            if (encès) { const sw = k.pw * k.s; tx = k.x + p.c.dx * sw; ty = k.y + p.c.dy * sw;
                if (t > p.t0 && k.swA) { const f = sw / k.swA; p.x = k.x + (p.x - k.xA) * f; p.y = k.y + (p.y - k.yA) * f; } }
            else { const m = p.src >= 0 && M[p.src]; tx = m ? m.x : p.x; ty = m ? m.y : p.y; }
            const surt = encès ? t > p.t0 : k.r < 0.35;
            if (surt) { p.vx += ((tx - p.x) * K - p.vx * C_) * dt; p.vy += ((ty - p.y) * K - p.vy * C_) * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
            p.d = Math.hypot(tx - p.x, ty - p.y); k.dSum += p.d; k.n++;
            lluny += encès ? (surt ? 1 : 0) : Math.min(1, p.d / 120);
        }
        CARTES.forEach(k => { k.xA = k.x; k.yA = k.y; k.swA = k.pw * k.s; });
        CARTES.forEach(k => { const mitja = k.n ? k.dSum / k.n : 0;
            if (encès) { if (k.n ? t > 0.5 && mitja < 2.5 : t > k.tR) k.r = Math.min(1, k.r + dt * 2.2); }
            else k.r = Math.max(0, k.r - dt * 3);
        });
        if (encès && !llestes && CARTES.length && t > 0.3 && CARTES.every(k => !k.vis || !k.ara || k.r >= 1)) { llestes = true; avisa(); }
        const fora = PART.length ? lluny / PART.length : (encès ? 1 : 0);
        opEscena += ((1 - fora) - opEscena) * Math.min(1, dt * 6);
        const cv = escena(); if (cv) cv.style.opacity = opEscena > 0.995 ? '' : Math.max(0, opEscena).toFixed(3);
        const netejaPols = PART.length || polsBrut; polsBrut = PART.length > 0;
        if (GLP) { if (PART.length) preparaGL(); else GLP.n = 0; }
        else { px.setTransform(DPR, 0, 0, DPR, 0, 0); if (netejaPols) px.clearRect(0, 0, W, H); px.fillStyle = '#fff'; px.textAlign = 'center'; px.textBaseline = 'middle'; }
        const perMida = MIDES_PART; for (const L of perMida.values()) L.length = 0;
        for (const p of PART) { const k = p.k; if (k.r >= 1 || k.g > 0.02) continue;
            const cw = k.pw * k.s / k.cols, fT = cw * 13 / 7.8, viatge = 1 - Math.min(1, p.d / 300);
            let a = encès ? (t < p.t0 ? p.a0 * 0.5 * Math.min(1, t / 0.3) : p.a0 * 0.5 + (0.9 - p.a0 * 0.5) * viatge) : 0.9 * Math.min(1, p.d / 60);
            a *= 1 - k.r;
            if (a < 0.01) continue;
            const f = Math.max(4, Math.round(p.f0 + (fT - p.f0) * (encès ? viatge : Math.min(1, p.d / 300))));
            const ch = (encès ? p.d < cw * 0.8 : p.d > 40) ? p.c.ch : p.ch0;
            if (GLP) { posaGL(p.x, p.y, f, Math.min(1, a), ch); continue; }
            let L = perMida.get(f); if (!L) perMida.set(f, L = []);
            L.push(p.x, p.y, Math.min(1, a), ch);
        }
        if (GLP) { if (netejaPols) dibuixaGL(W, H); }
        else { const lletra_ = LLETRA();
            for (const [f, L] of perMida) { if (!L.length) continue; px.font = f + 'px ' + lletra_; let aAra = -1;
                for (let i = 0; i < L.length; i += 4) { if (L[i + 2] !== aAra) { aAra = L[i + 2]; px.globalAlpha = aAra; } px.fillText(L[i + 3], L[i], L[i + 1]); } }
            px.globalAlpha = 1; }
        const vives = encès || CARTES.some(k => k.r > 0 || k.g > 0.002) || PART.some(p => p.d > 2) || opEscena < 0.99;
        for (const k of CARTES) {
            if (k.fuig) {
                k.g = 1; k.vg = 0; molla(k, 'gx', vista.cx - k.fuig * (W / 2 + k.gw / 2), 70, 15, dt);
                k.af = Math.max(0, 1 - Math.abs(k.gx - vista.cx) / (W * 0.42));
                if (k.af <= 0.01) { k.fuig = 0; k.af = 1; k.g = 0; k.gx = k.x; k.gy = k.y; k.gw = k.pw * k.s; k.vgx = k.vgy = k.vgw = 0; k.rx = k.ry = k.vrx = k.vry = 0; }
                pinta(k); continue; }
            molla(k, 'g', k.gran ? 1 : 0, 70, 15, dt);
            const mS = sol && marcAra();
            if (k.gran) { const fG = gir(k), gwV = Math.min((H - 250) / k.ra, W * 0.5), gwH = Math.min(gwV, W * 0.7 / k.ra);
                const gw = mS ? Math.min((mS.y1 - mS.y0 - 40) / k.ra, (mS.x1 - mS.x0) * 0.6) : gwV + (gwH - gwV) * fG;
                molla(k, 'gx', mS ? (mS.x0 + mS.x1) / 2 : vista.cx, 70, 15, dt); molla(k, 'gy', mS ? (mS.y0 + mS.y1) / 2 - 12 : H / 2 + 20, 70, 15, dt); molla(k, 'gw', gw, 70, 15, dt);
                if (tib && tib.k === k) { k.gx += (tib.x - tib.x0) * 0.12 * Math.min(1, dt * 8); k.gy += (tib.y - tib.y0) * 0.12 * Math.min(1, dt * 8); }
                else if (k.o.ry === null) { k.vry *= Math.pow(0.12, dt); k.ry += k.vry * dt; molla(k, 'rx', 0, 60, 11, dt); if (Math.abs(k.vry) < 120) k.o.ry = Math.round(k.ry / 180) * 180; }
                else { const fo = punter[0] < -1e3, lim = v => Math.max(-1, Math.min(1, v));
                    molla(k, 'ry', k.o.ry + (fo ? 0 : lim((punter[0] - k.gx) / W) * 16), 60, 11, dt); molla(k, 'rx', fo ? 0 : -lim((punter[1] - k.gy) / H) * 12, 60, 11, dt); }
            } else {
                if (MOV.blat && k.vis) { k.rx = k.wx || 0; k.ry = k.wy || 0; k.vrx = k.vry = 0; }
                else { molla(k, 'rx', 0, 120, 14, dt); molla(k, 'ry', 0, 120, 14, dt); }
                k.gx = k.x; k.gy = k.y; k.gw = k.pw * k.s; k.vgx = k.vgy = k.vgw = 0;
                if (k.g < 0.02) fixa(k, 'z', k.el, 'zIndex', String(k === sota ? 8000 : Math.max(1, Math.round(4000 - k.pd * 100))));
            }
            pinta(k);
        }
        if (GLG) dibuixaGraella(W, H);
        capa.classList.toggle('viu', encès);
        if (!vives) { if (GLG) { GLG.n = 0; GLG.sota = null; dibuixaGraella(W, H); } if (GLP) { GLP.n = 0; dibuixaGL(W, H); } else { px.setTransform(1, 0, 0, 1, 0, 0); px.clearRect(0, 0, pols.width, pols.height); } polsBrut = false;
            viu = false; PART = []; capa.style.visibility = 'hidden'; const c = escena(); if (c) c.style.opacity = ''; opEscena = 1; return; }
        requestAnimationFrame(pas);
    }
    const gir = k => k.gira ? (1 - Math.cos(k.ry * Math.PI / 180)) / 2 : 0;
    function fixa(k, clau, el, prop, v) { const e = k.estil || (k.estil = {}); if (e[clau] !== v) { e[clau] = v; el.style[prop] = v; } }
    function pinta(k) {
        const g = Math.max(0, Math.min(1, k.g));
        const op = sol && k !== focus && !k.fuig ? 0 : Math.max(k.ara ? k.r * k.fa : 0, g) * (k.fuig ? k.af : 1);
        if (op < 0.01) { if (k.el.style.visibility !== 'hidden') { k.el.style.visibility = 'hidden'; k.el.style.pointerEvents = 'none'; } return; }
        const x = k.x + (k.gx - k.x) * g, y = k.y + (k.gy - k.y) * g, w = Math.max(0, k.pw * k.s + (k.gw - k.pw * k.s) * g), h = w * k.ra;
        if (k.glT && !k.gran && !k.fuig && g < 0.002 && Math.abs(k.rx) < 0.05 && Math.abs(k.ry) < 0.05) {
            if (k.el.style.visibility !== 'hidden') { k.el.style.visibility = 'hidden'; k.el.style.pointerEvents = 'none'; k.estil.pe = 'none'; }
            posaGraella(k, x, y, w, h, op, llum(k, x, y, w, h)); return; }
        const ara_ = performance.now();
        if (!k.wM || Math.abs(w / k.wM - 1) > 0.004) { k.wM = w; k.tMida = ara_; }
        if (!k.wB) k.wB = w;
        else if ((w / k.wB > 1.5 || w / k.wB < 0.67 || (Math.abs(w / k.wB - 1) > 0.002 && ara_ - k.tMida > 200)) && rebFotograma > 0) { k.wB = w; rebFotograma--; }
        const wB = k.wB, hB = wB * k.ra, esc = wB > 0 ? w / wB : 1;
        fixa(k, 'w', k.el, 'width', wB.toFixed(1) + 'px'); fixa(k, 'h', k.el, 'height', hB.toFixed(1) + 'px');
        const opT = op > 0.999 ? '' : op.toFixed(3); fixa(k, 'op', k.davant, 'opacity', opT); fixa(k, 'op2', k.darrere, 'opacity', opT);
        fixa(k, 'dors', k.darrere, 'display', g < 0.002 && Math.abs(k.ry) < 0.5 ? 'none' : '');
        fixa(k, 'pe', k.el, 'pointerEvents', (k.r > 0.9 && encès && k.vis) || k.gran ? 'auto' : 'none');
        const rz = -90 * gir(k);
        fixa(k, 'tr', k.el, 'transform', `translate(${(x - wB / 2).toFixed(1)}px, ${(y - hB / 2).toFixed(1)}px) translateZ(${(g * 40).toFixed(2)}px) rotateX(${k.rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) rotateY(${k.ry.toFixed(2)}deg) scale(${esc.toFixed(4)})`);
        const ll = llum(k, x, y, w, h);
        const gr = `linear-gradient(${ll.an}deg, rgba(255,255,255,0) ${ll.pos - 30}%, rgba(255,255,255,${ll.força}) ${ll.pos}%, rgba(255,255,255,0) ${ll.pos + 30}%)`;
        fixa(k, 'l1', k.l1, 'background', gr); fixa(k, 'l2', k.l2, 'background', gr);
        if (k.d1 || k.d2) { const p = ll.pD, an = ll.anD;
            const d = `linear-gradient(${an}deg, #4e380a ${p - 95}%, #9c7420 ${p - 50}%, #d8b55a ${p - 18}%, #fff4d2 ${p}%, #e6c36a ${p + 12}%, #a87e24 ${p + 42}%, #5a410d ${p + 90}%)`;
            if (d !== k.dAra) { k.dAra = d;
                for (const e of [k.d1, k.d2]) if (e) e.style.backgroundImage = e.dataset.imatge ? `${e.dataset.imatge}, ${d}` : d; }
        }
        k.el.style.visibility = 'visible';
    }
    async function encén(jocs, f = null) {
        if (encès) { filtra(f); return; }
        encès = true; llestes = false; document.documentElement.classList.add('cartes'); avisa();
        if (!capa) await construeix();
        const clau = Object.values(jocs).join(' '), nou = clau !== jocsClau;
        if (nou) {
            CARTES.forEach(k => { k.el.style.visibility = 'hidden'; k.el.style.pointerEvents = 'none'; k.r = 0; }); PART = [];
            const llistes = await Promise.all(Object.entries(jocs).map(([any, a]) => carrega(a, any))); if (!encès) return;
            jocsClau = clau; CARTES = llistes.flat(); }
        if (!encès) return;
        posaVista();
        const altre = f !== filtre; filtre = f;
        if (!viu || nou || altre) { colloca(true); càmeraInicial(); if (sol) { PART = []; CARTES.forEach(k => { k.r = 0; k.tR = 0; }); } else sembra(false); }
        else PART.forEach(p => { p.t0 = 0.1 + Math.random() * 0.2; });
        tEncès = performance.now(); capa.style.visibility = '';
        if (!viu) { viu = true; tAnt = performance.now(); requestAnimationFrame(pas); }
    }
    function filtra(f = null) {
        if (!encès || f === filtre) return;
        filtre = f; if (!CARTES.length) return;
        if (focus) torna();
        colloca(false); enquadra(); avisa();
    }
    function apaga() { if (!encès) return; if (focus) torna(); encès = false; llestes = false; aprop = false; arr = null; inèrcia.x = inèrcia.y = 0;
        document.documentElement.classList.remove('cartes'); if (nom) nom.classList.remove('vist');
        if (CARTES.length && vista && !sol) sembra(true);
        avisa(); }
    function signes() {
        if (!encès || !CARTES.length) return [];
        const W = innerWidth, H = innerHeight, l = [];
        CARTES.forEach(k => { if (!k.vis || k.fa < 0.5) return; const p_ = projecta(k.Xa, k.Ya, k.Z); if (!p_ || !aPantalla(p_.x, p_.y, p_.s)) return;
            const sw = p_.s * k.W * k.s, m = Math.round(Math.max(4, Math.min(16, sw / k.cols / 0.6)) * 2) / 2;
            k.cel.forEach(c => { const x = k.x + c.dx * sw, y = k.y + c.dy * sw; if (x > -10 && x < W + 10 && y > -10 && y < H + 10) l.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, c.ch, m, Math.round(0.9 * k.fa * 100) / 100]); }); });
        return l;
    }
    function caixes() {
        if (!encès) return [];
        return CARTES.filter(k => (k.vis && k.ara && k.r > 0.5) || k.gran).map(k => { const g = Math.max(0, Math.min(1, k.g || 0)), x = k.x + (k.gx - k.x) * g, y = k.y + (k.gy - k.y) * g,
            w = Math.max(0, k.pw * k.s + (k.gw - k.pw * k.s) * g), h = w * k.ra; return [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; });
    }
    function fora() {
        if (!encès || !CARTES.length) return [];
        const W = innerWidth, H = innerHeight, M = 2400, l = [];
        for (let i = 0; i < CARTES.length; i++) { const k = CARTES[i]; if (!k.vis || k.gran || k.fuig || (k.g || 0) > 0.002 || sol) continue;
            const op = k.ara ? k.r * k.fa : k.fa; if (op < 0.3) continue;
            const fina = Number.isFinite(k.x) && Number.isFinite(k.y), w = k.pw * (fina ? k.s || 1 : 1), h = w * k.ra, x = (fina ? k.x : k.px) - w / 2, y = (fina ? k.y : k.py) - h / 2;
            if (w < 2 || !(x < 0 || x + w > W || y < 0 || y + h > H) || x + w < -M || x > W + M || y + h < -M || y > H + M) continue;
            l.push({ k: i, src: k.src, m: [0, 0, 1, 1], x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, w: Math.round(w * 10) / 10, h: Math.round(h * 10) / 10, a: Math.round(op * 100) / 100 }); }
        return l;
    }
    window.CARTES_ESPAI = { connecta, encén, filtra, apaga, signes, caixes, fora, posaMarc, posaSol, get encès() { return encès; }, get llestes() { return llestes; }, get aprop() { return aprop; }, get filtre() { return filtre; } };
})();
