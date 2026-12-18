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
    trebol: 'quiero información sobre la casa en El Trébol.',
    vender: 'quiero vender mi inmueble y me gustaría una asesoría.',
    niza: 'quiero información sobre casas y apartamentos en Niza.',
    comprar: 'quiero comprar casa o apartamento en Manizales y me gustaría una asesoría.',
    asesoria: 'quiero asesoría legal y de crédito para comprar vivienda nueva.',
    subsidio: 'quiero la guía para prepararme para el subsidio de vivienda.',
    palermo: 'quiero información sobre la casa en Palermo.',
    sanmarcel: 'quiero información sobre la casa en San Marcel.',
    inversion: 'quiero información sobre el portafolio de inversión.',
    precio: 'quiero precios y fotos.',
    saludo: 'quiero hablar contigo sobre un inmueble.',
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
  // iPhone y el navegador interno de Instagram/Facebook NO abren WhatsApp con una redireccion
  // automatica (se queda cargando): solo con un toque del usuario. Alli se muestra el boton y no se redirige.
  var ua = navigator.userAgent || '';
  var requiereToque = /Instagram|FBAN|FBAV|FB_IAB|iPhone|iPad|iPod/i.test(ua);
  if (requiereToque) {
    var t1 = document.getElementById('wa-t'), s1 = document.getElementById('wa-s');
    if (t1) t1.textContent = 'Todo listo para escribirnos';
    if (s1) s1.textContent = 'Toca el botón para abrir el chat con Ibonne Toro.';
    if (a) a.addEventListener('click', function () {
      if (window.fbq) fbq('trackCustom', 'ToqueBotonWhatsApp', { tema: t });
      if (window.gtag) gtag('event', 'toque_boton_whatsapp', { origen: 'dm', tema: t });
    });
  } else {
    // Se espera un momento para que salgan los eventos antes de cambiar de página.
    setTimeout(function () { location.replace(url); }, 900);
  }
})();
