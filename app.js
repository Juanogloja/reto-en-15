'use strict';
/* Reto en 15 · Juano Labs · @diegx_xd_gl */
const $ = id => document.getElementById(id);
const pick = a => a[(Math.random() * a.length) | 0];

const NICHOS = {
  'Fitness': { e: '💪', tema: ['abdomen en casa', 'ganar masa muscular', 'rutina de 10 minutos', 'comer limpio'], tags: '#fitness #gym #entrenamiento #rutina #vidasana' },
  'Comida': { e: '🍳', tema: ['desayunos rápidos', 'recetas con 3 ingredientes', 'comida barata', 'postres sin horno'], tags: '#recetas #comida #cocinafacil #foodie #receta' },
  'Tecnología': { e: '📱', tema: ['apps gratis', 'trucos del celular', 'inteligencia artificial', 'atajos de teclado'], tags: '#tecnologia #tips #apps #ia #trucos' },
  'Moda': { e: '👟', tema: ['outfits con poco dinero', 'combinar colores', 'básicos del armario', 'tendencias'], tags: '#moda #outfit #estilo #ootd #fashion' },
  'Viajes': { e: '✈️', tema: ['viajar barato', 'lugares secretos', 'qué llevar en la maleta', 'errores al viajar'], tags: '#viajes #travel #mochilero #turismo #viajar' },
  'Negocios': { e: '💸', tema: ['ganar dinero online', 'emprender sin capital', 'vender por Instagram', 'ahorrar'], tags: '#emprendimiento #negocios #dinero #finanzas #marketing' },
  'Educación': { e: '📚', tema: ['estudiar mejor', 'aprender inglés', 'memorizar rápido', 'datos curiosos'], tags: '#educacion #estudiar #aprender #tips #datoscuriosos' },
  'Humor': { e: '😂', tema: ['situaciones de familia', 'el trabajo', 'citas', 'la escuela'], tags: '#humor #comedia #risas #memes #viral' },
  'Belleza': { e: '💄', tema: ['skincare básico', 'maquillaje natural', 'cuidado del cabello', 'productos baratos'], tags: '#belleza #skincare #maquillaje #makeup #tips' },
  'Música': { e: '🎸', tema: ['tocar guitarra', 'producir en el celular', 'cantar mejor', 'canciones fáciles'], tags: '#musica #musico #cover #guitarra #produccion' },
  'Mascotas': { e: '🐶', tema: ['entrenar a tu perro', 'gatos graciosos', 'cuidar mascotas', 'trucos fáciles'], tags: '#mascotas #perros #gatos #pets #animales' },
  'Gaming': { e: '🎮', tema: ['trucos secretos', 'juegos gratis', 'mi setup', 'errores de novato'], tags: '#gaming #gamer #videojuegos #juegos #twitch' }
};
const OBJETIVOS = {
  'Ganar seguidores': { cta: ['Sígueme para la parte 2', 'Sígueme si quieres más de esto', 'Sígueme: subo uno así cada día'], icon: '📈' },
  'Viralizar': { cta: ['Compártelo con quien lo necesita', 'Etiqueta a alguien que hace esto', 'Mándaselo a tu mejor amigo'], icon: '🚀' },
  'Vender': { cta: ['Escríbeme "QUIERO" por DM', 'El link está en mi bio', 'Comenta "INFO" y te lo envío'], icon: '🛒' },
  'Enseñar': { cta: ['Guárdalo para no olvidarlo', 'Guárdalo y pruébalo hoy', 'Comenta qué tema explico mañana'], icon: '🧠' }
};
const GANCHOS = [
  'Nadie te dice esto sobre {t}…', 'Deja de hacer esto si te interesa {t}', '3 cosas de {t} que me hubiera gustado saber antes',
  'Probé {t} durante 7 días y pasó esto', 'Si haces esto con {t}, estás perdiendo tiempo', 'El truco de {t} que casi nadie conoce',
  'POV: por fin entendiste {t}', 'Esto es lo más fácil que verás hoy sobre {t}', '¿Por qué nadie habla de esto? {T}',
  'Error #1 de principiantes en {t}', 'Hice {t} con $0 y así quedó', 'Mira esto antes de intentar {t}',
  'Te explico {t} en 15 segundos', 'Si no sabes esto de {t}, no hagas nada todavía', 'La forma correcta de {t} (sí, la otra está mal)'
];
const PLANOS = ['Primer plano a cámara', 'Plano detalle de manos', 'Plano medio caminando', 'Pantalla grabada / B-roll', 'Plano cenital (desde arriba)', 'Antes y después en pantalla dividida', 'Plano reacción exagerada'];
const AUDIOS = ['Audio en tendencia de la semana a volumen bajo (10–15%) + tu voz', 'Beat lo-fi suave + voz en off', 'Sonido "whoosh" en cada corte + música enérgica', 'Silencio + subtítulos grandes (funciona sin sonido)', 'Tu voz con eco en el gancho + música en ascenso'];

const st = { nicho: 'Tecnología', obj: 'Ganar seguidores', dur: 15, guion: null };

function chips(id, items, key, fmt) {
  $(id).replaceChildren(...items.map(v => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = fmt ? fmt(v) : v;
    b.setAttribute('aria-pressed', String(st[key] === v));
    b.onclick = () => { st[key] = v; $(id).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); generar(); };
    return b;
  }));
}
chips('nichos', Object.keys(NICHOS), 'nicho', n => NICHOS[n].e + ' ' + n);
chips('objetivos', Object.keys(OBJETIVOS), 'obj', o => OBJETIVOS[o].icon + ' ' + o);
chips('duraciones', [15, 30, 60], 'dur', d => d + ' s');

function tema() { return $('tema').value.trim() || pick(NICHOS[st.nicho].tema); }
function gancho(t) { const g = pick(GANCHOS); return g.replace('{t}', t).replace('{T}', t.charAt(0).toUpperCase() + t.slice(1)); }

function generar(soloGancho) {
  const t = tema(), n = NICHOS[st.nicho], o = OBJETIVOS[st.obj];
  if (soloGancho && st.guion) { st.guion.gancho = gancho(st.guion.tema); return pintar(); }
  const nTomas = st.dur === 15 ? 3 : st.dur === 30 ? 5 : 7;
  const pasos = st.dur === 15
    ? ['Muestra el problema', 'Muestra la solución en acción', 'Resultado final']
    : ['Contexto rápido: por qué importa', 'Punto 1', 'Punto 2', 'Punto 3', 'El giro inesperado', 'Demostración', 'Resultado / prueba'].slice(0, nTomas);
  const ini = 3, tramo = (st.dur - ini - 3) / nTomas;
  const tomas = pasos.map((p, i) => ({
    t0: Math.round(ini + i * tramo), t1: Math.round(ini + (i + 1) * tramo),
    que: p + (i === 0 ? ' de ' + t : ''), plano: pick(PLANOS),
    ost: i === 0 ? t.toUpperCase() : p.startsWith('Punto') ? p.toUpperCase() : pick(['MIRA ESTO 👇', 'ESPERA…', 'AQUÍ VIENE LO BUENO', 'CLAVE 🔑', 'RESULTADO ✅'])
  }));
  const cta = pick(o.cta);
  tomas.push({ t0: st.dur - 3, t1: st.dur, que: 'Cierre + llamada a la acción: "' + cta + '"', plano: 'Primer plano a cámara, sonríe', ost: cta.toUpperCase() });
  st.guion = {
    tema: t, gancho: gancho(t), tomas, audio: pick(AUDIOS), cta,
    caption: n.e + ' ' + pick(['Esto me cambió todo con', 'Lo que aprendí sobre', 'Guárdalo si te interesa', 'Prueba esto con']) + ' ' + t + '.\n\n' +
      pick(['¿Cuál fue tu favorito? 👇', '¿Lo sabías? Cuéntame en los comentarios 👇', '¿Quieres la parte 2? Comenta "SÍ" 👇']) + '\n' + cta + ' ✨\n\n' + n.tags + ' #reels #parati'
  };
  pintar();
}

function pintar() {
  const g = st.guion;
  $('gancho').textContent = '“' + g.gancho + '”';
  $('gancho').classList.remove('pop'); void $('gancho').offsetWidth; $('gancho').classList.add('pop');
  $('tomas').replaceChildren(...g.tomas.map(s => {
    const li = document.createElement('li'), tm = document.createElement('time'), d = document.createElement('div');
    tm.textContent = s.t0 + '–' + s.t1 + 's';
    const b = document.createElement('b'); b.textContent = s.que;
    const sm = document.createElement('small'); sm.textContent = '🎥 ' + s.plano;
    const o = document.createElement('span'); o.className = 'ost'; o.textContent = s.ost;
    d.append(b, sm, o); li.append(tm, d); return li;
  }));
  $('audio').textContent = g.audio;
  $('caption').textContent = g.caption;
}

function textoPlano() {
  const g = st.guion;
  return '🎬 GUION · ' + st.nicho + ' · ' + st.dur + 's\n\n🪝 GANCHO (0-3s): ' + g.gancho + '\n\n' +
    g.tomas.map(s => '⏱ ' + s.t0 + '-' + s.t1 + 's · ' + s.que + '\n   🎥 ' + s.plano + '\n   🅰️ Texto: ' + s.ost).join('\n') +
    '\n\n🎵 ' + g.audio + '\n\n✍️ CAPTION:\n' + g.caption + '\n\n— Generado con Reto en 15 de @' + JL.HANDLE + ' · ' + JL.here;
}

$('generar').onclick = () => generar();
$('otroGancho').onclick = () => generar(true);
$('tema').addEventListener('keydown', e => { if (e.key === 'Enter') generar(); });
$('copiarCaption').onclick = () => JL.copy(st.guion.caption, 'Caption copiado ✓');
$('copiarTodo').onclick = () => JL.copy(textoPlano(), 'Guion copiado ✓');

/* guardados */
const LS = 'reto15-guardados';
const guardados = () => { try { return JSON.parse(localStorage.getItem(LS)) || []; } catch { return []; } };
function pintarGuardados() {
  const l = guardados(); $('guardadosBox').hidden = !l.length;
  $('guardados').replaceChildren(...l.map((g, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm ghost'; b.textContent = '⭐ ' + g.guion.gancho.slice(0, 60);
    b.onclick = () => { Object.assign(st, { nicho: g.nicho, obj: g.obj, dur: g.dur, guion: g.guion }); pintar(); };
    return b;
  }));
}
$('guardar').onclick = () => {
  const l = guardados(); l.unshift({ nicho: st.nicho, obj: st.obj, dur: st.dur, guion: st.guion });
  localStorage.setItem(LS, JSON.stringify(l.slice(0, 12))); pintarGuardados(); JL.toast('Guion guardado ⭐');
};

/* historia */
$('historia').onclick = () => {
  const c = JL.storyCard({ kicker: 'Mi próximo reel', emoji: NICHOS[st.nicho].e, title: '“' + st.guion.gancho + '”', sub: 'Guion de ' + st.dur + ' s generado en 1 clic. ¿Lo grabo? 👀', cta: 'Crea el tuyo: ' + JL.here.replace('https://', '') });
  JL.shareImage(c, 'mi-reel.png', 'Mi próximo reel');
};

/* teleprompter */
let tpVel = 38, tpY = 0, tpRun = true, tpRaf, tpLast;
function abrirTP() {
  const g = st.guion;
  $('tpTxt').textContent = [g.gancho, ...g.tomas.map(s => s.que), g.cta].join('\n\n');
  $('tpTxt').style.whiteSpace = 'pre-wrap';
  $('tp').hidden = false; tpY = innerHeight * .38; tpRun = true; tpLast = performance.now();
  document.documentElement.style.overflow = 'hidden';
  cancelAnimationFrame(tpRaf); tpRaf = requestAnimationFrame(tick); $('tpCerrar').focus();
}
function tick(now) {
  const dt = (now - tpLast) / 1000; tpLast = now;
  if (tpRun) tpY -= tpVel * dt;
  $('tpTxt').style.top = tpY + 'px';
  tpRaf = requestAnimationFrame(tick);
}
function cerrarTP() { $('tp').hidden = true; cancelAnimationFrame(tpRaf); document.documentElement.style.overflow = ''; $('prompter').focus(); }
$('prompter').onclick = abrirTP;
$('tpCerrar').onclick = cerrarTP;
$('tpPlay').onclick = () => (tpRun = !tpRun);
$('tpMas').onclick = () => (tpVel = Math.min(160, tpVel + 12));
$('tpMenos').onclick = () => (tpVel = Math.max(10, tpVel - 12));
$('tpEspejo').onclick = () => $('tp').classList.toggle('mirror');
document.addEventListener('keydown', e => {
  if ($('tp').hidden) return;
  if (e.key === 'Escape') cerrarTP();
  if (e.key === ' ') { e.preventDefault(); tpRun = !tpRun; }
});

pintarGuardados();
generar();
