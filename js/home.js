{
const RAD = document.documentElement.dataset.base || '/', LANG = document.documentElement.lang;
const L = RAD + 'assets/img/lavori/', I = RAD + 'assets/img/', P = RAD + (LANG === 'en' ? 'en/' : '') + 'progetti/';
const freccia = '<svg class="fr" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
const t = (it, en) => LANG === 'en' ? (en || it) : it;

/* Progetti in evidenza: 3 immagini ciascuno, prima grande poi due affiancate */
const evidenza = [
  { nome:'MidaTicket', cat:t('Identità · UX/UI · Sito','Identity · UX/UI · Website'), url:'midaticket',
    testo:t('Nuova identità e nuovo sito per uno dei servizi più conosciuti in Italia per i biglietti di musei, mostre ed eventi.','A new identity and website for one of Italy’s best-known ticketing services for museums, exhibitions and events.'),
    ar:'3/2', img:[I+'MidaTicket_Thumbnail_2.jpg', I+'Mida-Ticket_Brandbook.jpg', I+'Midaticket_Web_Home_Desktop_Mobile-scaled.jpg'] },
  { nome:'CIM – Consorzio Italiano Manutenzione', cat:t('Logo · Identità','Logo · Branding'), url:'consorzio-cim',
    testo:t('Marchio e linee guida per un consorzio di imprese della manutenzione, dai documenti ai mezzi.','Logo and guidelines for a consortium of maintenance companies, from documents to vehicles.'),
    ar:'4/3', img:[L+'1-Brand-Identity-Mockup.jpg', L+'CIM_Visual_Guidelines_Cover-1-scaled.jpg', L+'Pickup-Mock-Up-02.jpg'] },
  { nome:t('Produttori Arborea · Report di sostenibilità','Produttori Arborea · Sustainability report'), cat:t('Progetto editoriale','Editorial design'), url:'produttori-arborea-report-2024',
    testo:t('Il report di sostenibilità 2024 della cooperativa di Arborea: struttura, infografiche e impaginato.','The 2024 sustainability report for the Arborea cooperative: structure, infographics and layout.'),
    ar:'3/2', img:[L+'Produttori-Arborea_Report-di-Sostenibilita-_1.jpg', L+'Produttori-Arborea_Report-di-Sostenibilita_3.jpg', L+'Produttori-Arborea_Report-di-Sostenibilita_5.jpg'] },
  { nome:'Active Beauty', cat:t('Logo · Identità','Logo · Identity'), url:'active-beauty',
    testo:t('Logo e identità, dal brand book alle affissioni e all’abbigliamento.','Logo and identity, from the brand book to billboards and apparel.'),
    ar:'3/2', img:[L+'AG_Active_Beauty_Billboard_3-scaled.jpg', L+'AG_Active_Beauty_BrandBook.jpg', L+'AG_Active_Beauty_Woman_Sport_TShirt-scaled.jpg'] },
  { nome:'Tipico Biscottificio · Tiramisù', cat:t('Illustrazione · Packaging','Illustration · Packaging'), url:'tipico-biscottificio-tiramisu',
    testo:t('Illustrazioni disegnate a mano per il packaging del tiramisù.','Hand-drawn illustrations for the tiramisù packaging.'),
    ar:'1800/727', img:[L+'AG_Tipico-Packaging-Illustrations-scaled.jpg', L+'AG_Tipico_1.jpg', L+'AG_Tipico_2.jpg'] },
  { nome:'International Patrons of Duomo di Milano', cat:t('Sito · UX/UI','Website · UX/UI'), url:'duomo-di-milano-patrons',
    testo:t('Il sito per i sostenitori internazionali del Duomo di Milano.','The website for the international patrons of Milan Cathedral.'),
    ar:'3/2', img:[L+'AG_Duomo-di-Milano-Home_V2.jpg', L+'AG_Duomo-di-Milano-Il-Duomo-.jpg', L+'AG_Duomo-di-Milano-Sostienici-.jpg'] },
];
document.getElementById('evidenza').innerHTML = evidenza.map((p, i) => `
  <article class="g lavoro">
    <div class="sx"><div>
      <span class="num">${String(i+1).padStart(2,'0')} / 06</span>
      <p class="ag-eyebrow">${p.cat}</p>
      <h3>${p.nome}</h3>
      <p>${p.testo}</p>
      <a class="ag-link ag-link--arrow" href="${P+p.url}">${t('Vedi il caso studio','View case study')}</a>
    </div></div>
    <div class="foto">
      <figure class="svela"><a href="${P+p.url}"><img src="${p.img[0]}" alt="" loading="lazy" style="aspect-ratio:${p.ar};object-fit:cover"></a></figure>
      <div class="due"><figure class="svela"><img src="${p.img[1]}" alt="" loading="lazy"></figure><figure class="svela"><img src="${p.img[2]}" alt="" loading="lazy"></figure></div>
    </div>
  </article>`).join('');

/* Altri lavori: galleria orizzontale */
const altri = [
  ['Olimpias · Sustainability website', t('Digitale, UX/UI','Digital, UX/UI'), I+'Olimpias-Sustainability-Website_Thumnail.jpg','olimpias-sustainability'],
  ['OpenEconomics · Report 2024', t('Progetto editoriale','Editorial design'), I+'OpenEconomics_Report-di-Sostenibilita_2024_Thumbnail.jpg','openeconomics-report-2024'],
  ['MCM Building', t('Identità','Brand identity'), L+'Alessio-Granella-Graphic-Design-Studio-MCM-Buildings-Brand-Identity-scaled.jpg','mcm-building'],
  ['U-Earth · Company brochure', t('Progetto editoriale','Editorial design'), L+'U-Earth-Company-Brochure_Thumbnail.jpg','u-earth-company-brochure'],
  ['Tipico Biscottificio · Natale', t('Campagna, illustrazione','Advertising, illustration'), L+'Alessio-Granella-Graphic-DEsign-Studio-Tipico_Christmas_ADV_Thumbnail.jpg','tipico-biscottificio-adv-natale'],
  ['ITS Engineering Company', t('Logo, identità','Logo, identity'), L+'Alessio-Granella_ITS_Thumbnail.jpg','its-engineering-company'],
  ['SGD Group', t('Branding, UX/UI, sito','Branding, UX/UI, web design'), L+'Alessio-Granella_SGD_Thumbnail2.jpg','sgdgroup'],
  ['Rete Sarda Diabete', t('Identità','Brand identity'), L+'Rete-Sarda-Diabete_Books-scaled.jpg','rete-sarda-diabete'],
  ['BEloved', t('Logo, identità','Logo, identity'), L+'Beloved_adv_Thumbnail.jpg','beloved'],
  ['Maurizio Frau', t('Identità','Brand identity'), L+'Alessio-Granella-Graphic-DEsign-Studio-Thumbnail.jpg','maurizio-frau'],
  ['Data Privacy Law', t('Logo, identità','Logo, identity'), L+'Alessio-Granella-Graphic-Design-Studio-Data-Privacy-Law-scaled.jpg','data-privacy-law'],
  ['Villa Brecht Toscana', t('Logo, identità','Logo, identity'), L+'Villa-Brecht_Brochure_Thumbnail.jpg','villa-brecht-toscana'],
  ['Anna Schiaffino & Partners', t('Logo, identità','Logo, identity'), L+'Alessio-Granella_SP_Thumbnail.jpg','schiaffino-partners'],
  ['Avvocati@IUS', t('Logo, branding','Logo, branding'), L+'avvocati-ius.jpg','avvocatiius'],
  ['Don’t Movie', t('Digitale, UX/UI','Digital, UX/UI'), I+'Alessio-Granella-Studio-Dont-Movie_Thumbnail.jpg','dontmovie'],
];
document.getElementById('binario').innerHTML = altri.map(([n, c, src, u]) =>
  `<a href="${P+u}"><figure><img src="${src}" alt="" loading="lazy"></figure><b>${n}</b><small>${c}</small></a>`).join('');

/* Servizi: schede con immagine, cambio automatico ogni 5 secondi */
const servizi = [
  ['Branding', 'Branding', L+'CIM_Visual_Guidelines_Cover-1-scaled.jpg', t('Identità visiva, strategia di marca, ricerca, brand per eventi e startup, linee guida.','Visual identity, brand strategy, research, event and startup branding, brand guidelines.')],
  ['Logo design', 'Logo design', L+'Alessio-Granella-Graphic-Design-Studio-Data-Privacy-Law-scaled.jpg', t('Marchi e logotipi disegnati a mano e costruiti con cura, pronti per ogni uso.','Marks and logotypes drawn by hand and carefully constructed, ready for every use.')],
  ['Editoriale', 'Editorial', L+'Produttori-Arborea_Report-di-Sostenibilita_3.jpg', t('Report di sostenibilità, brochure, libri e presentazioni.','Sustainability reports, brochures, books and presentations.')],
  ['Campagne', 'Campaigns', L+'AG_Active_Beauty_Billboard_3-scaled.jpg', t('Affissioni, pubblicità, materiali di marketing e social.','Billboards, advertising, marketing collateral and social media.')],
  ['Siti e UX/UI', 'Websites & UX/UI', L+'AG_Duomo-di-Milano-Home_V2.jpg', t('Siti web, architettura dell’informazione, wireframe e prototipi.','Websites, information architecture, wireframes and prototypes.')],
  ['Illustrazione', 'Illustration', L+'AG_Tipico_1.jpg', t('Illustrazioni per packaging e campagne, storyboard, animazione.','Illustration for packaging and campaigns, storyboards, animation.')],
];
const schede = document.getElementById('schede'), vetrina = document.getElementById('vetrina'), descr = document.getElementById('descr'), barra = document.getElementById('barra');
schede.innerHTML = servizi.map(([it, en], i) => `<li><button role="tab" aria-selected="${i===0}" data-s="${i}"><small>${String(i+1).padStart(2,'0')}</small>${t(it, en)}</button></li>`).join('');
vetrina.innerHTML = servizi.map(([it, en, src], i) => `<img src="${src}" alt="" class="${i===0?'on':''}">`).join('');
let attivo = 0, timer = null, partenza = 0;
const DURATA = 5000;
function mostra(i){
  attivo = i;
  schede.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
  vetrina.querySelectorAll('img').forEach((im, j) => im.classList.toggle('on', j === i));
  descr.innerHTML = servizi[i][3];
  partenza = performance.now();
}
function giro(now){
  const p = Math.min(1, (now - partenza) / DURATA);
  barra.style.width = (p * 100) + '%';
  if (p >= 1) mostra((attivo + 1) % servizi.length);
  timer = requestAnimationFrame(giro);
}
mostra(0);
schede.addEventListener('click', e => { const b = e.target.closest('button'); if (b) mostra(+b.dataset.s); });
schede.addEventListener('mouseover', e => { const b = e.target.closest('button'); if (b && +b.dataset.s !== attivo) mostra(+b.dataset.s); });

/* Firma del piede: riempie esattamente la larghezza del contenitore */
const firma = document.getElementById('firma');
function adatta(){ firma.style.fontSize = ''; const cs = parseFloat(getComputedStyle(firma).fontSize); firma.style.fontSize = (cs * firma.parentElement.clientWidth * .995 / firma.scrollWidth) + 'px'; }
document.fonts ? document.fonts.ready.then(adatta) : adatta();
addEventListener('resize', adatta);


/* Spezza i titoli in parole (anche dentro <em>), per farle salire */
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

  /* Scorrimento morbido */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('[data-vai]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (!id || id[0] !== '#') return;
    e.preventDefault(); lenis ? lenis.scrollTo(id === '#top' ? 0 : id, { offset: -90, duration: 1.4 }) : document.querySelector(id).scrollIntoView();
  }));

  /* Menu: si nasconde scendendo, torna salendo */
  let ultimo = 0;
  ScrollTrigger.create({ onUpdate: s => { const y = s.scroll(); menu.classList.toggle('su', y > 200 && y > ultimo); ultimo = y; } });

  /* Titoli: le parole salgono */
  document.querySelectorAll('.spezza').forEach(h => {
    const parole = h.querySelectorAll('.parola > span');
    const apertura = h.closest('.apri');
    gsap.from(parole, { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .06, delay: apertura ? .15 : 0,
      scrollTrigger: apertura ? null : { trigger: h, start: 'top 85%' } });
  });
  gsap.from('.apri .sotto > *', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: .12, delay: .7 });

  /* Il reel si apre a tutta larghezza */
  gsap.fromTo('#reel', { clipPath: 'inset(0% 2.6% 0% 2.6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
    scrollTrigger: { trigger: '#reel', start: 'top 90%', end: 'top 10%', scrub: true } });
  gsap.fromTo('#reel video', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#reel', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* Immagini dei progetti: si svelano dal basso */
  document.querySelectorAll('.svela').forEach(f => {
    gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(f.querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
  });

  /* Altri lavori: la sezione resta ferma (sticky) e la galleria scorre in orizzontale */
  ScrollTrigger.matchMedia({
    '(min-width: 901px)': () => {
      const sez = document.getElementById('altri'), binario = document.getElementById('binario');
      const quanto = () => Math.max(0, binario.scrollWidth - window.innerWidth);
      const misura = () => { sez.style.height = (window.innerHeight + quanto()) + 'px'; };
      misura();
      ScrollTrigger.addEventListener('refreshInit', misura);
      gsap.to(binario, { x: () => -quanto(), ease: 'none',
        scrollTrigger: { trigger: sez, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } });
      return () => { sez.style.height = ''; ScrollTrigger.removeEventListener('refreshInit', misura); };
    }
  });

  /* Numeri che contano */
  document.querySelectorAll('[data-conta]').forEach(el => {
    const fine = +el.dataset.conta, o = { v: 0 };
    gsap.to(o, { v: fine, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => el.textContent = Math.round(o.v) });
  });

  /* Testimonianze, passi, FAQ: entrano in sequenza */
  gsap.utils.toArray('.citaz blockquote, .passi li, .ag-faq details, .cifre > div').forEach((el, i) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  /* Ritratto con un leggero parallasse */
  gsap.fromTo('#ritr', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ritr', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* Logo tondo: scorrendo l'anello accelera */
  gsap.utils.toArray('.tondo .anello img').forEach(im => gsap.to(im, { rotation: 360, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: .6 } }));

  /* Firma nel piede che sale */
  gsap.from('#firma', { yPercent: 60, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '#firma', start: 'top 95%' } });

  /* Servizi: il cambio automatico parte quando la sezione è visibile */
  ScrollTrigger.create({ trigger: '.servizi', start: 'top 70%', end: 'bottom 20%',
    onToggle: s => { cancelAnimationFrame(timer); if (s.isActive) { partenza = performance.now(); timer = requestAnimationFrame(giro); } } });

  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  timer = requestAnimationFrame(giro);
}
}
