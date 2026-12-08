/* Test «¿Qué luz necesitas?» · JS puro, sin dependencias.
   Todos los datos de producto salen de la propia página (fichas de Amazon.es ya recogidas allí).
   No se muestran precios. Lúmenes = lux × m² (cálculo simple). */
(function () {
  'use strict';
  var TAG = 'cyiluminacion-21';

  /* ---------- Productos (datos de esta misma página) ----------
     tipo: techo | empotrable | bombilla | mesa | ambiente | sensor
     tonos: c = cálida (<3.300 K), n = intermedia (3.300–5.300 K), f = fría (>5.300 K); null = sin dato
     lm: lúmenes por unidad (null = sin dato); pack: unidades por pack */
  var P = {
    'jandei-cct': { asin: 'B0DGLMGKR6', img: 'jandei-cct-18w.jpg', nombre: 'Jandei downlight LED 18 W, 3 tonos', tipo: 'empotrable', clase: 'F', lm: null, pack: 1, tonos: ['c', 'n', 'f'], reg: false, motivo: 'Un solo foco que cambia de luz cálida a neutra o fría: un selector y listo.' },
    'clase-b-6x5w': { asin: 'B0FZHJD5BL', img: 'pack6-clase-b-5w.jpg', nombre: 'Pack de 6 downlights LED de 5 W, clase B', tipo: 'empotrable', clase: 'B', lm: 800, pack: 6, tonos: ['c'], reg: false, ip44: true, motivo: 'El empotrable con mejor etiqueta energética de la página y apto para humedad (IP44).' },
    'kianlite-pack2': { asin: 'B0F9LLJ4ZG', img: 'kianlite-pack2-24w.jpg', nombre: 'Pack de 2 downlights LED de 24 W, 3 tonos', tipo: 'empotrable', clase: 'E', lm: 2200, pack: 2, tonos: ['c', 'n', 'f'], reg: false, ip44: true, motivo: 'Dos focos grandes con tres tonos a elegir, aptos para humedad (IP44).' },
    'fondiiz-12': { asin: 'B0DS29SFNT', img: 'fondiiz-pack12-regulable.jpg', nombre: 'Pack de 12 focos LED de 6 W, regulables, 3 tonos', tipo: 'empotrable', clase: 'D', lm: 700, pack: 12, tonos: ['c', 'n', 'f'], reg: true, ip44: true, motivo: 'Regulables, con tres tonos y aptos para humedad (IP44): para vestir toda la casa de luz.' },
    'kukak-flor': { asin: 'B0CF4XC7HG', img: 'kukak-flor-36w.jpg', nombre: 'KUKAK plafón LED en forma de flor, 36 W, 3000 K', tipo: 'techo', clase: 'F', lm: 3900, pack: 1, tonos: ['c'], reg: false, motivo: 'Una flor de luz cálida en el techo del salón. Tono fijo, sin regulación.' },
    'easy-eagle-flor': { asin: 'B0GSYPFHLG', img: 'easy-eagle-flor-60cm.jpg', nombre: 'EASY EAGLE plafón LED en forma de flor, 48 W, con mando', tipo: 'techo', clase: 'F', lm: null, pack: 1, tonos: ['c', 'n', 'f'], reg: false, motivo: 'Flor grande de 60 cm con mando: de la luz cálida a la fría, a tu gusto.' },
    'briloner-rect': { asin: 'B08SCG27KK', img: 'briloner-rectangular-100cm.jpg', nombre: 'Briloner plafón LED rectangular, 22 W, 100 × 25 cm', tipo: 'techo', clase: null, lm: 2200, pack: 1, tonos: ['n'], reg: false, motivo: 'Una línea de luz neutra de 1 metro en el techo. Tono fijo.' },
    'aphyni-rgb': { asin: 'B0DLSLGK7B', img: 'aphyni-plafon-rgb.jpg', nombre: 'Aphyni plafón LED Ø40 cm, 33 W, RGB, mando y app', tipo: 'techo', clase: 'C', lm: 4000, pack: 1, tonos: ['c', 'n', 'f'], reg: true, color: true, motivo: 'Mando y app Bluetooth: regulable, del cálido al frío y con colores.' },
    'hue-white-x4': { asin: 'B0FJ8Y8JH7', img: 'hue-white-generica.jpg', nombre: 'Philips Hue White, pack de 4 bombillas E27', tipo: 'bombilla', clase: 'E', lm: 1100, pack: 4, tonos: ['c'], reg: true, motivo: 'Bombillas de luz cálida que se regulan y funcionan con Alexa, Google y Apple Home.' },
    'plafon-ouila': { asin: 'B0CY4RK72V', img: 'ouila-plafon-24w.jpg', nombre: 'OUILA plafón LED de techo 24 W, Ø28 cm, IP44', tipo: 'techo', clase: 'A', lm: 2000, pack: 1, tonos: ['f'], reg: false, ip44: true, motivo: 'Clase A y apto para humedad (IP44). Luz fría y nítida, tono fijo.' },
    'tira-ttway': { asin: 'B0F5MMJ48R', img: 'ttway-tira-cob.jpg', nombre: 'TTWAY tira LED COB de 5 m, luz cálida, con mando', tipo: 'ambiente', clase: 'F', lm: null, pack: 1, tonos: ['c'], reg: true, motivo: 'Una tira de luz cálida detrás del sofá o bajo el mueble, con mando y app.' },
    'luz-armario': { asin: 'B0BN438Z97', img: 'ouila-luz-armario.jpg', nombre: 'OUILA luz con sensor de movimiento, 41 cm', tipo: 'sensor', clase: 'A', lm: null, pack: 1, tonos: null, reg: true, motivo: 'Clase A: se enciende sola al pasar, sin buscar el interruptor.' },
    'ousdra-flexo': { asin: 'B0FLWZYY6H', img: 'ousdra-flexo.jpg', nombre: 'OUSDRA flexo LED de escritorio, USB', tipo: 'mesa', clase: null, lm: null, pack: 1, tonos: ['c', 'n', 'f'], reg: true, motivo: 'Flexo USB con 3 modos de luz y 3 niveles de brillo.' },
    'slator-flexo': { asin: 'B07ZCY9XZ9', img: 'slator-flexo.jpg', nombre: 'SLATOR lámpara LED de escritorio, 10 niveles', tipo: 'mesa', clase: null, lm: null, pack: 1, tonos: null, reg: true, motivo: 'Diez niveles de brillo y temporizador, para cuando el trabajo se alarga.' },
    'philips-edison': { asin: 'B09FY1GQRN', img: 'philips-edison-monitor.jpg', nombre: 'Philips Edison lámpara LED de monitor, 4,5 W', tipo: 'mesa', clase: null, lm: null, pack: 1, tonos: ['c', 'n'], reg: false, motivo: 'Se sujeta al monitor y deja la mesa libre. Tres escenas de luz.' }
  };

  /* ---------- Estancias ----------
     lux: nivel de referencia para la luz general (ver fuentes en el desplegable) */
  var E = {
    salon: { nombre: 'el salón', lux: 200, nivel: 'exigencias visuales moderadas (200 lux, RD 486/1997)', tono: ['c'], ids: ['kukak-flor', 'easy-eagle-flor', 'briloner-rect', 'aphyni-rgb', 'kianlite-pack2', 'tira-ttway', 'hue-white-x4'],
      tipo: 'Luz general de techo, cálida y que se pueda bajar, y una lámpara o una tira para el ambiente.', extra: 'Para ver una peli o cenar, baja la luz: el salón se vuelve más acogedor.' },
    dormitorio: { nombre: 'el dormitorio', lux: 100, nivel: 'exigencias visuales bajas (100 lux, RD 486/1997)', tono: ['c'], ids: ['jandei-cct', 'fondiiz-12', 'aphyni-rgb', 'hue-white-x4', 'kukak-flor'],
      tipo: 'Una luz general suave y cálida que se pueda atenuar, y un punto de luz cerca de la cama para leer.', extra: 'Para leer en la cama, mejor un punto de luz cercano que subir toda la luz del techo.' },
    cocina: { nombre: 'la cocina', lux: 200, nivel: 'exigencias visuales moderadas (200 lux, RD 486/1997)', tono: ['n', 'f'], ids: ['plafon-ouila', 'tira-ttway', 'jandei-cct', 'clase-b-6x5w', 'kianlite-pack2', 'fondiiz-12'],
      tipo: 'Luz general clara en el techo y un punto de luz extra sobre la encimera, donde se corta y se cocina.', extra: 'En la encimera, la referencia para tareas de exigencias visuales altas es de 500 lux: una luz cercana y clara (por ejemplo, una tira bajo el mueble) se acerca a esa idea.' },
    bano: { nombre: 'el baño', lux: 200, nivel: 'exigencias visuales moderadas (200 lux, RD 486/1997)', tono: ['n'], ids: ['clase-b-6x5w', 'kianlite-pack2', 'fondiiz-12', 'plafon-ouila'], soloIP44: true,
      tipo: 'Luz general apta para humedad (IP44) y un punto de luz clara junto al espejo, para no maquillarte ni afeitarte a contraluz.', extra: 'Junto al espejo, la referencia para tareas de exigencias visuales altas es de 500 lux: mejor una luz clara a los lados o encima del espejo.' },
    pasillo: { nombre: 'el pasillo', lux: 100, nivel: 'zonas de circulación interiores (100 lux, CTE DB SUA 4)', tono: ['c', 'n'], ids: ['luz-armario', 'clase-b-6x5w', 'jandei-cct', 'kianlite-pack2', 'fondiiz-12'],
      tipo: 'Una luz uniforme, sin tramos oscuros, y una lucecita con sensor para la noche.', extra: 'El pasillo es zona de paso: lo que importa es no ir a tientas, no iluminarlo como un salón.' },
    escritorio: { nombre: 'el escritorio o rincón de estudio', lux: 200, nivel: 'exigencias visuales moderadas (200 lux, RD 486/1997)', tono: ['n', 'f'], ids: ['ousdra-flexo', 'slator-flexo', 'philips-edison', 'plafon-ouila', 'briloner-rect'], mesa: true,
      tipo: 'Una lámpara de mesa que ilumine lo que lees o escribes, y una luz general de techo más suave.', extra: 'Para leer o escribir, la referencia de tareas de exigencias visuales altas es de 500 lux en la mesa. Eso no se mide en los lúmenes de la lámpara, sino en la luz que llega al papel: acércala a lo que miras y elige una regulable.' }
  };

  var TONO = {
    c: { nom: 'Cálida', det: 'menos de 3.300 K (en las fichas suele ser 2.700 o 3.000 K)', cls: 'tl-calido' },
    n: { nom: 'Intermedia', det: 'de 3.300 a 5.300 K (en las fichas suele ser 4.000 K)', cls: 'tl-neutro' },
    f: { nom: 'Fría', det: 'más de 5.300 K (en las fichas suele ser 6.000 o 6.500 K)', cls: 'tl-frio' }
  };
  var TONO_ORD = { c: 0, n: 1, f: 2 };
  var CLASE_PTS = { A: 40, B: 30, C: 20, D: 14, E: 8, F: 4 };

  var VENTANA = {
    mucha: 'Con mucha luz natural, aprovecha el día y elige una luz que se pueda regular para ajustarla al atardecer.',
    algo: 'Con algo de luz natural, la lámpara completa el día; en invierno la vas a encender antes.',
    poca: 'Con poca o ninguna luz natural, la luz artificial hace todo el trabajo: mira bien la etiqueta energética (la tendrás encendida muchas horas) y, si puedes, usa más de un punto de luz.'
  };

  var TAMANOS = [
    { v: 8, t: 'Pequeña', s: 'unos 8 m²' },
    { v: 14, t: 'Mediana', s: 'unos 14 m²' },
    { v: 22, t: 'Grande', s: 'unos 22 m²' },
    { v: 35, t: 'Muy grande', s: 'unos 35 m²' }
  ];

  /* ---------- Utilidades ---------- */
  function fmt(n) { // 4000 -> «4.000»
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function fmtM2(n) { return String(n).replace('.', ','); }
  function ev(path) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'test-luz/' + path, title: 'Test de luz: ' + path, event: true }); } catch (e) {}
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Lógica de recomendación ---------- */
  function tonoObjetivo(est, amb) {
    if (amb === 'calido') return ['c'];
    if (amb === 'neutro') return ['n'];
    if (amb === 'claro') return ['f'];
    return est.tono; // «lo que mejor vaya con el uso» y «poder cambiarlo»
  }
  function ajusteTono(p, obj) {
    if (!p.tonos) return 0; // sin dato: ni suma ni resta
    var mejor = 99;
    p.tonos.forEach(function (t) { obj.forEach(function (o) { mejor = Math.min(mejor, Math.abs(TONO_ORD[t] - TONO_ORD[o])); }); });
    return mejor === 0 ? 30 : mejor === 1 ? 10 : -30;
  }
  function lumenesProducto(p, necesarios) {
    if (!p.lm || (p.tipo !== 'techo' && p.tipo !== 'empotrable' && p.tipo !== 'bombilla')) return null;
    var total = p.lm * p.pack, r = total / necesarios, txt;
    if (p.tipo === 'techo') {
      txt = 'Da ' + fmt(p.lm) + ' lm. ' + (r >= 0.9 ? 'Cubre bien tu espacio.' : 'Se queda corto para tu espacio: mejor combinarlo con otra luz.');
    } else {
      var n = Math.ceil(necesarios / p.lm);
      txt = 'Cada uno da ' + fmt(p.lm) + ' lm. ' + (n > p.pack ? '' : n === 1 ? 'Con 1 llegas a lo que necesitas.' : n === p.pack ? 'Los ' + p.pack + ' del pack llegan a lo que necesitas.' : 'Unos ' + n + ' de los ' + p.pack + ' del pack llegan a lo que necesitas.') + (n <= p.pack ? '' : 'El pack entero (' + fmt(total) + ' lm) se queda corto: mejor combinarlo con otra luz.');
    }
    return { ratio: r, txt: txt };
  }
  function recomendar(r) {
    var est = E[r.est], necesarios = r.m2 * est.lux, obj = tonoObjetivo(est, r.amb);
    var lista = est.ids.map(function (id) {
      var p = P[id], s = 0, lmI = lumenesProducto(p, necesarios);
      s += p.clase ? CLASE_PTS[p.clase] : 0;           // prioridad a la mejor clase energética
      s += ajusteTono(p, obj);                         // encaja con el ambiente
      if (r.amb === 'cambiar') { s += (p.reg || (p.tonos && p.tonos.length > 1)) ? 25 : 0; s += p.color ? 15 : 0; }
      else if ((r.est === 'salon' || r.est === 'dormitorio' || r.ven === 'mucha') && p.reg) s += 10;
      if (est.mesa && p.tipo === 'mesa') s += 40;
      if (lmI) s += lmI.ratio >= 0.9 ? 10 : lmI.ratio >= 0.6 ? -5 : -20;
      return { id: id, p: p, s: s, lm: lmI };
    });
    lista.sort(function (a, b) { return b.s - a.s; });
    var out = [], porTipo = {};
    lista.forEach(function (x) {
      if (out.length >= 3) return;
      if (porTipo[x.p.tipo] >= 2) return;
      porTipo[x.p.tipo] = (porTipo[x.p.tipo] || 0) + 1;
      out.push(x);
    });
    return { est: est, necesarios: necesarios, obj: obj, prods: out };
  }

  /* ---------- Vista ---------- */
  var root, app, state, paso;
  var PASOS = ['est', 'm2', 'ven', 'amb'];

  function progreso(n) {
    return '<p class="tl-progreso">Pregunta ' + (n + 1) + ' de ' + PASOS.length + '</p><div class="tl-barra" aria-hidden="true"><i style="width:' + ((n + 1) / PASOS.length * 100) + '%"></i></div>';
  }
  function radios(name, opts, dos) {
    return '<div class="tl-opciones' + (dos ? ' dos' : '') + '">' + opts.map(function (o) {
      return '<label class="tl-opcion"><input type="radio" name="' + name + '" value="' + o.v + '"' + (state[name] === String(o.v) ? ' checked' : '') + '><span>' + esc(o.t) + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</span></label>';
    }).join('') + '</div>';
  }
  function botonAtras(n) { return n > 0 ? '<button type="button" class="tl-boton tl-sec tl-atras" data-atras>Atrás</button>' : ''; }

  function pintarPaso(n) {
    paso = n;
    var h = progreso(n), k = PASOS[n];
    if (k === 'est') {
      h += '<fieldset class="tl-pregunta"><legend id="tl-leg">¿Para qué habitación es la luz?</legend>' + radios('est', [
        { v: 'salon', t: 'Salón', s: 'ver una peli, cenar, charlar' },
        { v: 'dormitorio', t: 'Dormitorio', s: 'descansar y leer un rato' },
        { v: 'cocina', t: 'Cocina', s: 'cocinar y ver bien lo que cortas' },
        { v: 'bano', t: 'Baño', s: 'espejo y humedad' },
        { v: 'pasillo', t: 'Pasillo o entrada', s: 'zona de paso' },
        { v: 'escritorio', t: 'Escritorio o estudio', s: 'trabajar o estudiar' }
      ], true) + '</fieldset>';
    } else if (k === 'm2') {
      h += '<fieldset class="tl-pregunta"><legend id="tl-leg">¿Cuántos metros cuadrados tiene?</legend>' +
        '<div class="tl-m2"><input id="tl-m2" type="text" inputmode="decimal" autocomplete="off" maxlength="5" value="' + (state.m2 ? fmtM2(state.m2) : '') + '" aria-describedby="tl-err" aria-labelledby="tl-leg"><label for="tl-m2">m²</label></div>' +
        '<p class="tl-error" id="tl-err" role="alert"></p>' +
        '<p class="tl-ayuda">¿No lo sabes? Elige un tamaño aproximado:</p>' +
        '<div class="tl-opciones dos">' + TAMANOS.map(function (t) { return '<label class="tl-opcion"><input type="radio" name="tam" value="' + t.v + '"><span>' + t.t + '<small>' + t.s + '</small></span></label>'; }).join('') + '</div></fieldset>';
    } else if (k === 'ven') {
      h += '<fieldset class="tl-pregunta"><legend id="tl-leg">¿Cuánta luz natural entra?</legend>' + radios('ven', [
        { v: 'mucha', t: 'Mucha', s: 'ventanas grandes o muy soleada' },
        { v: 'algo', t: 'Algo', s: 'una ventana normal' },
        { v: 'poca', t: 'Poca o ninguna', s: 'habitación interior o ventana pequeña' }
      ]) + '</fieldset>';
    } else {
      h += '<fieldset class="tl-pregunta"><legend id="tl-leg">¿Qué ambiente quieres?</legend>' + radios('amb', [
        { v: 'auto', t: 'Lo que mejor vaya con el uso', s: 'te lo decimos nosotros' },
        { v: 'calido', t: 'Cálido y acogedor', s: 'luz amarillenta, como de vela' },
        { v: 'neutro', t: 'Neutro', s: 'ni cálida ni fría' },
        { v: 'claro', t: 'Claro y nítido', s: 'luz blanca, para verlo todo' },
        { v: 'cambiar', t: 'Poder cambiarlo', s: 'regulable, de tono o con color' }
      ]) + '</fieldset>';
    }
    var sig = k === 'm2' ? '<button type="button" class="tl-boton" data-sig>Siguiente</button>' : '';
    h += '<div class="tl-fila">' + botonAtras(n) + sig + '</div>';
    app.innerHTML = h;
    var primero = $('input:checked', app) || $('input', app);
    if (k === 'm2') { var inp = $('#tl-m2', app); inp.focus({ preventScroll: true }); }
    else if (primero) primero.focus({ preventScroll: true });
    if (n > 0) app.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function validarM2() {
    var v = parseFloat(String($('#tl-m2', app).value).replace(',', '.')), err = $('#tl-err', app);
    if (!isFinite(v) || v < 2 || v > 100) { err.textContent = 'Escribe un número de metros entre 2 y 100.'; $('#tl-m2', app).focus(); return false; }
    state.m2 = v; err.textContent = ''; return true;
  }

  function avanzar() {
    if (paso + 1 < PASOS.length) pintarPaso(paso + 1); else pintarResultado();
  }

  function tarjetaProducto(x) {
    var p = x.p, href = 'https://www.amazon.es/dp/' + p.asin + '?tag=' + TAG;
    var clase = p.clase ? '<span class="tl-chip' + (p.clase === 'A' ? ' a' : '') + '">Clase ' + p.clase + '</span>' : '<span class="tl-chip ojo">Clase: sin dato</span>';
    return '<article class="tl-prod"><img src="img/' + p.img + '" alt="" width="110" height="110" loading="lazy">' +
      '<div><h5>' + esc(p.nombre) + '</h5><div class="tl-chips">' + clase + '<span class="tl-chip">Lo envía Amazon</span></div></div>' +
      '<div><p>' + esc(p.motivo) + '</p>' + (x.lm ? '<p><strong>' + esc(x.lm.txt) + '</strong></p>' : '') + '</div>' +
      '<div class="tl-acc"><a class="tl-boton" href="' + href + '" data-asin="' + p.asin + '" target="_blank" rel="sponsored nofollow noopener">Ver precio en Amazon</a><a class="tl-enlace" href="#' + x.id + '">Ver la ficha en esta página</a></div></article>';
  }

  function pintarResultado() {
    var r = recomendar(state), est = r.est;
    var tonos = r.obj.map(function (t) { return TONO[t]; });
    var tonoHtml;
    if (state.amb === 'cambiar') {
      tonoHtml = '<p class="tl-grande">Regulable o con selector de tono</p><p>Así lo ajustas a cada momento: cálido para la tarde, más claro cuando necesites ver bien. Si te apetece, con color.</p>';
    } else {
      tonoHtml = '<p class="tl-grande">' + tonos.map(function (t) { return t.nom; }).join(' o ') + '</p>' + tonos.map(function (t) { return '<p>' + t.nom + ': ' + t.det + '.</p>'; }).join('');
    }
    var cls = state.amb === 'cambiar' ? 'tl-otro' : tonos[0].cls;
    var h = '<div class="tl-res" tabindex="-1" id="tl-res">' +
      '<h3>Tu luz para ' + est.nombre + '</h3><p class="tl-lema">Con ' + fmtM2(state.m2) + ' m², esto es lo que te recomendamos.</p>' +
      '<div class="tl-ficha"><h4>Qué tipo de luz</h4><p class="tl-grande">' + esc(est.tipo) + '</p></div>' +
      '<div class="tl-ficha"><h4>Cuánta luz (lúmenes)</h4><p class="tl-grande">Unos ' + fmt(r.necesarios) + ' lúmenes en total</p>' +
      '<p>' + fmtM2(state.m2) + ' m² × ' + est.lux + ' lux = ' + fmt(r.necesarios) + ' lm. Reúnelos con una o varias lámparas.</p>' +
      '<p class="pequeno" style="font-size:.82rem;color:#55645e">Los lux son la luz que llega a cada metro cuadrado; los lúmenes, la que da la lámpara (viene en la ficha). Cálculo sencillo y orientativo.</p></div>' +
      '<div class="tl-ficha ' + cls + '"><h4>Tono de la luz</h4>' + tonoHtml + '</div>' +
      '<div class="tl-ficha"><h4>Un consejo</h4><p>' + esc(est.extra) + '</p><p>' + esc(VENTANA[state.ven]) + '</p></div>' +
      '<h4 class="tl-prods-t">De esta página, te pueden encajar</h4><div class="tl-prods">' + r.prods.map(tarjetaProducto).join('') + '</div>' +
      '<p class="tl-nota">Enlaces de afiliado de Amazon: si compras desde ellos, no te cuesta más. Precio y disponibilidad, en la ficha de Amazon.</p>' +
      '<details class="tl-det"><summary>¿De dónde salen las cifras?</summary><ul>' +
      '<li>Nivel de luz de referencia para ' + est.nombre + ': ' + esc(est.nivel) + '. En una vivienda no hay un mínimo legal de lux por habitación: son valores de lugares de trabajo y zonas de paso, usados como orientación.</li>' +
      '<li>Fuentes: Real Decreto 486/1997, anexo IV (BOE) · Código Técnico de la Edificación, DB SUA 4 · INSST (2024) e IDAE (2005) para los tonos en kelvin. Enlaces al final de la página.</li>' +
      '<li>Lúmenes = lux × m². No cuenta el color de las paredes ni la altura del techo. La ventana no cambia los lúmenes (no hay una cifra oficial fiable): solo ajusta el consejo.</li>' +
      '<li>Los productos salen de las fichas de Amazon.es de esta página. Damos prioridad a los de mejor clase energética que encajan con tu ambiente. Lo que la ficha no dice figura como «sin dato».</li></ul></details>' +
      '<p class="tl-firma">El equipo de Casa y Comparativa</p>' +
      '<div class="tl-fila"><button type="button" class="tl-boton tl-sec" data-repetir>Repetir el test</button></div></div>';
    app.innerHTML = h;
    app.scrollIntoView({ block: 'start', behavior: 'smooth' });
    var res = $('#tl-res', app); if (res) res.focus({ preventScroll: true });
    ev('resultado-' + state.est);
  }

  function empezar() {
    state = {}; app.hidden = false; $('.tl-intro').hidden = true;
    ev('inicio'); pintarPaso(0);
  }

  function init() {
    root = document.getElementById('test-luz'); if (!root) return;
    app = document.getElementById('tl-app');
    var btn = document.getElementById('tl-empezar');
    btn.addEventListener('click', empezar);
    app.addEventListener('change', function (e) {
      var t = e.target; if (t.type !== 'radio') return;
      if (t.name === 'tam') { var inp = $('#tl-m2', app); inp.value = t.value; state.m2 = parseFloat(t.value); $('#tl-err', app).textContent = ''; return; }
      state[t.name] = t.value;
      setTimeout(avanzar, 180);
    });
    app.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button,a') : null; if (!b) return;
      if (b.hasAttribute('data-atras')) pintarPaso(paso - 1);
      else if (b.hasAttribute('data-sig')) { if (validarM2()) avanzar(); }
      else if (b.hasAttribute('data-repetir')) { state = {}; pintarPaso(0); }
      else if (b.getAttribute('data-asin')) ev('amazon-' + b.getAttribute('data-asin'));
    });
    app.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.id === 'tl-m2') { e.preventDefault(); if (validarM2()) avanzar(); }
    });
    if (location.hash === '#test-luz' || location.hash === '#test') empezar();
    document.addEventListener('click', function (e) { var a = e.target.closest ? e.target.closest('a[href="#test-luz"], a[href="#test"]') : null; if (a && app.hidden) { empezar(); } });
    window.addEventListener('hashchange', function () { if ((location.hash === '#test-luz' || location.hash === '#test') && app.hidden) empezar(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
