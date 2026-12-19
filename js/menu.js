/* Menu per telefono: hamburger → pannello con le voci della barra e la scelta della lingua */
(() => {
  const menu = document.getElementById('menu'), bott = menu && menu.querySelector('.menu-apri');
  if (!bott) return;
  const pan = document.createElement('nav');
  pan.className = 'menu-pannello'; pan.id = 'pannello'; pan.setAttribute('aria-label', 'Menu');
  menu.querySelectorAll('.voci > a').forEach(a => pan.appendChild(a.cloneNode(true)));
  const lin = menu.querySelector('.voci > .lingua');
  if (lin) pan.appendChild(lin.cloneNode(true));  // i link della lingua funzionano da soli
  menu.after(pan);
  const imposta = aperto => {
    menu.classList.toggle('aperto', aperto); pan.classList.toggle('aperto', aperto);
    document.documentElement.classList.toggle('menu-aperto', aperto);
    bott.setAttribute('aria-expanded', aperto);
    bott.setAttribute('aria-label', aperto ? 'Chiudi il menu' : 'Apri il menu');
  };
  bott.addEventListener('click', () => imposta(!menu.classList.contains('aperto')));
  pan.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href') || '';
    imposta(false);
    if (h.startsWith('#')) {  // ancora nella stessa pagina: scorre dopo aver chiuso il pannello
      e.preventDefault(); e.stopImmediatePropagation();
      const t = document.querySelector(h); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth' }), 60);
    }
  }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') imposta(false); });
  matchMedia('(min-width:901px)').addEventListener('change', m => { if (m.matches) imposta(false); });
})();
