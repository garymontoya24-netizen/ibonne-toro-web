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

// Origen de la visita en el mensaje de WhatsApp: le dice a Ibonne desde dónde llegó la persona
// (p. ej. "(Vengo de Instagram)"). Se detecta una vez por sesión: parámetro ?o=, navegador
// interno de Instagram/Facebook o sitio de procedencia.
(function () {
  var KEY = 'ib_origen';
  function detectar() {
    try {
      var guardado = sessionStorage.getItem(KEY);
      if (guardado) return guardado;
    } catch (e) {}
    var o = '';
    var q = /[?&](?:o|utm_source)=([^&#]+)/i.exec(location.search);
    var ua = navigator.userAgent || '';
    var ref = document.referrer || '';
    if (q) o = decodeURIComponent(q[1]).replace(/\+/g, ' ');
    else if (/Instagram/i.test(ua) || /instagram\.com/i.test(ref)) o = 'Instagram';
    else if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua) || /facebook\.com|fb\.com/i.test(ref)) o = 'Facebook';
    else if (/google\./i.test(ref)) o = 'Google';
    if (/^ig$|^instagram$/i.test(o)) o = 'Instagram';
    if (/^fb$|^facebook$/i.test(o)) o = 'Facebook';
    try { if (o) sessionStorage.setItem(KEY, o); } catch (e) {}
    return o;
  }
  var origen = detectar();
  window.ibonneOrigen = function () { return origen; };
  if (!origen) return;
  var etiqueta = ' (Vengo de ' + origen + ')';
  window.ibonneConOrigen = function (msg) {
    return /\(Vengo de /.test(msg) ? msg : msg + etiqueta;
  };
  function marcar(a) {
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me') === -1 || href.indexOf('Vengo%20de') !== -1) return;
    var m = /([?&]text=)([^&#]*)/.exec(href);
    if (m) {
      var texto = decodeURIComponent(m[2].replace(/\+/g, ' '));
      a.setAttribute('href', href.replace(m[0], m[1] + encodeURIComponent(window.ibonneConOrigen(texto))));
    } else {
      a.setAttribute('href', href + (href.indexOf('?') === -1 ? '?' : '&') + 'text=' + encodeURIComponent('Hola Ibonne.' + etiqueta));
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a) marcar(a);
  }, true);
  function todos() { Array.prototype.forEach.call(document.querySelectorAll('a[href*="wa.me"]'), marcar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todos); else todos();
})();
