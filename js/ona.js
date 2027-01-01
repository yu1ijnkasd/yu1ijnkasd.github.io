
const ONA = (() => {
    const { LLEI, PHI, tinta, raig } = NUCLI, CUA = 1.25;
    let O = null, num = Date.now() % 9973, llenç = null, g = null, dpr = 1;
    const lluny = (x, y) => Math.max(...[[0, 0], [innerWidth, 0], [0, innerHeight], [innerWidth, innerHeight]].map(([a, b]) => Math.hypot(a - x, b - y)));
    function llença(x, y) {
        num++;
        const vel = 1150 + 400 * raig(num, 1);
        O = { x, y, num, t0: performance.now(), vel, ampla: 110 + 110 * raig(num, 2), gir: raig(num, 3) * Math.PI * 2, deriva: (raig(num, 4) - 0.5) * 0.9, fi: lluny(x, y) / vel + CUA,
            c: 500 / Math.pow((500 / 13) ** 2, LLEI.pow) };
        if (!llenç) { llenç = document.createElement('canvas'); llenç.setAttribute('aria-hidden', 'true'); llenç.style.cssText = 'position:fixed;left:0;top:0;z-index:15;pointer-events:none'; g = llenç.getContext('2d'); requestAnimationFrame(bucle); }
        if (!llenç.isConnected) document.body.append(llenç);
        dpr = Math.min(devicePixelRatio || 1, 2); llenç.width = innerWidth * dpr; llenç.height = innerHeight * dpr; llenç.style.width = innerWidth + 'px'; llenç.style.height = innerHeight + 'px';
    }
    function ara() { if (!O) return null; const t = (performance.now() - O.t0) / 1000; if (t > O.fi) { O = null; return null; } O.t = t; O.front = t * O.vel; return O; }
    function bucle() {
        const o = ara(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
        if (!o) { llenç.remove(); llenç = null; return; }
        requestAnimationFrame(bucle);
        const quin = r => Math.pow(Math.max(0, r) / o.c, 1 / LLEI.pow); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
        for (let n = Math.max(1, Math.floor(quin(o.front - o.ampla))), fi = Math.min(quin(o.front), 40000); n < fi; n++) {
            const r = o.c * Math.pow(n, LLEI.pow), a = n * LLEI.theta + LLEI.fase + o.gir + o.deriva * o.t, x = o.x + r * Math.cos(a), y = o.y + r * Math.sin(a);
            if (x < -9 || y < -9 || x > innerWidth + 9 || y > innerHeight + 9) continue;
            const s = Math.sin(Math.PI * (o.front - r) / o.ampla) ** 2, al = s * 0.75 * Math.min(1, 12 / Math.sqrt(Math.max(90, r))); if (al < 0.02) continue;
            const q = tinta(n); g.globalAlpha = al; g.font = (9 + 5 * q.capa).toFixed(1) + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text', monospace"; g.fillText(q.ch, x, y - 5 * s);
        }
        g.globalAlpha = 1;
    }
    const RES = [0, 0];
    function desplaça(x, y) {
        const o = O; RES[0] = RES[1] = 0; if (!o) return RES;
        const dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy) || 1, t = (performance.now() - o.t0) / 1000 - d / o.vel; if (t <= 0) return RES;
        const om = 21, e = 170 / Math.sqrt(Math.max(120, d)) * Math.exp(-0.14 * om * t) * Math.sin(om * t) * Math.min(1, Math.max(0, (o.fi - t - d / o.vel) * 4));
        RES[0] = dx / d * e; RES[1] = dy / d * e; return RES;
    }
    function fesEnllaç(a, fn) {
        if (!a) return; let directe = false;
        a.addEventListener('click', e => {
            if (directe || e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            e.preventDefault(); const b = a.getBoundingClientRect(), teclat = !e.clientX && !e.clientY, url = a.href;
            llença(teclat ? b.x + b.width / 2 : e.clientX, teclat ? b.y + b.height / 2 : e.clientY); if (fn) fn();
            setTimeout(() => {
                const n = document.createElement('a'); n.href = url; n.target = '_blank'; n.rel = 'noopener'; n.hidden = true; a.parentNode.append(n);
                n.click(); n.remove();
                setTimeout(() => { directe = document.visibilityState === 'visible' && document.hasFocus(); }, 900);
            }, 850);
        });
    }
    return { llença, ara, desplaça, fesEnllaç };
})();
window.ONA = ONA;
