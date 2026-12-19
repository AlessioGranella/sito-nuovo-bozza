{
/* Filtri: mostrano solo i progetti della categoria; ogni terzo progetto visibile va a tutta larghezza */
const elenco = document.getElementById('elenco');
function ritmo(){ [...elenco.children].filter(a => !a.hidden).forEach((a, i) => a.classList.toggle('largo', i % 3 === 0)); }
function filtra(f){
  document.querySelectorAll('.filtri button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  [...elenco.children].forEach(a => a.hidden = !(f === 'tutti' || a.dataset.f === f));
  ritmo();
  if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
}
document.querySelectorAll('.filtri button').forEach(b => b.addEventListener('click', () => filtra(b.dataset.f)));
ritmo();
}
