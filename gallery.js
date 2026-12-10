/* ============================================================
   Galería de videos de Instagram (mosaico)
   <section data-gx data-base="" | "../">
   Los videos NO se cargan hasta que la persona toca uno
   (así no se descarga Instagram al abrir la página).
   El PRIMER elemento de ITEMS es el que sale grande.
   ============================================================ */
(function () {
  'use strict';

  var root = document.querySelector('[data-gx]');
  if (!root) return;
  var mount = root.querySelector('.gx-mount');
  if (!mount) return;

  var BASE = root.getAttribute('data-base') || '';
  var LANG = ((document.documentElement.getAttribute('lang') || 'es').toLowerCase().indexOf('en') === 0) ? 'en' : 'es';
  var WA_NUM = '573104973336';
  var IG_PROFILE = 'https://instagram.com/ibonne_toro';

  var TXT = {
    es: {
      all: 'Todos', casa: 'Casas', apto: 'Apartamentos', reel: 'Reel', post: 'Publicación', photos: 'Fotos',
      watch: 'Ver video', sheet: 'Ver ficha', filter: 'Filtrar por tipo', close: 'Cerrar', prev: 'Video anterior', next: 'Video siguiente',
      wa: 'Me interesa esta propiedad', openIg: 'Abrir en Instagram', moreIg: 'Ver más en @ibonne_toro',
      loading: 'Cargando video…', dialog: 'Video de la propiedad',
      waMsg: 'Hola Ibonne, vi esta propiedad en tu Instagram y quiero más información: '
    },
    en: {
      all: 'All', casa: 'Houses', apto: 'Apartments', reel: 'Reel', post: 'Post', photos: 'Photos',
      watch: 'Watch video', sheet: 'Property sheet', filter: 'Filter by type', close: 'Close', prev: 'Previous video', next: 'Next video',
      wa: "I'm interested in this property", openIg: 'Open on Instagram', moreIg: 'See more on @ibonne_toro',
      loading: 'Loading video…', dialog: 'Property video',
      waMsg: "Hi Ibonne, I saw this property on your Instagram and I'd like more information: "
    }
  };
  var T = TXT[LANG];

  // img = portada local (images/). Se puede reemplazar por una captura real del video.
  var ITEMS = [
    { k: 'casa', t: 'reel', id: 'DeInF2IOpeW', img: 'fichas/portadas/casa-campestre-la-florida.jpg', ficha: 'casa-campestre-la-florida',              place: 'La Florida, Villamaría',
      es: { title: 'Casa campestre', meta: '$2.400 millones' },
      en: { title: 'Country house', meta: 'COP 2,400M · ≈ US$727K' } },
    { k: 'casa', t: 'fotos', id: 'casa-san-marcel-108', n: 7, img: 'fichas/portadas/casa-san-marcel-108.jpg', ficha: 'casa-san-marcel-108', place: 'San Marcel',
      es: { title: 'Casa en conjunto con piscina', meta: '$750 millones · estrato 6' },
      en: { title: 'House in a community with pool', meta: 'COP 750M · stratum 6' } },
    { k: 'casa', t: 'reel', id: 'DdvJpClBJYe', img: 'fichas/portadas/casa-tejares.jpg', ficha: 'casa-tejares', place: 'Tejares',
      es: { title: 'Casa de dos plantas', meta: '$2.200 millones' },
      en: { title: 'Two-story house', meta: 'COP 2,200M · ≈ US$666K' } },
    { k: 'casa', t: 'reel', id: 'DeCoUKNuUAw', img: 'fichas/portadas/casa-campestre-el-trebol-494.jpg', ficha: 'casa-campestre-el-trebol-494',     place: 'El Trébol',
      es: { title: 'Casa campestre', meta: 'Lote independiente · estrato 6' },
      en: { title: 'Country house', meta: 'Private lot · stratum 6' } },
    { k: 'casa', t: 'reel', id: 'DcUDxYrB5ha', img: 'fichas/portadas/casa-palermo.jpg', ficha: 'casa-palermo',     place: 'Palermo',
      es: { title: 'Casa en conjunto cerrado', meta: '$1.150 millones' },
      en: { title: 'House in a gated community', meta: 'COP 1,150M · ≈ US$348K' } },
    { k: 'casa', t: 'p',    id: 'De689jtlrWN', img: 'fichas/portadas/casa-moderna-la-florida.jpg', ficha: 'casa-moderna-la-florida',  place: 'La Florida',
      es: { title: 'Casa moderna', meta: '$2.100 millones' },
      en: { title: 'Modern house', meta: 'COP 2,100M · ≈ US$636K' } },
    { k: 'casa', t: 'reel', id: 'DbLsCTkO4RA', img: 'fichas/portadas/casa-campestre-el-trebol-453.jpg', ficha: 'casa-campestre-el-trebol-453',   place: 'El Trébol',
      es: { title: 'Casa campestre', meta: '453 m² de terreno' },
      en: { title: 'Country house', meta: '453 m² of land' } },
    { k: 'apto', t: 'reel', id: 'De67wxOBMuC', img: 'fichas/portadas/apartamento-cerro-de-oro.jpg', ficha: 'apartamento-cerro-de-oro',    place: 'Cerro de Oro',
      es: { title: 'Apartamento', meta: 'Estrato 6' },
      en: { title: 'Apartment', meta: 'Stratum 6' } },
    { k: 'apto', t: 'reel', id: 'Dc_Vzbys_wV', img: 'fichas/portadas/apartamento-expoferias.jpg', ficha: 'apartamento-expoferias',  place: 'Expoferias',
      es: { title: 'Apartamento', meta: '98 m² · vista a la reserva' },
      en: { title: 'Apartment', meta: '98 m² · reserve views' } }
  ];
  ITEMS.forEach(function (it) {
    it.url = it.t === 'fotos' ? 'https://ibonnetoroinversionesinmobiliarias.com/activos/' + it.id + '/' :
      'https://www.instagram.com/' + (it.t === 'p' ? 'p' : 'reel') + '/' + it.id + '/';
  });

  // Reparto del mosaico (columnas × filas) para que siempre cuadre sin huecos
  var PATTERNS = {
    8: [[2, 2], [1, 2], [1, 1], [1, 1], [1, 2], [2, 1], [2, 1], [1, 2]],
    6: [[2, 2], [1, 2], [1, 1], [1, 1], [2, 1], [2, 1]],
    7: [[2, 2], [1, 2], [1, 1], [1, 1], [2, 1], [1, 1], [1, 1]],
    9: [[2, 2], [1, 2], [1, 1], [1, 1], [1, 2], [2, 1], [1, 1], [2, 1], [1, 1]],
    2: [[2, 2], [2, 2]]
  };

  var ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var ICON_IG = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.25-3.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z"/></svg>';
  var ICON_WA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.477-.911zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/></svg>';
  var ICON_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var ICON_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  // ---------- utilidades ----------
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function indicesFor(k) {
    var out = [];
    ITEMS.forEach(function (it, i) { if (k === 'all' || it.k === k) out.push(i); });
    return out;
  }
  function waLink(it) {
    var d = it[LANG];
    var msg = T.waMsg + d.title + ' · ' + it.place + ' (' + it.url + ')';
    return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(msg);
  }
  function card(it, idx, style) {
    var d = it[LANG];
    return '<button type="button" class="gx-card gx-tile" data-i="' + idx + '"' +
      (style ? ' style="' + style + '"' : '') +
      ' aria-label="' + esc(T.watch + ': ' + d.title + ' · ' + it.place + ' · ' + d.meta) + '">' +
      '<img class="gx-img" src="' + BASE + 'images/' + it.img + '" alt="" width="600" height="800" loading="lazy" decoding="async">' +
      '<span class="gx-shade"></span>' +
      '<span class="gx-badge">' + (it.t === 'fotos' ? T.photos : it.t === 'p' ? T.post : T.reel) + '</span>' +
      '<span class="gx-play" aria-hidden="true">' + ICON_PLAY + '</span>' +
      '<span class="gx-cap"><span class="gx-place">' + esc(it.place) + '</span>' +
      '<span class="gx-title">' + esc(d.title) + '</span>' +
      '<span class="gx-meta">' + esc(d.meta) + '</span></span></button>';
  }
  function filtersHTML() {
    return '<div class="gx-filters" role="group" aria-label="' + esc(T.filter) + '">' +
      ['all', 'casa', 'apto'].map(function (k) {
        return '<button type="button" class="gx-chip" data-k="' + k + '" aria-pressed="' + (k === 'all') + '">' +
          T[k] + '<small>' + indicesFor(k).length + '</small></button>';
      }).join('') + '</div>';
  }
  function ctaHTML() {
    return '<div class="gx-cta"><a class="btn btn-ghost" href="' + IG_PROFILE +
      '" target="_blank" rel="noopener">' + ICON_IG + T.moreIg + '</a></div>';
  }
  function fotosHTML(it) {
    var h = '<div class="gx-gal" tabindex="0">';
    for (var i = 1; i <= it.n; i++) {
      h += '<img src="' + BASE + 'images/fichas/' + it.id + '/' + (i < 10 ? '0' : '') + i + '.jpg" alt="' + esc(it[LANG].title + ' · ' + it.place + ' · ' + i + '/' + it.n) + '" loading="lazy">';
    }
    return h + '</div>';
  }
  function iframeHTML(it) {
    if (it.t === 'fotos') return fotosHTML(it);
    return '<iframe src="' + it.url + 'embed" title="' + esc(it[LANG].title + ' · ' + it.place) + '"' +
      ' allow="encrypted-media; fullscreen; clipboard-write" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }

  // ---------- visor (modal) ----------
  var view = indicesFor('all');
  var modal, frame, mPlace, mTitle, mCount, mWa, mIg, mFicha, pos = 0, lastFocus = null;

  function buildModal() {
    modal = document.createElement('div');
    modal.className = 'gx-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', T.dialog);
    modal.innerHTML =
      '<div class="gx-dialog">' +
        '<div class="gx-m-head">' +
          '<div class="gx-m-ttl"><span class="gx-place"></span><strong class="gx-m-title"></strong></div>' +
          '<span class="gx-m-count"></span>' +
          '<button type="button" class="gx-m-close" aria-label="' + esc(T.close) + '">' + ICON_X + '</button>' +
        '</div>' +
        '<div class="gx-frame" data-loading="' + esc(T.loading) + '"></div>' +
        '<div class="gx-m-foot">' +
          '<button type="button" class="gx-m-nav gx-m-prev" aria-label="' + esc(T.prev) + '">' + ICON_L + '</button>' +
          '<a class="btn btn-gold gx-m-wa" target="_blank" rel="noopener">' + ICON_WA + '<span>' + esc(T.wa) + '</span></a>' +
          '<a class="btn btn-ghost gx-m-ficha">' + esc(T.sheet) + '</a>' +
          '<a class="gx-m-ig" target="_blank" rel="noopener" aria-label="' + esc(T.openIg) + '" title="' + esc(T.openIg) + '">' + ICON_IG + '</a>' +
          '<button type="button" class="gx-m-nav gx-m-next" aria-label="' + esc(T.next) + '">' + ICON_R + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    frame = modal.querySelector('.gx-frame');
    mPlace = modal.querySelector('.gx-m-ttl .gx-place');
    mTitle = modal.querySelector('.gx-m-title');
    mCount = modal.querySelector('.gx-m-count');
    mWa = modal.querySelector('.gx-m-wa');
    mIg = modal.querySelector('.gx-m-ig');
    mFicha = modal.querySelector('.gx-m-ficha');
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector('.gx-m-close').addEventListener('click', closeModal);
    modal.querySelector('.gx-m-prev').addEventListener('click', function () { show(pos - 1); });
    modal.querySelector('.gx-m-next').addEventListener('click', function () { show(pos + 1); });
    document.addEventListener('keydown', onKey);
  }
  function show(p) {
    if (!view.length) return;
    pos = (p + view.length) % view.length;
    var it = ITEMS[view[pos]], d = it[LANG];
    mPlace.textContent = it.place;
    mTitle.textContent = d.title + ' · ' + d.meta;
    mCount.textContent = (pos + 1) + ' / ' + view.length;
    mWa.href = waLink(it);
    mIg.href = it.url;
    mIg.hidden = it.t === 'fotos';
    mFicha.hidden = !it.ficha;
    if (it.ficha) mFicha.href = '/activos/' + it.ficha + '/';
    frame.innerHTML = iframeHTML(it);
  }
  function openModal(globalIdx, trigger) {
    if (!modal) buildModal();
    lastFocus = trigger || document.activeElement;
    var p = view.indexOf(globalIdx);
    if (p < 0) { view = indicesFor('all'); p = globalIdx; }
    show(p);
    modal.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    modal.querySelector('.gx-m-close').focus();
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    frame.innerHTML = '';
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) {
    if (!modal || !modal.classList.contains('open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'ArrowLeft') { show(pos - 1); return; }
    if (e.key === 'ArrowRight') { show(pos + 1); return; }
    if (e.key === 'Tab') {
      var f = modal.querySelectorAll('button, a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  // ---------- mosaico ----------
  mount.innerHTML = filtersHTML() + '<div class="gx-mosaic"></div>' + ctaHTML();
  var grid = mount.querySelector('.gx-mosaic');
  var chips = mount.querySelectorAll('.gx-chip');

  function paint(k) {
    view = indicesFor(k);
    var P = PATTERNS[view.length];
    grid.innerHTML = view.map(function (i, n) {
      var sp = P && P[n];
      var st = (sp ? '--c:' + sp[0] + ';--r:' + sp[1] + ';' : '') + '--n:' + n;
      return card(ITEMS[i], i, st);
    }).join('');
    grid.classList.remove('gx-in');
    void grid.offsetWidth;
    grid.classList.add('gx-in');
  }
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      paint(chip.getAttribute('data-k'));
    });
  });
  grid.addEventListener('click', function (e) {
    var c = e.target.closest ? e.target.closest('.gx-card') : null;
    if (c && grid.contains(c)) openModal(parseInt(c.getAttribute('data-i'), 10), c);
  });
  paint('all');
})();
