
const CVPDF = (() => {
    const ENLLAÇ = /\+34[ \d]+\d|[\w.]+@[\w.]+\.\w+|(?<![@\w])(?:nissuvayreda\.com|aridi\.es|jordivayreda\.com)/g;
    const adreça = m => m[0] === '+' ? 'tel:' + m.replace(/ /g, '') : (m.includes('@') ? 'mailto:' : 'https://') + m;
    const MM = 72 / 25.4, COS = 8, LÍNIA = COS * 1.44, AV = 1118 / 2048, CAR = COS * AV;
    const X1 = 18 * MM, X2 = 57 * MM, XT = 91 * MM, X3 = 192 * MM, DALT = 18 * MM, W = 595.276, H = 841.89, COLS = Math.floor((X3 - XT) / CAR + 1e-6);
    const bytes = s => Uint8Array.from(s, c => c.charCodeAt(0)), n2 = v => v.toFixed(2);
    const hex = (v, l = 4) => v.toString(16).padStart(l, '0').toUpperCase();
    const utf16 = s => '<FEFF' + [...Array(s.length)].map((_, i) => hex(s.charCodeAt(i))).join('') + '>';
    async function comprimeix(b) { if (typeof CompressionStream === 'undefined') return null;
        return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()); }
    function glifs(b) {
        const d = new DataView(b), T = {}; for (let i = 0; i < d.getUint16(4); i++) { const o = 12 + 16 * i; T[String.fromCharCode(...new Uint8Array(b, o, 4))] = d.getUint32(o + 8); }
        let s = 0; for (let i = 0; i < d.getUint16(T.cmap + 2); i++) { const o = T.cmap + 4 + 8 * i, p = T.cmap + d.getUint32(o + 4); if (d.getUint16(p) === 4) s = p; }
        const n = d.getUint16(s + 6) / 2;
        return c => { for (let i = 0; i < n; i++) { if (c > d.getUint16(s + 14 + 2 * i)) continue;
            const ini = d.getUint16(s + 16 + 2 * (n + i)), del = d.getUint16(s + 16 + 2 * (2 * n + i)), po = s + 16 + 2 * (3 * n + i), r = d.getUint16(po);
            if (c < ini) return 0; if (!r) return (c + del) & 65535; const g = d.getUint16(po + r + 2 * (c - ini)); return g ? (g + del) & 65535 : 0; } return 0; };
    }
    async function fes(cv, llenç) {
        const lletres = await Promise.all(['400', '700'].map(async p => { const b = await fetch('fonts/anonymous-pro_normal_' + p + '.ttf').then(r => { if (!r.ok) throw new Error('falta la lletra'); return r.arrayBuffer(); });
            return { b, gid: glifs(b), fets: new Map() }; }));
        const peces = [], fulls = []; let y, ops, notes, mcid;
        const desaFull = () => { if (ops) fulls.push({ ops, notes }); };
        const nouFull = () => { desaFull(); ops = '0 g\n'; notes = []; mcid = 0; y = DALT; };
        nouFull();
        let peça = null;
        const etiqueta = (tipus, fn) => { peça = { tipus, ids: [], full: fulls.length }; peces.push(peça); fn(); peça = null; };
        const base = () => H - y - LÍNIA / 2 - COS * 0.32;
        function escriu(x, trossos) {
            let X = x; peça.ids.push(mcid); ops += `/${peça.tipus} <</MCID ${mcid++}>> BDC BT 1 0 0 1 ${n2(x)} ${n2(base())} Tm `;
            for (const { t, b, salt } of trossos) { const L = lletres[b ? 1 : 0]; let h = '';
                for (const ch of t) { const g = L.gid(ch.codePointAt(0)); L.fets.set(g, ch); h += hex(g); }
                ops += `/F${b ? 1 : 0} ${COS} Tf ${salt ? `[<${h}> ${n2(-salt / COS * 1000)}] TJ` : `<${h}> Tj`} `;
                for (const m of t.matchAll(ENLLAÇ)) notes.push({ x: X + m.index * CAR, y: base() - 2, w: m[0].length * CAR, u: adreça(m[0]) });
                X += [...t].length * CAR + (salt || 0); }
            ops += 'ET EMC\n';
        }
        function línies(s, cols) {
            const par = []; s.split('**').forEach((t, i) => { for (const m of t.matchAll(/\S+|\s+/g)) par.push({ t: m[0], b: i % 2 === 1 }); });
            const mots = []; for (const p of par) { const u = mots[mots.length - 1]; if (/^\s/.test(p.t)) mots.push(null); else if (u) u.push(p); else mots.push([p]); }
            const ls = [[]]; let n = 0;
            for (const m of mots.filter(Boolean)) { const l = m.reduce((a, p) => a + p.t.length, 0);
                if (n && n + 1 + l > cols) { ls.push([]); n = 0; }
                if (n) { ls[ls.length - 1].push({ t: ' ', b: false }); n++; }
                ls[ls.length - 1].push(...m); n += l; }
            return ls.map(l => l.reduce((r, p) => { const u = r[r.length - 1]; if (u && u.b === p.b) u.t += p.t; else r.push({ ...p }); return r; }, []));
        }
        const llarg = l => l.reduce((a, p) => a + p.t.length, 0);
        function polides(s, cols) { const ls = línies(s, cols); if (ls.length < 2) return ls;
            for (let c = cols, m = ls; c > cols - 16 && m.length === ls.length; m = línies(s, --c)) if (llarg(m[m.length - 1]) >= 14) return m;
            return ls; }
        const paràgraf = (s, cols = COLS) => { for (const l of polides(s, cols)) { escriu(XT, l); y += LÍNIA; } };
        for (const [t, b] of [[cv.nom, true], [cv.ofici], ...cv.contacte.map(c => [c])]) { etiqueta(b ? 'H1' : 'P', () => escriu(X1, [{ t, b: !!b }])); y += LÍNIA; }
        const figura = { tipus: 'Figure', ids: [mcid], full: 0, alt: cv.casa }; peces.push(figura); ops += `/Figure <</MCID ${mcid++}>> BDC q ${n2(135 * MM)} 0 0 ${n2(49 * MM)} ${n2(X2)} ${n2(H - DALT - 49 * MM)} cm /Casa Do Q EMC\n`;
        y = DALT + 59 * MM;
        for (const s of cv.seccions) {
            s.peces.forEach((p, i) => { if (i) y += 3 * MM; let punts = 0;
                const alt = p.reduce((a, l) => a + línies(l.cap || l.punt || l.text, COLS).length * LÍNIA + (l.punt ? 1.4 * MM : 0), 0);
                if (y + alt > H - 15 * MM) nouFull();
                if (!i) etiqueta('H2', () => escriu(X1, [{ t: s.títol, b: true }]));
                for (const l of p) {
                    if (l.cap) etiqueta('P', () => polides(l.cap, COLS).forEach((tr, k) => {
                        if (k) escriu(XT, tr); else escriu(XT - 1.5 * COS - l.data.length * CAR, [{ t: l.data }, { t: ' ', salt: 1.5 * COS - CAR }, ...tr]);
                        y += LÍNIA; }));
                    else { if (l.punt && punts++) y += 1.4 * MM; etiqueta('P', () => paràgraf(l.punt || l.text)); } } });
            y += 6 * MM;
        }
        desaFull();
        const px = llenç.getContext('2d').getImageData(0, 0, llenç.width, llenç.height).data, gris = new Uint8Array(llenç.width * llenç.height);
        for (let i = 0; i < gris.length; i++) gris[i] = 255 - px[4 * i + 3];
        const obj = [null], nou = o => obj.push(o) - 1;
        const flux = async (b, dic = '') => { const z = await comprimeix(b), c = z || b; return nou([bytes(`<< ${dic} ${z ? '/Filter /FlateDecode ' : ''}/Length ${c.length} >>\nstream\n`), c, bytes('\nendstream')]); };
        const catàleg = nou(''), pàgines = nou(''), pàgina = fulls.map(() => nou(''));
        const fonts = [];
        for (const [i, L] of lletres.entries()) { const nomF = 'AnonymousPro' + (i ? '-Bold' : '');
            const arxiu = await flux(new Uint8Array(L.b), `/Length1 ${L.b.byteLength}`);
            const desc = nou(`<< /Type /FontDescriptor /FontName /${nomF} /Flags 33 /FontBBox [-91 -193 562 905] /ItalicAngle 0 /Ascent 818 /Descent -182 /CapHeight 620 /StemV ${i ? 120 : 70} /FontFile2 ${arxiu} 0 R >>`);
            const cid = nou(`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${nomF} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /DW ${(AV * 1000).toFixed(3)} /CIDToGIDMap /Identity /FontDescriptor ${desc} 0 R >>`);
            const g = [...L.fets]; let mapa = '/CIDInit /ProcSet findresource begin 12 dict begin begincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def /CMapName /Adobe-Identity-UCS def /CMapType 2 def\n1 begincodespacerange <0000> <FFFF> endcodespacerange\n';
            for (let k = 0; k < g.length; k += 100) { const t = g.slice(k, k + 100); mapa += `${t.length} beginbfchar\n${t.map(([q, ch]) => `<${hex(q)}> <${hex(ch.charCodeAt(0))}>`).join('\n')}\nendbfchar\n`; }
            const uni = await flux(bytes(mapa + 'endcmap CMapName currentdict /CMap defineresource pop end end'));
            fonts.push(nou(`<< /Type /Font /Subtype /Type0 /BaseFont /${nomF} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${uni} 0 R >>`)); }
        const casa = await flux(gris, `/Type /XObject /Subtype /Image /Width ${llenç.width} /Height ${llenç.height} /ColorSpace /DeviceGray /BitsPerComponent 8`);
        const cos = []; for (const f of fulls) cos.push(await flux(bytes(f.ops)));
        const arrel = nou(''), elems = peces.map(p => nou(`<< /Type /StructElem /S /${p.tipus} /P ${arrel} 0 R /Pg ${pàgina[p.full]} 0 R /K [${p.ids.join(' ')}] ${p.alt ? '/Alt ' + utf16(p.alt) : ''} >>`));
        const pares = fulls.map(() => []); peces.forEach((p, i) => p.ids.forEach(m => { pares[p.full][m] = elems[i] + ' 0 R'; }));
        obj[arrel] = `<< /Type /StructTreeRoot /K [${elems.map(e => e + ' 0 R').join(' ')}] /ParentTree << /Nums [${pares.map((p, i) => `${i} [${p.join(' ')}]`).join(' ')}] >> /ParentTreeNextKey ${fulls.length} >>`;
        const ann = fulls.map(f => f.notes.map(a => nou(`<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${n2(a.x)} ${n2(a.y)} ${n2(a.x + a.w)} ${n2(a.y + COS + 1)}] /A << /S /URI /URI (${a.u}) >> >>`) + ' 0 R'));
        const info = nou(`<< /Title ${utf16('CV — ' + cv.nom)} /Author ${utf16(cv.nom)} /Subject ${utf16(cv.ofici)} >>`);
        obj[catàleg] = `<< /Type /Catalog /Pages ${pàgines} 0 R /Lang (${cv.idioma}) /MarkInfo << /Marked true >> /StructTreeRoot ${arrel} 0 R /ViewerPreferences << /DisplayDocTitle true >> >>`;
        obj[pàgines] = `<< /Type /Pages /Kids [${pàgina.map(p => p + ' 0 R').join(' ')}] /Count ${fulls.length} >>`;
        fulls.forEach((_, i) => { obj[pàgina[i]] = `<< /Type /Page /StructParents ${i} /Parent ${pàgines} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F0 ${fonts[0]} 0 R /F1 ${fonts[1]} 0 R >> /XObject << /Casa ${casa} 0 R >> >> /Contents ${cos[i]} 0 R /Annots [${ann[i].join(' ')}] >>`; });
        const parts = []; let pos = 0; const on = [0], posa = b => { parts.push(b); pos += b.length; };
        posa(bytes('%PDF-1.5\n%\xE2\xE3\xCF\xD3\n'));
        for (let i = 1; i < obj.length; i++) { on[i] = pos; posa(bytes(`${i} 0 obj\n`)); (typeof obj[i] === 'string' ? [bytes(obj[i])] : obj[i]).forEach(posa); posa(bytes('\nendobj\n')); }
        const taula = pos;
        posa(bytes(`xref\n0 ${obj.length}\n0000000000 65535 f \n${on.slice(1).map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${obj.length} /Root ${catàleg} 0 R /Info ${info} 0 R >>\nstartxref\n${taula}\n%%EOF\n`));
        return new Blob(parts, { type: 'application/pdf' });
    }
    return { fes, ENLLAÇ, adreça };
})();
