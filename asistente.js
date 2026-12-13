/* ===== TIMP Tecnologías — asistente en consola =====
   Responde por palabras clave, sin servidor ni IA externa.
   Para sumar respuestas: agregar un objeto a INTENTS (el orden desempata). */
(function () {
  const MAIL = '<a href="mailto:timptecnologias@gmail.com">timptecnologias@gmail.com</a>';
  const IG = '<a href="https://www.instagram.com/timp.tecnologias/" target="_blank" rel="noopener">@timp.tecnologias</a>';

  // Cada respuesta es una lista de líneas. Las que empiezan con "- " se muestran como ítem.
  const INTENTS = [
    { id: 'ayuda', match: [/^(ayuda|help|comandos|menu|opciones|\?)$/], reply: [
      'Podés preguntarme cosas como:',
      '- ¿Qué hacen?',
      '- ¿Cuánto cuesta?',
      '- ¿Cómo funciona el asistente de cobros?',
      '- ¿Cómo trabajan? ¿Cuánto tarda?',
      '- ¿Cómo los contacto?',
      'Escribí <b>limpiar</b> para borrar la consola.'
    ] },
    { id: 'limpiar', match: [/^(limpiar|clear|cls|borrar)$/] },
    { id: 'precio', weight: 3, match: [/\bprecios?\b/, /\bcuesta\b/, /\bcostos?\b/, /cuanto (sale|cobran|seria|es)/, /\bpresupuesto/, /\btarifa/, /\bcaro\b/, /\bbarato\b/], reply: [
      'Depende de lo que necesites, así que no manejamos precios fijos.',
      'Después de una primera charla te pasamos un presupuesto por escrito, sin cargo y sin compromiso.',
      'Escribinos a ' + MAIL + ' y lo vemos.'
    ] },
    { id: 'formaPago', match: [/formas? de pago/, /como (se )?paga/, /como (les )?pago/, /\bcuotas\b/, /\bmensualidad/, /\babono\b/], reply: [
      'Según el proyecto: un pago por entrega o una mensualidad, por ejemplo para servicios que mantenemos funcionando.',
      'Todo queda claro en la propuesta escrita, antes de empezar.'
    ] },
    { id: 'plazos', match: [/\btarda/, /\bdemora/, /\bplazos?\b/, /cuanto tiempo/, /\bentregan?\b/, /para cuando/], reply: [
      'Depende del tamaño del proyecto. Los plazos te los pasamos por escrito en la propuesta, junto con el presupuesto.',
      'Durante el desarrollo te vamos mostrando avances, así no esperás a ciegas.'
    ] },
    { id: 'seguridad', match: [/\bsegur/, /\bprivacidad/, /\bcontrasena/, /\bclaves?\b/, /mis datos/], reply: [
      'Trabajamos con tu autorización y solo con el acceso que haga falta.',
      'En el caso del asistente de cobros, solo consulta movimientos y te avisa: no hace transferencias ni mueve tu plata.',
      'Si tenés una duda puntual, la charlamos antes de arrancar.'
    ] },
    { id: 'contacto', match: [/\bcontact/, /\bmail\b/, /\bcorreo/, /\bemail/, /\binstagram/, /\bhablar/, /\bescrib/, /\bllamar/, /\btelefono/, /\bnumero\b/, /\breunion/,
      /whatsapp (de ustedes|para hablar|de contacto)/, /(numero|celu|telefono).*whatsapp/], reply: [
      'Podés escribirnos por:',
      '- Mail: ' + MAIL,
      '- Instagram: ' + IG,
      'Te respondemos como equipo y sin compromiso.'
    ] },
    { id: 'cobros', match: [/\bcobr/, /\btransferenc/, /\bbancos?\b/, /\bbilletera/, /\bavisos?\b/, /mover (mi )?plata/, /\bplata\b/], reply: [
      'Es un ejemplo de lo que hacemos: cada vez que entra un pago, te llega un aviso con el monto y la hora, en segundos.',
      'También podés recibir un resumen diario con el total de lo que cobraste.',
      'Importante: solo consulta tus movimientos y te avisa. No hace transferencias ni mueve tu plata.',
      '¿Querés probarlo? Escribinos a ' + MAIL + '.'
    ] },
    { id: 'web', match: [/\bpaginas?\b/, /\bweb\b/, /\bsitios?\b/, /\btienda/, /\blanding/, /\becommerce|e-commerce/, /\binternet\b/, /\bgoogle\b/, /\bonline\b/], reply: [
      'Hacemos landing pages, sitios institucionales y tiendas online.',
      'Rápidos, prolijos y pensados para verse bien en el celular, que es donde te van a buscar.',
      'Si hoy tus clientes te buscan y no te encuentran, por ahí arrancamos.'
    ] },
    { id: 'automatizacion', match: [/\bautomatiz/, /\bn8n\b/, /\bia\b/, /inteligencia artificial/, /\bagentes?\b/, /\bbots?\b/, /\bchatbot/, /\bwhatsapp\b/, /\btelegram\b/, /\brepetitiv/, /\bplanillas?\b/, /\bexcel\b/, /\brecordatorio/], reply: [
      'Si hay una tarea que hacés todos los días igual, seguro se puede automatizar: copiar datos de un lado a otro, mandar recordatorios, contestar las mismas consultas.',
      'Armamos asistentes de WhatsApp y Telegram y conectamos tus herramientas para que los datos pasen solos.',
      '¿Qué tarea te gustaría dejar de hacer?'
    ] },
    { id: 'software', match: [/\bsoftware\b/, /\bsistemas?\b/, /\bturnos\b/, /\bstock\b/, /\bpedidos\b/, /a medida/, /\bapps?\b/, /\baplicacion/, /\bgestion\b/], reply: [
      'Armamos sistemas a medida: turnos, stock, clientes o pedidos.',
      'La idea es que el sistema se adapte a cómo trabaja tu equipo, y no al revés.'
    ] },
    { id: 'proceso', match: [/como trabajan/, /\bproceso/, /\bpasos\b/, /como (es|seria) (el|la)/, /como (empiezan|arrancan|arranco|empiezo)/], reply: [
      'Un proceso simple, sin vueltas:',
      '- 1. Charla sin compromiso: nos contás cómo trabajás y qué querés resolver.',
      '- 2. Propuesta clara: presupuesto por escrito con qué incluye, plazos y forma de pago.',
      '- 3. Desarrollo con avances: vas viendo el progreso y opinás en el camino.',
      '- 4. Entrega y acompañamiento: lo dejamos funcionando y seguimos disponibles.'
    ] },
    { id: 'ubicacion', match: [/\bdonde\b/, /\bremot/, /\bciudad/, /\bprovincia/, /\bargentina/, /\blejos\b/, /\bpresencial/, /\boficina/, /\binterior\b/], reply: [
      'Trabajamos 100 % remoto, con negocios de todo el país.',
      'Estés donde estés, podemos ayudarte.'
    ] },
    { id: 'tamano', match: [/\bchic[oa]s?\b/, /\bpeque/, /\bpymes?\b/, /\bemprend/, /\bgrandes?\b/, /\bempresas?\b/], reply: [
      'Trabajamos con emprendimientos, pymes y empresas con equipo.',
      'Arrancamos por lo que más tiempo te saca y crecemos desde ahí.'
    ] },
    { id: 'tecnologia', match: [/saber (de|algo de) tecnologia/, /no entiendo/, /no se nada/, /\btecnic/, /\bcomplicad/, /\bdificil/], reply: [
      'No necesitás saber nada de tecnología.',
      'Contanos qué te complica en el día a día y nosotros te proponemos la solución, sin tecnicismos.'
    ] },
    { id: 'portfolio', match: [/\bclientes\b/, /\bportfolio/, /\bproyectos\b/, /\btrabajos\b/, /\bejemplos?\b/, /que hicieron/], reply: [
      'Todavía no publicamos un portfolio.',
      'Un ejemplo de lo que armamos son los avisos de cobro en tiempo real. Si querés ver más, escribinos a ' + MAIL + ' y te contamos.'
    ] },
    { id: 'mantenimiento', match: [/\bmanten/, /\bsoporte/, /\bdespues\b/, /\bactualiz/, /\bhosting/, /\bdominio/], reply: [
      'Cuando entregamos, te explicamos cómo usarlo y seguimos disponibles.',
      'Si necesitás que lo mantengamos funcionando, se puede armar una mensualidad.'
    ] },
    { id: 'equipo', match: [/quienes son/, /\bequipo\b/, /\bnosotros\b/, /\bpersonas\b/, /que es timp/], reply: [
      'Somos TIMP Tecnologías, un equipo de desarrollo de 4 personas que trabaja de forma remota.',
      'Ayudamos a pymes, emprendedores y empresas a ordenar y hacer crecer su operación. Un solo equipo te acompaña de principio a fin.'
    ] },
    { id: 'nose', match: [/no se (que|bien|si)/, /\bidea\b/, /\brecomend/, /\bnecesito\b/, /\bayudame/, /\basesor/], reply: [
      'No hay problema, es lo más común.',
      'Contanos qué te complica en el día a día y lo pensamos juntos: ' + MAIL + ' o por Instagram ' + IG + '.'
    ] },
    { id: 'saludo', match: [/^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|que tal|como va|hey|holis)\b/], reply: [
      '¡Hola! ¿En qué te doy una mano?',
      'Podés preguntarme por servicios, precios, el asistente de cobros o cómo trabajamos.'
    ] },
    { id: 'gracias', match: [/\bgracias/, /\bgenial\b/, /\bbuenisimo/, /\bjoya\b/, /\bperfecto\b/, /\bdale\b/], reply: [
      '¡De nada! Si te quedó alguna duda, escribinos a ' + MAIL + '.'
    ] },
    { id: 'chau', match: [/\bchau\b/, /\badios\b/, /nos vemos/, /hasta luego/], reply: [
      '¡Nos vemos! Cuando quieras, acá estoy.'
    ] },
    { id: 'servicios', match: [/\bservicios?\b/, /\bhacen\b/, /\bofrecen\b/, /\bdedican\b/, /que (pueden|podes) hacer/], reply: [
      'Hacemos cuatro cosas:',
      '- Páginas web: landing pages, sitios institucionales y tiendas online.',
      '- Asistentes de WhatsApp y Telegram: avisos de cobro, recordatorios y respuestas a consultas frecuentes.',
      '- Software a medida: turnos, stock, clientes o pedidos.',
      '- Automatizaciones con IA: tus herramientas conectadas para que los datos pasen solos.',
      '¿Sobre cuál querés saber más?'
    ] }
  ];

  const MAIL_ADDR = 'timptecnologias@gmail.com';
  const IG_DM = 'https://ig.me/m/timp.tecnologias'; // abre el chat directo de Instagram

  // Cuando no sabemos la respuesta: ofrecer mandar la pregunta al equipo
  function fallback(question) {
    const actions = document.createElement('div');
    actions.className = 'consola__actions';

    const mail = document.createElement('a');
    mail.className = 'consola__action';
    mail.href = 'mailto:' + MAIL_ADDR +
      '?subject=' + encodeURIComponent('Consulta desde la web') +
      '&body=' + encodeURIComponent('Hola, equipo de TIMP. Les escribo desde la página web.\n\nMi pregunta: ' + question + '\n\n');
    mail.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>Enviar por mail';

    const ig = document.createElement('a');
    ig.className = 'consola__action consola__action--ghost';
    ig.href = IG_DM;
    ig.target = '_blank';
    ig.rel = 'noopener';
    ig.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>Mandar por Instagram';
    // Instagram no deja precargar el mensaje: copiamos la pregunta para que la peguen
    ig.addEventListener('click', () => {
      const done = () => addSystem('Copiamos tu pregunta. Pegala en el chat de Instagram que se abrió.');
      const fail = () => addSystem('Copiá tu pregunta y pegala en el chat de Instagram que se abrió.');
      try { navigator.clipboard.writeText(question).then(done, fail); } catch (e) { fail(); }
    });

    actions.append(mail, ig);
    return [
      'Esa no la sé responder todavía, pero el equipo sí.',
      'Mandanos tu pregunta y te respondemos personalmente:',
      actions
    ];
  }

  const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[¿?¡!.,;:()"']/g, ' ').replace(/\s+/g, ' ').trim();

  function findIntent(text) {
    const t = normalize(text);
    let best = null, bestScore = 0;
    for (const intent of INTENTS) {
      const score = intent.match.filter((re) => re.test(t)).length * (intent.weight || 1);
      if (score > bestScore) { best = intent; bestScore = score; }
    }
    return best;
  }

  // ----- Interfaz -----
  const root = document.querySelector('.asistente');
  if (!root) return;
  const toggle = root.querySelector('.asistente__toggle');
  const hint = root.querySelector('.asistente__hint');
  const panel = root.querySelector('.consola');
  const closeBtn = root.querySelector('.consola__close');
  const log = root.querySelector('.consola__log');
  const form = root.querySelector('.consola__form');
  const input = root.querySelector('.consola__input');
  const chips = root.querySelectorAll('.consola__chip');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let booted = false;
  let queue = Promise.resolve();
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion.matches ? 0 : ms));
  const scrollDown = () => { log.scrollTop = log.scrollHeight; };

  // Arma una burbuja con su etiqueta estilo consola ("vos ~ $" / "timp ›")
  function bubble(kind, label) {
    const row = document.createElement('div');
    row.className = 'consola__row consola__row--' + kind;
    const who = document.createElement('span');
    who.className = 'consola__who';
    who.setAttribute('aria-hidden', 'true');
    who.textContent = label;
    const body = document.createElement('div');
    body.className = 'consola__bubble';
    row.append(who, body);
    log.append(row);
    return body;
  }

  function addUser(text) {
    const p = document.createElement('p');
    p.textContent = text; // texto del visitante: nunca como HTML
    bubble('user', 'vos ~ $').append(p);
    scrollDown();
  }

  function addSystem(text) {
    const p = document.createElement('p');
    p.className = 'consola__sys';
    p.textContent = text;
    log.append(p);
    scrollDown();
  }

  async function addBot(lines) {
    const body = bubble('bot', 'timp ›');
    const cursor = document.createElement('span');
    cursor.className = 'consola__cursor';
    cursor.setAttribute('aria-hidden', 'true');
    body.append(cursor);
    scrollDown();
    await wait(450);
    for (const line of lines) {
      let node;
      if (typeof line !== 'string') node = line; // botones armados con createElement
      else {
        node = document.createElement('p');
        if (line.startsWith('- ')) { node.className = 'consola__item'; node.innerHTML = line.slice(2); }
        else node.innerHTML = line; // contenido fijo escrito por nosotros
      }
      body.insertBefore(node, cursor);
      scrollDown();
      await wait(110);
    }
    cursor.remove();
  }

  function ask(text) {
    const clean = text.trim().slice(0, 300);
    if (!clean) return;
    const intent = findIntent(clean);
    if (intent && intent.id === 'limpiar') {
      queue = queue.then(() => { log.innerHTML = ''; addSystem('consola limpia. Escribí ayuda para ver opciones.'); });
      return;
    }
    // En cola, para que la pregunta no aparezca arriba de una respuesta que se está escribiendo
    queue = queue.then(() => { addUser(clean); return addBot(intent ? intent.reply : fallback(clean)); });
  }

  function boot() {
    booted = true;
    addSystem('timp_asistente v1.0 · conectado');
    queue = queue.then(() => addBot([
      'Hola, soy el asistente de TIMP Tecnologías.',
      'Preguntame lo que quieras sobre lo que hacemos, o elegí una opción de abajo.'
    ]));
  }

  function setOpen(open) {
    panel.hidden = !open;
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar asistente de TIMP' : 'Abrir asistente de TIMP');
    hideHint();
    if (open) {
      if (!booted) boot();
      // En el celular no abrimos el teclado de entrada: primero que vean las opciones
      if (window.matchMedia('(min-width: 641px)').matches) input.focus();
    }
  }

  function hideHint() {
    hint.hidden = true;
    try { sessionStorage.setItem('timp-hint', '1'); } catch (e) {}
  }

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  hint.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => { setOpen(false); toggle.focus(); });
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ask(input.value);
    input.value = '';
  });
  chips.forEach((chip) => chip.addEventListener('click', () => ask(chip.dataset.q || chip.textContent)));

  // Globito de "¿Dudas?" una vez por visita
  let seen = false;
  try { seen = sessionStorage.getItem('timp-hint') === '1'; } catch (e) {}
  if (!seen) {
    setTimeout(() => { if (panel.hidden) hint.hidden = false; }, 4000);
    setTimeout(() => { if (!hint.hidden) hideHint(); }, 14000);
  }
})();
