/* =====================================================================
   CONFIGURACIÓN: aquí editas el contenido de la web
   - Añadir un proyecto o un juego: copia un bloque { ... } dentro de "proyectos" o "juegos".
   - "detalles" (opcional): lista de características que sale bajo la descripción.
   - Añadir una red social: copia una línea dentro de "redes".
   - "tipo" de un enlace de proyecto: "main" (relleno lila), "apk" (borde rosado) o "" (normal).
   ===================================================================== */
const CONFIG = {
  proyectos: [
    {
      nombre: 'n0gym',
      etiqueta: 'v3.1',
      descripcion: 'Mi app para registrar entrenamientos, organizar rutinas y ver tu progreso. Funciona sin conexión y sin cuenta, en la web, en iPhone como web instalable y en Android como APK.',
      detalles: [
        'Rutinas personalizadas que puedes compartir con un archivo o un enlace.',
        'Historial con gráficas de peso máximo, 1RM estimado, volumen y repeticiones.',
        'Temporizador de descanso y calculadora de discos para la barra.',
        'Registro de peso corporal y medidas, en kilos o libras.',
        'Copia de seguridad en un solo archivo. Tus datos se guardan en tu dispositivo.'
      ],
      enlaces: [
        { texto: 'Versión Web',            detalle: 'n0gym.n0shell.es',         url: 'https://n0gym.n0shell.es/',                          tipo: 'main' },
        { texto: 'Repo de Git',            detalle: 'github.com/n0shell/n0gym', url: 'https://github.com/n0shell/n0gym',                   tipo: '' },
        { texto: 'Descargar APK (v3.1)', detalle: 'descarga para Android',    url: 'https://github.com/n0shell/n0gym/releases/tag/3.1',  tipo: 'apk' }
      ]
    }
    /* , { nombre: 'Otro proyecto', etiqueta: 'etiqueta', descripcion: '...', enlaces: [ { texto: 'Web', detalle: 'ejemplo.com', url: 'https://ejemplo.com', tipo: 'main' } ] } */
  ],

  /* Juegos: mismo formato que los proyectos */
  juegos: [
    {
      nombre: 'n0deck',
      etiqueta: 'Póker y blackjack',
      descripcion: 'Póker Texas Hold\'em y blackjack en tiempo real: crea una sala privada, comparte el código y juega con tus amigos desde el ordenador o el móvil. Antes se llamaba n0ker.',
      detalles: [
        'Póker de 2 a 9 jugadores, con ciegas que suben y bots de tres niveles.',
        'Blackjack en solitario o en mesas de hasta 7 jugadores.',
        'Guías de reglas, probabilidades y estrategia para empezar desde cero.',
        'Gratis y sin registro. Fichas ficticias: no se juega con dinero real ni hay premios.'
      ],
      enlaces: [
        { texto: 'Jugar', detalle: 'n0deck.n0shell.es', url: 'https://n0deck.n0shell.es/', tipo: 'main' },
        { texto: 'Guías de juego', detalle: 'reglas y estrategia', url: 'https://n0deck.n0shell.es/guia', tipo: '' }
      ]
    }
  ],

  redes: [
    { nombre: 'GitHub',    texto: 'github.com/n0shell',  url: 'https://github.com/n0shell' },
    { nombre: 'Twitch',    texto: 'twitch.tv/n0shell',   url: 'https://www.twitch.tv/n0shell' },
    { nombre: 'YouTube',   texto: '@n0shell-ptp',        url: 'https://www.youtube.com/@n0shell-ptp' },
    { nombre: 'Instagram', texto: 'n0.shell.',           url: 'https://www.instagram.com/n0.shell/' }   /* comprueba que esta URL es la de tu perfil */
  ],

  /* Enlace al aviso legal en el pie. Deja '' para ocultarlo hasta que la página tenga tus datos. */
  avisoLegal: '',   // 'https://n0deck.n0shell.es/aviso-legal'

  contacto: {
    correo:  'contacto@n0shell.es',
    discord: 'https://discord.gg/CdgQqEEUz7'     /* deja '' para ocultar el botón */
  }
};
