/* Consenso ai cookie statistici (Google Analytics 4).
   GA4 si carica SOLO dopo «Accetta». «Rifiuta» e la X hanno lo stesso peso; la scelta dura 6 mesi
   e si cambia da «Preferenze cookie» nel piede. Senza ID (anteprima) il banner appare ma GA4 non parte. */
(() => {
  const radice = document.documentElement, ID = radice.dataset.ga || '', en = radice.lang === 'en';
  const CHIAVE = 'ag-consenso', SEI_MESI = 182 * 864e5;
  const leggi = () => { try { const v = JSON.parse(localStorage.getItem(CHIAVE)); return v && Date.now() - v.quando < SEI_MESI ? v.scelta : null; } catch (e) { return null; } };
  const salva = s => { try { localStorage.setItem(CHIAVE, JSON.stringify({ scelta: s, quando: Date.now() })); } catch (e) {} };

  let caricato = false;
  function carica() {
    if (!ID || caricato) return; caricato = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }
  function togliCookie() {  // dopo un ripensamento: cancella i cookie _ga di questo dominio
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
      const d = location.hostname.split('.').slice(-2).join('.');
      [location.hostname, '.' + d, d].forEach(dom => { document.cookie = `${n}=; Max-Age=0; path=/; domain=${dom}`; });
      document.cookie = `${n}=; Max-Age=0; path=/`;
    });
  }

  const T = en
    ? { testo: 'I use Google Analytics cookies to count visits and see which pages are read, only if you agree. Technical storage needed for the site to work is always on.',
        link: 'Cookie policy', no: 'Reject', si: 'Accept', chiudi: 'Close and reject', titolo: 'Cookies' }
    : { testo: 'Uso i cookie di Google Analytics per contare le visite e capire quali pagine vengono lette, solo se sei d’accordo. Quanto serve al funzionamento del sito è sempre attivo.',
        link: 'Cookie policy', no: 'Rifiuta', si: 'Accetta', chiudi: 'Chiudi e rifiuta', titolo: 'Cookie' };
  const politica = (radice.dataset.base || '/') + (en ? 'en/' : '') + 'cookie';

  let banner = null;
  function mostra() {
    if (banner) { banner.hidden = false; banner.querySelector('button.ag-btn').focus(); return; }
    banner = document.createElement('div');
    banner.className = 'consenso'; banner.setAttribute('role', 'dialog'); banner.setAttribute('aria-label', T.titolo);
    banner.innerHTML = `<button type="button" class="consenso-x" aria-label="${T.chiudi}"><i></i><i></i></button>
      <p>${T.testo} <a href="${politica}">${T.link}</a></p>
      <div class="consenso-azioni"><button type="button" class="ag-btn" data-c="no">${T.no}</button><button type="button" class="ag-btn" data-c="si">${T.si}</button></div>`;
    document.body.appendChild(banner);
    banner.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const s = b.dataset.c === 'si' ? 'si' : 'no';
      salva(s); banner.hidden = true;
      if (s === 'si') carica(); else if (caricato) { togliCookie(); location.reload(); } else togliCookie();
    });
  }

  const scelta = leggi();
  if (scelta === 'si') carica(); else if (!scelta) mostra();
  document.addEventListener('click', e => { if (e.target.closest('[data-consenso]')) { e.preventDefault(); mostra(); } });
})();
