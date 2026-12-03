// Google Analytics 4 de IBONNE TORO. Archivo externo para cumplir la Content-Security-Policy.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-7ST08X77G4');

// Clics de contacto (WhatsApp y teléfono) en cualquier página.
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var isWa = href.indexOf('wa.me') !== -1;
  if (!isWa && href.indexOf('tel:') !== 0) return;
  var section = a.closest('section');
  gtag('event', isWa ? 'click_whatsapp' : 'click_telefono', {
    origen: a.getAttribute('data-cta') || (section && section.id) || 'general',
    idioma: document.documentElement.lang || 'es'
  });
}, true);
