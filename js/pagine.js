{

/* Firma del piede a tutta larghezza */
const firma = document.getElementById('firma');
function adatta(){ firma.style.fontSize = ''; const cs = parseFloat(getComputedStyle(firma).fontSize); firma.style.fontSize = (cs * firma.parentElement.clientWidth * .995 / firma.scrollWidth) + 'px'; }
document.fonts ? document.fonts.ready.then(adatta) : adatta();
addEventListener('resize', adatta);

/* Parole dei titoli */
function spezza(el){
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
        const o = document.createElement('span'); o.className = 'parola';
        const i = document.createElement('span'); i.textContent = w; o.appendChild(i); frag.appendChild(o);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && !n.classList.contains('parola')) spezza(n);
  });
}
document.querySelectorAll('.spezza').forEach(spezza);

const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = document.getElementById('menu');
if (!fermo && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (window.Lenis) { lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(time => lenis.raf(time * 1000)); gsap.ticker.lagSmoothing(0); }
  document.querySelectorAll('[data-vai]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (!id || id[0] !== '#') return;
    e.preventDefault(); lenis ? lenis.scrollTo(id === '#top' ? 0 : id, { offset: -90, duration: 1.4 }) : document.querySelector(id).scrollIntoView();
  }));
  let ultimo = 0;
  ScrollTrigger.create({ onUpdate: s => { const y = s.scroll(); menu.classList.toggle('su', y > 200 && y > ultimo); ultimo = y; } });

  /* Copertina: entra con uno zoom e scorre più lenta */
  gsap.from('#cs-copertina', { scale: 1.2, duration: 2, ease: 'power3.out' });
  gsap.to('#cs-copertina', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.cs-apri', start: 'top top', end: 'bottom top', scrub: true } });

  document.querySelectorAll('.spezza').forEach(h => gsap.from(h.querySelectorAll('.parola > span'), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .06, scrollTrigger: { trigger: h, start: 'top 90%' } }));
  gsap.from('.scheda > div, .cs-sx > p, .cs-sx .ag-faq', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: '.cs-sx', start: 'top 85%' } });

  /* Immagini: si svelano dal basso */
  document.querySelectorAll('.svela').forEach(f => {
    gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: f, start: 'top 90%' } });
    gsap.fromTo(f.querySelector('img'), { scale: 1.2 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 90%' } });
  });

  gsap.utils.toArray('.tondo .anello img').forEach(im => gsap.to(im, { rotation: 360, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: .6 } }));
  gsap.from('#firma', { yPercent: 60, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '#firma', start: 'top 95%' } });
  /* Aprire o chiudere una voce cambia l'altezza: ricalcola */
  document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => requestAnimationFrame(() => ScrollTrigger.refresh())));
  addEventListener('load', () => ScrollTrigger.refresh());
}
}
