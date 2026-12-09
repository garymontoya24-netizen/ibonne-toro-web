// Píxel de Meta de IBONNE TORO ("Sitio web Ibonne Toro"). Archivo externo por la Content-Security-Policy.
(function () {
  // Dos píxeles: el del portafolio y el de la cuenta publicitaria de Ibonne (252265429). Cada evento llega a ambos.
  var IDS = ['1130575203074375', '2109684176410475'];
  // Fuera del dominio real no se carga nada de Meta: los eventos quedan en fbq.queue para poder probarlos.
  var real = /(^|\.)ibonnetoroinversionesinmobiliarias\.com$/.test(location.hostname);
  if (window.fbq) return;
  var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
  window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
  if (real) {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
  }
  IDS.forEach(function (id) {
    fbq('set', 'autoConfig', false, id); // solo se envían los eventos definidos aquí
    fbq('init', id);
  });
  fbq('track', 'PageView');

  // Ficha de propiedad: <html data-propiedad="..." data-nombre="..." data-precio="...">
  var d = document.documentElement.dataset;
  function propiedad(extra) {
    if (d.propiedad) {
      extra.content_ids = [d.propiedad];
      extra.content_type = 'home_listing';
      extra.content_name = d.nombre;
    }
    return extra;
  }
  if (d.propiedad) fbq('track', 'ViewContent', propiedad({ value: Number(d.precio), currency: 'COP' }));

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var isWa = href.indexOf('wa.me') !== -1;
    if (!isWa && href.indexOf('tel:') !== 0) return;
    fbq('track', 'Contact', propiedad({ canal: isWa ? 'whatsapp' : 'telefono' }));
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a && /\.pdf($|\?)/i.test(a.getAttribute('href') || '')) fbq('trackCustom', 'DescargaPortafolio', { archivo: a.getAttribute('href') });
  }, true);
})();
