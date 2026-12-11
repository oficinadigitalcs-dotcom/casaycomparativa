/* Casa y Comparativa · Cuenta en GoatCounter los clics hacia Amazon (sin cookies, sin coste extra).
   Cada clic en un enlace de amazon.es se guarda como un «evento» con este nombre:
     amazon/<página de origen>/<ASIN>       por ejemplo  amazon/deshumidificadores/B095HJY2JJ
   y con el título «<producto> · <etiqueta de afiliado>».
   No cambia el enlace ni retrasa su apertura: el enlace se abre igual que siempre. */
(function () {
  'use strict';

  function limpiar(texto) {
    return (texto || '').replace(/\s+/g, ' ').trim();
  }

  function nombreProducto(enlace) {
    var tarjeta = enlace.closest('.modelo, .ficha-producto, .ofertas-hoy__card, article, tr, li');
    if (tarjeta) {
      var titulo = tarjeta.querySelector('h2, h3, h4, th');
      if (titulo && limpiar(titulo.textContent)) return limpiar(titulo.textContent);
    }
    return limpiar(enlace.textContent) || 'Enlace a Amazon';
  }

  function datosDelClic(enlace) {
    var url;
    try { url = new URL(enlace.href, window.location.href); } catch (e) { return null; }
    if (!/(^|\.)amazon\.es$/i.test(url.hostname)) return null;
    var m = url.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
    var asin = m ? m[1].toUpperCase() : 'sin-asin';
    var etiqueta = url.searchParams.get('tag') || 'sin-etiqueta';
    var pagina = window.location.pathname.replace(/\/index\.html$/, '/').replace(/^\/+|\/+$/g, '') || 'portada';
    return {
      path: 'amazon/' + pagina + '/' + asin,
      title: (nombreProducto(enlace) + ' · ' + etiqueta).slice(0, 200)
    };
  }

  function alHacerClic(evento) {
    if (evento.type === 'auxclick' && evento.button !== 1) return; /* solo clic con la rueda */
    var objetivo = evento.target;
    if (!objetivo || !objetivo.closest) return;
    var enlace = objetivo.closest('a[href*="amazon."]');
    if (!enlace) return;
    var datos = datosDelClic(enlace);
    if (!datos) return;
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      try {
        window.goatcounter.count({ path: datos.path, title: datos.title, event: true });
      } catch (e) { /* si falla el contador, el enlace se abre igual */ }
    }
  }

  document.addEventListener('click', alHacerClic, true);
  document.addEventListener('auxclick', alHacerClic, true);
})();
