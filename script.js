/**
 * ============================================================================
 * CALENDARIO DE ADVIENTO PARA MICHELLA (DICIEMBRE 2026)
 * Creado por Piero para su enamorada Michella ("Dulzura")
 * JavaScript Vanilla moderno (ES6+) — Listo para GitHub Pages
 * ============================================================================
 */

// ============================================================================
// 1. CONFIGURACIÓN INTERNA
// Con `false`, el calendario evalúa la fecha real de diciembre de 2026.
// ============================================================================
const MODO_PRUEBA = false;
// Cambia a `false` antes de enviárselo a Michella para desactivar el reinicio al hacer doble clic en "Dulzura".
const PERMITIR_RESET_DULZURA = false;

const ANIO_OBJETIVO = 2026;
const MES_DICIEMBRE = 11; // 0 = enero ... 11 = diciembre

// Claves de persistencia en localStorage
const STORAGE_ABIERTOS = 'adviento_michella_abiertos';
const STORAGE_ESTADO = 'adviento_michella_estado';
const STORAGE_MUSICA = 'adviento_michella_musica';

// Estado global en memoria
const appState = {
  modoPruebaActivo: MODO_PRUEBA,
  sonidoActivo: true,
  abiertos: [],
  datos: {
    cupones: {},
    trivia: null,
    ruleta: null,
    raspa: false,
    sopa: [],
    metas2027: [false, false, false, false, false],
  },
  diaActualModal: null,
};

// ============================================================================
// 2. DATOS DE LOS 25 DÍAS
// ============================================================================
const DIAS_ADVIENTO = [
  { dia: 1, titulo: 'El inicio de la cuenta regresiva', tituloTarjeta: 'Antes de empezar, lee esto...', subtitulo: 'Carta de bienvenida', categoria: 'Carta' },
  { dia: 2, titulo: 'Nuestra banda sonora', tituloTarjeta: 'Sube el volumen', subtitulo: 'Dos canciones para ti', categoria: 'Música' },
  { dia: 3, titulo: 'Vale por un deseo', tituloTarjeta: 'Hoy mando yo... ¿o tú?', subtitulo: 'Cupón oficial', categoria: 'Vale' },
  { dia: 4, titulo: '3 cosas que admiro de ti', tituloTarjeta: 'Lo que casi nunca te digo', subtitulo: 'Tarjetas desplegables', categoria: 'Detalles' },
  { dia: 5, titulo: '¿Cuánto nos conocemos?', tituloTarjeta: '¿Te atreves a ponerte a prueba?', subtitulo: 'Trivia interactiva', categoria: 'Minijuego' },
  { dia: 6, titulo: 'Noche de cine a distancia', tituloTarjeta: 'Prepara la cancha y el control', subtitulo: 'Tú eliges la película', categoria: 'Vale' },
  { dia: 7, titulo: 'Cápsula del tiempo', tituloTarjeta: 'Un momento congelado', subtitulo: 'Un recuerdo guardado', categoria: 'Recuerdo' },
  { dia: 8, titulo: 'Botón de emergencia', tituloTarjeta: 'Solo para emergencias', subtitulo: 'Para días pesados', categoria: 'Ánimo' },
  { dia: 9, titulo: 'Un detalle para tu pantalla', tituloTarjeta: 'Algo que verás todo el día', subtitulo: 'Fondo descargable', categoria: 'Regalo' },
  { dia: 10, titulo: 'Nota de voz secreta', tituloTarjeta: 'Ponte los audífonos', subtitulo: 'Mensaje de audio', categoria: 'Audio' },
  { dia: 11, titulo: '5 razones por las que me encantas', tituloTarjeta: '5 secretos bajo llave', subtitulo: 'Cartas giratorias', categoria: 'Detalles' },
  { dia: 12, titulo: 'A mitad de camino', tituloTarjeta: 'Ya no hay vuelta atrás', subtitulo: 'Carta de medio diciembre', categoria: 'Carta' },
  { dia: 13, titulo: 'Tarde de videojuegos juntos', tituloTarjeta: '¿Lista para la revancha?', subtitulo: 'Revancha en Overcooked', categoria: 'Vale' },
  { dia: 14, titulo: 'Ruleta de nuestra próxima cita', tituloTarjeta: 'Deja que la suerte decida', subtitulo: 'Gira y decide el destino', categoria: 'Minijuego' },
  { dia: 15, titulo: 'Comodín de la razón', tituloTarjeta: 'Tu arma secreta', subtitulo: 'Vale invencible', categoria: 'Vale' },
  { dia: 16, titulo: 'Si fueras...', tituloTarjeta: 'Si el mundo fuera tuyo', subtitulo: 'Pequeñas metáforas', categoria: 'Poema' },
  { dia: 17, titulo: 'Raspa y gana virtual', tituloTarjeta: 'Frota aquí para descubrirlo', subtitulo: 'Descubre el mensaje', categoria: 'Minijuego' },
  { dia: 18, titulo: 'Lo que aprendí contigo este año', tituloTarjeta: 'Lo que cambiaste en mí', subtitulo: 'Reflexión 2026', categoria: 'Carta' },
  { dia: 19, titulo: 'Recuerdo en movimiento', tituloTarjeta: 'Dale play a esto', subtitulo: 'Video con dedicatoria', categoria: 'Video' },
  { dia: 20, titulo: 'Cita sorpresa organizada', tituloTarjeta: 'No hagas planes esta noche', subtitulo: 'Invitación formal', categoria: 'Invitación' },
  { dia: 21, titulo: 'Sopa de letras de nosotros', tituloTarjeta: 'Encuentra lo nuestro', subtitulo: 'Encuentra 8 palabras', categoria: 'Minijuego' },
  { dia: 22, titulo: 'Nuestro 2027', tituloTarjeta: 'Lo que nos espera', subtitulo: 'Lista de deseos juntos', categoria: 'Metas' },
  { dia: 23, titulo: 'El detrás de cámaras', tituloTarjeta: 'Confesión de última hora', subtitulo: 'Cómo armé todo esto', categoria: 'Nota' },
  { dia: 24, titulo: 'Víspera de Navidad', tituloTarjeta: 'Antes de las doce...', subtitulo: 'Carta de Nochebuena', categoria: 'Carta' },
  { dia: 25, titulo: '¡Feliz Navidad, Dulzura!', tituloTarjeta: 'El gran final, Dulzura', subtitulo: 'Gran cierre y postal', categoria: 'Navidad' },
];

const PREGUNTAS_TRIVIA = [
  {
    pregunta: '1. ¿Cuál fue el primer lugar a donde salimos?',
    opciones: ['Al cine', 'A una heladería', 'A un parque', 'A una cafetería'],
    correcta: 1,
    feedbackOk: '¡Exacto, Dulzura! Esa heladería quedó guardada como uno de mis recuerdos favoritos.',
    feedbackMal: 'Casi... ¡Fue a una heladería! Pero igual nos debemos todas las demás salidas.',
  },
  {
    pregunta: '2. ¿En qué mes y dónde nos conocimos?',
    opciones: [
      'En mayo en el colegio',
      'En julio en una academia',
      'En junio en el Británico',
      'En agosto en un parque',
    ],
    correcta: 2,
    feedbackOk: '¡Sí! Junio en el Británico: y pensar que no quería ir ese mes...',
    feedbackMal: '¡Fue en junio en el Británico! Prometo no acusarte de mala memoria.',
  },
  {
    pregunta: '3. ¿Cuál es el apodo que más usamos día a día?',
    opciones: ['Princesa', 'Dulzura', 'Cariño', 'Mi vida'],
    correcta: 1,
    feedbackOk: '¡Obvio! "Dulzura" ya es prácticamente nuestra marca registrada.',
    feedbackMal: 'Te traicionó el dedo, porque sabemos de sobra que es "Dulzura".',
  },
  {
    pregunta: '4. ¿Cuál es el juego en el que más nos divertimos y peleamos?',
    opciones: ['Minecraft', 'FIFA', 'Overcooked', 'Mario Kart'],
    correcta: 2,
    feedbackOk: '¡Overcooked! Donde el arroz se quema, los platos vuelan y terminamos riéndonos igual. Claro...solo tu cuando me lanzas al vacio jeje',
    feedbackMal: '¡Era Overcooked! Ninguna cocina virtual ha sobrevivido intacta a nosotros.',
  },
  {
    pregunta: '5. ¿Qué es lo que más amo de ti?',
    opciones: ['Tu sonrisa', 'Tu forma de hablar', 'Tus abrazos', 'Absolutamente todo'],
    correcta: 3,
    siempreTierna: true,
    feedbackOk: '¡Acertaste al 100%! Porque no podría elegir solo una cosa cuando amo absolutamente todo de ti.',
    feedbackEspecial:
      'Aunque me encanta eso que elegiste, la respuesta verdadera es "Absolutamente todo": tu sonrisa, tu forma de hablar, tus abrazos y cada detallito que te hace ser tú.',
  },
];

const OPCIONES_RULETA = [
  'Salir al cine juntos',
  'Pasear por un parque a solas',
  'Una noche de películas',
  'Noche de videojuegos',
  'Visitar bibliotecas juntos',
  'Enseñarte a jugar fútbol',
];

const MENSAJES_ABRAZO = [
  'Respira hondo, Dulzura. No tienes que poder con todo hoy; estoy muy orgulloso de ti incluso en los días en que solo logras descansar.',
  'Si el día estuvo pesado, deja el peso un ratito aquí conmigo. Mañana será más amable, y hoy ya hiciste suficiente.',
  'Solo quería recordarte que eres increíblemente valiente, inteligente y dulce. Ningún mal día puede cambiar eso.',
  'Aquí va un abrazo largo, sin apuro y sin soltar primero. Ojalá te llegue calientito hasta donde estés.',
  'Aunque estemos a distancia en este momento, estoy de tu lado al 100 %. Escríbeme cuando quieras, aunque sea para no decir nada.',
  'Me encanta cómo siempre encuentras la manera de salir adelante. Tómate un vasito de agua, suelta los hombros y date un respiro.',
  'Recuerda que para mí ya ganaste el día solo por existir y ser tú. Estoy contigo en las buenas y sobre todo en las pesadas.',
  'Si hoy te faltaron motivos para sonreír, piensa en nuestra próxima salida por helado y en lo bien que la pasamos juntos.',
  'No te exijas de más, Michella. Mereces la misma paciencia y cariño que tú siempre le regalas a los demás.',
  'Un recordatorio urgente de Piero: eres mi persona favorita y nada en este día gris puede opacar lo bonita que es tu luz.',
];

const METAS_2027 = [
  'Salir cada fin de semana posible.',
  'Haber formalizado y hacer las cosas bien.',
  'Regalarte mi polera de promoción.',
  'Salir a bailar juntos.',
  'Llevarte flores cada 2 semanas.',
];

// ============================================================================
// 3. PERSISTENCIA EN LOCALSTORAGE
// ============================================================================
function cargarPersistencia() {
  try {
    const rawAbiertos = localStorage.getItem(STORAGE_ABIERTOS);
    if (rawAbiertos) {
      const parsed = JSON.parse(rawAbiertos);
      if (Array.isArray(parsed)) {
        appState.abiertos = parsed.filter((n) => Number.isInteger(n) && n >= 1 && n <= 25);
      }
    }

    const rawEstado = localStorage.getItem(STORAGE_ESTADO);
    if (rawEstado) {
      const parsedEstado = JSON.parse(rawEstado);
      if (parsedEstado && typeof parsedEstado === 'object') {
        appState.datos = {
          ...appState.datos,
          ...parsedEstado,
          cupones: parsedEstado.cupones || {},
          sopa: Array.isArray(parsedEstado.sopa) ? parsedEstado.sopa : [],
          metas2027:
            Array.isArray(parsedEstado.metas2027) && parsedEstado.metas2027.length === METAS_2027.length
              ? parsedEstado.metas2027
              : [false, false, false, false, false],
        };
      }
    }
  } catch (err) {
    console.warn('No se pudo leer localStorage:', err);
  }
}

function guardarAbiertos() {
  try {
    localStorage.setItem(STORAGE_ABIERTOS, JSON.stringify(appState.abiertos));
  } catch (err) {
    console.warn('No se pudo guardar adviento_michella_abiertos:', err);
  }
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_ESTADO, JSON.stringify(appState.datos));
  } catch (err) {
    console.warn('No se pudo guardar adviento_michella_estado:', err);
  }
}

function marcarDiaAbierto(dia) {
  if (!appState.abiertos.includes(dia)) {
    appState.abiertos.push(dia);
    appState.abiertos.sort((a, b) => a - b);
    guardarAbiertos();
  }
}

// ============================================================================
// 4. LÓGICA DE FECHAS REALES (DICIEMBRE 2026)
// ============================================================================
function obtenerEstadoFecha(ahora = new Date()) {
  const anio = ahora.getFullYear();
  const mes = ahora.getMonth(); // 11 = diciembre
  const dia = ahora.getDate();

  const esAntesDeDiciembre2026 =
    anio < ANIO_OBJETIVO || (anio === ANIO_OBJETIVO && mes < MES_DICIEMBRE);
  const esDiciembre2026 = anio === ANIO_OBJETIVO && mes === MES_DICIEMBRE;
  const esDespuesDeDiciembre2026 = anio > ANIO_OBJETIVO;

  return {
    ahora,
    anio,
    mes,
    dia,
    esAntesDeDiciembre2026,
    esDiciembre2026,
    esDespuesDeDiciembre2026,
  };
}

function estaDiaDesbloqueado(numeroDia, ahora = new Date()) {
  if (appState.modoPruebaActivo) return true;

  const info = obtenerEstadoFecha(ahora);
  if (info.esAntesDeDiciembre2026) return false;
  if (info.esDespuesDeDiciembre2026) return true;
  if (info.esDiciembre2026) return info.dia >= numeroDia;
  return false;
}

function obtenerDiaRecomendadoHoy(ahora = new Date()) {
  if (appState.modoPruebaActivo) {
    // Primer día aún no abierto o el día 1
    for (let i = 1; i <= 25; i++) {
      if (!appState.abiertos.includes(i)) return i;
    }
    return 25;
  }

  const info = obtenerEstadoFecha(ahora);
  if (info.esAntesDeDiciembre2026) return null;
  if (info.esDespuesDeDiciembre2026) return 25;
  return Math.min(info.dia, 25);
}

// ============================================================================
// 5. AUDIO SINTETIZADO SUAVE (WEB AUDIO API)
// ============================================================================
let audioCtx = null;

function tocarCampanita(tipo = 'abrir') {
  if (!appState.sonidoActivo) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const notas =
      tipo === 'celebrar'
        ? [523.25, 659.25, 783.99, 1046.5]
        : tipo === 'bloqueado'
        ? [260, 220]
        : [587.33, 880];

    notas.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = tipo === 'bloqueado' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(tipo === 'bloqueado' ? 0.04 : 0.055, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.34);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.38);
    });
  } catch {
    // Silencioso si el navegador bloquea Web Audio
  }
}

// ============================================================================
// 6. FALLBACKS SVG ELEGANTES PARA IMÁGENES LOCALES
// ============================================================================
function crearSvgFallback(tipo, textoAlt) {
  const wrap = document.createElement('div');
  wrap.className = 'svg-fallback';

  let iconoSvg = '';
  if (tipo === 'tree') {
    iconoSvg = `
      <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 6L35 13L42 14L36.5 19L38 26L32 22.5L26 26L27.5 19L22 14L29 13L32 6Z" fill="#FFFFFF"/>
        <path d="M32 18L16 38H24L13 52H51L40 38H48L32 18Z" fill="#14B8A6" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="2"/>
        <rect x="28" y="52" width="8" height="7" rx="1.5" fill="#5EEAD4"/>
      </svg>`;
  } else if (tipo === 'gift') {
    iconoSvg = `
      <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="12" y="26" width="40" height="28" rx="4" fill="#14B8A6" fill-opacity="0.72" stroke="#FFFFFF" stroke-width="2"/>
        <rect x="9" y="18" width="46" height="10" rx="3" fill="#062033" stroke="#5EEAD4" stroke-width="2"/>
        <path d="M32 18V54" stroke="#FFFFFF" stroke-width="4"/>
        <path d="M32 18C26 10 17 11 20 18C23 18 28 18 32 18ZM32 18C38 10 47 11 44 18C41 18 36 18 32 18Z" stroke="#FFFFFF" stroke-width="2.5"/>
      </svg>`;
  } else {
    iconoSvg = `
      <svg width="64" height="64" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="32" fill="rgba(20,184,166,0.24)" stroke="#FFFFFF" stroke-width="1.5"/>
        <path d="M26 42C26 32 34 26 44 26C52 26 57 32 57 39C57 46 51 50 44 50H32C28 50 26 46 26 42Z" fill="#FFFFFF"/>
        <ellipse cx="30" cy="41" rx="5" ry="9" fill="#062033"/>
        <circle cx="49" cy="36" r="2.2" fill="#062033"/>
        <circle cx="57" cy="39" r="3.2" fill="#062033"/>
        <path d="M28 29C32 18 46 16 52 25" fill="#14B8A6"/>
        <circle cx="53" cy="24" r="4" fill="#FFFFFF"/>
        <path d="M32 50H48" stroke="#5EEAD4" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
  }

  wrap.innerHTML = `${iconoSvg}<span class="svg-fallback-caption">${textoAlt || 'Ilustración navideña'}</span>`;
  return wrap;
}

function vincularFallbacksImagen(raiz = document) {
  raiz.querySelectorAll('img[data-fallback]').forEach((img) => {
    const manejarError = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      const fallback = crearSvgFallback(img.dataset.fallback, img.alt);
      img.replaceWith(fallback);
    };

    img.addEventListener('error', manejarError, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      manejarError();
    }
  });
}

// ============================================================================
// 7. ANIMACIONES CANVAS: NIEVE SUAVE Y CONFETI DORADO
// ============================================================================
function iniciarNieve() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let copos = [];

  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cantidad = width < 640 ? 36 : 64;
    copos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.9,
      vy: Math.random() * 0.65 + 0.28,
      fase: Math.random() * Math.PI * 2,
      amplitud: Math.random() * 0.45 + 0.15,
      opacidad: Math.random() * 0.55 + 0.2,
    }));
  }

  redimensionar();
  window.addEventListener('resize', redimensionar, { passive: true });

  function dibujar() {
    ctx.clearRect(0, 0, width, height);
    for (const c of copos) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${c.opacidad})`;
      ctx.fill();

      if (!reduceMotion) {
        c.y += c.vy;
        c.fase += 0.012;
        c.x += Math.sin(c.fase) * c.amplitud;

        if (c.y > height + 8) {
          c.y = -8;
          c.x = Math.random() * width;
        }
        if (c.x > width + 8) c.x = -8;
        if (c.x < -8) c.x = width + 8;
      }
    }

    if (!reduceMotion) {
      requestAnimationFrame(dibujar);
    }
  }

  dibujar();
}

const confettiState = {
  particulas: [],
  activo: false,
};

function lanzarConfeti(cantidad = 70) {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colores = ['#5EEAD4', '#2DD4BF', '#14B8A6', '#FFFFFF', '#CCFBF1', '#0C4463'];
  for (let i = 0; i < cantidad; i++) {
    confettiState.particulas.push({
      x: width * (0.2 + Math.random() * 0.6),
      y: height * 0.25 + (Math.random() * 80 - 40),
      vx: (Math.random() - 0.5) * 9,
      vy: Math.random() * -7 - 2,
      gravedad: 0.16 + Math.random() * 0.08,
      tam: Math.random() * 6 + 4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colores[i % colores.length],
      vida: 1,
    });
  }

  if (confettiState.activo) return;
  confettiState.activo = true;

  function animarConfeti() {
    ctx.clearRect(0, 0, width, height);
    confettiState.particulas = confettiState.particulas.filter((p) => p.vida > 0.02 && p.y < height + 30);

    for (const p of confettiState.particulas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravedad;
      p.rot += p.vrot;
      p.vida -= 0.0085;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.vida);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam * 0.55);
      ctx.restore();
    }

    if (confettiState.particulas.length > 0) {
      requestAnimationFrame(animarConfeti);
    } else {
      ctx.clearRect(0, 0, width, height);
      confettiState.activo = false;
    }
  }

  requestAnimationFrame(animarConfeti);
}

// ============================================================================
// 8. TOAST AMIGABLE
// ============================================================================
let toastTimer = null;

function mostrarToast(mensaje) {
  const region = document.getElementById('toast-region');
  if (!region) return;

  region.innerHTML = '';
  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.textContent = mensaje;
  region.appendChild(toast);

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.remove();
  }, 3600);
}

// ============================================================================
// 9. RENDERIZADO DE LA GRILLA DE 25 CASILLAS Y CONTADOR REGRESIVO
// ============================================================================
const ICONOS_ESTADO = {
  candado: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  regalo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  abierto: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
};

function renderizarCalendario() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  const ahora = new Date();
  grid.innerHTML = '';

  DIAS_ADVIENTO.forEach((item) => {
    const desbloqueado = estaDiaDesbloqueado(item.dia, ahora);
    const abierto = appState.abiertos.includes(item.dia);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'day-card';
    card.dataset.dia = String(item.dia);

    if (!desbloqueado) {
      card.classList.add('is-locked');
    } else if (abierto) {
      card.classList.add('is-opened');
    } else {
      card.classList.add('is-available');
    }

    if (item.dia === 25) {
      card.classList.add('is-finale');
    }

    const icono = !desbloqueado
      ? ICONOS_ESTADO.candado
      : abierto
      ? ICONOS_ESTADO.abierto
      : ICONOS_ESTADO.regalo;

    const etiquetaEstado = !desbloqueado
      ? `Se abre el ${item.dia} de dic.`
      : abierto
      ? 'Abierta · Ver de nuevo'
      : 'Disponible · Abrir sorpresa';

    const tituloVisible = item.tituloTarjeta || item.titulo;

    card.setAttribute(
      'aria-label',
      `Día ${item.dia} de diciembre: ${tituloVisible}. ${etiquetaEstado}`
    );

    card.innerHTML = `
      <div class="day-card-top">
        <span class="day-number">${item.dia}</span>
        <span class="day-status-icon">${icono}</span>
      </div>
      <div class="day-card-bottom">
        <span class="day-label">${tituloVisible}</span>
        <span class="day-state-text">${etiquetaEstado}</span>
      </div>
    `;

    card.addEventListener('click', () => manejarClickCasilla(item.dia, card));
    grid.appendChild(card);
  });

  actualizarPanelEstado(ahora);
}

function obtenerObjetivoContador(ahora = new Date()) {
  const info = obtenerEstadoFecha(ahora);

  if (appState.modoPruebaActivo) {
    return null;
  }

  if (info.esAntesDeDiciembre2026) {
    return {
      objetivoMs: new Date(ANIO_OBJETIVO, MES_DICIEMBRE, 1, 0, 0, 0).getTime(),
      titulo: 'Falta poquito para abrir el Día 1, Dulzura',
      subtitulo:
        'La primera casilla se desbloquea automáticamente a la medianoche del 1 de diciembre de 2026.',
      ariaLabel: 'Tiempo restante para el 1 de diciembre de 2026',
    };
  }

  if (info.esDiciembre2026 && info.dia < 25) {
    const siguienteDia = info.dia + 1;
    const esVisperaNavidad = siguienteDia === 25;
    return {
      objetivoMs: new Date(ANIO_OBJETIVO, MES_DICIEMBRE, siguienteDia, 0, 0, 0).getTime(),
      titulo: esVisperaNavidad
        ? 'Cuenta regresiva para el Día 25 (¡Navidad!), Dulzura'
        : `Falta poquito para abrir el Día ${siguienteDia}, Dulzura`,
      subtitulo: esVisperaNavidad
        ? 'La gran sorpresa final se desbloquea automáticamente a la medianoche del 25 de diciembre.'
        : `La siguiente casilla se desbloquea automáticamente a la medianoche del ${siguienteDia} de diciembre.`,
      ariaLabel: `Tiempo restante para el ${siguienteDia} de diciembre de 2026`,
    };
  }

  return null;
}

function actualizarPanelEstado(ahora = new Date()) {
  const openedCountEl = document.getElementById('opened-count');
  const progressFillEl = document.getElementById('progress-bar-fill');
  const progressTrackEl = document.getElementById('progress-bar-track');
  const dateContextEl = document.getElementById('date-context-text');
  const countdownPanel = document.getElementById('countdown-panel');
  const countdownHeading = document.getElementById('countdown-heading');
  const countdownSubtext = document.getElementById('countdown-subtext');
  const countdownGrid = countdownPanel?.querySelector('.countdown-grid');

  const totalAbiertos = appState.abiertos.length;
  if (openedCountEl) openedCountEl.textContent = String(totalAbiertos);
  if (progressFillEl) progressFillEl.style.width = `${(totalAbiertos / 25) * 100}%`;
  if (progressTrackEl) progressTrackEl.setAttribute('aria-valuenow', String(totalAbiertos));

  const info = obtenerEstadoFecha(ahora);
  const objetivoContador = obtenerObjetivoContador(ahora);

  if (countdownPanel) {
    if (objetivoContador) {
      countdownPanel.hidden = false;
      if (countdownHeading) countdownHeading.textContent = objetivoContador.titulo;
      if (countdownSubtext) countdownSubtext.textContent = objetivoContador.subtitulo;
      if (countdownGrid) countdownGrid.setAttribute('aria-label', objetivoContador.ariaLabel);
    } else {
      countdownPanel.hidden = true;
    }
  }

  if (appState.modoPruebaActivo) {
    if (dateContextEl) {
      dateContextEl.textContent = 'Todas las 25 sorpresas de diciembre están disponibles.';
    }
    return;
  }

  if (info.esAntesDeDiciembre2026) {
    if (dateContextEl) {
      dateContextEl.textContent = 'Cuenta regresiva en marcha para el 1 de diciembre de 2026.';
    }
  } else if (info.esDiciembre2026) {
    const desbloqueadosHoy = Math.min(info.dia, 25);
    if (dateContextEl) {
      dateContextEl.textContent =
        info.dia < 25
          ? `Hoy es ${info.dia} de diciembre de 2026 · Tienes ${desbloqueadosHoy} ${
              desbloqueadosHoy === 1 ? 'casilla desbloqueada' : 'casillas desbloqueadas'
            }.`
          : '¡Navidad 2026 llegó! Todas las 25 sorpresas están abiertas para siempre.';
    }
  } else {
    if (dateContextEl) {
      dateContextEl.textContent = 'Diciembre 2026 completado · Todas las casillas permanecen abiertas para siempre.';
    }
  }
}

function iniciarContadorRegresivo() {
  const elDias = document.getElementById('cd-days');
  const elHoras = document.getElementById('cd-hours');
  const elMin = document.getElementById('cd-minutes');
  const elSeg = document.getElementById('cd-seconds');

  const obtenerClaveFecha = (fecha) =>
    `${fecha.getFullYear()}-${fecha.getMonth()}-${fecha.getDate()}`;
  let ultimaFechaRegistrada = obtenerClaveFecha(new Date());

  function tick() {
    const ahora = new Date();
    const claveActual = obtenerClaveFecha(ahora);

    if (claveActual !== ultimaFechaRegistrada) {
      ultimaFechaRegistrada = claveActual;
      renderizarCalendario();
    }

    const objetivo = obtenerObjetivoContador(ahora);
    if (!objetivo) {
      return;
    }

    const diff = Math.max(0, objetivo.objetivoMs - ahora.getTime());
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    if (elDias) elDias.textContent = String(dias).padStart(2, '0');
    if (elHoras) elHoras.textContent = String(horas).padStart(2, '0');
    if (elMin) elMin.textContent = String(minutos).padStart(2, '0');
    if (elSeg) elSeg.textContent = String(segundos).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

function manejarClickCasilla(dia, cardEl) {
  if (!estaDiaDesbloqueado(dia)) {
    tocarCampanita('bloqueado');
    if (cardEl) {
      cardEl.classList.remove('shake');
      // Reiniciar la animación CSS
      void cardEl.offsetWidth;
      cardEl.classList.add('shake');
    }
    mostrarToast(`¡Tranquila, Dulzura! Esta sorpresa se desbloquea el ${dia} de diciembre 🎄✨`);
    return;
  }

  abrirModalDia(dia);
}

// ============================================================================
// 10. MODAL DE SORPRESAS Y CONTENIDO DE LOS 25 DÍAS
// ============================================================================
let modalAbortController = null;

function abrirModalDia(dia) {
  const modal = document.getElementById('day-modal');
  const kicker = document.getElementById('modal-kicker');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');

  const meta = DIAS_ADVIENTO.find((d) => d.dia === dia);
  if (!modal || !meta || !body) return;

  if (modalAbortController) modalAbortController.abort();
  modalAbortController = new AbortController();

  const eraNueva = !appState.abiertos.includes(dia);
  marcarDiaAbierto(dia);
  appState.diaActualModal = dia;

  kicker.textContent = `Día ${dia} de diciembre · ${meta.categoria}`;
  title.textContent = meta.titulo;

  body.querySelectorAll('audio, video').forEach((media) => {
    try {
      media.pause();
    } catch {
      // ignore
    }
  });
  reanudarMusicaTrasMultimedia();
  body.innerHTML = '';

  // Navegación entre días ya desbloqueados
  prevBtn.disabled = dia <= 1 || !estaDiaDesbloqueado(dia - 1);
  nextBtn.disabled = dia >= 25 || !estaDiaDesbloqueado(dia + 1);

  modal.hidden = false;
  document.body.classList.add('modal-open');
  construirContenidoDia(dia, body);
  vincularFallbacksImagen(body);
  body.scrollTop = 0;

  tocarCampanita(dia === 25 ? 'celebrar' : 'abrir');
  if (dia === 25 || eraNueva) {
    lanzarConfeti(dia === 25 ? 110 : 42);
  }

  renderizarCalendario();
  document.getElementById('modal-close-btn')?.focus();
}

function cerrarModalDia() {
  const modal = document.getElementById('day-modal');
  if (!modal) return;
  if (modalAbortController) {
    modalAbortController.abort();
    modalAbortController = null;
  }
  // Pausar multimedia si se cierra el modal
  modal.querySelectorAll('audio, video').forEach((media) => {
    try {
      media.pause();
    } catch {
      // ignore
    }
  });
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  appState.diaActualModal = null;
  reanudarMusicaTrasMultimedia();
}

// Helper para crear cupones interactivos persistentes (Días 3, 6, 13, 15, 20)
function renderizarCupon({
  contenedor,
  clave,
  etiqueta,
  titulo,
  descripcion,
  textoBoton,
  textoCanjeado,
  conInputExtra = false,
  placeholderExtra = '',
  etiquetaExtra = '',
}) {
  const guardado = appState.datos.cupones[clave];

  const ticket = document.createElement('div');
  ticket.className = 'coupon-ticket';

  ticket.innerHTML = `
    <p class="coupon-eyebrow">${etiqueta}</p>
    <h3 class="coupon-heading">${titulo}</h3>
    <p class="coupon-desc">${descripcion}</p>
    ${
      conInputExtra && !guardado
        ? `<input type="text" class="text-input coupon-extra-input" placeholder="${placeholderExtra}" aria-label="${etiquetaExtra || placeholderExtra}" />`
        : ''
    }
    <button type="button" class="btn-accent coupon-action-btn" ${guardado ? 'disabled' : ''}>
      ${guardado ? textoCanjeado : textoBoton}
    </button>
    <div class="coupon-receipt" ${guardado ? '' : 'hidden'}></div>
  `;

  const btn = ticket.querySelector('.coupon-action-btn');
  const receipt = ticket.querySelector('.coupon-receipt');
  const inputExtra = ticket.querySelector('.coupon-extra-input');

  function mostrarComprobante(datosCanje) {
    receipt.hidden = false;
    receipt.innerHTML = `
      <div class="receipt-code">COMPROBANTE: ${datosCanje.codigo}</div>
      <p class="receipt-meta">
        Canjeado por Michella el <strong>${datosCanje.fecha}</strong>.
        ${datosCanje.extra ? `<br/>Elección especial: <strong>${escaparHtml(datosCanje.extra)}</strong>.` : ''}
        <br/>Tómale captura y mándaselo a Piero para hacerlo válido.
      </p>
    `;
  }

  if (guardado) {
    mostrarComprobante(guardado);
  }

  btn.addEventListener('click', () => {
    const extraValor = inputExtra ? inputExtra.value.trim() : '';
    const ahora = new Date();
    const fechaFormateada = ahora.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const sufijo = String(Math.floor(1000 + Math.random() * 9000));
    const codigo = `CUPON-${clave.toUpperCase()}-${sufijo}`;

    const registro = {
      canjeado: true,
      fecha: fechaFormateada,
      codigo,
      extra: extraValor,
    };

    appState.datos.cupones[clave] = registro;
    guardarEstado();

    btn.disabled = true;
    btn.textContent = textoCanjeado;
    if (inputExtra) inputExtra.remove();
    mostrarComprobante(registro);

    tocarCampanita('celebrar');
    lanzarConfeti(85);
    mostrarToast('¡Cupón canjeado! Tómale captura y envíaselo a Piero.');
  });

  contenedor.appendChild(ticket);
}

function escaparHtml(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

// ============================================================================
// 11. CONSTRUCTORES DE CADA UNO DE LOS 25 DÍAS
// ============================================================================
function construirContenidoDia(dia, contenedor) {
  switch (dia) {
    // ------------------------------------------------------------------------
    // DÍA 1: El inicio de la cuenta regresiva
    // ------------------------------------------------------------------------
    case 1: {
      contenedor.innerHTML = `
        <div class="letter-paper">
          <p class="letter-salutation">Hola, dulzura:</p>
          <p class="body-prose">
            ¡Por fin llegó diciembre! Para mi estas fechas siempre fueron
            especiales, se siente la magia en cada lugar y en cada corazón
            y yo estoy encantado de que este sea nuestro tercer diciembre
            juntos, así que quise prepararte algo muy especial que puedas
            atesorar y guardar para siempre, una pequeña muestra del gran
            amor que te guardo mi niña.
          </p>
          <p class="body-prose">
            Así nació este pequeño calendario de adviento hecho completamente
            para ti. Cada casilla guarda un pedacito de nosotros: cartas,
            nuestra música, vales para cobrarme cuando quieras jeje, recuerdos
            especiales y un par de minijuegos donde estoy seguro de que vas a
            sonreír y recordar todo el camino que llevamos hasta ahora, este
            solo es el primer día de los 25 que he preparado para ti, espero
            que te encante y lo revises cada día <3
          </p>
          <p class="body-prose">
            Solo hay tres reglas oficiales para que la magia funcione:
          </p>
          <div class="rules-list">
            <h3>Reglas oficiales del calendario</h3>
            <ul>
              <li>Prohibido hacer trampa adelantando la fecha del celular (te estoy vigilando mi niña).</li>
              <li>Cada casilla que abras queda desbloqueada para siempre, así que puedes volver a leerla cuando tengas ganas.</li>
              <li>Cuando ganes un cupón o una cita, tómale captura y mándamela para cumplirlo sin excusas.</li>
            </ul>
          </div>
          <p class="letter-signoff">Con mucho amor,<br/>Piero</p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 2: Nuestra banda sonora
    // ------------------------------------------------------------------------
    case 2: {
      contenedor.innerHTML = `
        <p class="body-prose">
          Hay canciones que uno escucha de casualidad y de pronto ya tienen
          nombre y apellido. Cada vez que suena alguna de estas dos, es
          imposible no pensar en ti, en nuestras conversaciones nocturnas y
          en las ganas que tengo de volver a verte, canciones que dicen más
          que palabras, expresan sentimiento puro, el más puro amor...
        </p>

        <div class="music-grid">
          <article class="song-card">
            <div class="song-head">
              <h3 class="song-title">Besos en Guerra</h3>
              <span class="song-artist">Morat</span>
            </div>
            <p class="song-lyric">
              “¿Quién te dijo esa mentira que eras fácil de olvidar?...” — Al
              momento de escucharlo me recuerda las tantas veces que el mundo
              trató de separarnos, pero siempre fuimos más fuertes que las
              adversidades porque yo ganaré la guerra para conquistarte...
            </p>
            <iframe
              class="spotify-embed"
              src="https://open.spotify.com/embed/track/1mlGScrDQqHqmhdIqE8MmA?utm_source=generator&theme=0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Reproductor Spotify: Besos en Guerra de Morat"
            ></iframe>
            <div class="song-link-row">
              <a
                href="https://open.spotify.com/track/1mlGScrDQqHqmhdIqE8MmA"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                Abrir en Spotify
              </a>
            </div>
          </article>

          <article class="song-card">
            <div class="song-head">
              <h3 class="song-title">Crayola</h3>
              <span class="song-artist">Danny Ocean</span>
            </div>
            <p class="song-lyric">
              "Tu me tienes viendo colores" Es cierto dulzura, llegaste
              a mi vida a darle el color mas bonito que existe, el 
              color del amor. Es increíble imaginas que las mejores
              historias aparecen cuando menos te lo esperas, dulzura,
              quiero que seas el arcoíris de mi mundo...
            </p>
            <iframe
              class="spotify-embed"
              src="https://open.spotify.com/embed/track/6cWhEExHUKZR3boz4yC2Mf?utm_source=generator&theme=0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Reproductor Spotify: Crayola de Danny Ocean"
            ></iframe>
            <div class="song-link-row">
              <a
                href="https://open.spotify.com/track/6cWhEExHUKZR3boz4yC2Mf"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                Abrir en Spotify
              </a>
            </div>
          </article>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 3: Vale por un deseo
    // ------------------------------------------------------------------------
    case 3: {
      renderizarCupon({
        contenedor,
        clave: 'dia3',
        etiqueta: 'CUPÓN ESPECIAL · DÍA 3',
        titulo: 'Vale por un deseo',
        descripcion:
          'Válido por un antojo, un favor especial, una salida improvisada o cualquier capricho bonito que se te ocurra, dulzura. Sin fecha de vencimiento.',
        textoBoton: 'Canjear cupón',
        textoCanjeado: 'Cupón canjeado',
        conInputExtra: true,
        placeholderExtra: 'Escribe tu deseo (opcional)',
        etiquetaExtra: 'Escribe tu deseo para Piero',
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 4: 3 cosas que admiro de ti
    // ------------------------------------------------------------------------
    case 4: {
      const cualidades = [
        {
          titulo: '1. Tu apoyo incondicional',
          texto:
            'No importa qué tan complicado esté mi día o cuántas vueltas dé mi cabeza, siempre tienes las palabras precisas para recordarme que sí puedo. Sentir que estás en mi equipo me da una paz y alegría enorme. Siempre fuiste y serás mi lugar seguro',
        },
        {
          titulo: '2. Tu dedicación y esfuerzo',
          texto:
            'Admiro lo dedicada e inteligente que eres, siempre dando mas del 100% para lograr tus metas. Me encanta saber que la niña que me tiene enamorado, es alguien que logrará todo lo que alguna vez se propuso en la vida, incluso en los días mas difíciles sales adelante. Eres maravillosa dulzura.',
        },
        {
          titulo: '3. Tu sentido del humor',
          texto:
            'Me encanta cómo podemos reirnos de cualquier cosa mientras hablamos, nos escribimos o simplemente jugamos juntos. En especial cuando nos lanzamos al vacio en Overcooked jsjs, me encanta saber que juntos no habrán días aburrido en casa y que siempre tendremos razones para reír juntos.',
        },
      ];

      contenedor.innerHTML = `
        <p class="body-prose">
          A veces doy por sentado que ya sabes cuánto te admiro, pero hoy
          quería dejártelo por escrito. Toca cada tarjeta para abrirla:
        </p>
        <div class="accordion-stack"></div>
      `;

      const stack = contenedor.querySelector('.accordion-stack');
      cualidades.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = idx === 0 ? 'accordion-item is-open' : 'accordion-item';
        el.innerHTML = `
          <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${item.titulo}</span>
            <svg class="accordion-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          <div class="accordion-content">
            <p class="body-prose">${item.texto}</p>
          </div>
        `;

        const trigger = el.querySelector('.accordion-trigger');
        trigger.addEventListener('click', () => {
          const abierto = el.classList.toggle('is-open');
          trigger.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        });
        stack.appendChild(el);
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 5: Minijuego — Trivia "¿Cuánto nos conocemos?"
    // ------------------------------------------------------------------------
    case 5: {
      construirTrivia(contenedor);
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 6: Noche de cine a distancia
    // ------------------------------------------------------------------------
    case 6: {
      renderizarCupon({
        contenedor,
        clave: 'dia6',
        etiqueta: 'VALE DE PELÍCULA · DÍA 6',
        titulo: 'Noche de cine a distancia',
        descripcion:
          'Esta noche mandas tú al 100 %: eliges la película (o maratón), coordinamos el “3, 2, 1, play” sincronizado y yo me encargo de comentar cada escena contigo sin quedarme dormido.',
        textoBoton: 'Canjear noche de cine',
        textoCanjeado: 'Noche de cine canjeada',
        conInputExtra: true,
        placeholderExtra: '¿Qué película quieres ver? (opcional)',
        etiquetaExtra: 'Nombre de la película que deseas ver',
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 7: Cápsula del tiempo (Multimedia)
    // ------------------------------------------------------------------------
    case 7: {
      contenedor.innerHTML = `
        <div class="media-frame">
          <img
            src="assets/foto-dia7.jpeg"
            alt="Nuestro recuerdo favorito"
            class="media-photo"
            referrerpolicy="no-referrer"
            data-fallback="header"
          />
        </div>
        <div class="letter-paper">
          <p class="letter-salutation">Lo que estaba pensando exactamente ese día</p>
          <p class="body-prose">
            La foto que nos tomamos el último día antes de Alemania, intercambiamos 
            regalos y abrazos, recuerdo haberme quedado mirándote un segundo en
            silencio pensando: <em>“Qué suerte tan grande tuve de haber coincidido
            con ella”</em>.
          </p>
          <p class="body-prose">
            Hay momentos que uno no sabe en el instante que se volverán
            recuerdos favoritos, pero ese día supe al toque que quería guardar
            tu sonrisa en mi memoria para siempre. Un simple paseo por el parque
            se volvió el recuerdo más preciado que tengo. Gracias por hacer que hasta
            lo más sencillo contigo se sienta inolvidable, dulzura.
          </p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 8: Botón de emergencia ("Ábrelo cuando tengas un día pesado")
    // ------------------------------------------------------------------------
    case 8: {
      let indiceAnterior = -1;
      contenedor.innerHTML = `
        <p class="body-prose">
          Guarda esta casilla en tu memoria para cualquier tarde complicada.
          Cada vez que necesites recargar energías, presiona el botón de abajo
          cuantas veces quieras:
        </p>
        <div class="hug-stage">
          <div class="hug-message-box">
            <p id="hug-text" class="hug-message-text">
              Cuando tengas un día pesado, toca el botón y recibe un abrazo virtual de Piero.
            </p>
          </div>
          <button type="button" id="hug-btn" class="btn-teal">
            Necesito un abrazo virtual
          </button>
        </div>
      `;

      const hugBtn = contenedor.querySelector('#hug-btn');
      const hugText = contenedor.querySelector('#hug-text');

      hugBtn.addEventListener('click', () => {
        let nuevoIdx = Math.floor(Math.random() * MENSAJES_ABRAZO.length);
        if (nuevoIdx === indiceAnterior) {
          nuevoIdx = (nuevoIdx + 1) % MENSAJES_ABRAZO.length;
        }
        indiceAnterior = nuevoIdx;
        hugText.textContent = MENSAJES_ABRAZO[nuevoIdx];
        tocarCampanita('abrir');
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 9: Un detalle para tu pantalla (Multimedia descargable)
    // ------------------------------------------------------------------------
    case 9: {
      contenedor.innerHTML = `
        <div class="wallpaper-showcase">
          <p class="body-prose" style="text-align: center; max-width: 52ch;">
            Preparé este fondo navideño de Snoopy en tonos turquesa y azul
            noche para que cada vez que prendas tu celular en diciembre te
            acuerdes de mí, Dulzura.
          </p>
          <div class="phone-mockup">
            <img
              src="assets/fondo-dia9.jpeg"
              alt="Fondo de pantalla navideño de Snoopy y auroras turquesa"
              referrerpolicy="no-referrer"
              data-fallback="tree"
            />
          </div>
          <a
            href="assets/fondo-dia9.jpeg"
            download="Fondo-Navidad-Michella-2026.jpeg"
            class="btn-accent"
          >
            Descargar fondo de pantalla
          </a>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 10: Nota de voz secreta (Multimedia)
    // ------------------------------------------------------------------------
    case 10: {
      contenedor.innerHTML = `
        <div class="letter-paper">
          <p class="letter-salutation">Ponte audífonos, Dulzura...</p>
          <p class="body-prose">
            Hoy no quise escribirlo todo, porque hay cosas que se sienten mejor
            escuchando mi voz. Prometo que intenté grabarlo sin reírme en el
            primer intento (y fallé como tres veces antes de lograr este).
          </p>
        </div>

        <div class="audio-card">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px;">
            <strong>Nota de voz secreta de Piero</strong>
            <button type="button" id="audio-play-toggle" class="btn-accent" style="min-height: 38px; padding: 6px 14px; font-size: 0.85rem;">
              Reproducir audio
            </button>
          </div>
          <audio id="dia10-audio" controls preload="metadata" class="styled-audio">
            <source src="./assets/audio-dia10.mp3" type="audio/mpeg" />
            Tu navegador no soporta la reproducción de audio HTML5.
          </audio>
          <p id="audio-status-note" class="media-note">
            Dale play cuando tengas un minutito tranquilo.
          </p>
        </div>
      `;

      const audioEl = contenedor.querySelector('#dia10-audio');
      const playToggle = contenedor.querySelector('#audio-play-toggle');
      const noteEl = contenedor.querySelector('#audio-status-note');

      const formatearTiempo = (seg) => {
        if (!Number.isFinite(seg)) return '';
        const m = Math.floor(seg / 60);
        const s = Math.floor(seg % 60);
        return `${m}:${String(s).padStart(2, '0')}`;
      };

      audioEl.addEventListener('loadedmetadata', () => {
        const duracion = formatearTiempo(audioEl.duration);
        if (duracion) {
          noteEl.textContent = `Nota de voz lista (${duracion}) · Dale play cuando quieras.`;
        }
      });

      audioEl.addEventListener('play', () => {
        pausarMusicaPorMultimedia();
        playToggle.textContent = 'Pausar audio';
        noteEl.textContent = 'Reproduciendo nota de voz de Piero...';
      });

      audioEl.addEventListener('pause', () => {
        playToggle.textContent = 'Reproducir audio';
        if (!audioEl.ended) {
          noteEl.textContent = 'Audio en pausa · Puedes continuar cuando quieras.';
        }
      });

      audioEl.addEventListener('ended', () => {
        playToggle.textContent = 'Escuchar de nuevo';
        noteEl.textContent = '¡Gracias por escucharme, Dulzura!';
        reanudarMusicaTrasMultimedia();
      });

      audioEl.addEventListener(
        'error',
        () => {
          noteEl.textContent =
            'No se pudo cargar assets/audio-dia10.mp3. Verifica que el archivo esté en la carpeta assets/.';
        },
        true
      );

      playToggle.addEventListener('click', () => {
        if (audioEl.paused) {
          audioEl.play().catch(() => {
            noteEl.textContent = 'Usa el botón de play del reproductor para iniciar el audio.';
          });
        } else {
          audioEl.pause();
        }
      });

      audioEl.load();
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 11: 5 razones por las que me encantas (Flip 3D corregido y responsivo)
    // ------------------------------------------------------------------------
    case 11: {
      const razones = [
        'Tu forma tan genuina de alegrarme el día con un solo mensaje.',
        'Cómo tus ojos brillan cuando me cuentas algo que te emociona.',
        'Tu paciencia y esa paz bonita que transmites cuando hablamos.',
        'Las risas incontrolables que compartimos hasta por las cosas más simples.',
        'Porque a tu lado me dan ganas de ser siempre mi mejor versión.',
      ];

      const descubiertas = new Set();

      contenedor.innerHTML = `
        <p class="body-prose">
          Si hiciera la lista completa no alcanzaría diciembre, así que empecé
          con estas 5. Toca cada tarjeta para darle la vuelta:
        </p>
        <div class="flip-header-meta">
          <span id="flip-counter">0 de 5 razones descubiertas</span>
          <span>Toca para girar</span>
        </div>
        <div class="flip-grid"></div>
      `;

      const grid = contenedor.querySelector('.flip-grid');
      const counterEl = contenedor.querySelector('#flip-counter');

      razones.forEach((razon, idx) => {
        const card = document.createElement('div');
        card.className = 'flip-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-pressed', 'false');
        card.setAttribute('aria-label', `Razón ${idx + 1}. Toca para girar la tarjeta`);
        card.innerHTML = `
          <div class="flip-card-inner">
            <div class="flip-face flip-front">
              <span class="flip-num">0${idx + 1}</span>
              <span class="flip-hint">Toca para descubrir</span>
            </div>
            <div class="flip-face flip-back">
              <span>${razon}</span>
            </div>
          </div>
        `;

        const alternarTarjeta = () => {
          const volteada = card.classList.toggle('is-flipped');
          card.setAttribute('aria-pressed', volteada ? 'true' : 'false');

          if (volteada) {
            const yaEstabaCompleta = descubiertas.size === razones.length;
            descubiertas.add(idx);
            counterEl.textContent = `${descubiertas.size} de ${razones.length} razones descubiertas`;
            if (!yaEstabaCompleta && descubiertas.size === razones.length) {
              tocarCampanita('celebrar');
              lanzarConfeti(65);
            } else {
              tocarCampanita('abrir');
            }
          } else {
            tocarCampanita('abrir');
          }
        };

        card.addEventListener('click', alternarTarjeta);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alternarTarjeta();
          }
        });

        grid.appendChild(card);
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 12: A mitad de camino
    // ------------------------------------------------------------------------
    case 12: {
      contenedor.innerHTML = `
        <div class="finale-header-banner">
          <img
            src="assets/snoopy-tree.png"
            alt="Te amoooo"
            class="finale-snoopy"
            referrerpolicy="no-referrer"
            data-fallback="tree"
          />
          <div>
            <strong style="color: var(--white); display: block; margin-bottom: 4px;">
              ¡Ya llegamos a la mitad del calendario!
            </strong>
            <span style="color: var(--text-muted); font-size: 0.92rem;">
              12 días compartidos y todavía quedan 13 sorpresas más rumbo a Navidad.
            </span>
          </div>
        </div>

        <div class="letter-paper">
          <p class="letter-salutation">Mi querida Dulzura:</p>
          <p class="body-prose">
            Hoy cruzamos exactamente la mitad de este calendario y quería hacer
            una pequeña pausa solo para darte las gracias. Gracias por tu
            compañía diaria, por nuestra complicidad y por dejarme ser parte de
            tus días.
          </p>
          <p class="body-prose">
            Me encanta saber que dia a dia aprendo más de ti y de como tenemos
            que llevar esto para que todo salga bien, espero que al momento de
            abrir cada regalo hasta ahora tu lindo rostro se halla ilumninado
            con una gran sonrisa. Me gustaría saber si hasta el momento he
            logrado alegrar cada día de este mes
          </p>
          <p class="body-prose">
            A veces el tiempo corre rapidísimo, pero contigo me encanta notar
            cada detalle: cómo nos entendemos con media frase, cómo nos
            apoyamos y cómo siempre encontramos la forma de sacarnos una
            sonrisa. Lo mejor de diciembre todavía viene en camino.
          </p>
          <p class="letter-signoff">Siempre contigo,<br/>Piero</p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 13: Tarde de videojuegos juntos
    // ------------------------------------------------------------------------
    case 13: {
      renderizarCupon({
        contenedor,
        clave: 'dia13',
        etiqueta: 'VALE GAMER · DÍA 13',
        titulo: 'Tarde de videojuegos juntos',
        descripcion:
          'Válido por una maratón cooperativa de videojuegos contigo. Incluye revancha oficial en Overcooked con promesa solemne de no gritarnos tanto cuando se incendie la cocina (bueno, solo un poquito).',
        textoBoton: 'Canjear tarde gamer',
        textoCanjeado: 'Tarde gamer canjeada',
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 14: Minijuego — Ruleta de nuestra próxima cita
    // ------------------------------------------------------------------------
    case 14: {
      construirRuleta(contenedor);
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 15: Comodín de la razón
    // ------------------------------------------------------------------------
    case 15: {
      renderizarCupon({
        contenedor,
        clave: 'dia15',
        etiqueta: 'COMODÍN OFICIAL · DÍA 15',
        titulo: 'Comodín de la razón absoluta',
        descripcion:
          'Al activar este comodín ganas automáticamente cualquier discusión trivial con Piero, sin tener que dar explicaciones ni presentar pruebas. Mi respuesta obligatoria será: “Tienes toda la razón, Dulzura”.',
        textoBoton: 'Activar comodín de la razón',
        textoCanjeado: 'Comodín activado',
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 16: Si fueras...
    // ------------------------------------------------------------------------
    case 16: {
      const versos = [
        {
          si: 'Si fueras una canción...',
          serias: 'Serías esa melodía que nunca me canso de repetir en bucle y que siempre mejora mi ánimo.',
        },
        {
          si: 'Si fueras un lugar...',
          serias: 'Serías un parque tranquilo al atardecer donde el tiempo se detiene y no hace falta apurarse.',
        },
        {
          si: 'Si fueras una estación del año...',
          serias: 'Serías la primavera después de días grises, trayendo calidez y color a todo lo que tocas.',
        },
        {
          si: 'Si fueras una hora del día...',
          serias: 'Serías esas noches largas en las que nos quedamos conversando y el reloj deja de importar.',
        },
        {
          si: 'Si fueras un curso...',
          serias: 'Serías aquel que nunca me aburre, que podria estudiar toda la noche, solo para aprender algo nuevo día a día.',
        },
        {
          si: 'Si fueras un recuerdo...',
          serias: 'Serías mi favorito de todo el 2026: el instante exacto en que nos conocimos.',
        },
      ];

      contenedor.innerHTML = `
        <p class="body-prose">
          Un pequeño juego de imaginación dedicado únicamente a ti, Dulzura:
        </p>
        <ul class="poetic-list">
          ${versos
            .map(
              (v) => `
              <li>
                <span class="poetic-prompt">${v.si}</span>
                <span class="poetic-answer">${v.serias}</span>
              </li>`
            )
            .join('')}
        </ul>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 17: Minijuego — Raspa y gana virtual
    // ------------------------------------------------------------------------
    case 17: {
      construirRaspaYGana(contenedor);
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 18: Lo que aprendí contigo este año
    // ------------------------------------------------------------------------
    case 18: {
      contenedor.innerHTML = `
        <div class="letter-paper">
          <p class="letter-salutation">Lo que este 2026 me enseñó a tu lado</p>
          <p class="body-prose">
            Antes de conocerte pensaba que los buenos días dependían de planes
            gigantes, pero contigo aprendí que la verdadera felicidad está en
            los momentos simples: compartir un helado, reírnos por videollamada,
            preguntarnos cómo nos fue y sentirnos cuidados.
          </p>
          <p class="body-prose">
            Contigo aprendí que querer bien significa escuchar con paciencia,
            celebrar tus logros como si fueran míos y construir algo bonito paso
            a paso, con honestidad y ganas de hacer las cosas bien.
          </p>
          <p class="body-prose">
            Gracias por haber hecho de este 2026 un año muchísimo más luminoso.
            Haber coincidido contigo fue, sin exagerar, lo mejor que me pasó.
          </p>
          <p class="letter-signoff">Gracias por tanto, Dulzura.<br/>Piero</p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 19: Recuerdo en movimiento (Multimedia)
    // ------------------------------------------------------------------------
    case 19: {
      contenedor.innerHTML = `
        <p class="body-prose">
          Guardé este pequeño video aquí para que siempre tengas a mano un
          recuerdo en movimiento nuestro. Dale play y sonríe conmigo, Dulzura:
        </p>
        <div class="media-frame">
          <video
            id="dia19-video"
            controls
            playsinline
            webkit-playsinline
            preload="auto"
            class="styled-video"
            poster="./assets/poster-dia19.png"
          >
            <source src="./assets/video-dia19.mp4?v=2" type="video/mp4" />
            <source src="./assets/video-dia19.webm?v=2" type="video/webm" />
            Tu navegador no soporta la reproducción de video HTML5.
          </video>
        </div>
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 10px;">
          <p id="video-status-note" class="media-note" style="margin: 0; flex: 1 1 220px;">
            Dedicado con todo mi cariño para volver a verlo cada vez que quieras.
          </p>
          <button type="button" id="video-play-toggle" class="btn-accent" style="min-height: 38px; padding: 6px 16px; font-size: 0.85rem;">
            Reproducir video
          </button>
        </div>
      `;

      const videoEl = contenedor.querySelector('#dia19-video');
      const noteEl = contenedor.querySelector('#video-status-note');
      const playToggle = contenedor.querySelector('#video-play-toggle');
      const signal = modalAbortController?.signal;
      let blobUrlActual = null;
      let intentoBlobRealizado = false;

      if (signal) {
        signal.addEventListener('abort', () => {
          if (blobUrlActual) {
            URL.revokeObjectURL(blobUrlActual);
            blobUrlActual = null;
          }
        });
      }

      async function cargarVideoViaBlob(autoReproducir = false) {
        if (intentoBlobRealizado || signal?.aborted) return false;
        intentoBlobRealizado = true;

        const todos = [
          { url: './assets/video-dia19.mp4?v=2', tipo: 'video/mp4' },
          { url: './assets/video-dia19.webm?v=2', tipo: 'video/webm' },
        ];
        const soportados = todos.filter((c) => videoEl.canPlayType(c.tipo) !== '');
        const candidatos = soportados.length > 0 ? soportados : todos;

        for (const candidato of candidatos) {
          try {
            const resp = await fetch(candidato.url, { credentials: 'same-origin' });
            if (!resp.ok) continue;
            const contentType = resp.headers.get('content-type') || '';
            if (contentType.includes('text/html')) continue;
            const blob = await resp.blob();
            if (!blob || blob.size < 1024 || signal?.aborted) continue;

            const typedBlob = new Blob([blob], { type: candidato.tipo });
            blobUrlActual = URL.createObjectURL(typedBlob);
            videoEl.innerHTML = '';
            videoEl.src = blobUrlActual;
            videoEl.load();
            noteEl.textContent =
              'Dedicado con todo mi cariño para volver a verlo cada vez que quieras.';

            if (autoReproducir) {
              videoEl.play().catch(() => {});
            }
            return true;
          } catch {
            // probar siguiente formato
          }
        }

        if (!signal?.aborted) {
          noteEl.textContent =
            'No se pudo cargar assets/video-dia19.mp4. Recarga la página o verifica tu conexión.';
        }
        return false;
      }

      const sources = Array.from(videoEl.querySelectorAll('source'));
      const ultimaSource = sources[sources.length - 1];
      if (ultimaSource) {
        ultimaSource.addEventListener('error', () => {
          cargarVideoViaBlob(false);
        });
      }

      videoEl.addEventListener('error', () => {
        if (!intentoBlobRealizado) {
          cargarVideoViaBlob(false);
        } else {
          noteEl.textContent =
            'No se pudo reproducir el video en este navegador.';
        }
      });

      videoEl.addEventListener('loadedmetadata', () => {
        noteEl.textContent =
          'Dedicado con todo mi cariño para volver a verlo cada vez que quieras.';
      });

      videoEl.addEventListener('play', () => {
        pausarMusicaPorMultimedia();
        if (playToggle) playToggle.textContent = 'Pausar video';
      });

      videoEl.addEventListener('pause', () => {
        if (playToggle) {
          playToggle.textContent = videoEl.ended ? 'Ver de nuevo' : 'Reproducir video';
        }
      });

      videoEl.addEventListener('ended', () => {
        if (playToggle) playToggle.textContent = 'Ver de nuevo';
        reanudarMusicaTrasMultimedia();
      });

      playToggle?.addEventListener('click', async () => {
        if (videoEl.readyState === 0 && !intentoBlobRealizado) {
          const ok = await cargarVideoViaBlob(true);
          if (ok) return;
        }
        if (videoEl.paused || videoEl.ended) {
          videoEl.play().catch(() => {
            cargarVideoViaBlob(true);
          });
        } else {
          videoEl.pause();
        }
      });

      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 20: Cita sorpresa organizada
    // ------------------------------------------------------------------------
    case 20: {
      renderizarCupon({
        contenedor,
        clave: 'dia20',
        etiqueta: 'INVITACIÓN FORMAL · DÍA 20',
        titulo: 'Cita sorpresa organizada por Piero',
        descripcion:
          'Quedas cordialmente invitada a una noche especial planeada de inicio a fin por mí. No tienes que organizar ni decidir nada: solo ponte cómoda, conéctate a la hora acordada y déjate sorprender, Dulzura.',
        textoBoton: 'Confirmar mi asistencia',
        textoCanjeado: 'Asistencia confirmada',
      });
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 21: Minijuego — Sopa de letras de nosotros
    // ------------------------------------------------------------------------
    case 21: {
      construirSopaDeLetras(contenedor);
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 22: Nuestro 2027 (Checklist interactiva)
    // ------------------------------------------------------------------------
    case 22: {
      contenedor.innerHTML = `
        <p class="body-prose">
          Mirando hacia el año que está por empezar, hice esta lista de deseos
          y metas que muero de ganas por cumplir contigo en 2027. Marca las que
          más te ilusionen (o todas, Dulzura):
        </p>
        <ul class="checklist-2027"></ul>
        <p id="metas-resumen" class="media-note" style="margin-top: 14px;"></p>
      `;

      const ul = contenedor.querySelector('.checklist-2027');
      const resumen = contenedor.querySelector('#metas-resumen');

      function actualizarResumenMetas() {
        const marcadas = appState.datos.metas2027.filter(Boolean).length;
        resumen.textContent =
          marcadas === METAS_2027.length
            ? '¡5 de 5 marcadas! Trato hecho: vamos por un 2027 inolvidable juntos.'
            : `${marcadas} de ${METAS_2027.length} deseos marcados para nuestro 2027.`;
      }

      METAS_2027.forEach((metaTexto, idx) => {
        const li = document.createElement('li');
        const label = document.createElement('label');
        const marcado = Boolean(appState.datos.metas2027[idx]);
        label.className = marcado ? 'check-row is-checked' : 'check-row';

        label.innerHTML = `
          <input type="checkbox" ${marcado ? 'checked' : ''} />
          <span class="check-row-text">${metaTexto}</span>
        `;

        const checkbox = label.querySelector('input');
        checkbox.addEventListener('change', () => {
          appState.datos.metas2027[idx] = checkbox.checked;
          label.classList.toggle('is-checked', checkbox.checked);
          guardarEstado();
          actualizarResumenMetas();
          if (checkbox.checked) tocarCampanita('abrir');
          if (appState.datos.metas2027.every(Boolean)) {
            tocarCampanita('celebrar');
            lanzarConfeti(60);
          }
        });

        li.appendChild(label);
        ul.appendChild(li);
      });

      actualizarResumenMetas();
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 23: El detrás de cámaras
    // ------------------------------------------------------------------------
    case 23: {
      contenedor.innerHTML = `
        <div class="letter-paper">
          <p class="letter-salutation">Confesión oficial de programación</p>
          <p class="body-prose">
            Ahora que ya casi terminamos el calendario, te cuento el secreto:
            armé toda esta página escondiéndome un poquito para que no
            sospecharas nada. Hubo noches ajustando los copos de nieve, probando
            que la ruleta girara suave, peleándome con la sopa de letras para
            que encajaran nuestras palabras y revisando que ningún botón fallara
            en tu celular.
          </p>
          <p class="body-prose">
            Y si te preguntabas porque te pedía fotos, si era para trabajar
            en este gran proyecto, pero también porque me encanta tener mi 
            galería llena de fotos tuyas jeje. Lo que importa dulzura, es que 
            disfruté cada momento del proceso, no importa que no te pueda dar
            regalos físicos aún, yo siempre encontraré formas de alegrar tus 
            días.
          </p>
          <p class="body-prose">
            Pero la mejor parte no fue el código: fue imaginar tu cara leyendo
            cada día, sonriendo con las preguntas de la trivia o raspando la
            tarjeta sorpresa. Cada línea escrita aquí lleva horas pensando en ti,
            Dulzura. Te amo.
          </p>
          <p class="letter-signoff">Tu programador enamorado,<br/>Piero</p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 24: Víspera de Navidad
    // ------------------------------------------------------------------------
    case 24: {
      contenedor.innerHTML = `
        <div class="letter-paper">
          <p class="letter-salutation">Feliz Nochebuena, mi Dulzura:</p>
          <p class="body-prose">
            Llegó la víspera de Navidad y no quería dejar pasar esta noche tan
            especial sin detenerme a agradecerte por todo lo que significas para
            mí. Este 2026 nos trajo risas, aprendizajes, momentos inolvidables,
            juegos, conversaciones hasta tarde y la certeza de lo hermoso que es
            compartir la vida con alguien como tú.
          </p>
          <p class="body-prose">
            Deseo que esta Nochebuena abraces fuerte a los tuyos, comas rico, te
            rías mucho y sientas todo el cariño que mereces. Y aunque quizá hoy
            cada uno brinde con su familia, quiero que sepas que a la medianoche
            uno de mis deseos más bonitos lleva tu nombre. La noche siempre fue
            especial para mí, se nota en como escribo cuando no puedo dormir, y
            hoy en la noche mas especial del año, no quiero pensar en nadie más 
            que en ti mi amada niña.
          </p>
          <p class="body-prose">
            Gracias por haber hecho de mi año algo tan especial, por elegirme y
            por ser tan tú. Mañana te espera la última casilla de este pequeño
            viaje... ¡Feliz Nochebuena, dulzura!
          </p>
          <p class="letter-signoff">Con todo mi corazón,<br/>Piero</p>
        </div>
      `;
      break;
    }

    // ------------------------------------------------------------------------
    // DÍA 25: ¡Feliz Navidad! (Gran cierre + Postal descargable en Canvas)
    // ------------------------------------------------------------------------
    case 25: {
      const tpl = document.getElementById('mensaje-final-dia25');
      const mensajePersonalizadoHtml = tpl
        ? tpl.innerHTML
        : '<p>¡Feliz Navidad, Dulzura! Gracias por hacer de este 2026 un año inolvidable.</p>';

      contenedor.innerHTML = `
        <div class="finale-header-banner">
          <img
            src="assets/snoopy-gift.png"
            alt="Snoopy abrazando un regalo navideño"
            class="finale-snoopy"
            referrerpolicy="no-referrer"
            data-fallback="gift"
          />
          <div>
            <strong style="color: var(--white); font-family: var(--font-display); font-size: 1.25rem; display: block; margin-bottom: 4px;">
              ¡Feliz Navidad, Michella!
            </strong>
            <span style="color: var(--text-muted); font-size: 0.92rem;">
              Has llegado al gran cierre de nuestro Calendario de Adviento 2026.
            </span>
          </div>
        </div>

        <div class="letter-paper" id="bloque-mensaje-final">
          ${mensajePersonalizadoHtml}
          <p class="letter-signoff">Con todo mi amor,<br/>Piero · Navidad 2026</p>
        </div>

        <div class="finale-actions">
          <button type="button" id="download-postcard-btn" class="btn-accent">
            Descargar Postal Resumen
          </button>
          <button type="button" id="replay-confetti-btn" class="btn-secondary">
            Celebrar de nuevo
          </button>
        </div>
      `;

      contenedor.querySelector('#download-postcard-btn')?.addEventListener('click', () => {
        generarYDescargarPostal();
      });

      contenedor.querySelector('#replay-confetti-btn')?.addEventListener('click', () => {
        tocarCampanita('celebrar');
        lanzarConfeti(120);
      });
      break;
    }
  }
}

// ============================================================================
// 12. MINIJUEGO DÍA 5: TRIVIA INTERACTIVA
// ============================================================================
function construirTrivia(contenedor) {
  let indice = 0;
  let puntaje = 0;
  let respondida = false;

  function renderPregunta() {
    if (indice >= PREGUNTAS_TRIVIA.length) {
      appState.datos.trivia = { completado: true, puntaje };
      guardarEstado();

      let mensajeFinal = '';
      if (puntaje === 5) {
        mensajeFinal = '¡Puntaje perfecto, Dulzura! Definitivamente somos el mejor equipo del mundo.';
      } else if (puntaje >= 3) {
        mensajeFinal = '¡Muy bien, Dulzura! Nos conocemos muchísimo, y lo que falta lo seguimos construyendo juntos.';
      } else {
        mensajeFinal = '¡Jaja, te faltó repasar un poquito! Pero tranquila, lo solucionamos con una salida por helado.';
      }

      contenedor.innerHTML = `
        <div class="quiz-summary">
          <p class="quiz-score-big">${puntaje} / ${PREGUNTAS_TRIVIA.length}</p>
          <p class="body-prose" style="max-width: 44ch; margin: 0 auto 20px;">${mensajeFinal}</p>
          <button type="button" id="quiz-retry-btn" class="btn-teal">Volver a jugar</button>
        </div>
      `;

      tocarCampanita('celebrar');
      lanzarConfeti(75);

      contenedor.querySelector('#quiz-retry-btn').addEventListener('click', () => {
        indice = 0;
        puntaje = 0;
        respondida = false;
        renderPregunta();
      });
      return;
    }

    const q = PREGUNTAS_TRIVIA[indice];
    respondida = false;

    contenedor.innerHTML = `
      <div class="quiz-box">
        <div class="quiz-progress-text">
          Pregunta ${indice + 1} de ${PREGUNTAS_TRIVIA.length} · Puntaje actual: ${puntaje}
        </div>
        <h3 class="quiz-question">${q.pregunta}</h3>
        <div class="quiz-options"></div>
        <div class="quiz-feedback" hidden></div>
        <div style="display: flex; justify-content: flex-end;">
          <button type="button" class="btn-accent quiz-next-btn" hidden>
            ${indice === PREGUNTAS_TRIVIA.length - 1 ? 'Ver mi puntaje final' : 'Siguiente pregunta'}
          </button>
        </div>
      </div>
    `;

    const optsContainer = contenedor.querySelector('.quiz-options');
    const feedbackEl = contenedor.querySelector('.quiz-feedback');
    const nextBtn = contenedor.querySelector('.quiz-next-btn');

    q.opciones.forEach((opcion, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = opcion;

      btn.addEventListener('click', () => {
        if (respondida) return;
        respondida = true;

        const todosBtns = optsContainer.querySelectorAll('button');
        todosBtns.forEach((b) => (b.disabled = true));

        const esCorrecta = optIdx === q.correcta;

        if (esCorrecta) {
          puntaje++;
          btn.classList.add('is-correct');
          feedbackEl.textContent = q.feedbackOk;
          tocarCampanita('abrir');
        } else if (q.siempreTierna) {
          // Pregunta 5: cualquier respuesta recibe un mensaje tierno aclarando "Absolutamente todo"
          puntaje++;
          btn.classList.add('is-correct');
          todosBtns[q.correcta]?.classList.add('is-correct');
          feedbackEl.textContent = q.feedbackEspecial;
          tocarCampanita('celebrar');
        } else {
          btn.classList.add('is-wrong');
          todosBtns[q.correcta]?.classList.add('is-correct');
          feedbackEl.textContent = q.feedbackMal;
          tocarCampanita('bloqueado');
        }

        feedbackEl.hidden = false;
        nextBtn.hidden = false;
      });

      optsContainer.appendChild(btn);
    });

    nextBtn.addEventListener('click', () => {
      indice++;
      renderPregunta();
    });
  }

  renderPregunta();
}

// ============================================================================
// 13. MINIJUEGO DÍA 14: RULETA DE NUESTRA PRÓXIMA CITA (<canvas>)
// ============================================================================
function construirRuleta(contenedor) {
  const guardado = appState.datos.ruleta;

  contenedor.innerHTML = `
    <div class="wheel-layout">
      <p class="body-prose" style="text-align: center; max-width: 50ch;">
        Deja que el destino decida nuestra próxima cita oficial, Dulzura.
        Cuando la ruleta se detenga, el resultado quedará guardado aquí.
      </p>
      <div class="wheel-stage">
        <div class="wheel-pointer" aria-hidden="true"></div>
        <canvas id="roulette-canvas" width="320" height="320" aria-label="Ruleta de opciones para nuestra próxima cita"></canvas>
      </div>
      <button type="button" id="spin-wheel-btn" class="btn-accent">
        ${guardado ? 'Girar de nuevo' : 'Girar ruleta'}
      </button>
      <div id="wheel-result" class="wheel-result-box" ${guardado ? '' : 'hidden'}>
        <p class="wheel-result-label">Cita oficial guardada</p>
        <p id="wheel-result-text" class="wheel-result-value">${guardado ? guardado.ganador : ''}</p>
      </div>
    </div>
  `;

  const canvas = contenedor.querySelector('#roulette-canvas');
  const ctx = canvas.getContext('2d');
  const spinBtn = contenedor.querySelector('#spin-wheel-btn');
  const resultBox = contenedor.querySelector('#wheel-result');
  const resultText = contenedor.querySelector('#wheel-result-text');

  // Configurar HiDPI para máxima nitidez
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 320;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colores = ['#0D9488', '#08334F', '#14B8A6', '#0A4B63', '#0F766E', '#062033'];
  const total = OPCIONES_RULETA.length;
  const arco = (Math.PI * 2) / total;
  let anguloActual = 0;
  let girando = false;

  function dibujarRuleta(angulo) {
    const cx = size / 2;
    const cy = size / 2;
    const radio = size / 2 - 8;

    ctx.clearRect(0, 0, size, size);

    for (let i = 0; i < total; i++) {
      const inicio = angulo + i * arco;
      const fin = inicio + arco;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radio, inicio, fin);
      ctx.closePath();
      ctx.fillStyle = colores[i % colores.length];
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.stroke();

      // Texto de cada porción
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(inicio + arco / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';

      // Dividir en dos líneas cortas para legibilidad impecable
      const palabras = OPCIONES_RULETA[i].split(' ');
      const mitad = Math.ceil(palabras.length / 2);
      const linea1 = palabras.slice(0, mitad).join(' ');
      const linea2 = palabras.slice(mitad).join(' ');
      ctx.fillText(linea1, radio - 14, linea2 ? -3 : 4);
      if (linea2) ctx.fillText(linea2, radio - 14, 11);
      ctx.restore();
    }

    // Aro exterior blanco nieve
    ctx.beginPath();
    ctx.arc(cx, cy, radio, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    // Centro decorativo
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#062033';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#5EEAD4';
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 12px "Fraunces", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2026', cx, cy);
  }

  dibujarRuleta(anguloActual);

  spinBtn.addEventListener('click', () => {
    if (girando) return;
    girando = true;
    spinBtn.disabled = true;

    const anguloInicial = anguloActual;
    const vueltasExtra = (5 + Math.random() * 3) * Math.PI * 2;
    const destino = anguloInicial + vueltasExtra + Math.random() * Math.PI * 2;
    const duracion = 4200;
    const tInicio = performance.now();

    const spinSignal = modalAbortController?.signal;

    function animar(ahora) {
      if (spinSignal?.aborted) {
        girando = false;
        return;
      }
      const progreso = Math.min((ahora - tInicio) / duracion, 1);
      // Curva cubic-out suave
      const easing = 1 - Math.pow(1 - progreso, 3);
      anguloActual = anguloInicial + (destino - anguloInicial) * easing;
      dibujarRuleta(anguloActual);

      if (progreso < 1) {
        requestAnimationFrame(animar);
      } else {
        girando = false;
        spinBtn.disabled = false;
        spinBtn.textContent = 'Girar de nuevo';

        // Calcular porción bajo el puntero superior (-PI/2)
        const puntero = -Math.PI / 2;
        const normalizado = (((puntero - anguloActual) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const indiceGanador = Math.floor(normalizado / arco) % total;
        const ganador = OPCIONES_RULETA[indiceGanador];

        appState.datos.ruleta = {
          ganador,
          fecha: new Date().toLocaleDateString('es-PE'),
        };
        guardarEstado();

        resultText.textContent = ganador;
        resultBox.hidden = false;
        tocarCampanita('celebrar');
        lanzarConfeti(90);
        mostrarToast(`¡Cita oficial elegida: ${ganador}!`);
      }
    }

    requestAnimationFrame(animar);
  });
}

// ============================================================================
// 14. MINIJUEGO DÍA 17: RASPA Y GANA VIRTUAL (<canvas>)
// ============================================================================
function construirRaspaYGana(contenedor) {
  const yaRaspado = Boolean(appState.datos.raspa);

  contenedor.innerHTML = `
    <div class="scratch-wrapper">
      <p class="body-prose" style="text-align: center;">
        Pasa el dedo o el cursor sobre la lámina turquesa para descubrir el
        cumplido secreto que dejé escondido para ti, Dulzura.
      </p>
      <div class="scratch-card">
        <div class="scratch-secret">
          <h3 class="scratch-secret-title">¡Premio mayor desbloqueado!</h3>
          <p class="scratch-secret-text">
            Eres la persona más linda, auténtica y especial que conozco.
            Ganaste un abrazo eterno y mil besos pendientes apenas nos veamos,
            Dulzura.
          </p>
        </div>
        <canvas id="scratch-canvas" class="${yaRaspado ? 'is-revealed' : ''}" aria-label="Tarjeta raspa y gana turquesa"></canvas>
      </div>
      <button type="button" id="reset-scratch-btn" class="btn-ghost">
        Volver a raspar
      </button>
    </div>
  `;

  const canvas = contenedor.querySelector('#scratch-canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const resetBtn = contenedor.querySelector('#reset-scratch-btn');
  let raspando = false;
  let revelado = yaRaspado;

  function prepararLamina() {
    const parent = canvas.parentElement;
    const w = Math.max(parent.clientWidth || 0, 300);
    const h = Math.max(parent.clientHeight || 0, 220);
    canvas.width = w;
    canvas.height = h;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#14B8A6');
    grad.addColorStop(0.5, '#99F6E4');
    grad.addColorStop(1, '#0D9488');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Patrón sutil sobre la lámina turquesa
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    for (let x = 20; x < w; x += 42) {
      for (let y = 20; y < h; y += 42) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#062033';
    ctx.font = '600 18px "Fraunces", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Raspa aquí, Dulzura', w / 2, h / 2 - 8);

    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Desliza tu dedo o cursor', w / 2, h / 2 + 18);
  }

  // Esperar un frame para medir dimensiones del modal visible
  requestAnimationFrame(prepararLamina);

  function obtenerCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function rasparEn(e) {
    if (revelado) return;
    const { x, y } = obtenerCoords(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  function verificarPorcentaje() {
    if (revelado) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentes = 0;
    const paso = 32; // Muestreo rápido para fluidez móvil
    let totalMuestreado = 0;

    for (let i = 3; i < data.length; i += 4 * paso) {
      totalMuestreado++;
      if (data[i] < 128) transparentes++;
    }

    if (totalMuestreado > 0 && transparentes / totalMuestreado > 0.48) {
      revelado = true;
      canvas.classList.add('is-revealed');
      appState.datos.raspa = true;
      guardarEstado();
      tocarCampanita('celebrar');
      lanzarConfeti(80);
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    raspando = true;
    canvas.setPointerCapture(e.pointerId);
    rasparEn(e);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!raspando) return;
    rasparEn(e);
  });

  const terminarRaspe = () => {
    if (!raspando) return;
    raspando = false;
    verificarPorcentaje();
  };

  canvas.addEventListener('pointerup', terminarRaspe);
  canvas.addEventListener('pointercancel', terminarRaspe);

  resetBtn.addEventListener('click', () => {
    revelado = false;
    canvas.classList.remove('is-revealed');
    prepararLamina();
  });
}

// ============================================================================
// 15. MINIJUEGO DÍA 21: SOPA DE LETRAS DE NOSOTROS (11x11)
// Palabras exactas: BRITANICO, HELADO, DULZURA, AMOR, BROMAS, DISTANCIA, PASEOS, PARQUE
// ============================================================================
const PALABRAS_SOPA = [
  { palabra: 'BRITANICO', r: 0, c: 1, dr: 0, dc: 1 },
  { palabra: 'DULZURA', r: 1, c: 0, dr: 1, dc: 0 },
  { palabra: 'HELADO', r: 2, c: 3, dr: 0, dc: 1 },
  { palabra: 'PASEOS', r: 2, c: 10, dr: 1, dc: 0 },
  { palabra: 'BROMAS', r: 4, c: 2, dr: 0, dc: 1 },
  { palabra: 'AMOR', r: 5, c: 6, dr: 1, dc: 1 },
  { palabra: 'PARQUE', r: 7, c: 2, dr: 0, dc: 1 },
  { palabra: 'DISTANCIA', r: 10, c: 1, dr: 0, dc: 1 },
];

function generarTableroSopa() {
  const N = 11;
  const grid = Array.from({ length: N }, () => Array(N).fill(''));
  const celdasPorPalabra = {};

  PALABRAS_SOPA.forEach(({ palabra, r, c, dr, dc }) => {
    const coords = [];
    for (let i = 0; i < palabra.length; i++) {
      const rr = r + dr * i;
      const cc = c + dc * i;
      grid[rr][cc] = palabra[i];
      coords.push(`${rr},${cc}`);
    }
    celdasPorPalabra[palabra] = coords;
  });

  // Relleno determinista con letras armoniosas
  const relleno = 'SNOOPYMICHELLAPIERONAVIDADTURQUESADORADOLUZFELIZALEGRIA';
  let idx = 0;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (!grid[r][c]) {
        grid[r][c] = relleno[idx % relleno.length];
        idx++;
      }
    }
  }

  return { grid, celdasPorPalabra, size: N };
}

function construirSopaDeLetras(contenedor) {
  const { grid, celdasPorPalabra, size } = generarTableroSopa();
  const encontradas = new Set(appState.datos.sopa || []);

  contenedor.innerHTML = `
    <div class="wordsearch-layout">
      <p class="body-prose">
        Encuentra nuestras 8 palabras secretas. Arrastra desde la primera hasta
        la última letra (o toca la primera letra y luego la última).
      </p>
      <div class="wordsearch-words" id="ws-word-list"></div>
      <div class="wordsearch-grid" id="ws-grid" role="grid" aria-label="Sopa de letras de nosotros"></div>
      <div class="ws-toolbar">
        <span id="ws-status" class="progress-subtitle"></span>
        <button type="button" id="ws-hint-btn" class="btn-ghost">Dame una pista</button>
      </div>
    </div>
  `;

  const wordListEl = contenedor.querySelector('#ws-word-list');
  const gridEl = contenedor.querySelector('#ws-grid');
  const statusEl = contenedor.querySelector('#ws-status');
  const hintBtn = contenedor.querySelector('#ws-hint-btn');

  let inicioArrastre = null;
  let seleccionActual = [];
  let arrastrando = false;
  let primerToque = null;

  function renderListaPalabras() {
    wordListEl.innerHTML = PALABRAS_SOPA.map(
      ({ palabra }) =>
        `<span class="ws-word ${encontradas.has(palabra) ? 'is-found' : ''}">${palabra}</span>`
    ).join('');

    statusEl.textContent =
      encontradas.size === PALABRAS_SOPA.length
        ? '¡Lo lograste, Dulzura! Encontraste todas las palabras de nuestra historia.'
        : `${encontradas.size} de ${PALABRAS_SOPA.length} palabras encontradas`;
  }

  function marcarCeldasEncontradas() {
    const mapaEncontradas = new Set();
    encontradas.forEach((p) => {
      (celdasPorPalabra[p] || []).forEach((k) => mapaEncontradas.add(k));
    });

    gridEl.querySelectorAll('.ws-cell').forEach((cell) => {
      cell.classList.toggle('is-found', mapaEncontradas.has(cell.dataset.key));
    });
  }

  function calcularLinea(r1, c1, r2, c2) {
    const dr = r2 - r1;
    const dc = c2 - c1;
    const absR = Math.abs(dr);
    const absC = Math.abs(dc);

    // Solo líneas rectas: horizontal, vertical o diagonal de 45 grados
    if (dr !== 0 && dc !== 0 && absR !== absC) return [];

    const pasos = Math.max(absR, absC);
    const pasoR = dr === 0 ? 0 : dr / pasos;
    const pasoC = dc === 0 ? 0 : dc / pasos;

    const lista = [];
    for (let i = 0; i <= pasos; i++) {
      lista.push(`${r1 + pasoR * i},${c1 + pasoC * i}`);
    }
    return lista;
  }

  function pintarSeleccion(claves) {
    const setSel = new Set(claves);
    gridEl.querySelectorAll('.ws-cell').forEach((cell) => {
      cell.classList.toggle('is-selecting', setSel.has(cell.dataset.key));
    });
  }

  function validarSeleccion(claves) {
    if (claves.length < 2) return false;
    const texto = claves
      .map((k) => {
        const [r, c] = k.split(',').map(Number);
        return grid[r][c];
      })
      .join('');
    const reverso = texto.split('').reverse().join('');

    const coincidencia = PALABRAS_SOPA.find(
      ({ palabra }) =>
        !encontradas.has(palabra) && (palabra === texto || palabra === reverso)
    );

    if (coincidencia) {
      encontradas.add(coincidencia.palabra);
      appState.datos.sopa = Array.from(encontradas);
      guardarEstado();
      renderListaPalabras();
      marcarCeldasEncontradas();

      if (encontradas.size === PALABRAS_SOPA.length) {
        tocarCampanita('celebrar');
        lanzarConfeti(100);
        mostrarToast('¡Victoria total, Dulzura! Completaste nuestra sopa de letras.');
      } else {
        tocarCampanita('abrir');
      }
      return true;
    }
    return false;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'ws-cell';
      cell.dataset.r = String(r);
      cell.dataset.c = String(c);
      cell.dataset.key = `${r},${c}`;
      cell.textContent = grid[r][c];
      gridEl.appendChild(cell);
    }
  }

  gridEl.addEventListener('pointerdown', (e) => {
    const cell = e.target.closest('.ws-cell');
    if (!cell) return;
    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);

    arrastrando = true;
    inicioArrastre = { r, c };
    seleccionActual = [`${r},${c}`];
    pintarSeleccion(seleccionActual);
  });

  gridEl.addEventListener('pointermove', (e) => {
    if (!arrastrando || !inicioArrastre) return;
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const cell = target?.closest?.('.ws-cell');
    if (!cell) return;

    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);
    const linea = calcularLinea(inicioArrastre.r, inicioArrastre.c, r, c);
    if (linea.length > 0) {
      seleccionActual = linea;
      pintarSeleccion(seleccionActual);
    }
  });

  const finalizarArrastre = () => {
    if (!arrastrando) return;
    arrastrando = false;

    if (seleccionActual.length > 1) {
      validarSeleccion(seleccionActual);
      primerToque = null;
      pintarSeleccion([]);
    } else if (inicioArrastre) {
      // Modo accesible de dos toques (inicio -> fin)
      if (!primerToque) {
        primerToque = { ...inicioArrastre };
        pintarSeleccion([`${primerToque.r},${primerToque.c}`]);
      } else {
        const linea = calcularLinea(
          primerToque.r,
          primerToque.c,
          inicioArrastre.r,
          inicioArrastre.c
        );
        validarSeleccion(linea);
        primerToque = null;
        pintarSeleccion([]);
      }
    }
    inicioArrastre = null;
    seleccionActual = [];
  };

  window.addEventListener('pointerup', finalizarArrastre, {
    signal: modalAbortController?.signal,
  });
  window.addEventListener('pointercancel', finalizarArrastre, {
    signal: modalAbortController?.signal,
  });

  hintBtn.addEventListener('click', () => {
    const pendiente = PALABRAS_SOPA.find(({ palabra }) => !encontradas.has(palabra));
    if (!pendiente) return;
    const primeraKey = `${pendiente.r},${pendiente.c}`;
    const cell = gridEl.querySelector(`.ws-cell[data-key="${primeraKey}"]`);
    if (cell) {
      cell.classList.add('is-hint');
      setTimeout(() => cell.classList.remove('is-hint'), 2200);
      mostrarToast(`Pista: "${pendiente.palabra}" empieza en la letra iluminada.`);
    }
  });

  renderListaPalabras();
  marcarCeldasEncontradas();
}

// ============================================================================
// 16. POSTAL RESUMEN EN <CANVAS> PARA EL DÍA 25
// ============================================================================
function generarYDescargarPostal() {
  const canvas = document.createElement('canvas');
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Fondo gradiente invernal turquesa predominante y azul marino
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0D8A91');
  bg.addColorStop(0.45, '#0B5E73');
  bg.addColorStop(1, '#062033');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Brillos suaves turquesa y blanco hielo
  const glow1 = ctx.createRadialGradient(220, 220, 20, 220, 220, 440);
  glow1.addColorStop(0, 'rgba(94, 234, 212, 0.32)');
  glow1.addColorStop(1, 'rgba(94, 234, 212, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(860, 1080, 20, 860, 1080, 460);
  glow2.addColorStop(0, 'rgba(20, 184, 166, 0.28)');
  glow2.addColorStop(1, 'rgba(20, 184, 166, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Estrellas / copos de nieve decorativos
  for (let i = 0; i < 95; i++) {
    const x = (i * 173) % W;
    const y = (i * 251) % H;
    const r = (i % 3) + 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 4 === 0 ? 'rgba(94, 234, 212, 0.6)' : 'rgba(255, 255, 255, 0.45)';
    ctx.fill();
  }

  // Marco editorial blanco nieve y turquesa
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  ctx.strokeStyle = 'rgba(94, 234, 212, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(72, 72, W - 144, H - 144);

  // Encabezado
  ctx.textAlign = 'center';
  ctx.fillStyle = '#CCFBF1';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CALENDARIO DE ADVIENTO · DICIEMBRE 2026', W / 2, 162);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 600 72px "Fraunces", Georgia, serif';
  ctx.fillText('¡Feliz Navidad, Dulzura!', W / 2, 260);

  ctx.fillStyle = '#E2F5F3';
  ctx.font = '400 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Un recuerdo de nuestros 25 días juntos — De Piero para Michella', W / 2, 322);

  // Línea separadora
  ctx.beginPath();
  ctx.moveTo(220, 370);
  ctx.lineTo(W - 220, 370);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tarjeta resumen de momentos
  ctx.fillStyle = 'rgba(6, 32, 51, 0.68)';
  ctx.fillRect(120, 420, W - 240, 560);
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(120, 420, W - 240, 560);

  const citaOficial = appState.datos.ruleta?.ganador || 'Por girar en el Día 14';
  const puntajeTrivia = appState.datos.trivia
    ? `${appState.datos.trivia.puntaje} / 5 aciertos`
    : 'Aún por jugar';
  const cuponesCanjeados = Object.keys(appState.datos.cupones || {}).length;
  const metasMarcadas = (appState.datos.metas2027 || []).filter(Boolean).length;
  const palabrasSopa = (appState.datos.sopa || []).length;

  const filas = [
    ['Sorpresas abiertas', `${appState.abiertos.length} de 25 casillas`],
    ['Nuestra cita de la ruleta', citaOficial],
    ['Trivia ¿Cuánto nos conocemos?', puntajeTrivia],
    ['Sopa de letras completada', `${palabrasSopa} de 8 palabras`],
    ['Vales y citas canjeados', `${cuponesCanjeados} comprobantes`],
    ['Deseos marcados para 2027', `${metasMarcadas} de 5 metas`],
  ];

  ctx.textAlign = 'left';
  let yFila = 496;
  filas.forEach(([clave, valor]) => {
    ctx.fillStyle = '#B8E3E0';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(clave, 168, yFila, 340);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(valor, W - 168, yFila, 390);
    ctx.textAlign = 'left';

    yFila += 80;
  });

  // Cita final emotiva
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 400 32px "Fraunces", Georgia, serif';
  ctx.fillText('“Gracias por hacer de este 2026 mi año favorito.”', W / 2, 1085);

  ctx.fillStyle = '#5EEAD4';
  ctx.font = '600 34px "Fraunces", Georgia, serif';
  ctx.fillText('Piero & Michella · Navidad 2026', W / 2, 1170);

  ctx.fillStyle = '#CCFBF1';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Por un 2027 lleno de helados, paseos, flores y bailes juntos', W / 2, 1225);

  // Descargar PNG
  const enlace = document.createElement('a');
  enlace.download = 'Postal-Navidad-Michella-2026.png';
  enlace.href = canvas.toDataURL('image/png');
  enlace.click();

  tocarCampanita('celebrar');
  lanzarConfeti(90);
  mostrarToast('¡Postal resumen descargada! Guárdala de recuerdo, Dulzura.');
}

// ============================================================================
// 16B. MÚSICA AMBIENTAL DE FONDO (CONTROL FLOTANTE Y PAUSA INTELIGENTE)
// ============================================================================
const bgMusicState = {
  audio: null,
  boton: null,
  pausadaPorMultimedia: false,
  errorCarga: false,
  autoInicioPendiente: false,
};

function leerPreferenciaMusica() {
  try {
    return localStorage.getItem(STORAGE_MUSICA);
  } catch {
    return null;
  }
}

function guardarPreferenciaMusica(valor) {
  try {
    localStorage.setItem(STORAGE_MUSICA, valor);
  } catch {
    // ignore
  }
}

function actualizarBotonMusica(sonando) {
  const btn = bgMusicState.boton;
  if (!btn) return;
  btn.textContent = sonando ? '🎵 Música: ON' : '🔇 Música: OFF';
  btn.setAttribute('aria-pressed', sonando ? 'true' : 'false');
  btn.classList.toggle('is-playing', sonando);
}

function pausarMusicaPorMultimedia() {
  const audio = bgMusicState.audio;
  if (!audio || bgMusicState.errorCarga) return;
  if (!audio.paused) {
    bgMusicState.pausadaPorMultimedia = true;
    audio.pause();
    actualizarBotonMusica(false);
  }
}

function reanudarMusicaTrasMultimedia() {
  const audio = bgMusicState.audio;
  if (!audio || bgMusicState.errorCarga || !bgMusicState.pausadaPorMultimedia) return;
  bgMusicState.pausadaPorMultimedia = false;

  if (leerPreferenciaMusica() === 'off') {
    actualizarBotonMusica(false);
    return;
  }

  audio
    .play()
    .then(() => {
      actualizarBotonMusica(true);
    })
    .catch(() => {
      actualizarBotonMusica(false);
    });
}

function iniciarMusicaFondo() {
  const audio = document.getElementById('bg-music');
  const boton = document.getElementById('bg-music-toggle');
  if (!audio || !boton) return;

  bgMusicState.audio = audio;
  bgMusicState.boton = boton;
  audio.volume = 0.25;

  const removerListenersAutoInicio = () => {
    if (!bgMusicState.autoInicioPendiente) return;
    bgMusicState.autoInicioPendiente = false;
    document.removeEventListener('click', intentarAutoInicio);
    document.removeEventListener('touchstart', intentarAutoInicio);
  };

  function intentarAutoInicio(evento) {
    if (bgMusicState.errorCarga || leerPreferenciaMusica() === 'off') {
      removerListenersAutoInicio();
      return;
    }

    const objetivo = evento.target instanceof Element ? evento.target : null;
    if (objetivo && objetivo.closest('#bg-music-toggle')) {
      return;
    }
    if (
      objetivo &&
      objetivo.closest('#dia10-audio, #audio-play-toggle, #dia19-video, #video-play-toggle')
    ) {
      return;
    }

    if (!audio.paused) {
      removerListenersAutoInicio();
      return;
    }

    audio
      .play()
      .then(() => {
        guardarPreferenciaMusica('on');
        actualizarBotonMusica(true);
        removerListenersAutoInicio();
      })
      .catch(() => {
        // Si el navegador aún bloquea el autoplay, se volverá a intentar en el siguiente toque o con el botón.
      });
  }

  audio.addEventListener('error', () => {
    bgMusicState.errorCarga = true;
    boton.hidden = true;
    removerListenersAutoInicio();
    console.warn('No se pudo cargar la música ambiental en assets/musica-fondo.mp3.');
  });

  audio.addEventListener('play', () => {
    if (!bgMusicState.errorCarga) {
      actualizarBotonMusica(true);
    }
  });

  audio.addEventListener('pause', () => {
    actualizarBotonMusica(false);
  });

  boton.addEventListener('click', () => {
    if (bgMusicState.errorCarga) return;
    removerListenersAutoInicio();
    bgMusicState.pausadaPorMultimedia = false;

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          guardarPreferenciaMusica('on');
          actualizarBotonMusica(true);
        })
        .catch(() => {
          actualizarBotonMusica(false);
        });
    } else {
      audio.pause();
      guardarPreferenciaMusica('off');
      actualizarBotonMusica(false);
    }
  });

  actualizarBotonMusica(false);

  if (leerPreferenciaMusica() !== 'off') {
    bgMusicState.autoInicioPendiente = true;
    document.addEventListener('click', intentarAutoInicio);
    document.addEventListener('touchstart', intentarAutoInicio, { passive: true });
  }
}

// ============================================================================
// 17. INICIALIZACIÓN DE LA APLICACIÓN
// ============================================================================
function inicializarApp() {
  cargarPersistencia();
  vincularFallbacksImagen(document);
  iniciarNieve();
  renderizarCalendario();
  iniciarContadorRegresivo();
  iniciarMusicaFondo();

  // Reinicio secreto de progreso al hacer doble clic en "Dulzura" (solo activo si PERMITIR_RESET_DULZURA === true)
  if (PERMITIR_RESET_DULZURA) {
    const heroDulzura = document.getElementById('hero-dulzura');
    heroDulzura?.addEventListener('dblclick', () => {
      appState.abiertos = [];
      appState.datos = {
        cupones: {},
        trivia: null,
        ruleta: null,
        raspa: false,
        sopa: [],
        metas2027: [false, false, false, false, false],
      };
      try {
        localStorage.removeItem(STORAGE_ABIERTOS);
        localStorage.removeItem(STORAGE_ESTADO);
      } catch {
        // ignore
      }
      cerrarModalDia();
      renderizarCalendario();
      tocarCampanita('abrir');
      mostrarToast('Progreso y regalos abiertos reiniciados.');
    });
  }

  // Botón de sonido en la barra superior
  const soundBtn = document.getElementById('sound-toggle-btn');
  soundBtn?.addEventListener('click', () => {
    appState.sonidoActivo = !appState.sonidoActivo;
    soundBtn.setAttribute('aria-pressed', appState.sonidoActivo ? 'true' : 'false');
    soundBtn.textContent = appState.sonidoActivo ? 'Sonido: Activo' : 'Sonido: Silencio';
    if (appState.sonidoActivo) tocarCampanita('abrir');
  });

  // Botón "Sorpresa de hoy" en la barra superior
  const openTodayBtn = document.getElementById('open-today-btn');
  openTodayBtn?.addEventListener('click', () => {
    const diaHoy = obtenerDiaRecomendadoHoy();
    if (!diaHoy) {
      tocarCampanita('bloqueado');
      mostrarToast('¡Tranquila, Dulzura! La primera sorpresa se desbloquea el 1 de diciembre 🎄✨');
      document.getElementById('progreso')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    abrirModalDia(diaHoy);
  });

  // Controles del modal principal
  const modal = document.getElementById('day-modal');
  document.getElementById('modal-close-btn')?.addEventListener('click', cerrarModalDia);
  document.getElementById('modal-done-btn')?.addEventListener('click', cerrarModalDia);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModalDia();
  });

  document.getElementById('modal-prev-btn')?.addEventListener('click', () => {
    if (appState.diaActualModal && appState.diaActualModal > 1) {
      const prev = appState.diaActualModal - 1;
      if (estaDiaDesbloqueado(prev)) abrirModalDia(prev);
    }
  });

  document.getElementById('modal-next-btn')?.addEventListener('click', () => {
    if (appState.diaActualModal && appState.diaActualModal < 25) {
      const next = appState.diaActualModal + 1;
      if (estaDiaDesbloqueado(next)) abrirModalDia(next);
    }
  });

  // Cerrar modal con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!document.getElementById('day-modal')?.hidden) cerrarModalDia();
    }
  });
}

document.addEventListener('DOMContentLoaded', inicializarApp);
