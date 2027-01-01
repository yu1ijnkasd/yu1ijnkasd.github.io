
(function () {
    "use strict";
    if (window.XatuEngine) return;
    const COLS = 12;
    const ROWS = 6;
    function pose(rows, top = 1) {
        const out = Array(ROWS).fill('');
        rows.forEach((r, i) => { out[top + i] = r; });
        return out;
    }
    function std(eyes, body, legs) {
        return pose([
            '    _==_',
            '    (' + eyes + ')',
            body,
            legs || '    _/\\_'
        ]);
    }
    function cos(p) {
        p = p || {};
        const vora = p.vora || '__';
        const tapa = p.tapa || '==';
        const galtes = p.galtes || '()';
        const ulls = p.ulls || '··';
        const tors = p.tors || '||';
        const cames = p.cames || '/\\';
        const peus = p.peus || '__';
        const fE = p.foraEsq || '', fD = p.foraDret || '';
        const bE = fE ? ' ' : (p.braçEsq || '[');
        const bD = fD ? ' ' : (p.braçDret || ']');
        return pose([
            '    ' + vora[0] + tapa + vora[1],
            '    ' + galtes[0] + ulls + galtes[1],
            '   ' + (fE || ' ') + bE + tors + bD + (fD || ''),
            '    ' + peus[0] + cames + peus[1]
        ]);
    }
    const B = {
        frame: '    [||]',
        jarra: '    <||>',
        open: '    /||\\',
        squash: '    >||<',
        wobble: '    ~||~',
        thin: '     ||',
        rigid: '    ||||',
        ghost: '    [  ]',
        battery: '    [__]'
    };
    const POSES = {
        normal: std('··', B.frame),
        wink: std('·-', B.frame),
        closed: std('  ', B.frame),
        happy: std('^^', B.frame),
        angry: std('><', B.jarra),
        pain: std('><', B.frame),
        shock: std('OO', B.frame),
        wow: std('**', B.frame),
        love: std('<3', B.frame),
        lookL: std('<<', B.frame),
        lookR: std('>>', B.frame),
        bored: std('--', B.frame),
        dizzy: std('@@', B.open),
        tongue: std('·P', B.frame),
        dead: std('xx', B.frame),
        calc: std('+-', B.frame),
        money: std('$$', B.open),
        check: std('VV', B.frame),
        jarra: std('··', B.jarra),
        openArms: std('··', B.open),
        rigid: std('··', B.rigid),
        ghost: std('··', B.ghost),
        battery: std('xx', B.battery),
        suspicious: pose(['    _==_', '    (--);', '    [||]', '    _/\\_']),
        deepwork: pose(['    _==_', '    d··b', '    [||]', '    _/\\_']),
        idea: pose(['    _**_', '    (^^)', '    [||]', '    _/\\_']),
        tremble: pose(['    ~==~', '    (;·)', '    [||]', '    ~/\\~']),
        skinny: std('··', B.thin),
        presage: std('O·', B.frame),
        sherlock: std('o·', B.frame),
        waveR: pose(['    _==_', '    (^^)/', '    /||', '    _/\\_']),
        armDownR: pose(['    _==_', '    (··)', '    [||\\', '    _/\\_']),
        leanL: pose(['    _==_', '   \\(··)', '     ||\\', '    _/\\_']),
        leanLHappy: pose(['    _==_', '   \\(^^)', '     ||\\', '    _/\\_']),
        armsUpHappy: pose(['    _==_', '   \\(^^)/', '     ||', '    _/\\_']),
        armsUp: pose(['    _==_', '   \\(··)/', '     ||', '    _/\\_']),
        celebrate: pose(['    _==_', '   \\(^^)/', '     ||', '    /  \\']),
        squashed: std('OO', B.squash),
        crouch: pose(['    _==_', '    (><)', '    <||>', '     /\\']),
        jumpShock: pose(['    _==_', '   \\(OO)/', '     ||', '    /  \\'], 0),
        jjMid: pose(['    _==_', '    (··)', '    /||\\', '     /\\']),
        jjUp: pose(['    _==_', '   \\(··)/', '     ||', '    /  \\']),
        meltWobble: std('··', B.wobble),
        melt3: pose(['    _==_', '    (··)', '    _/\\_'], 2),
        melt4: pose(['    _==_', '    (··)'], 3),
        melt5: pose(['    _==_', '    ~~~~'], 3),
        lift2: pose(['    _==_', '    (··)', '    /||\\'], 2),
        lift3: pose(['    _==_', '    (··)'], 3),
        lift4: pose(['    _==_'], 4),
        gone: pose([], 1),
        mw2: pose(['    _==_', '    (··)', '    /||]', '    _/ \\']),
        mw3: pose(['    _==_', '    (··)', '    [||]', '     /\\']),
        mw4: pose(['    _==_', '    (··)', '    [||\\', '    / \\_']),
        windUp: pose(['     /\\', '    /||\\', '    (><)', '    _==_']),
        gravInv: pose(['    _/\\_', '    [||]', '    (··)', '    _==_']),
        neck: pose(['    _==_', '    (··)', '     ||', '    [||]', '    _/\\_'], 0)
    };
    const ANIMS = {
        blink: [['wink', 140], ['normal', 0]],
        blinkFull: [['closed', 120], ['normal', 0]],
        salute: [['happy', 260], ['waveR', 420], ['happy', 260], ['normal', 0]],
        dance: [['leanL', 260], ['leanLHappy', 260], ['armsUpHappy', 300], ['waveR', 260],
        ['leanLHappy', 260], ['armsUpHappy', 300], ['happy', 260], ['normal', 0]],
        jumpingJack: [['normal', 200], ['jjMid', 180], ['jjUp', 260], ['jjMid', 180], ['normal', 0]],
        ensurt: [['presage', 300], ['crouch', 220], ['jumpShock', 420], ['dizzy', 600], ['normal', 0]],
        squashClick: [['squashed', 420], ['pain', 240], ['normal', 0]],
        melt: [['meltWobble', 400], ['melt3', 400], ['melt4', 420], ['melt5', 0]],
        unmelt: [['melt4', 260], ['melt3', 260], ['meltWobble', 260], ['dizzy', 500], ['normal', 0]],
        moonwalk: [['normal', 200], ['mw2', 220], ['mw3', 220], ['mw4', 220], ['normal', 0]],
        lift: [['lift2', 260], ['lift3', 260], ['lift4', 300], ['gone', 700],
        ['lift4', 260], ['lift3', 260], ['lift2', 260], ['normal', 0]],
        rise: [['gone', 300], ['lift4', 300], ['lift3', 300], ['lift2', 300], ['dizzy', 500], ['normal', 0]],
        celebrate: [['happy', 200], ['celebrate', 500], ['happy', 240], ['celebrate', 500], ['normal', 0]],
        victory: [['check', 500], ['celebrate', 450], ['check', 400], ['normal', 0]]
    };
    function poseRows(name) {
        return POSES[name] || POSES.normal;
    }
    const ALÇADES = {};
    function alçadaDe(name) {
        return ALÇADES[name];
    }
    function renderPose(pre, name) {
        pre.textContent = poseRows(name).map(r => r.padEnd(COLS, ' ')).join('\n');
        const h = ALÇADES[name];
        pre.style.lineHeight = h == null ? '' : h;
    }
    function makePlayer(pre, render) {
        const draw = render || (name => renderPose(pre, name));
        let token = 0;
        let timeout = null;
        return {
            play(animName, done) {
                const seq = ANIMS[animName];
                if (!seq) return;
                const my = ++token;
                if (timeout) clearTimeout(timeout);
                let i = 0;
                const step = () => {
                    if (my !== token) return;
                    draw(seq[i][0]);
                    const delay = seq[i][1];
                    i++;
                    if (i >= seq.length) {
                        if (done) done();
                        return;
                    }
                    timeout = setTimeout(step, delay);
                };
                step();
            },
            set(poseName) {
                token++;
                if (timeout) clearTimeout(timeout);
                draw(poseName);
            },
            cancel() {
                token++;
                if (timeout) clearTimeout(timeout);
            }
        };
    }
    function norm(s) {
        return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    const THEMES = [
        {
            id: 'salutacio',
            words: ['hola', 'bones', 'ei', 'hey', 'bon dia', 'bona tarda', 'bona nit'],
            mood: 'happy', bump: 0.15,
            res: ["Hola. Jo soc en Xatu. Tu ja saps qui ets, espero.",
                "Ei. Aquí, fent guàrdia al marge.",
                "Bones. Cada cop que em parles, em mous una variable."]
        },
        {
            id: 'estat',
            words: ['com estas', 'com va', 'com et trobes', 'tot be', 'que fas'],
            mood: 'happy', bump: 0.1,
            res: ["Bé. Quatre files, dotze columnes, tot al seu lloc.",
                "Estable dins la fórmula. No es pot demanar més."]
        },
        {
            id: 'identitat',
            words: ['qui ets', 'que ets', 'xatu', 'com et dius', 'el teu nom'],
            mood: 'normal', bump: 0.1,
            res: ["Soc en Xatu: quatre files, dotze columnes i unes normes.",
                "La part humana del sistema, diu ell. Jo només noto que parpellejo."]
        },
        {
            id: 'nissu',
            words: ['nissu', 'vayreda', 'autor', 'creador', 'dissenyador', 'qui t\'ha fet'],
            mood: 'happy', bump: 0.1,
            res: ["En Nissu m'ha fet. Jo el vigilo mentre treballa. Bon equip.",
                "Ell dissenya. Jo soc la prova que li quedava temps lliure."]
        },
        {
            id: 'mates',
            words: ['phi', 'fibonacci', 'formula', 'matemat', 'reticula', 'generatiu',
                'auri', 'sembra', 'weyl', 'numero', 'algorisme'],
            mood: 'calc', bump: 0.2,
            res: ["φ = 1,618… Tot el sistema surt d'aquí. Jo també.",
                "No penso: calculo. La diferència és que jo ho reconec."]
        },
        {
            id: 'feina',
            words: ['projecte', 'disseny', 'web', 'portafoli', 'feina', 'encarrec', 'client'],
            mood: 'normal', bump: 0.1,
            res: ["La feina és d'ell; jo soc màrqueting involuntari.",
                "Els projectes són a la home. Jo visc al marge, literalment."]
        },
        {
            id: 'eines',
            words: ['figma', 'adobe', 'codi', 'javascript', 'html', 'css', 'eina', 'photoshop'],
            mood: 'normal', bump: 0.1,
            res: ["A mi em van fer amb un teclat i prou. Sense plugins.",
                "HTML, CSS i una fórmula. Dieta mínima."]
        },
        {
            id: 'amor',
            words: ['estimo', 'agrada', 'agrades', 'guapo', 'maco', 'molo', 'moles',
                'genial', 'crack', 'bonic'],
            mood: 'love', bump: 0.3,
            res: ["Para, que em poso (<3) i després costa treure-ho.",
                "Gràcies. Soc determinista, però això m'ha mogut una variable."]
        },
        {
            id: 'insult',
            words: ['tonto', 'inutil', 'lleig', 'idiota', 'merda', 'odio', 'malament', 'horrible'],
            mood: 'angry', bump: 0.35,
            res: ["Tinc quatre files i dotze columnes, i tu et poses així.",
                "D'acord. M'ho apunto. Menteixo: no tinc memòria. Sort en tens."]
        },
        {
            id: 'temps',
            words: ['quina hora', 'hora es', 'quin dia', 'avui'],
            mood: 'normal', bump: 0.05,
            res: () => ["Són les " + new Date().toLocaleTimeString('ca-ES') +
                ". És l'únic senyal del món real que tinc clar."]
        },
        {
            id: 'gracies',
            words: ['gracies', 'merci'],
            mood: 'happy', bump: 0.1,
            res: ["De res. No m'ha costat gens: soc determinista.",
                "Cap problema. Estava aquí igualment."]
        },
        {
            id: 'comiat',
            words: ['adeu', 'fins ara', 'fins despres', 'apa', 'me\'n vaig'],
            mood: 'normal', bump: 0,
            res: ["Fins ara. Jo em quedo aquí, al marge.",
                "Adeu. Ja saps on soc: sempre al mateix lloc."]
        },
        {
            id: 'capacitats',
            words: ['que pots', 'que saps', 'ajuda', 'com funciones', 'que puc fer'],
            mood: 'normal', bump: 0.1,
            res: ["Relaciono paraules, no penso. Prova: les mates, ell, la feina. O insulta'm.",
                "Poca cosa i honesta: paraules clau i unes normes. Res més."]
        },
        {
            id: 'ia',
            words: ['ets una ia', 'intelligencia', 'chatgpt', 'robot', 'artificial'],
            mood: 'tongue', bump: 0.15,
            res: ["No soc cap IA. Soc un diccionari amb reflexos.",
                "Res d'IA: relacions de paraules i φ. M'agrada la meva simplicitat."]
        },
        {
            id: 'contacte',
            words: ['correu', 'email', 'mail', 'escriure', 'contactar', 'instagram', 'github'],
            mood: 'happy', bump: 0.15,
            res: ["Escriu-li amb context, calendari i objectiu. Si encaixa, respon de pressa.",
                "El correu el llegeix ell. Jo només vigilo que l'@ estigui al seu lloc."]
        }
    ];
    const FALLBACK_ECHO = [
        w => `«${w}»? M'ho apuntaria, però no tinc on.`,
        w => `«${w}». Paraula nova per mi. Jo relaciono, no aprenc. Encara.`
    ];
    const FALLBACK = [
        "No t'he entès. Relaciono paraules, no penso.",
        "Això m'ha passat per sobre del barret. Prova amb unes altres paraules."
    ];
    const rotation = {};
    let fallbackIdx = 0, echoIdx = 0;
    function tokenVariants(tok) {
        const v = [tok];
        if (tok.endsWith('es')) {
            v.push(tok.slice(0, -2) + 'a');
            v.push(tok.slice(0, -1));
        } else if (tok.endsWith('s')) {
            v.push(tok.slice(0, -1));
        }
        return v;
    }
    function scoreTheme(t, tokens, theme) {
        let score = 0;
        for (const w of theme.words) {
            const wn = norm(w);
            if (!wn.includes(' ')) {
                const hit = tokens.some(tok => tokenVariants(tok).some(v =>
                    v === wn || (wn.length >= 4 && v.startsWith(wn))));
                if (hit) score += wn.length >= 6 ? 2 : 1;
            } else if (t.includes(wn)) {
                score += 2;
            }
        }
        return score;
    }
    function matchThemeIn(text, themes) {
        const t = norm(text);
        const tokens = t.split(/[^a-z0-9·]+/).filter(Boolean);
        let best = null, bestScore = 0;
        for (const theme of themes) {
            const score = scoreTheme(t, tokens, theme);
            if (score > bestScore) { bestScore = score; best = theme; }
        }
        return { theme: best, score: bestScore };
    }
    function matchTheme(text) {
        return matchThemeIn(text, THEMES).theme;
    }
    function pickRes(theme) {
        const pool = typeof theme.res === 'function' ? theme.res() : theme.res;
        rotation[theme.id] = rotation[theme.id] || 0;
        const r = pool[rotation[theme.id] % pool.length];
        rotation[theme.id]++;
        return r;
    }
    function reply(text, extraThemes) {
        const general = matchThemeIn(text, THEMES);
        const extra = (extraThemes && extraThemes.length)
            ? matchThemeIn(text, extraThemes)
            : { theme: null, score: 0 };
        const chosen = (extra.score > 0 && extra.score >= general.score) ? extra : general;
        if (chosen.theme) {
            return {
                text: pickRes(chosen.theme),
                mood: chosen.theme.mood || 'normal',
                bump: chosen.theme.bump || 0.1,
                theme: chosen.theme.id,
                contextual: chosen === extra
            };
        }
        const tokens = norm(text).split(/[^a-z0-9·]+/).filter(w => w.length >= 5);
        if (tokens.length) {
            tokens.sort((a, b) => b.length - a.length);
            return {
                text: FALLBACK_ECHO[(echoIdx++) % FALLBACK_ECHO.length](tokens[0]),
                mood: 'calc', bump: 0.05, theme: null
            };
        }
        return {
            text: FALLBACK[(fallbackIdx++) % FALLBACK.length],
            mood: 'calc', bump: 0.05, theme: null
        };
    }
    const GUIDE_CONTROL = [
        { action: 'next', words: ['seguent', 'segueix', 'continua', 'endavant', 'next', 'va', 'som-hi', 'si', 'ok'] },
        { action: 'prev', words: ['enrere', 'torna', 'anterior', 'abans'] },
        { action: 'stop', words: ['prou', 'para', 'stop', 'calla', 'deixa'] }
    ];
    function makeGuide(cfg) {
        const steps = cfg.steps || [];
        let i = -1;
        let active = false;
        function emit() {
            if (cfg.onStep) cfg.onStep(i, steps.length, steps[i]);
        }
        function start() {
            active = true;
            i = 0;
            emit();
        }
        function next() {
            if (!active) { start(); return true; }
            if (i < steps.length - 1) { i++; emit(); return true; }
            active = false;
            if (cfg.onEnd) cfg.onEnd();
            return false;
        }
        function prev() {
            if (active && i > 0) { i--; emit(); }
        }
        function stop() {
            active = false;
            if (cfg.onStop) cfg.onStop();
        }
        function ask(text) {
            const tokens = norm(text).split(/[^a-z0-9·]+/).filter(Boolean);
            if (tokens.length <= 3) {
                for (const c of GUIDE_CONTROL) {
                    if (c.words.some(w => tokens.includes(w))) return { control: c.action };
                }
            }
            return reply(text, cfg.qa || []);
        }
        return {
            start, next, prev, stop, ask,
            get active() { return active; },
            get index() { return i; },
            get length() { return steps.length; },
            get step() { return steps[i]; },
            chips(step) {
                return (step && step.chips) || cfg.chips || [];
            }
        };
    }
    window.XatuEngine = {
        COLS, ROWS, POSES, ANIMS, ALÇADES, cos, alçadaDe,
        poseRows, renderPose, makePlayer, makeGuide,
        voice: { reply, matchTheme, matchThemeIn, norm, THEMES }
    };
})();
(function () {
    "use strict";
    const XE = window.XatuEngine;
    if (!XE || XE.calla) return;
    const QUADRE = 220, VOLTA = 90, PARLA = 30, LLETRA = QUADRE / 4;
    const QUARANTENA = 21 * 24 * 3600 * 1000, CLAU_DIARI = 'xatu.diariDeFrasesSenseSentit';
    const src = (document.currentScript && document.currentScript.src) || '';
    const ruta = src.replace(/(lab|js)\/[^/]*$/, 'js/frases-quan-calla.json');
    const raig = (n, k) => (typeof NUCLI !== 'undefined' ? NUCLI.raig(n, k) : ((n * 0.6180339887 + k * 0.4142135623) % 1));
    let REPERTORI = null;
    let llesta = null;
    const carrega = () => llesta || (llesta = fetch(ruta).then(r => (r.ok ? r.json() : null)).then(d => {
        if (d) REPERTORI = { fixes: (d.fixes || []).map(x => x.text), plantilles: (d.plantilles || []).map(x => [x.motlle, x.trossos || []]) };
        return !!REPERTORI;
    }).catch(() => false));
    const torn = () => Math.floor(performance.now() / QUADRE / VOLTA);
    let voltaFrase = -1, frase = '';
    const tros = (s, n) => [...s].slice(0, Math.max(0, n)).join('');
    function ara(nom) {
        carrega();
        const t = performance.now(), v = Math.floor(t / (QUADRE * VOLTA)), u = t - v * QUADRE * VOLTA;
        const S = (VOLTA - PARLA) * QUADRE, P = PARLA * QUADRE, lN = [...nom].length, E = lN * LLETRA;
        const sencer = { text: nom, parla: false, nom: true };
        if (u < E) return v === 0 ? sencer : { text: tros(nom, Math.floor(u / LLETRA) + 1), parla: true, nom: true };
        if (u < S - E || !REPERTORI) return sencer;
        if (v !== voltaFrase) { voltaFrase = v; frase = window.MÀ && MÀ.cal ? "/Toca'm, que no sento res" : laSeguent(v); }
        if (!frase) return sencer;
        if (u < S) return { text: tros(nom, lN - Math.floor((u - (S - E)) / LLETRA) - 1), parla: true, nom: true };
        const lF = [...frase].length, L = Math.min(LLETRA, P / 2.5 / lF), F = lF * L, w = u - S;
        if (w < F) return { text: tros(frase, Math.floor(w / L) + 1), parla: true, nom: false };
        if (w < P - F) return { text: frase, parla: true, nom: false };
        return { text: tros(frase, lF - Math.floor((w - (P - F)) / L) - 1), parla: true, nom: false };
    }
    function laSeguent(n) {
        carrega();
        if (!REPERTORI) return '';
        const F = REPERTORI.fixes, P = REPERTORI.plantilles, total = F.length + P.length;
        if (!total) return '';
        let diari = {};
        try { diari = JSON.parse(localStorage.getItem(CLAU_DIARI) || '{}') || {}; } catch (e) { diari = {}; }
        const ara = Date.now(), límit = ara - QUARANTENA, lliures = [];
        for (let i = 0; i < total; i++) if (!(diari[i] >= límit)) lliures.push(i);
        let i;
        if (lliures.length) i = lliures[Math.floor(raig(n, 5) * lliures.length)];
        else { i = 0; for (let j = 1; j < total; j++) if ((diari[j] || 0) < (diari[i] || 0)) i = j; }
        diari[i] = ara;
        for (const c in diari) if (!(+c >= 0 && +c < total)) delete diari[c];
        try { localStorage.setItem(CLAU_DIARI, JSON.stringify(diari)); } catch (e) {   }
        if (i < F.length) return '/' + F[i];
        const [motlle, trossos] = P[i - F.length];
        return '/' + motlle.replace('{}', trossos.length ? trossos[Math.floor(raig(n, 9) * trossos.length)] : '');
    }
    XE.calla = { carrega, torn, laSeguent, ara, QUADRE };
})();
