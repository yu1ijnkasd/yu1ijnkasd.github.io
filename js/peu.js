
(() => {
    const MÉS = [
    ];
    const peu = document.querySelector('footer'), legal = peu && peu.querySelector(':scope > a[href$="legal.html"]'); if (!legal) return;
    const e = document.createElement('style'); e.textContent = `
        footer .mes { position: relative; }
        footer .mes button { position: relative; font: inherit; letter-spacing: 1px; color: inherit; background: none; border: 0; padding: 0; margin: 0; display: block; cursor: pointer; pointer-events: auto; transition: color .2s; }
        footer .mes button::before { content: ''; position: absolute; inset: -1rem; }
        footer.contacte .mes button { color: rgba(255, 255, 255, .45); } footer.contacte .mes button:hover, footer.contacte .mes.obert button { color: #fff; }
        footer .mes button:focus-visible, footer .mes a:focus-visible { outline: 1px solid #fff; outline-offset: 3px; }
        footer .mes ul { display: none; position: absolute; right: 0; bottom: 100%; margin: 0; padding: .7rem 0 .7rem 1.2rem; list-style: none; white-space: nowrap; text-align: right; background: var(--blau); pointer-events: auto; }
        footer .mes.esquerra ul { right: auto; left: 0; text-align: left; padding: .7rem 1.2rem .7rem 0; }
        footer .mes.obert ul { display: block; }
        @media (max-width: 480px) { footer.contacte { column-gap: 1rem; } }      /* que el «+» no quedi sol en una línia */
        footer .mes li { margin: 0; padding: 0; } footer .mes li a { display: inline-block; padding: .35rem 0; }`;
    document.head.appendChild(e);
    const mes = document.createElement('div'), boto = document.createElement('button'), ul = document.createElement('ul'); mes.className = 'mes';
    boto.type = 'button'; boto.textContent = '+'; boto.setAttribute('aria-label', 'més enllaços'); boto.setAttribute('aria-expanded', 'false');
    const posa = a => { const li = document.createElement('li'); li.append(a); ul.append(li); };
    legal.replaceWith(mes); for (const [nom, on] of MÉS) { const a = document.createElement('a'); a.textContent = nom; a.href = on; a.target = '_blank'; a.rel = 'noopener'; posa(a); } posa(legal); mes.append(boto, ul);
    let fixat = false;
    const obre = si => { if (!si) fixat = false; mes.classList.toggle('obert', si); boto.setAttribute('aria-expanded', String(si));
        if (si) { mes.classList.remove('esquerra'); if (ul.getBoundingClientRect().left < 0) mes.classList.add('esquerra'); } };
    mes.addEventListener('pointerenter', q => { if (q.pointerType === 'mouse') obre(true); });
    mes.addEventListener('pointerleave', q => { if (q.pointerType === 'mouse' && !fixat) obre(false); });
    boto.addEventListener('click', () => { const f = !fixat; obre(f); fixat = f; });
    addEventListener('pointerdown', q => { if (!mes.contains(q.target)) obre(false); }, true);
    addEventListener('keydown', q => { if (q.key === 'Escape' && mes.classList.contains('obert')) { const dins = mes.contains(document.activeElement); obre(false); if (dins) boto.focus(); } });
    mes.addEventListener('focusout', q => { if (q.relatedTarget && !mes.contains(q.relatedTarget)) obre(false); });
    for (const t of ['pointermove', 'pointerdown', 'pointerup', 'click', 'keydown']) mes.addEventListener(t, q => { if (q.key !== 'Escape') q.stopPropagation(); });
})();
