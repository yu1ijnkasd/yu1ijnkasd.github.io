
(async () => {
    const IDIOMA = 'nissu-idioma'; let desat = null; try { desat = localStorage.getItem(IDIOMA); } catch (e) {}
    const demanat = new URLSearchParams(location.search).get('idioma') || desat, idioma = demanat === 'en' ? 'en' : 'ca';
    try { const d = JSON.parse(localStorage.getItem('nissu-dia') || 'null'); if (d && Date.now() - d.t < 90000) NUCLI.sembra(d.llavor); } catch (e) {}
    document.documentElement.lang = idioma;
    const T = { ca: { pdf: 'descarrega PDF', fent: 'fent el PDF…', arxiu: 'cv-nissu-vayreda.pdf', casa: "La casa d'en Xatu, dibuixada amb caràcters" },
        en: { pdf: 'download PDF', fent: 'making the PDF…', arxiu: 'cv-nissu-vayreda-en.pdf', casa: "Xatu's house, drawn with characters" } }[idioma];
    const [font] = await Promise.all([fetch('cv/cv-' + idioma + '.md', { cache: 'no-cache' }).then(r => r.text()),
        document.fonts.load("400 13px 'Nissu Vayreda Signes', 'Nissu Vayreda Text'"), document.fonts.load("700 13px 'Nissu Vayreda Signes', 'Nissu Vayreda Text'")]);
    const [cap, ...blocs] = font.trim().split(/\n## /), [nom, ofici, contacte] = cap.split('\n').map(l => l.replace(/^# /, ''));
    const fesLínies = l => {
        if (l.startsWith('- ')) return [{ punt: l.slice(2) }];
        if (!l.includes(' · ')) return [{ text: l }];
        const t = l.split(' · ').map(s => s.trim()), data = t.pop(), n = t.shift();
        return [{ cap: n, data }, ...(t.length ? [{ text: t.join(' · ') }] : [])];
    };
    const CV = { idioma, casa: T.casa, nom, ofici, contacte: contacte.split(' · '), seccions: blocs.map(b => { const [títol, ...cos] = b.split('\n');
        return { títol, peces: cos.join('\n').trim().split(/\n\n/).flatMap(p => { const ls = p.split('\n');
            return ls.length > 1 && ls.every(l => l.includes(' · ')) ? ls.map(fesLínies) : [ls.flatMap(fesLínies)]; }) }; }) };
    const net = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const ric = s => net(s).replace(CVPDF.ENLLAÇ, m => `<a href="${m === 'nissuvayreda.com' ? 'index.html' : CVPDF.adreça(m)}">${m}</a>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const fesPeça = ls => '<div>' + ls.map(l => l.cap ? `<div class="cap"><span>${ric(l.cap)}</span><span class="data">${net(l.data).replace(/\(.*\)/, m => m.replace(/ /g, '\u00a0'))}</span></div>` : l.punt ? `<li>${ric(l.punt)}</li>` : `<p>${ric(l.text)}</p>`).join('')
        .replace(/(<li>.*<\/li>)/, '<ul>$1</ul>') + '</div>';
    document.getElementById('cv').innerHTML = `<header class="capçal"><div><h1>${net(nom)}</h1><p>${net(ofici)}</p>${CV.contacte.map(p => `<p>${ric(p)}</p>`).join('')}
        <p class="accions"><button type="button">${T.pdf}</button></p></div>
        <canvas role="img" aria-label="${T.casa}"></canvas>
        <p class="idiomes">${[['en', 'en', 'English'], ['ca', 'cat', 'Català']].map(([k, n, nomL]) => k === idioma ? `<span aria-current="true">${n}</span>` : `<a href="cv.html?idioma=${k}" hreflang="${k}" lang="${k}" aria-label="${nomL}">${n}</a>`).join(' / ')}</p></header>` + CV.seccions.map(s => `<section><h2>${net(s.títol)}</h2><div class="cos">${s.peces.map(fesPeça).join('')}</div></section>`).join('');
    document.querySelector('.idiomes a').addEventListener('click', e => { try { localStorage.setItem(IDIOMA, e.currentTarget.hreflang); } catch (e_) {} });
    const viva = document.createElement('iframe'); viva.id = 'viva'; viva.tabIndex = -1; viva.setAttribute('aria-hidden', 'true');
    const casa = (await fetch('about.html').then(r => r.text()))
        .replace(/<script src="js\/(presencia|nav-finestres)\.js[^>]*><\/script>/g, '')
        .replace('<head>', '<head><script>{ const si = window.setInterval; window.setInterval = (f, ms, ...a) => { if (ms === 220) window.BATEC = f; return si(f, ms, ...a); }; }</script>')
        .replace('</body>', '<script>window.VISCUT = 1 + Math.floor(NUCLI.raig(0, 4) * 377);</script></body>');
    let onÉs = -1;
    let dins = null;
    function casaAra() {
        const d = viva.contentDocument, F = d ? ['bg', 'xatu', 'fg'].map(id => d.getElementById(id)).filter(Boolean).map(c => c.textContent.split('\n')) : [];
        if (F.length < 3 || !F[0].join('').trim()) return null;
        const files = F[0].map((l, j) => { let s = ''; for (let i = 0; i < 56; i++) { let c = ' '; for (const f of F) { const x = (f[j] || '')[i]; if (x && x !== ' ') c = x; } s += c; } return s; });
        onÉs = -1;
        if (F[1].join('').replace(/\s/g, '').length >= 8) { dins = files; onÉs = Math.min(...F[1].map(l => l.search(/\S/)).filter(c => c >= 0)); }
        return files;
    }
    viva.onload = () => { const w = viva.contentWindow; if (!w.BATEC) return;
        for (let i = 0; i < w.VISCUT; i++) w.BATEC();
        let abans = NaN; try { abans = parseInt(localStorage.getItem('nissu-cv-on')); } catch (e) {}
        for (let i = 0; i < 610 && (casaAra(), onÉs < 0 || Math.abs(onÉs - abans) < 5); i++) w.BATEC();
        try { localStorage.setItem('nissu-cv-on', onÉs); } catch (e) {} };
    viva.srcdoc = casa; document.body.append(viva);
    const AMPLE = 135, ALT = 49, CW = AMPLE / 55, LH = ALT / 10, { PHI, PLASTIC, tinta, LLEI } = NUCLI;
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    function pinta(c, files, ara, color) {
        const x = c.getContext('2d'), e = c.width / AMPLE; x.setTransform(e, 0, 0, e, 0, 0); x.clearRect(0, 0, AMPLE, ALT + 1);
        x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle';
        const t = ara / 1000, c0 = 0.56 * CW, w = 9 * CW, h = 4 * LH, X0 = 17 * CW, Y0 = 3 * LH;
        x.save(); x.beginPath(); x.rect(X0 - w / 2, Y0 - h / 2, w, h); x.clip();
        for (let n = 1; n <= 7600; n++) { const r = c0 * Math.pow(n, LLEI.pow); if (r > 0.6 * w) break;
            const f = n * 0.1, o = 0.62 * Math.sin(t * 0.75 - f) + 0.38 * Math.sin(t * 0.75 * PHI - f * PLASTIC), rr = r * (1 + 0.06 * o), a = n * LLEI.theta + LLEI.fase + t * 0.05 + 0.06 * o, g = tinta(n);
            x.font = (0.62 * CW * (0.75 + 0.5 * g.capa)).toFixed(3) + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text'"; x.globalAlpha = g.alfa; x.fillText(g.ch, X0 + rr * Math.cos(a), Y0 + rr * Math.sin(a)); }
        x.restore(); x.globalAlpha = 1; x.font = (CW / 0.5459).toFixed(3) + "px 'Nissu Vayreda Signes', 'Nissu Vayreda Text'";
        files.forEach((l, j) => [...l].forEach((ch, i) => { if (ch !== ' ') x.fillText(ch, (i + 0.5) * CW, (j + 0.5) * LH); }));
    }
    const llenç = document.querySelector('.capçal canvas'); let ant = 0, tAra = 0;
    (function bucle(ara) { requestAnimationFrame(bucle); if (!ara || ara - ant < 30) return; ant = ara;
        const files = casaAra(); if (!files) return;
        if (!quiet.matches || !tAra) tAra = ara;
        const w = Math.round(llenç.clientWidth * Math.max(2, devicePixelRatio || 1)), h = Math.round(w * ALT / AMPLE);
        if (llenç.width !== w || llenç.height !== h) { llenç.width = w; llenç.height = h; }
        pinta(llenç, files, tAra, '#fff'); })();
    const botó = document.querySelector('.accions button');
    botó.onclick = async () => {
        if (botó.disabled) return; botó.disabled = true; botó.textContent = T.fent;
        try {
            const files = casaAra(), c = document.createElement('canvas'); c.width = Math.round(AMPLE / 25.4 * 600); c.height = Math.round(ALT / 25.4 * 600);
            if (dins || files) pinta(c, dins || files, tAra, '#000');
            const url = URL.createObjectURL(await CVPDF.fes(CV, c)), a = document.createElement('a');
            a.href = url; a.download = T.arxiu; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
        } catch (e) { console.error(e); print(); }
        botó.disabled = false; botó.textContent = T.pdf;
    };
})();
