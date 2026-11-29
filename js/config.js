/* =====================================================================
   CONFIGURACIÓN: aquí editas el contenido de la web
   - Añadir un proyecto o un juego: copia un bloque { ... } dentro de "proyectos" o "juegos".
   - Añadir una red social: copia una línea dentro de "redes".
   - "tipo" de un enlace de proyecto: "main" (relleno lila), "apk" (borde rosado) o "" (normal).
   ===================================================================== */
const CONFIG = {
  proyectos: [
    {
      nombre: 'n0gym',
      etiqueta: 'v2.0',
      descripcion: 'Mi app de seguimiento de gimnasio: entrenos, rutinas y progreso en un solo lugar. Disponible en la web y como APK para Android.',
      enlaces: [
        { texto: 'Versión Web',            detalle: 'n0gym.n0shell.es',         url: 'https://n0gym.n0shell.es/',                          tipo: 'main' },
        { texto: 'Repo de Git',            detalle: 'github.com/n0shell/n0gym', url: 'https://github.com/n0shell/n0gym',                   tipo: '' },
        { texto: 'Release del APK (v2.0)', detalle: 'descarga para Android',    url: 'https://github.com/n0shell/n0gym/releases/tag/2.0',  tipo: 'apk' }
      ]
    }
    /* , { nombre: 'Otro proyecto', etiqueta: 'etiqueta', descripcion: '...', enlaces: [ { texto: 'Web', detalle: 'ejemplo.com', url: 'https://ejemplo.com', tipo: 'main' } ] } */
  ],

  /* Juegos: mismo formato que los proyectos */
  juegos: [
    {
      nombre: 'n0ker',
      etiqueta: 'v1.0',
      descripcion: 'Póker Texas Hold\'em multijugador en tiempo real: crea una sala privada, comparte el código y juega con tus amigos desde el ordenador o el móvil. Sin registro.',
      enlaces: [
        { texto: 'Jugar', detalle: 'n0ker.n0shell.es', url: 'https://n0ker.n0shell.es/', tipo: 'main' }
      ]
    }
  ],

  redes: [
    { nombre: 'GitHub',    texto: 'github.com/n0shell',  url: 'https://github.com/n0shell' },
    { nombre: 'Twitch',    texto: 'twitch.tv/n0shell',   url: 'https://www.twitch.tv/n0shell' },
    { nombre: 'YouTube',   texto: '@n0shell-ptp',        url: 'https://www.youtube.com/@n0shell-ptp' },
    { nombre: 'Instagram', texto: 'n0.shell.',           url: 'https://www.instagram.com/n0.shell/' }   /* comprueba que esta URL es la de tu perfil */
  ],

  contacto: {
    correo:  'contacto@n0shell.es',
    discord: 'https://discord.gg/CdgQqEEUz7'     /* deja '' para ocultar el botón */
  }
};
