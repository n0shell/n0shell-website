/* n0shell | portada ./n0shell: escritura, destello y transición hacia la web */
(() => {
  'use strict';

  /* ========== Configuración ========== */
  const TEXT        = './n0shell';
  const TOTAL_MS    = 2200;   // duración del splash antes de iniciar la salida
  const START_DELAY = 250;    // pausa antes de empezar a escribir
  const EXIT_MS     = 900;    // duración de la transición de salida
  const reduced     = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $splash = document.getElementById('splash');
  const $live   = document.getElementById('live');
  const $site   = document.getElementById('site');

  let skipped = false, leaving = false, wake = null;

  /* sleep() que se interrumpe al pulsar Saltar */
  const sleep = ms => new Promise(res => {
    const t = setTimeout(res, ms);
    wake = () => { clearTimeout(t); res(); };
  });

  /* Salida: revela la web y retira el splash del DOM */
  function leave() {
    if (leaving) return;
    leaving = true;
    $splash.classList.add('is-leaving');
    document.querySelectorAll('[inert]').forEach(el => el.removeAttribute('inert'));
    document.body.classList.add('is-ready');
    setTimeout(() => {
      $splash.remove();
      document.body.classList.remove('is-splashing');
      $site.focus({ preventScroll: true });
    }, EXIT_MS);
  }


  /* Espera a la fuente (máx. 600 ms) para que no haya saltos al escribir */
  const fontReady = () => Promise.race([
    document.fonts && document.fonts.load('700 1em "JetBrains Mono"').catch(() => {}),
    new Promise(r => setTimeout(r, 600))
  ]);

  async function run() {
    await fontReady();
    if (skipped) return;
    const t0 = performance.now();

    /* Cursor bloque (se mantiene siempre al final del texto) */
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    $live.appendChild(cursor);

    if (reduced) {
      /* Sin animación de escritura: texto completo y salida con fundido */
      $live.insertBefore(document.createTextNode(TEXT), cursor);
      $live.querySelectorAll('.ch').forEach(c => c.style.opacity = 1);
      cursor.classList.add('is-blinking');
      await sleep(1400);
      if (!skipped) leave();
      return;
    }

    await sleep(START_DELAY);

    /* Efecto de escritura: cada carácter entra con fade + leve desplazamiento */
    for (const char of TEXT) {
      if (skipped) return;
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = char;
      $live.insertBefore(span, cursor);
      /* ritmo con ligeras pausas tras "." y "/" para dar sensación de comando */
      await sleep(char === '.' ? 110 : char === '/' ? 150 : 55 + Math.random() * 35);
    }
    if (skipped) return;

    /* Texto completo: destello + cursor con parpadeo suave */
    $splash.classList.add('is-done');
    cursor.classList.add('is-blinking');

    /* Espera hasta cumplir los ~2.2 s totales y sale */
    await sleep(Math.max(0, TOTAL_MS - (performance.now() - t0)));
    if (!skipped) leave();
  }

  run();
})();
