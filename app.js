const PHONE = '12106413242';
const EMAIL = 'Ccastro@sggutters.com';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// English lives in the HTML; only Spanish (and JS-only strings) are listed here.
const ES = {
  skip:'Saltar al contenido', home:'Inicio', services:'Servicios', gallery:'Galería', colors:'Colores', financing:'Financiamiento', contact:'Contacto', freeQuote:'Cotización Gratis',
  badge:'San Antonio, TX • Servicios Premium', h1:'San Antonio, TX — Canaletas Seamless Premium',
  lead:'Protección de élite con canaletas seamless fabricadas en sitio e iluminación LED permanente controlada desde tu celular.',
  serving:'Servimos San Antonio y todas las áreas aledañas. Instalación profesional, varios colores disponibles, financiamiento disponible.',
  c1:'Canaletas Seamless', c2:'Guardas de Canaleta', c3:'Iluminación LED', c4:'Instalación Profesional', c5:'Financiamiento Disponible',
  requestQuote:'Solicitar Cotización', whatsapp:'Escríbenos por WhatsApp',
  s1:'Hogares Protegidos', s2:'Años de Experiencia', s3:'Tasa de Satisfacción', s4:'Financiamiento Desde', s4v:'$40/mes',
  offer:'Lo Que Ofrecemos', elite:'Servicios', servicesW:'de Élite',
  v1:'Canaletas Seamless 5" & 6"', d1:'Sistemas de canaletas a medida fabricados en sitio para un ajuste perfecto sin goteras.',
  v2:'Guardas de Canaleta', d2:'Sistemas de protección avanzados para mantener tus canaletas libres de desechos y obstrucciones.',
  v3:'Limpieza de Canaletas', d3:'Mantenimiento profesional para garantizar que tu sistema de drenaje funcione perfectamente.',
  v4:'Iluminación LED Permanente', d4:'Iluminación arquitectónica de alto nivel que permanece en tu hogar todo el año.',
  v5:'Iluminación con App', d5:'Controla los colores y patrones de iluminación directamente desde tu smartphone.',
  v6:'Fabricación en Sitio', d6:'Llevamos la fábrica a ti — cada pieza fabricada a medida para tu hogar.',
  v7:'Instalación Profesional', d7:'Equipo élite con años de experiencia en San Antonio y áreas aledañas.',
  v8:'Trabajo Garantizado', d8:'Tranquilidad con nuestra garantía integral en mano de obra y materiales.',
  know:'¿Sabías que...?', why:'Por Qué se Desbordan', overflow:'las Canaletas',
  overflowP:'No dejes que un pequeño problema se convierta en una reparación costosa. SkyGuard ofrece la solución completa — desde canaletas seamless de precisión hasta sistemas de guardia que mantienen el agua fluyendo.',
  o1:'Acumulación de Hojas y Desechos', o2:'Pendiente Incorrecta', o3:'Obstrucciones y Tapones', o4:'Canaletas Muy Pequeñas', o5:'Instalación Deficiente',
  portfolio:'Nuestro Portafolio', our:'Nuestro', work:'Trabajo',
  g1:'Flota SkyGuard', g2:'Instalación Premium', g3:'Detalle de Bajante', g4:'Canaletas Seamless', g5:'Nuestro Equipo en Acción', g6:'Proyecto Residencial', g7:'Cómo se Integra',
  personalize:'Personaliza tu Hogar', several:'Varios', colorOpts:'Colores Disponibles',
  colorsP:'Nuestras canaletas seamless vienen en una amplia variedad de colores para combinar perfectamente con el estilo de tu hogar.',
  avail:'Disponible en 20+ Colores',
  availP:'Desde blancos clásicos y neutros hasta acentos atrevidos, nuestras canaletas están disponibles en todo un espectro de colores de aluminio premium — todos resistentes a la decoloración.',
  tryIt:'Toca un color para verlo en la canaleta:',
  t1:'Acabado de aluminio resistente a la decoloración', t2:'Combina con cualquier estilo de hogar', t3:'Combinación de colores personalizada disponible', t4:'Todos los colores incluyen garantía',
  vary:'Los colores en pantalla pueden variar respecto al material real.',
  payLater:'Protege Ahora, Paga Después', easy:'Financiamiento', finW:'Fácil', availableW:'Disponible',
  finP:'¿Necesitas canaletas pero te preocupa el costo? ¡Podemos ayudarte! Aprovecha nuestras opciones de financiamiento fácil y mejora tu hogar hoy.',
  f3:'Instalación Profesional', f4:'Varios Colores', asLow:'Desde tan solo', perMonth:'/ mes',
  simple:'Protege tu hogar hoy sin romper el banco. Solicitud simple, aprobación rápida.', apply:'Aplicar Ahora',
  about:'Acerca de',
  aboutP:'En SkyGuard Gutters, nos enorgullece ayudar a los propietarios a proteger sus hogares con canaletas seamless de alta calidad e instalación profesional. Estamos comprometidos a brindar un servicio de élite, materiales premium y resultados duraderos en todo San Antonio y las áreas aledañas.',
  a1:'Instalación Rápida', a2:'Profesionales Certificados', a3:'Cumplimiento a Tiempo', a4:'Totalmente Asegurados',
  started:'Comienza Hoy', getA:'Obtén una', freeQ:'Cotización Gratis',
  joinP:'Únete al grupo élite de propietarios en San Antonio que protegen su inversión con SkyGuard. Sin compromiso — solo asesoramiento experto y un precio justo.',
  callText:'Llama / Texto', emailUs:'Escríbenos', follow:'Síguenos', servingW:'Servimos', area:'San Antonio, TX y Áreas Aledañas',
  quoteVia:'Cotiza vía', fName:'Nombre Completo', fPhone:'Número de Teléfono', fService:'Servicio Necesario', fAddress:'Dirección de la Propiedad', fMessage:'Mensaje (opcional)',
  msgPh:'Cuéntanos sobre tu proyecto...', send:'Enviar por WhatsApp', sendEmail:'¿Sin WhatsApp? Envíalo por correo',
  tagline:'Protección Élite para tu Hogar — San Antonio, TX', rights:'Todos los derechos reservados.', licensed:'San Antonio, TX · Licenciados y Asegurados',
  ask:'Pregúntame lo que quieras...'
};

const SERVICES = {
  g5:['Seamless Gutters 5"','Canaletas Seamless 5"'], g6:['Seamless Gutters 6"','Canaletas Seamless 6"'],
  guard:['Gutter Guards','Guardas de Canaleta'], clean:['Gutter Cleaning','Limpieza de Canaletas'],
  led:['Permanent LED Lighting','Iluminación LED Permanente'], app:['App Control Lighting','Iluminación con App'],
  full:['Full Package (Gutters + LED)','Paquete Completo (Canaletas + LED)'], finance:['Financing Inquiry','Consulta de Financiamiento']
};

// Names from the Senox chart shown beside the swatches; hex values are approximations.
const COLORS = [['30° White','#e8e9e3'],['Almond','#dbd3be'],['Antique Ivory','#d1bf9f'],['Clay','#a39f8c'],['Wicker','#cfbe9d'],['Light Bronze','#70675d'],['Royal Brown','#46352f'],['Musket Brown','#372e28'],['Dark Bronze','#3d3f39'],['Black','#141713'],['Tuxedo Gray','#4f524d'],['Dove Gray','#7f8584'],['Colonial Blue','#617683'],['Sherwood Green','#3a5e4c'],['Colonial Red','#683531'],['Copper Metallic','#c47a35']];

let lang = 'en';
try { lang = localStorage.getItem('lang') || (navigator.language.startsWith('es') ? 'es' : 'en'); } catch {}
const t = (en, es) => (lang === 'es' ? es : en);

const originals = new Map($$('[data-i18n]').map(el => [el, el.textContent]));
const placeholders = new Map($$('[data-i18n-ph]').map(el => [el, el.placeholder]));
const service = $('#quote select');

function applyLang() {
  document.documentElement.lang = lang;
  originals.forEach((en, el) => { el.textContent = t(en, ES[el.dataset.i18n] ?? en); });
  placeholders.forEach((en, el) => { el.placeholder = t(en, ES[el.dataset.i18nPh] ?? en); });
  $('#quote input[name=name]').placeholder = t('John Doe', 'Juan Pérez');
  $('#lang').textContent = t('🇪🇸 ES', '🇺🇸 EN');
  $('#lang').setAttribute('aria-label', t('Cambiar a español', 'Switch to English'));
  const selected = service.value;
  service.replaceChildren(new Option(t('Select a service...', 'Selecciona un servicio...'), ''),
    ...Object.entries(SERVICES).map(([key, names]) => new Option(t(...names), key)));
  service.value = selected;
  resetChat();
}

$('#lang').addEventListener('click', () => {
  lang = t('es', 'en');
  try { localStorage.setItem('lang', lang); } catch {}
  applyLang();
});

// Navigation
const menu = $('#menu'), burger = $('#burger');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$('a:not(.pill-gold)', menu).forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50%' });
$$('main section[id]').forEach(s => spy.observe(s));

// Color preview
const swatches = $('#swatches');
COLORS.forEach(([name, hex], i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.title = name; b.setAttribute('aria-label', name); b.style.setProperty('--s', hex);
  b.addEventListener('click', () => {
    $$('button', swatches).forEach(x => x.setAttribute('aria-pressed', x === b));
    $('.preview').style.setProperty('--gutter', hex);
    $('#colorName').textContent = name;
  });
  swatches.append(b);
  if (i === 0) b.click();
});

// Lightbox
const box = $('#lightbox'), boxImg = $('img', box), shots = $$('.zoom img');
let current = 0;
const show = i => {
  current = (i + shots.length) % shots.length;
  boxImg.src = shots[current].src; boxImg.alt = shots[current].alt;
};
shots.forEach((img, i) => img.closest('.zoom').addEventListener('click', () => { show(i); box.showModal(); }));
$('.lb-close', box).addEventListener('click', () => box.close());
$('.lb-prev', box).addEventListener('click', () => show(current - 1));
$('.lb-next', box).addEventListener('click', () => show(current + 1));
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

// Quote form
const form = $('#quote');
function quoteText() {
  const f = Object.fromEntries(new FormData(form));
  return [
    t('🛡️ *NEW QUOTE - SkyGuard Gutters*', '🛡️ *NUEVA COTIZACIÓN - SkyGuard Gutters*'), '',
    `👤 *${t('Name', 'Nombre')}:* ${f.name}`,
    `📋 *${t('Service', 'Servicio')}:* ${t(...SERVICES[f.service])}`,
    `📍 *${t('Address', 'Dirección')}:* ${f.address || 'N/A'}`,
    `📞 *${t('Phone', 'Teléfono')}:* ${f.phone}`,
    `💬 *${t('Message', 'Mensaje')}:* ${f.message || 'N/A'}`
  ].join('\n');
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(quoteText())}`;
  if (!window.open(url, '_blank')) location.href = url;
});
$('#emailQuote').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('Quote request', 'Solicitud de cotización'))}&body=${encodeURIComponent(quoteText())}`;
});
$$('[data-service]').forEach(a => a.addEventListener('click', () => { service.value = a.dataset.service; }));

// Assistant: keyword answers built only from facts stated on this page (no server needed)
const TOPICS = [
  { label:['Financing','Financiamiento'], re:/financ|month|payment|pay|credit|mensual|pago|cr[eé]dito/i,
    a:['Financing starts as low as $40/month, with a simple application and quick approval.','El financiamiento comienza desde $40 al mes, con solicitud simple y aprobación rápida.'] },
  { label:['Pricing','Precios'], re:/price|cost|quote|how much|precio|cost|cu[aá]nto|cotiza/i,
    a:['Quotes are free and depend on your home. Use the form under "Contact" or call 210-641-3242.','Las cotizaciones son gratis y dependen de tu hogar. Usa el formulario en "Contacto" o llama al 210-641-3242.'] },
  { label:['LED lighting','Luces LED'], re:/\bleds?\b|light|luz|luces|ilumina|\bapp\b/i,
    a:['We install permanent LED lighting that stays up all year. You control colors and patterns from your phone.','Instalamos iluminación LED permanente para todo el año. Controlas colores y patrones desde tu celular.'] },
  { label:['Gutters','Canaletas'], re:/gutter|guard|clean|leaf|canalet|guarda|limpi|hoja/i,
    a:['We offer 5" and 6" seamless gutters fabricated on-site, gutter guards and gutter cleaning.','Ofrecemos canaletas seamless de 5" y 6" fabricadas en sitio, guardas y limpieza de canaletas.'] },
  { label:['Colors','Colores'], re:/colou?rs?|colores/i,
    a:['There are 20+ aluminum colors, plus custom color matching. See the "Colors" section.','Hay más de 20 colores de aluminio y combinación personalizada. Mira la sección "Colores".'] },
  { label:['Schedule','Agendar'], re:/schedul|appointment|book|when|area|where|cita|agenda|cu[aá]ndo|d[oó]nde/i,
    a:['We serve San Antonio and surrounding areas. Call, text or WhatsApp 210-641-3242 to schedule.','Servimos San Antonio y áreas aledañas. Llama, envía texto o WhatsApp al 210-641-3242 para agendar.'] }
];
const log = $('#log'), chat = $('#chat'), toggle = $('#chatToggle');
function say(text, me = false) {
  const p = document.createElement('p');
  p.textContent = text; p.classList.toggle('me', me);
  log.append(p); log.scrollTop = log.scrollHeight;
}
function reply(q) {
  say(q, true);
  const hit = TOPICS.find(x => x.re.test(q));
  say(hit ? t(...hit.a) : t('I don\'t have an answer for that. Please call or text 210-641-3242, or email ' + EMAIL + '.', 'No tengo respuesta para eso. Llama o envía texto al 210-641-3242, o escribe a ' + EMAIL + '.'));
}
function resetChat() {
  log.replaceChildren();
  say(t("Hi! I'm the SkyGuard Assistant 🛡️ Ask me about seamless gutters, LED lighting, pricing, financing or scheduling.", '¡Hola! Soy el asistente de SkyGuard 🛡️ Pregúntame sobre canaletas, luces LED, precios, financiamiento o citas.'));
  $('#quick').replaceChildren(...TOPICS.map(topic => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = t(...topic.label);
    b.addEventListener('click', () => { say(b.textContent, true); say(t(...topic.a)); });
    return b;
  }));
}
function setChat(open) {
  chat.hidden = !open; toggle.setAttribute('aria-expanded', open);
  (open ? $('#chatInput') : toggle).focus();
}
toggle.addEventListener('click', () => setChat(chat.hidden));
$('#chatClose').addEventListener('click', () => setChat(false));
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#chatInput').value.trim();
  if (q) { reply(q); $('#chatInput').value = ''; }
});
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || box.open) return;
  setMenu(false);
  if (!chat.hidden) setChat(false);
});

// Scroll-in animation; content stays visible if JavaScript is off
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px' });
  $$('.title, .cards li, .grid button, .panel, .framed').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
}

$('#year').textContent = new Date().getFullYear();
applyLang();
onScroll();
