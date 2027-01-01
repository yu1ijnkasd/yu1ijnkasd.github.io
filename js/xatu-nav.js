
(function () {
    "use strict";
    const XE = window.XatuEngine;
    if (XE) {
        XE.ANIMS.espavila = [['presage', 240], ['normal', 0]];
        XE.ANIMS.obreix = [['happy', 200], ['armsUpHappy', 380], ['happy', 240], ['normal', 0]];
        XE.ANIMS.acomiada = [['happy', 220], ['waveR', 420], ['normal', 0]];
        XE.ANIMS.esdesperta = [['closed', 200], ['shock', 260], ['happy', 300], ['normal', 0]];
        XE.POSES.leanR = XE.POSES.leanR ||
            ['', '    _==_', '    (··)/', '    /||', '    _/\\_', ''];
    }
    const COSSOS = {
        estrella: '    [||c[]',
        llibre: '    [\\/]'
    };
    function arrenca(op) {
        op = op || {};
        const marca = document.querySelector('.nav-brand-ascii');
        if (!marca || !XE) return null;
        const estat = op.estat || (() => ({}));
        let mx = -1e9, my = -1e9;
        let tMou = performance.now();
        let haMogut = false;
        addEventListener('pointermove', e => {
            mx = e.clientX; my = e.clientY;
            tMou = performance.now(); haMogut = true;
        });
        addEventListener('pointerdown', () => { tMou = performance.now(); haMogut = true; });
        addEventListener('pointerleave', () => { mx = my = -1e9; });
        let ocupat = false;
        let fos = false;
        let demanaAbans = -1, actiuAbans = -1, naixAbans = 0;
        let tomba = 0;
        let danseta = 0;
        function dibuixa(nom, viu) {
            let files = XE.poseRows(nom).slice();
            const e = estat();
            if (viu) {
                const cos = e.disfressa ? (COSSOS[e.disfressa] || null) : null;
                const tanca = e.tanca === undefined ? 0.6 : e.tanca;
                files = files.map(f => {
                    if (f === '    [||]') {
                        if (cos) return cos;
                        return tanca > 0.5 ? '    [||]' : '    /||\\';
                    }
                    return f;
                });
            }
            if (viu) {
                const quadre = Math.floor(performance.now() / 220);
                if (NUCLI.raig(quadre, 3) < 0.08)
                    files = files.map(f => f.replace('(··)', '(-·)')
                        .replace('(<<)', '(-<)')
                        .replace('(>>)', '(->)'));
            }
            const text = files.map(f => f.replace(/^ {3}/, '').replace(/\s+$/, ''))
                .join('\n');
            if (marca.textContent !== text) marca.textContent = text;
        }
        const CALLA = XE.calla, nomEl = marca.parentElement && marca.parentElement.querySelector('.nav-brand-nom');
        let diuEl = null, textAra = null;
        if (CALLA && nomEl) {
            const li = marca.parentElement.parentElement;
            if (getComputedStyle(li).position === 'static') li.style.position = 'relative';
            diuEl = document.createElement('span'); diuEl.className = 'nav-brand-diu'; diuEl.setAttribute('aria-hidden', 'true');
            const st = document.createElement('style');
            st.textContent = `.nav-brand-diu{position:absolute;font-family:'Nissu Vayreda Signes', 'Nissu Vayreda Text',monospace;font-size:var(--cos);line-height:1.2;
  width:28ch;white-space:pre-wrap;color:rgba(255,255,255,.8);pointer-events:none;letter-spacing:0;}
.project-standalone-body .nav-brand-diu{color:#fff;-webkit-text-stroke:.6px rgba(0,0,0,.8);paint-order:stroke fill;}
.nav-brand-nom.calla-parla{color:transparent!important;-webkit-text-stroke:0!important;}`;
            document.head.append(st); li.append(diuEl);
        }
        function posaDiu() {
            if (!diuEl) return;
            const li = diuEl.parentElement.getBoundingClientRect(), r = nomEl.getBoundingClientRect();
            const gir = document.documentElement.classList.contains('ajagut') ? document.getElementById('full').style.getPropertyValue('--gir') : '';
            diuEl.style.left = (gir === '90deg' ? r.top - li.top : gir ? li.bottom - r.bottom : r.left - li.left) + 'px'; diuEl.style.top = (gir === '90deg' ? li.right - r.right : gir ? r.left - li.left : r.top - li.top) + 'px';
        }
        function parla(dormit) {
            if (!diuEl) return;
            const a = dormit ? { text: '', parla: false } : CALLA.ara(nomEl.textContent.trim());
            if (a.text === textAra) return;
            textAra = a.text;
            if (a.parla && !diuEl.textContent) posaDiu();
            diuEl.textContent = a.parla ? a.text : '';
            diuEl.style.textTransform = a.nom ? 'lowercase' : '';
            nomEl.classList.toggle('calla-parla', a.parla);
        }
        if (diuEl) addEventListener('resize', posaDiu);
        const PLAYER = XE.makePlayer(null, nom => dibuixa(nom, false));
        function actua(anim, ja) {
            if (ja) { fos = false; tMou = performance.now(); haMogut = true; } else if (ocupat || fos) return;
            ocupat = true;
            PLAYER.play(anim, () => { ocupat = false; });
        }
        function pas() {
            const ara = performance.now();
            const e = estat(), mòbil = e.inclina !== undefined;
            const quiet = haMogut || e.viu ? ara - Math.max(tMou, e.viu || 0) : 0;
            const actiu = e.actiu === undefined ? -1 : e.actiu;
            const demana = e.demana === undefined ? -1 : e.demana;
            const naix = e.naix === undefined ? 1 : e.naix;
            const obert = !!e.obert;
            if (naix >= 1 && naixAbans < 1) actua('acomiada');
            naixAbans = naix;
            if (demana !== demanaAbans) {
                if (demana >= 0 && demanaAbans < 0) actua('espavila');
                demanaAbans = demana;
            }
            if (actiu !== actiuAbans) {
                if (actiu >= 0 && actiuAbans < 0) actua('obreix');
                else if (actiu < 0 && actiuAbans >= 0) actua('victory');
                else if (actiu >= 0) actua('moonwalk');
                actiuAbans = actiu;
            }
            const r = marca.getBoundingClientRect();
            const aSobre = !mòbil && mx >= r.left - 8 && mx <= r.right + 8
                && my >= r.top - 8 && my <= r.bottom + 8;
            if (aSobre && ara - danseta > 4000) { danseta = ara; actua('dance'); }
            const potAvorrirse = actiu < 0 && !obert;
            if (fos && (quiet < 400 || !potAvorrirse)) {
                fos = false; ocupat = false; actua('esdesperta');
            }
            if (!fos && potAvorrirse && !ocupat && quiet > 30000) {
                fos = true; ocupat = true;
                PLAYER.play('melt', () => { ocupat = false; });
                return;
            }
            parla(fos || document.documentElement.classList.contains('sense-xatu'));
            if (fos) { if (!ocupat) dibuixa('melt5', false); return; }
            if (ocupat) return;
            const seuX = r.left + r.width / 2;
            const perDefecte = e.mirarX === undefined ? innerWidth / 2 : e.mirarX;
            const cap = (quiet > 4000 || mx < -1e8) ? perDefecte : mx;
            const lluny = cap - seuX;
            const zona = innerWidth * 0.16;
            let nom = 'normal';
            if (actiu >= 0) nom = 'normal';
            else if (potAvorrirse && quiet > 12000) nom = 'bored';
            else if (mòbil) {
                tomba = Math.abs(e.inclina) > (tomba ? 0.06 : 0.1) ? Math.sign(e.inclina) : 0;
                nom = tomba > 0 ? 'leanL' : tomba < 0 ? 'leanR' : 'normal';
            }
            else if (lluny > zona) nom = 'leanR';
            else if (lluny < -zona) nom = 'leanL';
            dibuixa(nom, true);
        }
        (function bucle() { requestAnimationFrame(bucle); pas(); })();
        return { actua, dibuixa, marca };
    }
    window.XatuNav = { arrenca, COSSOS };
})();
