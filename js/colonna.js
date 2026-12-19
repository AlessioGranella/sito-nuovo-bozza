{
/* Colonna di sinistra più alta dello schermo: scorre fino in fondo, poi resta ferma */
const sx = document.querySelector('.cs-sx');
function cima(){ if (!sx) return; sx.style.top = Math.min(110, innerHeight - sx.offsetHeight - 40) + 'px'; }
cima(); addEventListener('resize', cima); addEventListener('load', cima);
document.querySelectorAll('.cs-sx details').forEach(d => d.addEventListener('toggle', cima));
}
