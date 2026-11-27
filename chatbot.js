/* Asistente virtual del portafolio. Autónomo: inyecta su propio HTML y CSS.
   Solo necesitas <script src="chatbot.js"></script> antes de </body>. */
(function () {
  'use strict';
  var CSS = ".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.bot{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:12px}\n.bot-fab{display:flex;align-items:center;gap:8px;padding:13px 20px;border:0;border-radius:99px;background:var(--accent);color:var(--on-accent);font:600 .97rem var(--body);cursor:pointer;box-shadow:0 8px 24px rgba(16,26,40,.28);transition:transform .15s}\n.bot-fab:hover{transform:translateY(-2px)}\n.bot-fab svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\n.bot-panel{width:min(390px,calc(100vw - 32px));height:min(560px,calc(100dvh - 140px));display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:0 20px 50px rgba(16,26,40,.3);overflow:hidden}\n.bot-panel[hidden]{display:none}\n.bot-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;background:var(--accent);color:var(--on-accent)}\n.bot-head strong{display:block;font:700 1.05rem var(--head)}\n.bot-head small{opacity:.85;font-size:.8rem}\n.bot-head button{border:0;background:none;color:inherit;font-size:1.8rem;line-height:1;cursor:pointer;width:34px;height:34px}\n.bot-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}\n.msg-b,.msg-u{max-width:86%;padding:10px 14px;border-radius:14px;font-size:.95rem;line-height:1.5;white-space:pre-line}\n.msg-b{align-self:flex-start;background:var(--tint);color:var(--ink);border-bottom-left-radius:4px}\n.msg-u{align-self:flex-end;background:var(--accent);color:var(--on-accent);border-bottom-right-radius:4px}\n.msg-b a{display:inline-block;margin:6px 6px 0 0;padding:4px 12px;border-radius:99px;background:var(--surface);border:1px solid var(--line);color:var(--accent);font-weight:600;font-size:.86rem;text-decoration:none}\n.msg-b a:hover{background:var(--bg)}\n.typing{display:flex;gap:4px;padding:14px}\n.typing i{width:7px;height:7px;border-radius:50%;background:var(--muted);animation:dot 1s infinite}\n.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}\n@keyframes dot{0%,60%,100%{opacity:.25}30%{opacity:1}}\n.bot-chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 16px 10px}\n.bot-chips button{border:1px solid var(--line);background:var(--bg);color:var(--ink);font:500 .84rem var(--body);padding:6px 12px;border-radius:99px;cursor:pointer}\n.bot-chips button:hover{border-color:var(--accent);color:var(--accent)}\n.bot-form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line)}\n.bot-form input{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit}\n.bot-form button{border:0;border-radius:8px;background:var(--accent);color:var(--on-accent);font:600 .92rem var(--body);padding:0 16px;cursor:pointer}\n@media(max-width:560px){.bot{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}.bot-fab span{display:none}.bot-fab{padding:14px}.bot-panel{height:min(560px,calc(100dvh - 110px))}}\n@media(prefers-reduced-motion:reduce){.typing i{animation:none}.bot-fab{transition:none}}\n.bot-form{border:0;border-top:1px solid var(--line);border-radius:0;background:transparent}\n.bot-nudge{max-width:240px;padding:10px 14px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:14px 14px 4px 14px;font-size:.9rem;line-height:1.45;box-shadow:0 8px 24px rgba(16,26,40,.2);cursor:pointer;animation:nudge .35s ease}\n.bot-nudge[hidden]{display:none}\n@keyframes nudge{from{opacity:0;transform:translateY(8px)}}\n@media(prefers-reduced-motion:reduce){.bot-nudge{animation:none}}";
  var HTML = "<div class=\"bot\" id=\"bot\">\n <div class=\"bot-panel\" id=\"botPanel\" role=\"dialog\" aria-label=\"Asistente virtual de Antonio Adolfo\" hidden>\n  <div class=\"bot-head\"><div><strong>Asistente de Antonio</strong><small>Respuestas sobre su perfil y servicios</small></div><button type=\"button\" id=\"botClose\" aria-label=\"Cerrar chat\">&times;</button></div>\n  <div class=\"bot-log\" id=\"botLog\" aria-live=\"polite\"></div>\n  <div class=\"bot-chips\" id=\"botChips\"></div>\n  <form class=\"bot-form\" id=\"botForm\" autocomplete=\"off\"><label class=\"sr\" for=\"botInput\">Escribe tu pregunta</label><input id=\"botInput\" placeholder=\"Escribe tu pregunta...\" maxlength=\"200\"><button type=\"submit\" aria-label=\"Enviar\">Enviar</button></form>\n </div>\n <button class=\"bot-fab\" type=\"button\" id=\"botOpen\" aria-expanded=\"false\" aria-controls=\"botPanel\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z\"/></svg><span>Preguntar</span></button>\n</div>";
  var WA = 'https://wa.me/18295893248', MAIL = 'mailto:antonioadolfo0827@gmail.com';
  function wa(t) { return WA + '?text=' + encodeURIComponent(t); }
  var SITE = {
    sheet: 'https://antonioadolfo27.github.io/cursosheetrock/#inicio',
    frutas: 'https://antonioadolfo27.github.io/FRUTAS-DEL-VALLE/',
    katty: 'https://antonioadolfo27.github.io/Katty-Florister-a/',
    li: 'https://www.linkedin.com/in/antonio-adolfo-a78980263/',
    ig: 'https://www.instagram.com/antoniooadolfo'
  };

  var name = '';
  try { name = sessionStorage.getItem('bot-name') || ''; } catch (e) {}
  function P(s) { return s.replace(/\{n\}/g, name ? ', ' + name : ''); }
  function hi() { var h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }

  /* ---------- Base de conocimiento ----------
     keys: raíces que activan el tema | t: respuesta o variantes | s: varios mensajes seguidos
     a: botones con enlace | n: sugerencias que aparecen después | m: respuesta a "cuéntame más" */
  var KB = [
    { keys: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'hey', 'que tal', 'como estas', 'como te va', 'como andas', 'que hay'],
      t: [function () { return hi() + '{n}. Todo bien por aquí, gracias por preguntar. ¿En qué te puedo ayudar?'; },
          function () { return '¡Hola{n}! Qué bueno tenerte por aquí. ¿Buscas algo en particular del trabajo de Antonio?'; }],
      n: ['Servicios', 'Proyectos', 'Necesito una página web'] },
    { keys: ['eres un bot', 'eres bot', 'eres humano', 'eres una persona', 'eres real', 'hablo con una persona', 'eres ia', 'inteligencia artificial', 'chatgpt', 'eres robot', 'persona real', 'eres antonio'],
      s: ['Te soy sincero: soy el asistente virtual del portafolio de Antonio, no una persona. Pero conozco bien su trabajo y puedo resolverte casi todo lo que ves aquí.', 'Si prefieres hablar con él directamente, con gusto te paso su WhatsApp.'],
      a: [['Hablar con Antonio', WA]], n: ['Servicios', 'Proyectos'] },
    { keys: ['como te llamas', 'cual es tu nombre', 'tu nombre', 'como te dicen'],
      t: 'No tengo un nombre propio, soy simplemente el asistente de Antonio. ¿Y tú, cómo te llamas?' },
    { keys: ['quien te creo', 'quien te hizo', 'quien te programo', 'quien te armo'],
      t: 'Me armó Antonio para este portafolio, justamente para atender a quien llega con preguntas cuando él no está conectado.', n: ['Servicios', 'Contacto'] },
    { keys: ['quien', 'perfil', 'sobre ti', 'sobre antonio', 'presenta', 'a que se dedica', 'que haces', 'que hace', 'ingeniero', 'dedicas', 'cuentame de'],
      t: 'Antonio Adolfo es Ingeniero en Sistemas de República Dominicana y desarrolla plataformas web y aplicaciones móviles. Su enfoque es que sean funcionales, seguras y fáciles de usar. Se mueve entre el frontend moderno y las apps multiplataforma.',
      a: [['Ver perfil', '#perfil']], n: ['Proyectos', 'Certificaciones', '¿Por qué contratarlo?'],
      m: 'Además de programar, tiene formación en redes y bases de datos, y cinco certificaciones que se pueden verificar en línea. ¿Quieres verlas o prefieres ver sus proyectos?' },
    { keys: ['servicio', 'ofrece', 'ofreces', 'puede hacer', 'puedes hacer', 'trabaja', 'hacer por', 'contratar', 'contrato'],
      s: ['Antonio ofrece tres cosas principales:', '1. Sitios y plataformas web: páginas institucionales, catálogos, tiendas en línea y sistemas a medida.\n2. Aplicaciones móviles con Flutter, para Android e iOS.\n3. Diseño de interfaces, con validación de datos y manejo cuidadoso de la información.', '¿Cuál se acerca más a lo que necesitas?'],
      a: [['Ver servicios', '#servicios']], n: ['Página web', 'App móvil', 'Diseño de interfaces'] },
    { keys: ['web', 'pagina', 'sitio', 'tienda', 'landing', 'ecommerce', 'catalogo', 'pagina web'],
      t: 'En web hace desde sitios institucionales y catálogos hasta tiendas en línea y sistemas a medida. Quedan rápidos, se adaptan a cualquier pantalla y están pensados para posicionarse en buscadores. Usa HTML, CSS, JavaScript y Python.',
      m: 'Por ejemplo, Frutas y Verduras Del Valle tiene catálogo por categorías y pedidos simples, y el Curso SheetRock organiza temario y módulos. Si me cuentas qué tipo de sitio necesitas, te oriento mejor.',
      n: ['Ver proyectos', 'Necesito una página web', '¿Cuánto cuesta?'] },
    { keys: ['movil', 'app', 'aplicacion', 'flutter', 'android', 'ios', 'celular', 'dart', 'firebase'],
      t: 'Para móvil trabaja con Flutter y Dart: una sola base de código para Android e iOS, conectada a bases de datos y servicios en la nube como Firebase, para que la información siempre esté sincronizada.',
      m: 'Si tienes una idea de app, lo mejor es contársela directamente a Antonio: con lo que quieras que haga, te dice cómo la plantearía.',
      a: [['Contarle mi idea', wa('Hola Antonio, vi tu portafolio y tengo una idea para una app móvil. ¿Podemos hablar?')]], n: ['Tecnologías', '¿Cuánto cuesta?'] },
    { keys: ['seguridad', 'seguro', 'segura', 'datos', 'proteg', 'privacidad'],
      t: 'La seguridad es parte de su forma de trabajar: valida los datos que ingresa el usuario, cuida la información y mantiene las bases de datos organizadas. Además tiene certificación como Administrador de Bases de Datos.',
      m: 'En la práctica significa revisar lo que el usuario escribe, pedir solo los datos necesarios y guardarlos con orden. Para un proyecto concreto, lo detallan en la propuesta.', n: ['Certificaciones', 'Proceso de trabajo'] },
    { keys: ['diseno', 'ui', 'ux', 'figma', 'prototipo', 'interfaz'],
      t: 'Antonio diseña interfaces pensadas para que nadie tenga que adivinar cómo usarlas. Trabaja con Figma y te muestra un prototipo para que lo apruebes antes de empezar a programar.', n: ['Proceso de trabajo', 'Ver proyectos'] },
    { keys: ['proyecto', 'trabajos', 'portafolio', 'portfolio', 'ejemplos', 'demo', 'hecho', 'ver proyectos'],
      s: ['Tiene tres sitios publicados que puedes abrir y probar ahora mismo:', '- Curso SheetRock DYS: plataforma de formación en plancha de yeso.\n- Frutas y Verduras Del Valle: tienda en línea de productos agrícolas.\n- Floristería Katty RD: catálogo digital de flores, dulces y peluches.', '¿Cuál te da más curiosidad?'],
      a: [['Curso SheetRock', SITE.sheet], ['Frutas del Valle', SITE.frutas], ['Floristería Katty', SITE.katty]], n: ['Cuéntame de SheetRock', 'Cuéntame de Frutas del Valle', 'Cuéntame de Katty'] },
    { keys: ['sheetrock', 'plancha', 'yeso', 'curso'],
      t: 'Curso SheetRock DYS es una plataforma de formación en línea para aprender la instalación profesional de plancha de yeso, con temario, módulos y acceso claro para el estudiante. Es el tipo de proyecto ideal si ofreces capacitaciones.',
      a: [['Abrir el sitio', SITE.sheet]], n: ['Frutas del Valle', 'Katty', 'Necesito algo parecido'] },
    { keys: ['frutas', 'verduras', 'valle', 'supermercado'],
      t: 'Frutas y Verduras Del Valle es una tienda en línea de productos agrícolas frescos, con catálogo ordenado por categorías y pedidos simples para el cliente. Sirve de ejemplo para cualquier negocio que quiera vender por internet.',
      a: [['Abrir el sitio', SITE.frutas]], n: ['SheetRock', 'Katty', 'Necesito una tienda en línea'] },
    { keys: ['floristeria', 'katty', 'flores', 'peluche', 'dulces'],
      t: 'Floristería Katty RD es un catálogo digital de flores, dulces y peluches, pensado para que el cliente elija y escriba por WhatsApp en pocos toques.',
      a: [['Abrir el sitio', SITE.katty]], n: ['SheetRock', 'Frutas del Valle', 'Necesito algo parecido'] },
    { keys: ['tecnologia', 'stack', 'lenguaje', 'herramienta', 'domina', 'sabe', 'html', 'css', 'javascript', 'python', 'sql', 'c#', 'programa'],
      s: ['Te lo cuento por niveles, con total honestidad:', '- Uso a diario: HTML5, CSS3, JavaScript, Python y Figma.\n- En consolidación: SQL, Flutter, Dart y Firebase.\n- Conocimiento base: C#, redes IP y de datos, análisis técnico en TI.'],
      a: [['Ver tecnologías', '#tecnologias']], n: ['Proyectos', 'Certificaciones'] },
    { keys: ['certific', 'estudio', 'formacion', 'titulo', 'diploma', 'redes', 'base de datos', 'preparacion', 'estudios'],
      t: 'Tiene cinco certificaciones que cualquiera puede verificar en línea: Técnico en Redes de Datos, Técnico en Redes IP, Administrador de Bases de Datos, Desarrollador Front-end y Analista Técnico en TI.',
      a: [['Ver certificaciones', '#perfil']], n: ['Tecnologías', '¿Por qué contratarlo?'] },
    { keys: ['proceso', 'metodo', 'como trabaja', 'como trabajas', 'pasos', 'etapas', 'metodologia', 'como funciona', 'como empiezo', 'como empezar', 'como comenzar'],
      s: ['Su proceso tiene cuatro pasos:', '1. Entender el problema: una conversación corta sobre qué necesitas, para quién y con qué plazo.\n2. Diseñar antes de programar: un boceto o prototipo que tú apruebas.\n3. Construir y probar, con entregas parciales.\n4. Publicar y acompañarte con ajustes y dudas.', 'Para empezar solo hay que escribirle y contarle tu idea.'],
      a: [['Escribirle ahora', wa('Hola Antonio, vi tu portafolio y quiero empezar un proyecto. ¿Podemos conversar?')]], n: ['¿Cuánto tarda?', '¿Cuánto cuesta?'] },
    { keys: ['precio', 'cuesta', 'costo', 'cotiz', 'tarifa', 'presupuesto', 'cobra', 'cobras', 'cuanto'],
      s: ['Buena pregunta. Antonio no publica tarifas fijas porque el costo depende de lo que necesites: no cuesta lo mismo una página sencilla que una tienda o una app.', 'Lo mejor es contarle tu idea y él te prepara una propuesta clara.'],
      a: [['Pedir cotización', wa('Hola Antonio, vi tu portafolio y quisiera una cotización para un proyecto.')], ['Usar el formulario', '#contacto']], n: ['¿Cuánto tarda?', 'Proceso de trabajo'] },
    { keys: ['contact', 'escribir', 'comunic', 'correo', 'email', 'mail', 'whatsapp', 'telefono', 'numero', 'llamar', 'linkedin', 'instagram', 'redes sociales', 'hablar con'],
      t: 'Claro. Puedes escribirle a Antonio por WhatsApp (+1 829 589 3248), por correo (antonioadolfo0827@gmail.com) o por LinkedIn e Instagram (@antoniooadolfo). Suele responder en menos de 24 horas.',
      a: [['WhatsApp', WA], ['Correo', MAIL], ['LinkedIn', SITE.li], ['Instagram', SITE.ig]] },
    { keys: ['disponible', 'disponibilidad', 'freelance', 'empleo', 'trabajo remoto', 'remoto', 'tiempo completo', 'colabora', 'vacante', 'contratarlo'],
      t: 'Sí, Antonio está disponible para proyectos freelance, colaboraciones y también para empleo. Trabaja con clientes locales y remotos desde República Dominicana.',
      a: [['Contar mi proyecto', '#contacto']], n: ['Servicios', '¿Cuánto cuesta?'] },
    { keys: ['ubicacion', 'donde', 'vive', 'pais', 'ciudad', 'republica dominicana', 'direccion', 'santo domingo'],
      t: 'Antonio trabaja desde República Dominicana, en Santo Domingo, y atiende tanto a clientes de aquí como a clientes remotos.' },
    { keys: ['tarda', 'plazo', 'demora', 'cuanto tiempo', 'en cuanto tiempo', 'entrega', 'responde', 'respuesta'],
      t: 'Responder, responde en menos de 24 horas. Los tiempos de entrega dependen del alcance de cada proyecto y se acuerdan desde la primera conversación, con entregas parciales para que veas el avance.',
      a: [['Escribirle', WA]] },
    { keys: ['experiencia', 'anos', 'edad', 'trayectoria', 'cuanto lleva'],
      t: 'Ese dato no lo tengo, así que prefiero no inventarlo. Lo que sí puedo mostrarte es lo que habla por él: proyectos publicados que puedes abrir y cinco certificaciones verificables.',
      n: ['Ver proyectos', 'Certificaciones'] },
    { keys: ['por que contratar', 'por que elegir', 'por que elegirlo', 'diferente', 'ventaja', 'por que tu', 'por que el', 'que lo hace', 'mejor opcion', 'contratarlo'],
      s: ['Lo que lo distingue, según lo que ves aquí:', '- Es Ingeniero en Sistemas, con formación en desarrollo, redes y bases de datos.\n- Tiene proyectos reales publicados que puedes abrir.\n- Diseña un prototipo que tú apruebas antes de programar.\n- Responde en menos de 24 horas y te acompaña después de publicar.'],
      a: [['Ver proyectos', '#proyectos']], n: ['Servicios', 'Contacto'] },
    { keys: ['negocio', 'empresa', 'pyme', 'emprendimiento', 'emprendedor', 'colmado', 'restaurante', 'tienda fisica'],
      t: 'Seguro que sí te puede ayudar. Sus proyectos publicados son negocios reales de aquí: una formación técnica, un comercio de productos agrícolas y una floristería. Cuéntale a qué se dedica el tuyo y te dice por dónde empezar.',
      a: [['Contarle mi caso', wa('Hola Antonio, vi tu portafolio. Tengo un negocio y me gustaría una página o app. ¿Hablamos?')]], n: ['Ver proyectos', '¿Cuánto cuesta?'] },
    { keys: ['mantenimiento', 'soporte', 'hosting', 'dominio', 'alojamiento', 'publicar', 'subir'],
      t: 'En su proceso entra la puesta en línea, los ajustes posteriores y la respuesta a dudas. Los detalles de dominio, hosting y mantenimiento los define con cada cliente, así que pregúntale cómo lo manejaría en tu caso.',
      a: [['Preguntarle', WA]] },
    { keys: ['seo', 'google', 'buscadores', 'posicionar', 'posicionamiento'],
      t: 'Los sitios que construye están pensados para posicionarse bien en buscadores: estructura limpia, carga rápida y que se vean bien en celular. El alcance exacto depende de cada proyecto.', n: ['Página web', '¿Cuánto cuesta?'] },
    { keys: ['ingles', 'idioma', 'english', 'habla'],
      t: 'Este portafolio está en español. Si necesitas trabajar en otro idioma, lo mejor es preguntárselo directamente a Antonio.', a: [['Preguntarle', WA]] },
    { keys: ['solo mirando', 'solo estoy viendo', 'curiosidad', 'conociendo', 'echando un vistazo', 'solo viendo', 'solo conociendo'],
      t: 'Perfecto, sin presión. Mira con calma. Si quieres un atajo, lo más visual son sus proyectos publicados; y si algo te llama la atención, me preguntas.', n: ['Ver proyectos', 'Tecnologías', 'Certificaciones'] },
    { keys: ['ayuda', 'ayudame', 'que sabes', 'que puedes', 'opciones', 'temas', 'menu'],
      t: 'Puedo contarte sobre los servicios de Antonio, sus proyectos, tecnologías, certificaciones, cómo trabaja, disponibilidad y cómo contactarlo. También puedo orientarte si tienes una idea para una web o una app. ¿Por dónde empezamos?',
      n: ['Servicios', 'Proyectos', 'Necesito una página web', 'Contacto'] },
    { keys: ['chiste', 'gracioso', 'broma', 'hazme reir'],
      t: ['¿Por qué los programadores prefieren el modo oscuro? Porque la luz atrae bugs. Aunque este portafolio te deja elegir el modo que quieras, con el botón de arriba.', 'Un programador va al súper y su pareja le dice: "Compra pan, y si hay huevos, trae seis". Volvió con seis panes, porque había huevos.'],
      n: ['Servicios', 'Proyectos'] },
    { keys: ['me gusta', 'que bonito', 'felicidades', 'excelente trabajo', 'buen trabajo', 'impresionante', 'genial', 'excelente', 'bacano', 'chevere', 'brutal'],
      t: ['Me alegra que te guste{n}. Si quieres decírselo a Antonio, o contarle un proyecto, aquí tienes cómo.', '¡Gracias{n}! Se nota que le puso cariño. ¿Te gustaría algo parecido para lo tuyo?'],
      a: [['Escribirle', WA]], n: ['Necesito una página web', 'Ver proyectos'] },
    { keys: ['tonto', 'estupido', 'inutil', 'no sirve', 'no entiendes', 'malo', 'pesimo'],
      t: 'Perdona si no te di lo que buscabas. Dime de otra forma qué necesitas y lo intento de nuevo, o si prefieres, escríbele directo a Antonio, que él sí te resuelve cualquier cosa.',
      a: [['WhatsApp', WA], ['Correo', MAIL]] },
    { keys: ['adios', 'chao', 'hasta luego', 'nos vemos', 'bye', 'hasta pronto', 'me voy'],
      t: ['Hasta luego{n}. Si más adelante quieres avanzar con tu idea, aquí estaré.', 'Un placer conversar{n}. Cuando quieras, Antonio está a un mensaje de distancia.'],
      a: [['Contactar a Antonio', '#contacto']] },
    { keys: ['gracias', 'muchas gracias', 'te agradezco', 'mil gracias', 'perfecto', 'listo'],
      t: ['De nada{n}. Para eso estoy.', 'Con gusto{n}. ¿Hay algo más en lo que te pueda ayudar?', 'Siempre a la orden{n}. Si te queda alguna duda, dime.'],
      n: ['Servicios', 'Contacto'] }
  ];

  var FALLBACKS = [
    { t: ['Mmm, esa no la tengo clara. ¿Me la puedes preguntar de otra forma?', 'Creo que no te entendí del todo. ¿Lo dices con otras palabras?'], n: ['Servicios', 'Proyectos', 'Contacto'] },
    { t: 'Sigo sin ubicar esa. Puedo ayudarte con servicios, proyectos, tecnologías, certificaciones, cómo trabaja Antonio o cómo contactarlo. Toca una de las opciones y seguimos.', n: ['Servicios', 'Proyectos', 'Tecnologías', 'Contacto'] },
    { t: 'Para esa pregunta lo mejor es hablar con Antonio directamente, que seguro te da una respuesta más completa que la mía.', a: [['WhatsApp', WA], ['Correo', MAIL]], n: ['Servicios', 'Proyectos'] }
  ];
  var START_CHIPS = ['Necesito una página web', 'Necesito una app', 'Solo estoy mirando', 'Ver proyectos'];

  /* ---------- Lógica de conversación ---------- */
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9# ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var rx = KB.map(function (e) { return e.keys.map(function (k) { return { k: k, r: new RegExp('(^| )' + esc(norm(k))) }; }); });
  var last = null, lastText = '', fails = 0;

  function pick(list) {
    if (!Array.isArray(list)) return list;
    var o = list[Math.floor(Math.random() * list.length)], tries = 0;
    while (typeof o === 'string' && o === lastText && list.length > 1 && tries++ < 5) o = list[Math.floor(Math.random() * list.length)];
    return o;
  }
  function resolve(v) { return typeof v === 'function' ? v() : v; }

  function fromEntry(e) {
    var msgs = e.s ? e.s.slice() : [resolve(pick(e.t))];
    lastText = msgs[0];
    return { msgs: msgs.map(P), a: e.a, n: e.n, e: e };
  }

  function lead(n) {
    var type = /app|movil|android|ios|celular/.test(n) ? 'app' : /tienda|vender|venta|ecommerce|catalogo|pedidos/.test(n) ? 'tienda' : /pagina|web|sitio|landing/.test(n) ? 'web' : '';
    var intro = ['¡Buena idea!', 'Claro que sí.', 'Perfecto.'][Math.floor(Math.random() * 3)];
    var map = {
      app: { m: [intro + ' Antonio desarrolla apps con Flutter: una sola base de código para Android e iOS.', 'Para darte una idea realista necesita saber qué debería hacer tu app y para quién. Cuéntaselo y te responde en menos de 24 horas.'], tag: 'una app móvil' },
      tienda: { m: [intro + ' Una tienda en línea es justo lo que hizo en Frutas y Verduras Del Valle: catálogo por categorías y pedidos simples.', 'Puedes abrirla para ver cómo se siente y, si te convence, contarle tu caso a Antonio.'], tag: 'una tienda en línea', link: ['Ver Frutas del Valle', SITE.frutas] },
      web: { m: [intro + ' Antonio hace sitios rápidos, que se ven bien en el celular y están pensados para buscadores.', '¿Es para presentar tu negocio, mostrar un catálogo o algo más a medida? Eso se lo puedes contar directamente y te orienta.'], tag: 'una página web' }
    };
    if (!type) return { msgs: ['¡Claro! Cuéntame un poco más: ¿qué tipo de proyecto tienes en mente?'], n: ['Una página web', 'Una app móvil', 'Una tienda en línea', 'No sé aún'] };
    var x = map[type], links = [['Escribirle a Antonio', wa('Hola Antonio, vi tu portafolio y me interesa ' + x.tag + '. ¿Podemos hablar?')]];
    if (x.link) links.unshift(x.link);
    return { msgs: x.m.map(P), a: links, n: ['¿Cuánto cuesta?', '¿Cuánto tarda?', 'Ver proyectos'], e: null };
  }

  function respond(q) {
    var n = norm(q), m;

    m = q.match(/(?:me llamo|mi nombre es)\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]{2,20})/i) || q.match(/\bsoy ([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,19})\b/);
    if (m && norm(m[1]).split(' ')[0].length > 1 && !/^(de|un|una|el|la|nuevo)$/.test(norm(m[1]))) {
      name = m[1].charAt(0).toUpperCase() + m[1].slice(1);
      try { sessionStorage.setItem('bot-name', name); } catch (e) {}
      return { msgs: ['Mucho gusto, ' + name + '. Qué bueno que estés por aquí.', '¿Qué te trae por el portafolio de Antonio: una idea para una web, una app, o solo mirando?'], n: START_CHIPS, e: null };
    }

    if (/^(si|claro|dale|ok|okay|vale|bueno|aja|adelante|por favor|de una)$/.test(n)) {
      return { msgs: ['Perfecto. ¿Sobre qué quieres que te cuente?'], n: (last && last.n) || START_CHIPS, e: last };
    }
    if (/^(no|nop|nada|ninguna|no gracias)$/.test(n)) {
      return { msgs: ['Sin problema{n}. Aquí sigo por si te surge algo.'].map(P), n: ['Servicios', 'Proyectos', 'Contacto'], e: null };
    }
    if (n.split(' ').length <= 4 && /^(mas|cuentame mas|dime mas|y eso|detalle|detalles|explica|explicame|amplia|y que mas|algo mas)/.test(n)) {
      if (last && last.m) return { msgs: [last.m], a: last.a, n: last.n, e: last };
      return { msgs: ['Claro. ¿Sobre qué tema quieres más detalle?'], n: (last && last.n) || ['Servicios', 'Proyectos', 'Tecnologías'], e: last };
    }
    if (/(necesito|quiero|busco|ocupo|requiero|me interesa|estoy interesad|tengo una idea|hacer una|crear una|desarrollar)/.test(n) &&
        /(app|movil|android|ios|tienda|vender|venta|pagina|web|sitio|landing|catalogo|algo parecido|no se aun|negocio)/.test(n) && !/(cuanto|cuesta|precio)/.test(n)) {
      return lead(n);
    }
    if (/(necesito|quiero|busco|ocupo)/.test(n) && n.split(' ').length <= 3) return lead(n);
    if (/^(no se aun|no estoy seguro|no se)$/.test(n)) {
      return { msgs: ['Es normal, casi todos empiezan así. Antonio parte justo de ahí: una conversación corta para entender qué necesitas.', 'Puedes escribirle con tu idea, aunque sea a medias.'], a: [['Escribirle', wa('Hola Antonio, vi tu portafolio. Tengo una idea pero aún no sé bien cómo plantearla. ¿Me ayudas?')]], n: ['Proceso de trabajo', 'Ver proyectos'], e: null };
    }

    var best = -1, score = 0;
    KB.forEach(function (e, i) {
      var s = 0;
      rx[i].forEach(function (x) { if (x.r.test(n)) s += 1 + (x.k.indexOf(' ') > -1 ? 2 : 0) + (x.k.length > 6 ? 1 : 0); });
      if (s > score) { score = s; best = i; }
    });
    if (best > -1) { fails = 0; return fromEntry(KB[best]); }

    var f = FALLBACKS[Math.min(fails, FALLBACKS.length - 1)]; fails++;
    return { msgs: [P(resolve(pick(f.t)))], a: f.a, n: f.n, e: null };
  }

  /* ---------- Interfaz ---------- */
  function init() {
    if (!document.getElementById('bot')) {
      var st = document.createElement('style'); st.id = 'botStyles'; st.textContent = CSS; document.head.appendChild(st);
      var w = document.createElement('div'); w.innerHTML = HTML; document.body.appendChild(w.firstElementChild);
    }
    var $ = function (id) { return document.getElementById(id); };
    var panel = $('botPanel'), log = $('botLog'), input = $('botInput'), openBtn = $('botOpen'), chips = $('botChips');
    var started = false, busy = false;

    function add(kind, text, links) {
      var d = document.createElement('div'); d.className = kind;
      d.appendChild(document.createTextNode(text));
      (links || []).forEach(function (l) {
        var a = document.createElement('a'); a.textContent = l[0]; a.href = l[1];
        if (l[1].indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
        else if (l[1].charAt(0) === '#') a.addEventListener('click', function () { if (window.innerWidth < 700) setOpen(false); });
        d.appendChild(a);
      });
      log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    }

    function setChips(list) {
      chips.innerHTML = '';
      (list || ['Servicios', 'Proyectos', 'Contacto']).slice(0, 4).forEach(function (s) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
        b.addEventListener('click', function () { ask(s); }); chips.appendChild(b);
      });
    }

    function typing() {
      var t = document.createElement('div'); t.className = 'msg-b typing'; t.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(t); log.scrollTop = log.scrollHeight; return t;
    }

    function say(msgs, links, next, done) {
      busy = true; chips.innerHTML = ''; var i = 0;
      (function step() {
        var t = typing();
        setTimeout(function () {
          t.remove();
          add('msg-b', msgs[i], i === msgs.length - 1 ? links : null); i++;
          if (i < msgs.length) step(); else { busy = false; setChips(next); if (done) done(); }
        }, Math.min(1500, 450 + msgs[i].length * 7));
      })();
    }

    function ask(q) {
      q = q.trim(); if (!q || busy) return false;
      add('msg-u', q);
      var r = respond(q);
      if (r.e !== undefined) last = r.e;
      say(r.msgs, r.a, r.n);
      return true;
    }

    function setOpen(open) {
      panel.hidden = !open; openBtn.setAttribute('aria-expanded', open);
      var nudge = $('botNudge'); if (nudge) nudge.hidden = true;
      if (open) {
        if (!started) {
          started = true;
          say([hi() + (name ? ', ' + name : '') + '. Soy el asistente de Antonio, encantado de saludarte.', 'Pregúntame lo que quieras sobre su trabajo. ¿Buscas una página web, una app, o estás conociendo su portafolio?'], null, START_CHIPS);
        }
        input.focus();
      } else openBtn.focus();
    }

    /* Mensaje de invitación, una sola vez por visita */
    var nudge = document.createElement('div'); nudge.className = 'bot-nudge'; nudge.id = 'botNudge'; nudge.hidden = true;
    nudge.textContent = '¿Tienes alguna pregunta? Estoy aquí para ayudarte.';
    openBtn.parentNode.insertBefore(nudge, openBtn);
    nudge.addEventListener('click', function () { setOpen(true); });
    var seen = false; try { seen = sessionStorage.getItem('bot-nudge'); } catch (e) {}
    if (!seen) setTimeout(function () {
      if (panel.hidden) {
        nudge.hidden = false; try { sessionStorage.setItem('bot-nudge', '1'); } catch (e) {}
        setTimeout(function () { nudge.hidden = true; }, 9000);
      }
    }, 12000);

    openBtn.addEventListener('click', function () { setOpen(panel.hidden); });
    $('botClose').addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) setOpen(false); });
    $('botForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy || !input.value.trim()) return;
      var v = input.value; input.value = ''; ask(v);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();