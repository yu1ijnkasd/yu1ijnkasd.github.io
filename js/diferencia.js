
const DIFERENCIA = (() => {
    let lletres = null, tMida = 0;
    function prepara() {
        lletres = [];
        const parts = document.querySelectorAll('.main-header nav a:not(.nav-brand), .main-header .nav-brand-nom');
        parts.forEach(el => {
            const tt = getComputedStyle(el).textTransform;
            [...el.childNodes].forEach(n => {
                if (n.nodeType !== 3 || !n.textContent.trim()) return;
                const frag = document.createDocumentFragment();
                for (const c of n.textContent) {
                    const sp = document.createElement('span'); sp.textContent = c; frag.appendChild(sp);
                    if (c.trim()) lletres.push({ sp, el, c: tt === 'uppercase' ? c.toUpperCase() : tt === 'lowercase' ? c.toLowerCase() : c, r: null, font: '', a: 1 });
                }
                n.replaceWith(frag);
            });
        });
    }
    const torna = l => { if (l.neg) { l.sp.style.color = ''; l.neg = false; } };
    const figures = () => document.querySelectorAll('.nav-brand-ascii, #xatu-free .xf-pre');
    const tornaFig = el => { if (el.__neg) { el.style.color = ''; el.__neg = false; } };
    function pintaXatu(ctx, rects) {
        for (const el of figures()) {
            const r = el.getBoundingClientRect(), c_ = getComputedStyle(el);
            if (!r.width || c_.visibility !== 'visible' || c_.display === 'none' || !rects.some(q => r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3])) { tornaFig(el); continue; }
            const files = (el.textContent || '').replace(/\n$/, '').split('\n'); if (!files.length) { tornaFig(el); continue; }
            const pt = parseFloat(c_.paddingTop) || 0, pb = parseFloat(c_.paddingBottom) || 0, pl = parseFloat(c_.paddingLeft) || 0;
            const lh = (r.height - pt - pb) / files.length;
            ctx.save(); ctx.font = c_.fontWeight + ' ' + c_.fontSize + ' ' + c_.fontFamily; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
            ctx.globalAlpha = +c_.opacity || 1;
            const cw = ctx.measureText('M').width;
            if (!el.__neg) { el.style.color = 'transparent'; el.__neg = true; }
            files.forEach((fila, i) => { const y = r.top + pt + (i + 0.5) * lh;
                [...fila].forEach((ch, j) => { if (!ch.trim()) return; const x = r.left + pl + j * cw;
                    const toca = rects.filter(q => x + cw > q[0] && x < q[2] && y + lh / 2 > q[1] && y - lh / 2 < q[3]);
                    if (!toca.length) { ctx.fillText(ch, x, y); return; }
                    ctx.save(); ctx.beginPath(); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip(); ctx.globalCompositeOperation = 'difference'; ctx.fillText(ch, x, y); ctx.restore();
                    if (!toca.some(q => x >= q[0] && x + cw <= q[2] && y - lh / 2 >= q[1] && y + lh / 2 <= q[3])) {
                        ctx.save(); ctx.beginPath(); ctx.rect(x - 2, y - lh / 2 - 2, cw + 4, lh + 4); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip('evenodd'); ctx.fillText(ch, x, y); ctx.restore(); } }); });
            ctx.restore();
        }
    }
    { const st = document.createElement('style'); st.textContent = '.dif-buit,.dif-buit *:not(input){color:transparent!important;-webkit-text-stroke:0!important}'; (document.head || document.documentElement).appendChild(st); }
    const estils = new WeakMap(), rang = document.createRange();
    const bafarades = () => document.querySelectorAll('#xatu-free .xf-say, #xatu-free .xf-extra');
    const tornaBaf = el => el.classList.remove('dif-buit');
    function lletraDif(ctx, c, r, rects) {
        const toca = rects.filter(q => r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3]), y = r.top + r.height / 2;
        if (!toca.length) { ctx.fillText(c, r.left, y); return; }
        ctx.save(); ctx.beginPath(); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip(); ctx.globalCompositeOperation = 'difference'; ctx.fillText(c, r.left, y); ctx.restore();
        if (!toca.some(q => r.left >= q[0] && r.right <= q[2] && r.top >= q[1] && r.bottom <= q[3])) {
            ctx.save(); ctx.beginPath(); ctx.rect(r.left - 2, r.top - 2, r.width + 4, r.height + 4); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip('evenodd'); ctx.fillText(c, r.left, y); ctx.restore(); }
    }
    const opac = o => { const n = parseFloat(o); return Number.isFinite(n) ? n : 1; };
    const opacFins = (e, fins) => { let k = 1; for (; e; e = e.parentElement) { k *= opac(getComputedStyle(e).opacity); if (e === fins) break; } return k; };
    function pintaBafarada(ctx, rects) {
        for (const el of bafarades()) {
            const r = el.getBoundingClientRect(), c_ = getComputedStyle(el);
            if (!r.width || c_.visibility !== 'visible' || c_.display === 'none' || !rects.some(q => r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3])) { tornaBaf(el); continue; }
            el.classList.remove('dif-buit');
            const recorre = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), trossos = [];
            for (let n = recorre.nextNode(); n; n = recorre.nextNode()) { const pare = n.parentElement; if (!pare || pare.closest('input')) continue;
                if (!estils.has(pare) || !trossos.some(m_ => m_.parentElement === pare)) { const p_ = getComputedStyle(pare);
                    const m = p_.color.match(/[\d.]+/g) || [], a = m.length > 3 ? +m[3] : 1; estils.set(pare, { font: p_.fontWeight + ' ' + p_.fontSize + ' ' + p_.fontFamily, a: a * opacFins(pare, el), tt: p_.textTransform }); }
                trossos.push(n); }
            el.classList.add('dif-buit');
            ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
            for (const n of trossos) { const e_ = estils.get(n.parentElement); if (!e_) continue; ctx.font = e_.font; ctx.globalAlpha = e_.a;
                const t = n.textContent;
                for (let i = 0; i < t.length; i++) { const c = t[i]; if (!c.trim()) continue;
                    rang.setStart(n, i); rang.setEnd(n, i + 1); const rr = rang.getClientRects()[0]; if (!rr || !rr.width) continue;
                    lletraDif(ctx, e_.tt === 'uppercase' ? c.toUpperCase() : e_.tt === 'lowercase' ? c.toLowerCase() : c, rr, rects); } }
            ctx.restore();
        }
    }
    function pinta(ctx, rects) {
        if (!lletres) prepara();
        if (!rects || !rects.length) { for (const l of lletres) torna(l); figures().forEach(tornaFig); bafarades().forEach(tornaBaf); return; }
        pintaXatu(ctx, rects); pintaBafarada(ctx, rects);
        const ara = performance.now();
        if (ara - tMida > 300) { tMida = ara;
            for (const l of lletres) { l.r = l.sp.getBoundingClientRect(); const c_ = getComputedStyle(l.sp);
                l.font = c_.fontWeight + ' ' + c_.fontSize + ' ' + c_.fontFamily; l.a = opac(getComputedStyle(l.el).opacity); } }
        ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
        for (const l of lletres) {
            const r = l.r; if (!r || !r.width) { torna(l); continue; }
            const toca = rects.filter(q => r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3]);
            if (!toca.length) { torna(l); continue; }
            if (!l.neg) { l.sp.style.color = 'transparent'; l.neg = true; }
            ctx.font = l.font; ctx.globalAlpha = l.a; const y = r.top + r.height / 2;
            ctx.save(); ctx.beginPath(); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1])); ctx.clip();
            ctx.globalCompositeOperation = 'difference'; ctx.fillText(l.c, r.left, y); ctx.restore();
            if (!toca.some(q => r.left >= q[0] && r.right <= q[2] && r.top >= q[1] && r.bottom <= q[3])) {
                ctx.save(); ctx.beginPath(); ctx.rect(r.left - 2, r.top - 2, r.width + 4, r.height + 4); toca.forEach(q => ctx.rect(q[0], q[1], q[2] - q[0], q[3] - q[1]));
                ctx.clip('evenodd'); ctx.fillText(l.c, r.left, y); ctx.restore(); }
        }
        ctx.restore();
    }
    return { pinta };
})();
