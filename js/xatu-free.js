
(function () {
    "use strict";
    const E = window.XatuEngine;
    if (!E || window.XatuFree) return;
    const reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CALLA = E.calla || { ara: nom => ({ text: nom, parla: false }) };
    const nomDeLaMarca = () => { const n = document.querySelector('.nav-brand-nom'); return (n && n.textContent.trim()) || '/Nissu Vayreda'; };
    const brandAscii = document.querySelector('.nav-brand-ascii');
    const brandNom = document.querySelector('.nav-brand-nom');
    function marcaSegons(alNav) {
        if (brandAscii) {
            brandAscii.style.display = alNav ? '' : 'none';
            brandAscii.style.visibility = alNav ? 'hidden' : '';
        }
        if (brandNom) brandNom.style.visibility = alNav ? 'hidden' : '';
    }
    marcaSegons(true);
    const brand = brandAscii;
    const useBlend = !!window.XATU_BLEND;
    const BLEND = useBlend ? '-webkit-text-stroke:.55px rgba(0,0,0,.82);paint-order:stroke fill;' : '';
    const INK = useBlend ? '#fff' : 'rgba(255,255,255,.92)';
    const DIM = useBlend ? 'color:rgba(255,255,255,.82);' : 'color:rgba(255,255,255,.55);';
    const DIMMER = useBlend ? 'color:rgba(255,255,255,.7);' : 'color:rgba(255,255,255,.45);';
    const style = document.createElement('style');
    style.textContent = `
#xatu-free{position:fixed;z-index:1600;display:flex;align-items:flex-start;
  font-family:var(--font-mono,monospace);pointer-events:auto;}
/* el cos, exactament com el d'en Xatu del nav (css/nav.css, .nav-brand-ascii):
   mateixa lletra, mateixa mida, mateix interlineat. Abans era 12px en la
   monospace del sistema, i baixant del nav s'encongia un pèl */
/* aquí hi havia la transició de CSS del vol. Fora: el vol es calcula,
   no s'interpola. Veure la funció passa() al codi. */
#xatu-free .xf-pre{font-family:'Nissu Vayreda Signes', 'Nissu Vayreda Text',monospace;font-size:var(--cos);line-height:1.2;white-space:pre;letter-spacing:0;
  color:${INK};cursor:pointer;user-select:none;margin:0;${BLEND}}
#xatu-free .xf-col{display:flex;flex-direction:column;gap:.4rem;
  margin-left:.55ch;margin-top:calc(.8rem * 1.2);} /* línia del cap */
#xatu-free .xf-say{font-size:var(--cos);line-height:1.5;max-width:28ch;
  color:${INK};white-space:pre-wrap;${BLEND}}
#xatu-free .xf-extra{display:flex;flex-wrap:wrap;gap:.15rem .7rem;align-items:baseline;}
#xatu-free .xf-extra button{font-family:inherit;font-size:var(--cos);
  background:none;border:none;padding:0;cursor:pointer;${DIM}${BLEND}}
#xatu-free .xf-extra button:hover{color:${INK};opacity:1;}
#xatu-free .xf-extra input{font-family:inherit;font-size:var(--cos);
  background:none;border:none;border-bottom:1px solid rgba(255,255,255,.3);
  color:${INK};padding:0 0 .1rem;outline:none;width:16ch;${BLEND}}
#xatu-free .xf-extra input:focus{border-bottom-color:rgba(255,255,255,.8);}
#xatu-free .xf-extra input::placeholder{color:rgba(255,255,255,.35);}
#xatu-free .xf-extra .xf-progress{font-size:var(--cos);${DIMMER}${BLEND}}`;
    document.head.appendChild(style);
    const box = document.createElement('div');
    box.id = 'xatu-free';
    box.innerHTML = '<pre class="xf-pre"></pre>' +
        '<div class="xf-col"><div class="xf-say"></div><div class="xf-extra"></div></div>';
    document.body.appendChild(box);
    const pre = box.querySelector('.xf-pre');
    const sayEl = box.querySelector('.xf-say');
    const extra = box.querySelector('.xf-extra');
    function render(poseName) {
        const rows = E.poseRows(poseName).slice(1, 5).map(r => (r || '').slice(3));
        pre.textContent = rows.map(l => l.padEnd(8, ' ')).join('\n');
    }
    const player = E.makePlayer(pre, render);
    let anchor = { mode: 'nav' };
    let flying = false;
    function objectiu() {
        const ownW = box.offsetWidth, ownH = box.offsetHeight;
        const vw = window.innerWidth, vh = window.innerHeight;
        let left, top;
        if (anchor.mode === 'nav' || !anchor.el || !anchor.el.isConnected) {
            const r = brand ? brand.getBoundingClientRect()
                : { left: 24, top: 20 };
            left = r.left;
            top = r.top;
        } else {
            const r = anchor.el.getBoundingClientRect();
            const side = anchor.side || 'auto';
            if (side === 'below') {
                left = r.left + r.width / 2 - ownW / 2;
                top = r.bottom + 14;
            } else {
                const fitsRight = r.right + 14 + ownW < vw - 8;
                const useRight = side === 'right' || (side === 'auto' && fitsRight);
                left = useRight ? r.right + 14 : r.left - ownW - 14;
                top = r.top + r.height / 2 - ownH / 2;
            }
            left = Math.max(8, Math.min(left, vw - ownW - 8));
            top = Math.max(64, Math.min(top, vh - ownH - 8));
        }
        return { left, top };
    }
    const K = 78;
    const ESMORT = 2 * Math.sqrt(K);
    const ARC = 0.20;
    let px = null, py = null;
    let vx = 0, vy = 0;
    let ox = 0, oy = 0;
    let viatge = 0;
    let arcSigne = 0;
    let tPas = 0;
    let acabar = null;
    let tSurt = 0;
    const MAX_VOL = 3000;
    const PHI_ = (1 + Math.sqrt(5)) / 2;
    const LLAVOR_ = (Date.now() % 9973) + 1;
    const sort = (n, k) => (window.NUCLI && NUCLI.weyl)
        ? NUCLI.weyl(n, k)
        : (x => x - Math.floor(x))((LLAVOR_ + n) * Math.pow(PHI_, k));
    function escriu() {
        box.style.left = px + 'px';
        box.style.top = py + 'px';
    }
    function position() {
        const o = objectiu();
        px = o.left; py = o.top; vx = vy = 0;
        escriu();
    }
    let tr = null;
    function posaTr(x, y) { for (const c of box.children) c.style.transform = x || y ? `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` : ''; }
    function passa() {
        requestAnimationFrame(passa);
        const ara = performance.now();
        const dt = Math.min(0.05, (ara - tPas) / 1000);
        tPas = ara;
        if (tr) { const k = 60, e = 2 * Math.sqrt(k); tr.vx += (k * (tr.tx - tr.x) - e * tr.vx) * dt; tr.vy += (k * (tr.ty - tr.y) - e * tr.vy) * dt; tr.x += tr.vx * dt; tr.y += tr.vy * dt;
            const q = Math.hypot(tr.tx - tr.x, tr.ty - tr.y), h = tr.s && tr.L > 24 ? Math.sin(Math.PI * Math.min(1, q / tr.L)) * tr.L * 0.12 * tr.s : 0;
            posaTr(tr.x - (tr.ty - tr.y) / (q || 1) * h, tr.y + (tr.tx - tr.x) / (q || 1) * h);
            if ((q < 0.8 && Math.hypot(tr.vx, tr.vy) < 20) || ara - tr.t0 > 2600) { const cb = tr.cb; if (!tr.tx && !tr.ty) posaTr(0, 0); tr = null; if (cb) cb(); } }
        if (!flying) return;
        const o = objectiu();
        const ax = K * (o.left - px) - ESMORT * vx;
        const ay = K * (o.top - py) - ESMORT * vy;
        vx += ax * dt; vy += ay * dt;
        px += vx * dt; py += vy * dt;
        const dx = o.left - ox, dy = o.top - oy;
        const llarg = Math.hypot(dx, dy);
        let ex = px, ey = py;
        if (llarg > 24) {
            const fet = Math.max(0, Math.min(1,
                1 - Math.hypot(o.left - px, o.top - py) / llarg));
            const h = Math.sin(Math.PI * fet) * llarg * ARC * arcSigne;
            ex += (-dy / llarg) * h;
            ey += (dx / llarg) * h;
        }
        box.style.left = ex + 'px';
        box.style.top = ey + 'px';
        if ((Math.hypot(o.left - px, o.top - py) < 0.6 && Math.hypot(vx, vy) < 18)
            || ara - tSurt > MAX_VOL) {
            px = o.left; py = o.top; vx = vy = 0;
            flying = false;
            escriu();
            const cb = acabar; acabar = null;
            if (cb) cb();
        }
    }
    requestAnimationFrame(passa);
    let rafPending = false;
    function syncPosition() {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
            rafPending = false;
            if (!flying) position();
        });
    }
    window.addEventListener('scroll', syncPosition, { passive: true, capture: true });
    window.addEventListener('resize', syncPosition, { passive: true });
    function moveAnchor(newAnchor, cb) {
        anchor = newAnchor;
        marcaSegons(newAnchor.mode === 'nav');
        if (reduceMotion) {
            position();
            if (cb) cb();
            return;
        }
        if (px === null) position();
        ox = px; oy = py;
        viatge++;
        arcSigne = (sort(viatge, 2) < 0.5 ? -1 : 1) * (0.55 + sort(viatge, 4) * 0.9);
        acabar = cb || null;
        tSurt = performance.now();
        flying = true;
        player.play('moonwalk', null);
    }
    let busy = false;
    let lastPose = 'normal';
    let sayTimer = null;
    let textSol = null;
    let diuSol = true;
    function say(text, ms) {
        if (sayTimer) clearTimeout(sayTimer);
        diuSol = !text; textSol = null; sayEl.style.textTransform = '';
        sayEl.textContent = text ? (text.startsWith('/') ? text : '/' + text) : '';
        syncPosition();
        if (ms) {
            sayTimer = setTimeout(() => {
                if (anchor.mode === 'nav' && !busy) { diuSol = true; textSol = null; }
                else sayEl.textContent = '';
                syncPosition();
            }, ms);
        }
    }
    function set(poseName) {
        busy = true;
        lastPose = poseName;
        player.set(poseName);
    }
    function react(animName, done) {
        if (reduceMotion) { if (done) done(); return; }
        busy = true;
        player.play(animName, () => {
            busy = false;
            player.set(lastPose = 'normal');
            if (done) done();
        });
    }
    function calm() {
        busy = false;
        lastPose = 'normal';
        player.set('normal');
        if (anchor.mode === 'nav') { say(''); diuSol = true; textSol = null; }
    }
    (function bucleCalla() {
        requestAnimationFrame(bucleCalla);
        if (!diuSol || flying || anchor.mode !== 'nav') { textSol = null; return; }
        const a = CALLA.ara(nomDeLaMarca());
        if (a.text === textSol) return;
        textSol = a.text; sayEl.textContent = a.text;
        sayEl.style.textTransform = a.nom ? 'lowercase' : '';
        syncPosition();
    })();
    if (!reduceMotion) {
        setInterval(() => {
            if (!busy && !flying && Math.floor(Date.now() / 1000) % 7 === 0) {
                player.play('blink');
            }
        }, 1000);
    }
    const IDLE_GLANCES = ['lookL', 'lookR', 'normal', 'wow', 'neck'];
    let wanderTimer = null;
    let wandering = false;
    let wanderIdx = -1;
    function wander(targets, opts) {
        stopWander();
        if (!targets || !targets.length || reduceMotion) return;
        opts = opts || {};
        const interval = opts.interval || 3400;
        wandering = true;
        function tick() {
            if (!wandering) return;
            let idx;
            do { idx = Math.floor(Math.random() * targets.length); }
            while (targets.length > 1 && idx === wanderIdx);
            wanderIdx = idx;
            moveAnchor({ mode: 'el', el: targets[idx], side: 'auto' }, () => {
                if (!wandering) return;
                const p = IDLE_GLANCES[Math.floor(Math.random() * IDLE_GLANCES.length)];
                player.set(p);
                setTimeout(() => { if (wandering) player.set('normal'); }, 900);
            });
        }
        tick();
        wanderTimer = setInterval(tick, interval);
        if (opts.invite) say(opts.invite, opts.inviteMs || 3600);
    }
    function stopWander() {
        wandering = false;
        if (wanderTimer) clearInterval(wanderTimer);
        wanderTimer = null;
    }
    let clickHandler = null;
    pre.addEventListener('click', () => {
        if (clickHandler) clickHandler();
    });
    const api = {
        set, react, say, calm,
        flyTo(el, side, cb) { stopWander(); moveAnchor({ mode: 'el', el, side: side || 'auto' }, cb); },
        dockNav(cb) { stopWander(); moveAnchor({ mode: 'nav' }, cb); },
        wander, stopWander,
        get wandering() { return wandering; },
        extra,
        clearExtra() { extra.innerHTML = ''; },
        onBodyClick(fn) { clickHandler = fn; },
        get docked() { return anchor.mode === 'nav'; },
        get volant() { return flying; },
        amaga(sí) { box.style.visibility = sí ? 'hidden' : ''; marcaSegons(!sí && anchor.mode === 'nav'); if (sí) { tr = null; posaTr(0, 0); } },
        entra(x, y, cb) { const r = box.getBoundingClientRect(); tr = { x: x - r.left, y: y - r.top, vx: 0, vy: 0, tx: 0, ty: 0, cb, t0: performance.now(), s: sort(++viatge, 2) < 0.5 ? -1 : 1 }; tr.L = Math.hypot(tr.x, tr.y); posaTr(tr.x, tr.y); player.play('moonwalk', null); },
        vesA(x, y, cb) { const r = box.getBoundingClientRect(); tr = { x: 0, y: 0, vx: 0, vy: 0, tx: x - r.left, ty: y - r.top, cb, t0: performance.now(), s: 0 }; tr.L = Math.hypot(tr.tx, tr.ty); player.play('moonwalk', null); },
        el: box, player
    };
    window.XatuFree = api;
    if (!window.XatuNav) window.XatuNav = api;
    player.set('normal');
    say(''); diuSol = true;
    position();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(position);
    window.addEventListener('load', position);
})();
