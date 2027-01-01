
(arrel => {
  function decideix(s) {
    const tau = s.dits > 1 && /iPad|Macintosh|Android/.test(s.ua), dit = s.gruixut || tau;
    const hoDiu = s.mobil === true || /iPhone|iPod|Android.*Mobile/.test(s.ua);
    if (!dit && !hoDiu) return 'ordinador';
    return Math.min(...s.pantalla) < 600 ? 'mobil' : 'tauleta';
  }
  if (typeof module !== 'undefined') { module.exports = decideix; return; }
  const m = q => matchMedia(q).matches;
  const senyals = { gruixut: m('(pointer: coarse)'), dits: navigator.maxTouchPoints, mobil: navigator.userAgentData && navigator.userAgentData.mobile, pantalla: [screen.width, screen.height], ua: navigator.userAgent };
  arrel.SUPORT = decideix(senyals); arrel.SUPORT_SENYALS = senyals; document.documentElement.dataset.suport = arrel.SUPORT;
  arrel.TAULETA = arrel.SUPORT === 'tauleta'; if (arrel.TAULETA) arrel.SUPORT = 'mobil';
  const jo = document.currentScript, d = jo.dataset, casa = h => new URL('../' + h, jo.src);
  if (d.mobil !== undefined && arrel.SUPORT === 'mobil') { location.replace(casa('index.html' + (d.mobil && '#' + d.mobil))); document.write('<template>'); }
  if (d.casa !== undefined && arrel.SUPORT !== 'mobil') { const h = location.hash.slice(1), p = { 'sobre-mi': 'about.html', papers: 'papers.html', 'disseny-transfiguratiu': 'disseny-transfiguratiu.html' }[h] || (/^project-\d\d$/.test(h) && `projects/${h}/${h}.html`); if (p) { location.replace(casa(p)); document.write('<template>'); } }
})(typeof window === 'undefined' ? globalThis : window);
