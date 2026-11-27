/* Asistente virtual del portafolio: responde con una base de conocimiento local, sin servidores ni claves. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var WA = 'https://wa.me/18295893248', MAIL = 'mailto:antonioadolfo0827@gmail.com';

  /* Edita aquí las respuestas. keys = raíces de palabras que activan la respuesta. */
  var KB = [
    { keys: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'hey'],
      t: 'Hola, soy el asistente de Antonio Adolfo. Puedo contarte sobre sus servicios, proyectos, tecnologías, certificaciones y cómo contactarlo. ¿Qué te interesa?' },
    { keys: ['quien', 'perfil', 'sobre ti', 'sobre antonio', 'presenta', 'a que se dedica', 'que haces', 'que hace', 'ingeniero', 'dedicas'],
      t: 'Antonio Adolfo es Ingeniero en Sistemas de República Dominicana y desarrollador web y móvil. Crea plataformas funcionales, seguras y fáciles de usar, con foco en frontend moderno y aplicaciones multiplataforma.',
      a: [['Ver perfil', '#perfil']] },
    { keys: ['servicio', 'ofrece', 'ofreces', 'puede hacer', 'puedes hacer', 'trabaja', 'hacer por', 'contratar', 'contrato'],
      t: 'Antonio ofrece tres servicios:\n1. Sitios y plataformas web: páginas institucionales, catálogos, tiendas en línea y sistemas a medida.\n2. Aplicaciones móviles con Flutter para Android e iOS.\n3. Diseño de interfaces con validación de datos y manejo cuidadoso de la información.',
      a: [['Ver servicios', '#servicios']] },
    { keys: ['web', 'pagina', 'sitio', 'tienda', 'landing', 'ecommerce', 'catalogo'],
      t: 'En web desarrolla sitios institucionales, catálogos, tiendas en línea y sistemas a medida: rápidos, adaptables a cualquier pantalla y listos para posicionarse en buscadores. Usa HTML, CSS, JavaScript y Python.' },
    { keys: ['movil', 'app', 'aplicacion', 'flutter', 'android', 'ios', 'celular', 'dart', 'firebase'],
      t: 'Para móvil usa Flutter y Dart con una sola base de código para Android e iOS, conectada a bases de datos y servicios en la nube como Firebase, para que la información esté siempre sincronizada.' },
    { keys: ['seguridad', 'seguro', 'segura', 'datos', 'proteg', 'privacidad'],
      t: 'La seguridad es parte del enfoque de Antonio: validación de datos, manejo cuidadoso de la información y bases de datos organizadas. Además es Administrador de Bases de Datos certificado.' },
    { keys: ['diseno', 'ui', 'ux', 'figma', 'prototipo', 'interfaz'],
      t: 'Diseña interfaces pensadas para que el usuario no tenga que adivinar nada. Trabaja con Figma y prototipos que el cliente aprueba antes de programar.' },
    { keys: ['proyecto', 'trabajos', 'portafolio', 'portfolio', 'ejemplos', 'demo', 'hecho'],
      t: 'Antonio tiene tres sitios publicados que puedes abrir ahora:\n- Curso SheetRock DYS: plataforma de formación en instalación de plancha de yeso.\n- Frutas y Verduras Del Valle: tienda en línea de productos agrícolas.\n- Floristería Katty RD: catálogo digital de flores, dulces y peluches.',
      a: [['Curso SheetRock', 'https://antonioadolfo27.github.io/cursosheetrock/#inicio'], ['Frutas del Valle', 'https://antonioadolfo27.github.io/FRUTAS-DEL-VALLE/'], ['Floristería Katty', 'https://antonioadolfo27.github.io/Katty-Florister-a/']] },
    { keys: ['sheetrock', 'plancha', 'yeso', 'curso'],
      t: 'Curso SheetRock DYS es una plataforma de formación en línea para la instalación profesional de plancha de yeso, con temario, módulos y acceso claro para el estudiante.',
      a: [['Abrir el sitio', 'https://antonioadolfo27.github.io/cursosheetrock/#inicio']] },
    { keys: ['frutas', 'verduras', 'valle', 'supermercado'],
      t: 'Frutas y Verduras Del Valle es una tienda en línea de productos agrícolas frescos, con catálogo ordenado por categorías y pedidos simples para el cliente.',
      a: [['Abrir el sitio', 'https://antonioadolfo27.github.io/FRUTAS-DEL-VALLE/']] },
    { keys: ['floristeria', 'katty', 'flores', 'peluche', 'dulces'],
      t: 'Floristería Katty RD es un catálogo digital de flores, dulces y peluches pensado para que el cliente elija y escriba por WhatsApp en pocos toques.',
      a: [['Abrir el sitio', 'https://antonioadolfo27.github.io/Katty-Florister-a/']] },
    { keys: ['tecnologia', 'stack', 'lenguaje', 'herramienta', 'domina', 'sabe', 'html', 'css', 'javascript', 'python', 'sql', 'c#', 'programa'],
      t: 'Su nivel por grupos:\n- Uso a diario: HTML5, CSS3, JavaScript, Python y Figma.\n- En consolidación: SQL, Flutter, Dart y Firebase.\n- Conocimiento base: C#, redes IP y de datos, análisis técnico en TI.',
      a: [['Ver tecnologías', '#tecnologias']] },
    { keys: ['certific', 'estudio', 'formacion', 'titulo', 'diploma', 'redes', 'base de datos', 'preparacion'],
      t: 'Cuenta con cinco certificaciones verificables en línea: Técnico en Redes de Datos, Técnico en Redes IP, Administrador de Bases de Datos, Desarrollador Front-end y Analista Técnico en TI.',
      a: [['Ver certificaciones', '#perfil']] },
    { keys: ['proceso', 'metodo', 'como trabaja', 'como trabajas', 'pasos', 'etapas', 'metodologia'],
      t: 'Su proceso tiene cuatro pasos: entender el problema, diseñar antes de programar, construir y probar con entregas parciales, y publicar con acompañamiento posterior.',
      a: [['Ver cómo trabaja', '#perfil']] },
    { keys: ['precio', 'cuesta', 'costo', 'cotiz', 'tarifa', 'presupuesto', 'cobra', 'cobras', 'cuanto'],
      t: 'El portafolio no publica tarifas fijas porque el costo depende del alcance de cada proyecto. Cuéntale a Antonio qué necesitas y te dará una propuesta.',
      a: [['Escribir por WhatsApp', WA], ['Formulario', '#contacto']] },
    { keys: ['contact', 'escribir', 'comunic', 'correo', 'email', 'mail', 'whatsapp', 'telefono', 'numero', 'llamar', 'linkedin', 'instagram', 'redes sociales'],
      t: 'Puedes contactar a Antonio por:\n- WhatsApp: +1 829 589 3248\n- Correo: antonioadolfo0827@gmail.com\n- LinkedIn e Instagram (@antoniooadolfo)\nResponde en menos de 24 horas.',
      a: [['WhatsApp', WA], ['Correo', MAIL], ['LinkedIn', 'https://www.linkedin.com/in/antonio-adolfo-a78980263/'], ['Instagram', 'https://www.instagram.com/antoniooadolfo']] },
    { keys: ['disponible', 'disponibilidad', 'freelance', 'empleo', 'trabajo remoto', 'remoto', 'tiempo completo', 'colabora', 'vacante', 'contratarlo'],
      t: 'Antonio está disponible para proyectos freelance, colaboraciones y empleo, y trabaja con clientes locales y remotos desde República Dominicana.',
      a: [['Contar mi proyecto', '#contacto']] },
    { keys: ['ubicacion', 'donde', 'vive', 'pais', 'ciudad', 'republica dominicana', 'direccion'],
      t: 'Antonio trabaja desde República Dominicana (Santo Domingo) y atiende clientes locales y remotos.' },
    { keys: ['responde', 'respuesta', 'tarda', 'cuando', 'plazo', 'demora'],
      t: 'Antonio responde en menos de 24 horas. Los plazos de entrega se definen en la primera conversación, según el alcance del proyecto.' },
    { keys: ['gracias', 'adios', 'chao', 'hasta luego', 'perfecto', 'genial', 'excelente'],
      t: 'Con gusto. Si quieres avanzar con tu idea, puedes escribirle a Antonio cuando quieras.',
      a: [['Contactar', '#contacto']] }
  ];

  var SUGG = ['¿Qué servicios ofreces?', 'Ver proyectos', '¿Qué tecnologías usas?', '¿Cómo te contacto?'];
  var FALLBACK = { t: 'No tengo una respuesta exacta para eso. Puedo ayudarte con servicios, proyectos, tecnologías, certificaciones, disponibilidad y contacto. Para algo más específico, escríbele directamente a Antonio.', a: [['WhatsApp', WA], ['Correo', MAIL]] };

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9# ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var rx = KB.map(function (e) { return e.keys.map(function (k) { return { k: k, r: new RegExp('(^| )' + esc(norm(k))) }; }); });

  function answer(q) {
    var n = norm(q), best = -1, score = 0;
    KB.forEach(function (e, i) {
      var s = 0;
      rx[i].forEach(function (x) { if (x.r.test(n)) s += 1 + (x.k.indexOf(' ') > -1 ? 2 : 0) + (x.k.length > 6 ? 1 : 0); });
      if (s > score) { score = s; best = i; }
    });
    return best > -1 ? KB[best] : FALLBACK;
  }

  var panel = $('botPanel'), log = $('botLog'), input = $('botInput'), openBtn = $('botOpen');
  var started = false, busy = false;

  function add(kind, text, links) {
    var d = document.createElement('div'); d.className = kind;
    d.appendChild(document.createTextNode(text));
    (links || []).forEach(function (l) {
      var a = document.createElement('a'); a.textContent = l[0]; a.href = l[1];
      if (/^(https?:|mailto:)/.test(l[1])) { if (l[1].indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; } }
      else a.addEventListener('click', function () { if (window.innerWidth < 700) setOpen(false); });
      d.appendChild(a);
    });
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }

  function ask(q) {
    q = q.trim(); if (!q || busy) return;
    add('msg-u', q); busy = true;
    var t = document.createElement('div'); t.className = 'msg-b typing'; t.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(t); log.scrollTop = log.scrollHeight;
    var r = answer(q);
    setTimeout(function () { t.remove(); add('msg-b', r.t, (r.a || []).map(function (x) { return x; })); busy = false; }, 450);
  }

  function setOpen(open) {
    panel.hidden = !open; openBtn.setAttribute('aria-expanded', open);
    if (open) {
      if (!started) { started = true; add('msg-b', 'Hola, soy el asistente virtual de Antonio Adolfo, Ingeniero en Sistemas. Pregúntame sobre sus servicios, proyectos o cómo trabajar con él.'); }
      input.focus();
    } else openBtn.focus();
  }

  $('botChips').innerHTML = '';
  SUGG.forEach(function (s) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
    b.addEventListener('click', function () { ask(s); }); $('botChips').appendChild(b);
  });
  openBtn.addEventListener('click', function () { setOpen(panel.hidden); });
  $('botClose').addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) setOpen(false); });
  $('botForm').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
})();
