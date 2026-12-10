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
  var path = location.pathname;
  // Categoría para segmentar públicos más adelante (un solo evento, distintos filtros).
  var categoria = d.propiedad
    ? (/campestre/.test(d.propiedad) ? 'campestre' : /^apartamento/.test(d.propiedad) ? 'apartamento' : 'casa')
    : /^\/(en\/)?(inversion|investing)/.test(path) ? 'inversion'
    : /^\/wa\//.test(path) ? (new URLSearchParams(location.search).get('c') || 'general') : 'general';
  // Llegada desde un DM de Instagram/Facebook (enlaces con utm_medium=dm).
  var qs = new URLSearchParams(location.search);
  var desdeDM = /^dm$/i.test(qs.get('utm_medium') || '');
  var tema = qs.get('utm_campaign') || qs.get('t') || '';
  try {
    if (desdeDM) sessionStorage.setItem('ib_dm', tema || '1');
    else if (sessionStorage.getItem('ib_dm')) { desdeDM = true; tema = tema || sessionStorage.getItem('ib_dm'); }
  } catch (e) {}
  var origen = desdeDM ? 'dm' : (window.ibonneOrigen && window.ibonneOrigen()) || 'web';
  function propiedad(extra) {
    if (d.propiedad) {
      extra.content_ids = [d.propiedad];
      extra.content_type = 'home_listing';
      extra.content_name = d.nombre;
    }
    extra.categoria = categoria;
    extra.origen = origen;
    return extra;
  }
  // InteresInmueble: UN solo evento que junta todas las señales de interés (ver una propiedad,
  // abrir fotos, ver el video, llegar desde un DM, tocar WhatsApp, páginas de inversión).
  // Un público con este evento se llena mucho más rápido que uno por cada acción.
  var interesEnviado = {};
  function interes(senal) {
    if (interesEnviado[senal]) return;
    interesEnviado[senal] = 1;
    fbq('trackCustom', 'InteresInmueble', propiedad({ senal: senal, tema: tema || undefined }));
    if (window.gtag) window.gtag('event', 'interes_inmueble', { senal: senal, categoria: categoria, origen: origen, propiedad: d.propiedad || '' });
  }
  window.ibonneInteres = interes;
  if (d.propiedad) {
    fbq('track', 'ViewContent', propiedad({ value: Number(d.precio), currency: 'COP' }));
    interes('ficha');
  } else if (categoria === 'inversion') interes('inversion');
  if (desdeDM && !/^\/wa\//.test(path)) {
    fbq('trackCustom', 'LlegaDesdeDM', propiedad({ tema: tema || 'general' }));
    interes('dm');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var isWa = href.indexOf('wa.me') !== -1;
    if (!isWa && href.indexOf('tel:') !== 0) return;
    fbq('track', 'Contact', propiedad({ canal: isWa ? 'whatsapp' : 'telefono' }));
    interes('contacto');
  }, true);
  // Fotos y video de las fichas (ficha.js envía VerFotos; aquí se suman al evento de interés).
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('.gal2 [data-i], .galeria [data-i]')) interes('fotos');
    if (e.target.closest('.video button')) {
      if (!interesEnviado.video) fbq('trackCustom', 'VerVideo', propiedad({}));
      interes('video');
    }
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a && /\.pdf($|\?)/i.test(a.getAttribute('href') || '')) fbq('trackCustom', 'DescargaPortafolio', { archivo: a.getAttribute('href') });
  }, true);
})();
