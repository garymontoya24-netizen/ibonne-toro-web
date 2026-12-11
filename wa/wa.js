// Puente a WhatsApp para los enlaces de los DM y de los anuncios: registra el clic en el píxel
// de Meta y en Google (para retargeting) y luego abre el chat con el mensaje ya escrito.
// Uso: /wa/?t=contacto&c=apartamento&utm_source=instagram&utm_medium=dm&utm_campaign=contacto
(function () {
  var NUM = '573104973336';
  var q = new URLSearchParams(location.search);
  var t = (q.get('t') || q.get('utm_campaign') || 'contacto').toLowerCase();
  var TEMAS = {
    contacto: 'comenté CONTACTO y tengo unas preguntas.',
    apartamentos: 'quiero información sobre los apartamentos.',
    casas: 'quiero información sobre las casas.',
    florida: 'quiero información sobre las casas de La Florida.',
    campestres: 'quiero información sobre las casas campestres.',
    palermo: 'quiero información sobre la casa en Palermo.',
    sanmarcel: 'quiero información sobre la casa en San Marcel.',
    inversion: 'quiero información sobre el portafolio de inversión.',
    precio: 'quiero precios y fotos.',
    hungria: 'me interesa el apartamento en Reserva de Hungría (Expoferias), $880 millones. Vi el reel y quiero agendar una visita.'
  };
  var texto = 'Hola Ibonne, ' + (TEMAS[t] || TEMAS.contacto);
  // Mismo formato que el resto del sitio: "(Vengo de Instagram)" según utm_source.
  if (window.ibonneConOrigen) texto = window.ibonneConOrigen(texto);
  var url = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(texto);
  var a = document.getElementById('ir');
  if (a) a.href = url;
  if (window.fbq) fbq('track', 'Contact', { canal: 'whatsapp', origen: 'dm', tema: t, categoria: q.get('c') || 'general' });
  if (window.ibonneInteres) window.ibonneInteres('whatsapp');
  if (window.gtag) gtag('event', 'click_whatsapp', { origen: 'dm', tema: t });
  // Se espera un momento para que salgan los eventos antes de cambiar de página.
  setTimeout(function () { location.replace(url); }, 900);
})();
