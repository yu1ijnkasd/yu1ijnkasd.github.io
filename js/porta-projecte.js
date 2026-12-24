
(function () {
    if (typeof PRESENCIA === 'undefined' || !window.BroadcastChannel || !window.XatuFree || typeof NUCLI === 'undefined') return;
    const X = window.XatuFree, canal = new BroadcastChannel('nissu-porta'), canalF = new BroadcastChannel('nissu-finestra'), esc = document.getElementById('escena');
    const { PHI, tinta } = NUCLI, CW = 6, CH = 11;
    const mostra = document.createElement('canvas'), gm = mostra.getContext('2d', { willReadFrequently: true });
    const foto = document.createElement('canvas'), gf = foto.getContext('2d', { willReadFrequently: true });
    let tPorta = 0, estat = 'decidint', t0 = performance.now(), nEntra = 0, cridat = 0, porta = null, aboutId = null, vidre = null, vidreId = null, tEnv = 0;
    X.amaga(true);
    PRESENCIA.posa('portaP', 1);
    function entra() {
        const c = Math.floor(NUCLI.raig((NUCLI.LLAVOR || 1) % 997 + nEntra++ * 7, 61) * 3), r = X.el.getBoundingClientRect();
        const [x, y] = c === 0 ? [-r.width - 60, r.top] : c === 1 ? [innerWidth + 60, r.top] : [r.left, innerHeight + 40];
        X.amaga(false); X.entra(x, y);
    }
    function surt(cb) {
        const r = X.el.getBoundingClientRect(), esq = r.left + r.width / 2 < innerWidth / 2;
        X.vesA(esq ? -r.width - 80 : innerWidth + 80, r.top, () => { X.amaga(true); if (cb) cb(); });
    }
    const recorre = () => !window.__llistatPP && !window.__segueixPP;
    function amfitrió() {
        if (!recorre()) return false;
        const jo = [window.__tVivaPP || 0, PRESENCIA.id];
        return !PRESENCIA.finestres().some(f => /^project-/.test(f.vista) && f.extra && f.extra.portaP && !f.extra.llistat && !f.extra.segueix
            && ((f.extra.tViva || 0) > jo[0] || ((f.extra.tViva || 0) === jo[0] && f.id < jo[1])));
    }
    canal.onmessage = e => { const d = e.data; if (!d || !d.crida) return;
        cridat = performance.now() + 3000;
        if (estat === 'aquí') { estat = 'surt'; surt(() => { estat = 'casa'; canal.postMessage({ sortit: true }); }); }
        else if (estat !== 'surt' && amfitrió()) canal.postMessage({ sortit: true }); };
    setInterval(() => {
        const abs = PRESENCIA.finestres().filter(f => f.vista === 'about' && f.extra), ab = abs.find(f => f.extra.porta && f.visible), fv = abs.find(f => f.visible && f.extra.vidre);
        porta = ab ? ab.extra.porta : null; aboutId = ab ? ab.id : null; vidre = fv ? fv.extra.vidre.r : null; vidreId = fv ? fv.id : null;
        const vol = !porta || (porta.estat === 'fora' && performance.now() > cridat && amfitrió());
        if (estat === 'decidint') { if (porta) { estat = vol ? 'aquí' : 'casa'; if (vol) entra(); } else if (performance.now() - t0 > 700) { estat = 'aquí'; X.amaga(false); } return; }
        if (vol && estat === 'casa') { estat = 'aquí'; entra(); }
        else if (!vol && estat === 'aquí') { estat = 'surt'; surt(() => { estat = 'casa'; }); }
    }, 100);
    function mostreja(x0, y0, w, h, cw = CW) {
        const cols = Math.max(4, Math.round(w / cw)), files = Math.max(4, Math.round(h / (cw * CH / CW))), re = esc.getBoundingClientRect(), kx = esc.width / (re.width || 1), ky = esc.height / (re.height || 1);
        if (mostra.width !== cols || mostra.height !== files) { mostra.width = cols; mostra.height = files; } else gm.clearRect(0, 0, cols, files);
        try { gm.drawImage(esc, (x0 - re.left) * kx, (y0 - re.top) * ky, w * kx, h * ky, 0, 0, cols, files); } catch (e) { return null; }
        const d = gm.getImageData(0, 0, cols, files).data, l = new Array(cols * files);
        for (let i = 0; i < cols * files; i++) { const a = d[i * 4 + 3] / 255, v = ((d[i * 4] + d[i * 4 + 1]) / 2 / 255) * a; l[i] = Math.round(Math.max(0, Math.min(1, v * 1.5 - 0.06)) * 100) / 100; }
        return { l, cols, files };
    }
    function envia(ara) {
        requestAnimationFrame(envia);
        if (!porta || document.hidden) return;
        if (porta.estat === 'fora' && recorre() && porta.w && ara - tPorta > 33) { tPorta = ara;
            const H_ = innerHeight * 0.5, W_ = H_ * porta.w / porta.h, sx = innerWidth / 2 - W_ / 2, sy = innerHeight / 2 - H_ / 2;
            const fw = Math.round(porta.w * 2), fh = Math.round(porta.h * 2), re = esc.getBoundingClientRect(), kx = esc.width / (re.width || 1), ky = esc.height / (re.height || 1);
            if (foto.width !== fw || foto.height !== fh) { foto.width = fw; foto.height = fh; } else gf.clearRect(0, 0, fw, fh);
            try { gf.drawImage(esc, (sx - re.left) * kx, (sy - re.top) * ky, W_ * kx, H_ * ky, 0, 0, fw, fh); canal.postMessage({ a: aboutId, de: PRESENCIA.id, x: screenX + innerWidth / 2, foto: gf.getImageData(0, 0, fw, fh) }); } catch (e) {}
        }
        if (ara - tEnv < 200) return; tEnv = ara;
        if (vidre && recorre()) {
            const W = vidre[2] * PHI, H = vidre[3] * PHI, cx = innerWidth / 2, cy = innerHeight / 2, m = mostreja(cx - W / 2, cy - H / 2, W, H);
            if (m) { const l = [], cw = W / m.cols, ch = H / m.files;
                for (let i = 0; i < m.l.length; i++) { const a = m.l[i]; if (a < 0.05) continue; const t = tinta(i * 13 % 7600 + 1); l.push(t.ch, Math.round(((i % m.cols) + 0.5) * cw - W / 2), Math.round((Math.floor(i / m.cols) + 0.5) * ch - H / 2), 10, Math.round(a * t.alfa * 100) / 100); }
                canalF.postMessage({ a: vidreId, de: PRESENCIA.id, des: PRESENCIA.des, l, clic: 0, cap: 0, vol: '_', pess: false, barret: 0, tÚs: window.__tVivaPP || 0 }); }
        }
    }
    requestAnimationFrame(envia);
})();
