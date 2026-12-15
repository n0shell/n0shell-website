/* n0shell | genera proyectos, redes y contacto a partir de CONFIG (js/config.js) */
/* ---------- Render (no hace falta tocar nada de aquí para abajo) ---------- */
(() => {
  /* Crea un elemento: h(etiqueta, clases, atributos, hijos) */
  const h = (tag, cls = '', attrs = {}, kids = []) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    kids.forEach(k => k && e.append(k));
    return e;
  };
  /* Enlaces http(s) se abren en pestaña nueva */
  const ext = url => /^https?:/.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  /* Tarjeta de proyecto o juego */
  const card = p =>
    h('article', 'panel card project', {}, [
      h('div', '', {}, [h('span', 'tag', {}, [p.etiqueta || '']), h('h3', '', {}, [p.nombre]), h('p', '', {}, [p.descripcion || '']),
        p.detalles ? h('ul', 'detalles', {}, p.detalles.map(d => h('li', '', {}, [d]))) : null]),
      h('nav', 'links', { 'aria-label': 'Enlaces de ' + p.nombre }, p.enlaces.map(l =>
        h('a', ('link ' + (l.tipo || '')).trim(), { href: l.url, ...ext(l.url) },
          [h('span', '', {}, [l.texto, l.detalle ? ' ' : null, l.detalle ? h('small', '', {}, [l.detalle]) : null])])))
    ]);
  (CONFIG.proyectos || []).forEach(p => document.getElementById('lista-proyectos').append(card(p)));
  (CONFIG.juegos || []).forEach(p => document.getElementById('lista-juegos').append(card(p)));

  const $redes = document.getElementById('lista-redes');
  CONFIG.redes.forEach(r => $redes.append(
    h('a', 'panel card net', { href: r.url, ...ext(r.url) }, [h('span', 'tag', {}, [r.nombre]), ' ', h('strong', '', {}, [r.texto])])));

  if (CONFIG.avisoLegal) document.getElementById('pie').prepend(h('a', '', { href: CONFIG.avisoLegal }, ['Aviso legal']));

  const $cont = document.getElementById('contacto-acciones'), c = CONFIG.contacto;
  if (c.correo)  $cont.append(h('a', 'btn', { href: 'mailto:' + c.correo }, [c.correo]));
  if (c.discord) $cont.append(h('a', 'btn alt', { href: c.discord, ...ext(c.discord) }, ['Únete al Discord']));
})();
