/* ============================================================
   Sergi Sagrera — Portfolio
   Contenido trilingüe (ES / CA / EN) + datos estructurados
   ============================================================ */

// \u00a0 es un espacio duro y \u2060 (detrás de un guion) une las dos partes de la palabra:
// los dos evitan cortes de línea feos («Google / Analytics», «on- / page»). No se ven.
export const I18N = {
  es: {
    // título de la pestaña en la portada: index.astro pone este en el HTML y app.js lo cambia con el idioma
    title: "Sergi Sagrera — Desarrollador full-stack en Barcelona",
    nav: { about: "Sobre mí", experience: "Experiencia", projects: "Proyectos", stack: "Stack", contact: "Contacto" },
    ui: { theme: "Cambiar tema", menu: "Menú" },
    hero: {
      status: "Barcelona · +7 años",
      role: "Full-stack Developer",
      tagline: "Soy desarrollador full-\u2060stack de Barcelona. Me encargo del desarrollo web de DECOWOOD® y por mi cuenta he hecho tiendas online y portfolios de artistas.",
      ctaPrimary: "Ver proyectos",
      ctaSecondary: "Sobre mí"
    },
    marquee: ["Full-stack", "PHP", "Laravel", "Astro", "Vue.js", "JavaScript", "SQL", "PrestaShop", "WordPress", "SEO técnico", "E-commerce"],
    about: {
      heading: "Llevo más de seis años haciendo webs. Antes fui técnico informático.",
      p1: "Programo la parte que ves en el navegador y la que se ejecuta en el servidor. Trabajo con PHP, Laravel, Astro, JavaScript y SQL.",
      p2: "He trabajado sobre todo con tiendas online. Conozco bien WordPress y PrestaShop, y para PrestaShop hice un módulo de campos\u00a0personalizados.",
      p3: "En DECOWOOD® también he integrado Google\u00a0Analytics, Tag\u00a0Manager, Google\u00a0Ads y Meta\u00a0Ads, y me he ocupado de la analítica de las campañas de marketing."
    },
    experience: {
      heading: "Trayectoria",
      present: "Actualidad",
      cols: { dates: "Fechas", company: "Empresa", role: "Puesto", desc: "Funciones" },
      items: [
        { role: "Tech Frontend Manager", company: "DECOWOOD®", period: "Ene 2026 — Actualidad", current: true, desc: "Desarrollo y mantenimiento full-\u2060stack de la web, nuevas funcionalidades y adaptación de plantillas. Gestión técnica del SEO on-\u2060page: estructura, rendimiento y buenas prácticas. Coordinación de tareas web en el equipo de IT y soporte a marketing, logística y atención al cliente." },
        { role: "Web Developer Specialist", company: "DECOWOOD®", period: "Abr 2024 — Ene 2026", desc: "Maquetación y desarrollo responsive adaptando diseños a cualquier dispositivo. Optimización de rendimiento y SEO técnico. Integración de analítica y publicidad: Google\u00a0Analytics, Ads, Tag\u00a0Manager y Meta\u00a0Ads." },
        { role: "Programador Full\u00a0Stack", company: "DECOWOOD®", period: "Jun 2021 — Abr 2024", desc: "Desarrollo y mantenimiento de plataformas web y aplicaciones internas. Gestión de analítica web y datos para campañas de marketing digital. Soporte técnico de la infraestructura informática." },
        { role: "Programador de Soporte\u00a0IT\u00a0· Prácticas", company: "DECOWOOD®", period: "Jul 2020 — Jun 2021", desc: "Prácticas de programación y soporte IT." },
        { role: "Desarrollo web\u00a0· Proyectos\u00a0propios", company: "Freelance", period: "Sep 2023 — Actualidad", current: true, desc: "Proyectos web por cuenta propia para clientes: tiendas online, portfolios y sitios a medida. Algunos ejemplos son Tavola y el portfolio de Marta Rodríguez Rojas." },
        { role: "Programador Web", company: "Sweet Messages", period: "Jun 2021 — Sep 2026", desc: "Desarrollo y mantenimiento web para una tienda online de mensajes personalizados, en jornada parcial. Bootstrap, Git, PHP y PrestaShop." },
        { role: "Programación Web", company: "FOX&SOCKS", period: "Ago 2020 — Dic 2021", desc: "Desarrollo web para e-\u2060commerce con PrestaShop, Bootstrap y Git. Funcionalidades personalizadas y mantenimiento de la plataforma." },
        { role: "Técnico Informático", company: "Marelli", period: "Feb 2019 — Jul 2019", desc: "Mantenimiento y soporte de la infraestructura informática. Hardware, redes, seguridad de sistemas y soporte a usuarios." },
        { role: "Técnico de Impresión\u00a03D y\u00a0Modelado", company: "Join3D", period: "Nov 2018 — Feb 2019", desc: "Modelado y diseño de figuras para impresión\u00a03D. Preparación de archivos y operación de impresoras para prototipos y modelos finales." }
      ]
    },
    projects: {
      heading: "Proyectos seleccionados",
      view: "Visitar web",
      code: "Ver código",
      // proyectos con página propia (page): /proyectos/<page>/
      case: "Ver proyecto",
      items: [
        { name: "Daniel Esteban", shot: "/assets/shot-danielesteban.webp", shotW: 1200, kind: "Portfolio · Artista visual", year: "2026", desc: "Web portfolio multiidioma que diseñé y programé para el artista visual Daniel Esteban. Tema de WordPress a medida y un diseño sobrio que deja todo el protagonismo a la obra.", tags: ["Diseño web", "WordPress", "Multiidioma", "Portfolio"], url: "https://danielesteban.cat/", img: "Daniel Esteban — portfolio" },
        { name: "Marta Rodríguez Rojas", page: "marta-rodriguez-rojas", shot: "/assets/shot-marta.webp", shotW: 1706, kind: "Portfolio · Artista escénica", year: "2026", desc: "Web portfolio multiidioma que diseñé y programé para Marta Rodríguez Rojas, artista de escenografía, vestuario, iluminación y arte digital. Diseño limpio centrado en mostrar la obra visual.", tags: ["Diseño web", "Multiidioma", "Portfolio"], url: "https://martarodriguezrojas.com/es/", img: "Marta R. Rojas — portfolio" },
        { name: "DECOWOOD®", shot: "/assets/shot-decowood.webp", shotW: 1706, kind: "E-commerce · Mobiliario & decoración", year: "2020 - 2026", desc: "Desarrollo y mantenimiento full-\u2060stack de la web de DECOWOOD®, marca de mobiliario y decoración para el hogar. Nuevas funcionalidades, adaptación de plantillas, optimización de rendimiento y SEO técnico on-\u2060page.", tags: ["Full-stack", "SEO técnico", "Rendimiento", "E-commerce"], url: "https://decowood.com/es/", img: "DECOWOOD® — web" },
        { name: "Tavola", shot: "/assets/shot-tavola.webp", shotW: 1706, kind: "E-commerce · Floristería & Decoración", year: "2024 - 2025", desc: "Tienda online de floristería y decoración en Barcelona. Catálogo de ramos, centros de mesa, plantas y talleres, con desarrollo responsive y SEO técnico para mejorar el posicionamiento.", tags: ["PrestaShop", "PHP", "Responsive", "SEO"], url: "https://tavola.es/", img: "Tavola — tienda online" },
        { name: "Advanced Custom Fields", shot: "/assets/shot-acf.webp", shotW: 1200, kind: "Módulo PrestaShop · Open source", year: "2023", desc: "Módulo de PrestaShop que permite crear campos personalizados para productos, categorías y otros elementos del back-\u2060office. Construido con PHP y Vue.js.", tags: ["PHP", "Vue.js", "PrestaShop"], img: "ACF — módulo PrestaShop" }
      ]
    },
    stack: {
      heading: "Tecnologías",
      note: "Lo que uso en el trabajo y en mis proyectos.",
      groups: [
        { title: "Lenguajes", items: ["PHP", "JavaScript", "SQL", "HTML5", "CSS3"] },
        { title: "Frameworks", items: ["Laravel", "Astro", "Vue.js", "Bootstrap"] },
        { title: "CMS & E-commerce", items: ["PrestaShop", "WordPress"] },
        { title: "Marketing & Analítica", items: ["Google Analytics", "Tag Manager", "Google Ads", "Meta Ads"] },
        { title: "Herramientas", items: ["Git", "SEO técnico"] }
      ]
    },
    contact: {
      heading: "Escríbeme",
      sub: "Si quieres saber más de mi trabajo o de mi trayectoria, este es mi correo.",
      based: "Barcelona, España"
    },
    footer: { built: "Diseñada y programada por mí con Astro.", cookies: "Cookies" },
    cookies: {
      title: "Cookies",
      text: "Utilizo cookies propias y de terceros (Google\u00a0Analytics) para analizar de forma anónima el uso del sitio. Puedes aceptarlas, rechazarlas o configurarlas.",
      accept: "Aceptar",
      reject: "Rechazar",
      configure: "Configurar",
      save: "Guardar preferencias",
      necessary: "Necesarias",
      necessaryDesc: "Imprescindibles para que el sitio funcione (tema e idioma). No rastrean.",
      analytics: "Analítica",
      analyticsDesc: "Google Analytics (GA4) para medir las visitas y el uso de forma agregada.",
      always: "Siempre activas",
      policy: "Política de cookies"
    },
    cookiesPage: {
      title: "Política de cookies",
      updated: "Última actualización: diciembre de 2026",
      intro: "Esta política explica qué son las cookies, cuáles utiliza este sitio web y cómo puedes gestionarlas o retirar tu consentimiento.",
      responsibleTitle: "Responsable",
      responsibleText: "El responsable del tratamiento de los datos es Sergi Sagrera (sergisagrera.com). Para cualquier consulta puedes escribir a hola@sergisagrera.com.",
      transfer: "Al aceptar la analítica, Google LLC puede tratar datos fuera del Espacio Económico Europeo, amparándose en el marco de adecuación de datos UE–\u2060EE.\u00a0UU. vigente.",
      s1Title: "¿Qué son las cookies?",
      s1Text: "Las cookies son pequeños archivos que se almacenan en tu dispositivo al visitar una web. Sirven para que el sitio funcione, recordar preferencias o medir su uso.",
      s2Title: "¿Qué cookies uso?",
      s2Text: "Las cookies de analítica solo se cargan si das tu consentimiento. Las necesarias (tema, idioma y tu decisión sobre las cookies) se guardan en tu navegador y no te rastrean.",
      th: { name: "Cookie", provider: "Proveedor", purpose: "Finalidad", duration: "Duración" },
      rows: [
        { name: "_ga", provider: "Google Analytics", purpose: "Distinguir usuarios de forma anónima", duration: "2 años" },
        { name: "_ga_*", provider: "Google Analytics", purpose: "Mantener el estado de la sesión", duration: "2 años" },
        { name: "ss-theme · ss-lang", provider: "Este sitio", purpose: "Recordar tema e idioma (no rastrea)", duration: "Persistente" },
        { name: "ss-consent", provider: "Este sitio", purpose: "Recordar tu decisión sobre las cookies (no rastrea)", duration: "12 meses" }
      ],
      s3Title: "Base legal",
      s3Text: "Las cookies analíticas solo se activan con tu consentimiento explícito. Hasta que aceptas, Google Analytics no se carga, no envía ningún dato y no guarda ninguna cookie de análisis.",
      s4Title: "Gestionar o retirar el consentimiento",
      s4Text: "Puedes cambiar tu decisión cuando quieras desde el enlace «Cookies» del pie de página, o borrando las cookies desde la configuración de tu navegador.",
      s5Title: "Más información",
      s5Text: "Consulta cómo Google trata los datos en sus políticas de privacidad.",
      back: "Volver al inicio"
    },
    notFound: {
      title: "Página no encontrada",
      heading: "Esta página no existe",
      text: "Puede que la dirección esté mal escrita o que la página se haya movido.",
      back: "Volver al inicio"
    },
    // páginas de proyecto (/proyectos/…): las etiquetas. Los textos de cada una están en casos.js
    caseUI: { back: "Proyectos", year: "Año", kind: "Tipo", role: "Qué hice", tech: "Tecnologías", langs: "Idiomas" }
  },

  ca: {
    title: "Sergi Sagrera — Desenvolupador full-stack a Barcelona",
    nav: { about: "Sobre mi", experience: "Experiència", projects: "Projectes", stack: "Stack", contact: "Contacte" },
    ui: { theme: "Canviar el tema", menu: "Menú" },
    hero: {
      status: "Barcelona · +7 anys",
      role: "Full-stack Developer",
      tagline: "Soc desenvolupador full-\u2060stack de Barcelona. Porto el desenvolupament web de DECOWOOD® i pel meu compte he fet botigues online i portfolios d'artistes.",
      ctaPrimary: "Veure projectes",
      ctaSecondary: "Sobre mi"
    },
    marquee: ["Full-stack", "PHP", "Laravel", "Astro", "Vue.js", "JavaScript", "SQL", "PrestaShop", "WordPress", "SEO tècnic", "E-commerce"],
    about: {
      heading: "Fa més de sis anys que faig webs. Abans era tècnic informàtic.",
      p1: "Programo la part que veus al navegador i la que s'executa al servidor. Treballo amb PHP, Laravel, Astro, JavaScript i SQL.",
      p2: "He treballat sobretot amb botigues online. Conec bé WordPress i PrestaShop, i per a PrestaShop vaig fer un mòdul de camps\u00a0personalitzats.",
      p3: "A DECOWOOD® també he integrat Google\u00a0Analytics, Tag\u00a0Manager, Google\u00a0Ads i Meta\u00a0Ads, i m'he ocupat de l'analítica de les campanyes de màrqueting."
    },
    experience: {
      heading: "Trajectòria",
      present: "Actualitat",
      cols: { dates: "Dates", company: "Empresa", role: "Càrrec", desc: "Funcions" },
      items: [
        { role: "Tech Frontend Manager", company: "DECOWOOD®", period: "Gen. 2026 — Actualitat", current: true, desc: "Desenvolupament i manteniment full-\u2060stack del web, noves funcionalitats i adaptació de plantilles. Gestió tècnica del SEO on-\u2060page: estructura, rendiment i bones pràctiques. Coordinació de tasques web a l'equip d'IT i suport a màrqueting, logística i atenció al client." },
        { role: "Web Developer Specialist", company: "DECOWOOD®", period: "Abr. 2024 — Gen. 2026", desc: "Maquetació i desenvolupament responsive adaptant dissenys a qualsevol dispositiu. Optimització de rendiment i SEO tècnic. Integració d'analítica i publicitat: Google\u00a0Analytics, Ads, Tag\u00a0Manager i Meta\u00a0Ads." },
        { role: "Programador Full\u00a0Stack", company: "DECOWOOD®", period: "Juny 2021 — Abr. 2024", desc: "Desenvolupament i manteniment de plataformes web i aplicacions internes. Gestió d'analítica web i dades per a campanyes de màrqueting digital. Suport tècnic de la infraestructura informàtica." },
        { role: "Programador de Suport\u00a0IT\u00a0· Pràctiques", company: "DECOWOOD®", period: "Jul. 2020 — Juny 2021", desc: "Pràctiques de programació i suport IT." },
        { role: "Desenvolupament web\u00a0· Projectes\u00a0propis", company: "Freelance", period: "Set. 2023 — Actualitat", current: true, desc: "Projectes web pel meu compte per a clients: botigues online, portfolios i llocs a mida. Alguns exemples són Tavola i el portfolio de la Marta Rodríguez Rojas." },
        { role: "Programador Web", company: "Sweet Messages", period: "Juny 2021 — Set. 2026", desc: "Desenvolupament i manteniment web per a una botiga online de missatges personalitzats, a jornada parcial. Bootstrap, Git, PHP i PrestaShop." },
        { role: "Programació Web", company: "FOX&SOCKS", period: "Ag. 2020 — Des. 2021", desc: "Desenvolupament web per a e-\u2060commerce amb PrestaShop, Bootstrap i Git. Funcionalitats personalitzades i manteniment de la plataforma." },
        { role: "Tècnic Informàtic", company: "Marelli", period: "Febr. 2019 — Jul. 2019", desc: "Manteniment i suport de la infraestructura informàtica. Maquinari, xarxes, seguretat de sistemes i suport a usuaris." },
        { role: "Tècnic d'Impressió\u00a03D i\u00a0Modelatge", company: "Join3D", period: "Nov. 2018 — Febr. 2019", desc: "Modelatge i disseny de figures per a impressió\u00a03D. Preparació d'arxius i operació d'impressores per a prototips i models finals." }
      ]
    },
    projects: {
      heading: "Projectes seleccionats",
      view: "Visitar web",
      code: "Veure codi",
      case: "Veure projecte",
      items: [
        { name: "Daniel Esteban", shot: "/assets/shot-danielesteban.webp", shotW: 1200, kind: "Portfolio · Artista visual", year: "2026", desc: "Web portfolio multiidioma que vaig dissenyar i programar per a l'artista visual Daniel Esteban. Tema de WordPress a mida i un disseny sobri que deixa tot el protagonisme a l'obra.", tags: ["Disseny web", "WordPress", "Multiidioma", "Portfolio"], url: "https://danielesteban.cat/", img: "Daniel Esteban — portfolio" },
        { name: "Marta Rodríguez Rojas", page: "marta-rodriguez-rojas", shot: "/assets/shot-marta.webp", shotW: 1706, kind: "Portfolio · Artista escènica", year: "2026", desc: "Web portfolio multiidioma que vaig dissenyar i programar per a la Marta Rodríguez Rojas, artista d'escenografia, vestuari, il·luminació i art digital. Disseny net centrat a mostrar l'obra visual.", tags: ["Disseny web", "Multiidioma", "Portfolio"], url: "https://martarodriguezrojas.com/es/", img: "Marta R. Rojas — portfolio" },
        { name: "DECOWOOD®", shot: "/assets/shot-decowood.webp", shotW: 1706, kind: "E-commerce · Mobiliari & decoració", year: "2020 - 2026", desc: "Desenvolupament i manteniment full-\u2060stack del web de DECOWOOD®, marca de mobiliari i decoració per a la llar. Noves funcionalitats, adaptació de plantilles, optimització de rendiment i SEO tècnic on-\u2060page.", tags: ["Full-stack", "SEO tècnic", "Rendiment", "E-commerce"], url: "https://decowood.com/es/", img: "DECOWOOD® — web" },
        { name: "Tavola", shot: "/assets/shot-tavola.webp", shotW: 1706, kind: "E-commerce · Floristeria & Decoració", year: "2024 - 2025", desc: "Botiga online de floristeria i decoració a Barcelona. Catàleg de rams, centres de taula, plantes i tallers, amb desenvolupament responsive i SEO tècnic per millorar el posicionament.", tags: ["PrestaShop", "PHP", "Responsive", "SEO"], url: "https://tavola.es/", img: "Tavola — botiga online" },
        { name: "Advanced Custom Fields", shot: "/assets/shot-acf.webp", shotW: 1200, kind: "Mòdul PrestaShop · Open source", year: "2023", desc: "Mòdul de PrestaShop que permet crear camps personalitzats per a productes, categories i altres elements del back-\u2060office. Construït amb PHP i Vue.js.", tags: ["PHP", "Vue.js", "PrestaShop"], img: "ACF — mòdul PrestaShop" }
      ]
    },
    stack: {
      heading: "Tecnologies",
      note: "El que faig servir a la feina i als meus projectes.",
      groups: [
        { title: "Llenguatges", items: ["PHP", "JavaScript", "SQL", "HTML5", "CSS3"] },
        { title: "Frameworks", items: ["Laravel", "Astro", "Vue.js", "Bootstrap"] },
        { title: "CMS & E-commerce", items: ["PrestaShop", "WordPress"] },
        { title: "Màrqueting & Analítica", items: ["Google Analytics", "Tag Manager", "Google Ads", "Meta Ads"] },
        { title: "Eines", items: ["Git", "SEO tècnic"] }
      ]
    },
    contact: {
      heading: "Escriu-me",
      sub: "Si vols saber més de la meva feina o de la meva trajectòria, aquest és el meu correu.",
      based: "Barcelona, Espanya"
    },
    footer: { built: "Dissenyat i programat per mi amb Astro.", cookies: "Cookies" },
    cookies: {
      title: "Cookies",
      text: "Faig servir cookies pròpies i de tercers (Google\u00a0Analytics) per analitzar l'ús del web de manera anònima. Les pots acceptar, rebutjar o configurar.",
      accept: "Acceptar",
      reject: "Rebutjar",
      configure: "Configurar",
      save: "Desar preferències",
      necessary: "Necessàries",
      necessaryDesc: "Imprescindibles perquè el lloc funcioni (tema i idioma). No rastregen.",
      analytics: "Analítica",
      analyticsDesc: "Google Analytics (GA4) per mesurar les visites i l'ús de manera agregada.",
      always: "Sempre actives",
      policy: "Política de cookies"
    },
    cookiesPage: {
      title: "Política de cookies",
      updated: "Última actualització: desembre de 2026",
      intro: "Aquesta política explica què són les cookies, quines utilitza aquest lloc web i com pots gestionar-les o retirar el teu consentiment.",
      responsibleTitle: "Responsable",
      responsibleText: "El responsable del tractament de les dades és Sergi Sagrera (sergisagrera.com). Per a qualsevol consulta pots escriure a hola@sergisagrera.com.",
      transfer: "En acceptar l'analítica, Google LLC pot tractar dades fora de l'Espai Econòmic Europeu, emparant-se en el marc d'adequació de dades UE–\u2060EUA vigent.",
      s1Title: "Què són les cookies?",
      s1Text: "Les cookies són petits arxius que es desen al teu dispositiu en visitar un web. Serveixen perquè el lloc funcioni, recordar preferències o mesurar-ne l'ús.",
      s2Title: "Quines cookies faig servir?",
      s2Text: "Les cookies d'analítica només es carreguen si hi dones el consentiment. Les necessàries (tema, idioma i la teva decisió sobre les cookies) es desen al teu navegador i no et rastregen.",
      th: { name: "Cookie", provider: "Proveïdor", purpose: "Finalitat", duration: "Durada" },
      rows: [
        { name: "_ga", provider: "Google Analytics", purpose: "Distingir usuaris de manera anònima", duration: "2 anys" },
        { name: "_ga_*", provider: "Google Analytics", purpose: "Mantenir l'estat de la sessió", duration: "2 anys" },
        { name: "ss-theme · ss-lang", provider: "Aquest lloc", purpose: "Recordar tema i idioma (no rastreja)", duration: "Persistent" },
        { name: "ss-consent", provider: "Aquest lloc", purpose: "Recordar la teva decisió sobre les cookies (no rastreja)", duration: "12 mesos" }
      ],
      s3Title: "Base legal",
      s3Text: "Les cookies analítiques només s'activen amb el teu consentiment explícit. Fins que no acceptes, Google Analytics no es carrega, no envia cap dada i no desa cap cookie d'anàlisi.",
      s4Title: "Gestionar o retirar el consentiment",
      s4Text: "Pots canviar la teva decisió quan vulguis des de l'enllaç «Cookies» del peu de pàgina, o esborrant les cookies des de la configuració del navegador.",
      s5Title: "Més informació",
      s5Text: "Consulta com Google tracta les dades a les seves polítiques de privacitat.",
      back: "Tornar a l'inici"
    },
    notFound: {
      title: "Pàgina no trobada",
      heading: "Aquesta pàgina no existeix",
      text: "Potser l'adreça està mal escrita o la pàgina s'ha mogut.",
      back: "Tornar a l'inici"
    },
    caseUI: { back: "Projectes", year: "Any", kind: "Tipus", role: "Què vaig fer", tech: "Tecnologies", langs: "Idiomes" }
  },

  en: {
    title: "Sergi Sagrera — Full-stack Developer in Barcelona",
    nav: { about: "About", experience: "Experience", projects: "Projects", stack: "Stack", contact: "Contact" },
    ui: { theme: "Switch theme", menu: "Menu" },
    hero: {
      status: "Barcelona · 7+ years",
      role: "Full-stack Developer",
      tagline: "I'm a full-\u2060stack developer from Barcelona. I\u00a0lead web development at DECOWOOD®, and as a freelancer I've built online stores and portfolios for artists.",
      ctaPrimary: "See projects",
      ctaSecondary: "About me"
    },
    marquee: ["Full-stack", "PHP", "Laravel", "Astro", "Vue.js", "JavaScript", "SQL", "PrestaShop", "WordPress", "Technical SEO", "E-commerce"],
    about: {
      heading: "I've been building websites for over six years. Before that, I\u00a0was an IT technician.",
      p1: "I code what you see in the browser and what runs on the server. I work with PHP, Laravel, Astro, JavaScript and SQL.",
      p2: "Most of my experience is with online stores. I know WordPress and PrestaShop well, and I built a custom fields module for PrestaShop.",
      p3: "At DECOWOOD® I've also set up Google\u00a0Analytics, Tag\u00a0Manager, Google\u00a0Ads and Meta\u00a0Ads, and handled the analytics for marketing campaigns."
    },
    experience: {
      heading: "Experience",
      present: "Present",
      cols: { dates: "Dates", company: "Company", role: "Role", desc: "Responsibilities" },
      items: [
        { role: "Tech Frontend Manager", company: "DECOWOOD®", period: "Jan 2026 — Present", current: true, desc: "Full-\u2060stack development and maintenance of the website, new features and template adaptation. Technical on-\u2060page SEO: structure, performance and best practices. Coordinating web tasks across the IT team and supporting marketing, logistics and customer care." },
        { role: "Web Developer Specialist", company: "DECOWOOD®", period: "Apr 2024 — Jan 2026", desc: "Responsive layout and development, adapting designs to any device. Performance optimization and technical SEO. Analytics and advertising integration: Google\u00a0Analytics, Ads, Tag\u00a0Manager and Meta\u00a0Ads." },
        { role: "Full\u00a0Stack Developer", company: "DECOWOOD®", period: "Jun 2021 — Apr 2024", desc: "Development and maintenance of web platforms and internal applications. Web analytics and data management for digital marketing campaigns. Technical support of the IT infrastructure." },
        { role: "IT Support Developer\u00a0· Internship", company: "DECOWOOD®", period: "Jul 2020 — Jun 2021", desc: "Internship in programming and IT support." },
        { role: "Web Development\u00a0· Own\u00a0projects", company: "Freelance", period: "Sep 2023 — Present", current: true, desc: "Freelance web projects for clients: online stores, portfolios and custom sites. Examples include Tavola and Marta Rodríguez Rojas's portfolio." },
        { role: "Web Developer", company: "Sweet Messages", period: "Jun 2021 — Sep 2026", desc: "Web development and maintenance for an online store of personalized messages, part-\u2060time. Bootstrap, Git, PHP and PrestaShop." },
        { role: "Web Development", company: "FOX&SOCKS", period: "Aug 2020 — Dec 2021", desc: "E-\u2060commerce web development with PrestaShop, Bootstrap and Git. Custom features and platform maintenance." },
        { role: "IT Technician", company: "Marelli", period: "Feb 2019 — Jul 2019", desc: "Maintenance and support of the IT infrastructure. Hardware, networks, systems security and user support." },
        { role: "3D Printing & Modeling\u00a0Technician", company: "Join3D", period: "Nov 2018 — Feb 2019", desc: "Modeling and design of figures for 3D printing. File preparation and printer operation for prototypes and final models." }
      ]
    },
    projects: {
      heading: "Selected work",
      view: "Visit site",
      code: "View code",
      case: "View project",
      items: [
        { name: "Daniel Esteban", shot: "/assets/shot-danielesteban.webp", shotW: 1200, kind: "Portfolio · Visual artist", year: "2026", desc: "Multilingual portfolio website I designed and built for visual artist Daniel Esteban. A custom WordPress theme with a restrained design that lets the work take center stage.", tags: ["Web design", "WordPress", "Multilingual", "Portfolio"], url: "https://danielesteban.cat/", img: "Daniel Esteban — portfolio" },
        { name: "Marta Rodríguez Rojas", page: "marta-rodriguez-rojas", shot: "/assets/shot-marta.webp", shotW: 1706, kind: "Portfolio · Stage artist", year: "2026", desc: "Multilingual portfolio website I designed and built for Marta Rodríguez Rojas, an artist working in scenography, costume, lighting and digital art. A clean design focused on her visual work.", tags: ["Web design", "Multilingual", "Portfolio"], url: "https://martarodriguezrojas.com/es/", img: "Marta R. Rojas — portfolio" },
        { name: "DECOWOOD®", shot: "/assets/shot-decowood.webp", shotW: 1706, kind: "E-commerce · Furniture & home decor", year: "2020 - 2026", desc: "Full-\u2060stack development and maintenance of the DECOWOOD® website, a furniture and home-\u2060decor brand. New features, template adaptation, performance optimization and technical on-\u2060page SEO.", tags: ["Full-stack", "Technical SEO", "Performance", "E-commerce"], url: "https://decowood.com/es/", img: "DECOWOOD® — site" },
        { name: "Tavola", shot: "/assets/shot-tavola.webp", shotW: 1706, kind: "E-commerce · Florist & Decor", year: "2024 - 2025", desc: "Online florist and home-\u2060decor store in Barcelona. A catalog of bouquets, centerpieces, plants and workshops, with responsive development and technical SEO to improve its rankings.", tags: ["PrestaShop", "PHP", "Responsive", "SEO"], url: "https://tavola.es/", img: "Tavola — online store" },
        { name: "Advanced Custom Fields", shot: "/assets/shot-acf.webp", shotW: 1200, kind: "PrestaShop module · Open source", year: "2023", desc: "A PrestaShop module to create custom fields for products, categories and other back-\u2060office elements. Built with PHP and Vue.js.", tags: ["PHP", "Vue.js", "PrestaShop"], img: "ACF — PrestaShop module" }
      ]
    },
    stack: {
      heading: "Technologies",
      note: "What I use at work and on my own projects.",
      groups: [
        { title: "Languages", items: ["PHP", "JavaScript", "SQL", "HTML5", "CSS3"] },
        { title: "Frameworks", items: ["Laravel", "Astro", "Vue.js", "Bootstrap"] },
        { title: "CMS & E-commerce", items: ["PrestaShop", "WordPress"] },
        { title: "Marketing & Analytics", items: ["Google Analytics", "Tag Manager", "Google Ads", "Meta Ads"] },
        { title: "Tools", items: ["Git", "Technical SEO"] }
      ]
    },
    contact: {
      heading: "Drop me a line",
      sub: "If you'd like to know more about my work or my career, here's my email.",
      based: "Barcelona, Spain"
    },
    footer: { built: "Designed and built by me with Astro.", cookies: "Cookies" },
    cookies: {
      title: "Cookies",
      text: "I use first- and third-party cookies (Google\u00a0Analytics) to analyze site usage anonymously. You can accept, reject or configure them.",
      accept: "Accept",
      reject: "Reject",
      configure: "Configure",
      save: "Save preferences",
      necessary: "Necessary",
      necessaryDesc: "Essential for the site to work (theme and language). They don't track you.",
      analytics: "Analytics",
      analyticsDesc: "Google Analytics (GA4) to measure visits and usage in aggregate.",
      always: "Always on",
      policy: "Cookie policy"
    },
    cookiesPage: {
      title: "Cookie policy",
      updated: "Last updated: December 2026",
      intro: "This policy explains what cookies are, which ones this website uses and how you can manage them or withdraw your consent.",
      responsibleTitle: "Data controller",
      responsibleText: "The data controller is Sergi Sagrera (sergisagrera.com). If you have any questions, email hola@sergisagrera.com.",
      transfer: "When you accept analytics, Google LLC may process data outside the European Economic Area under the current EU–\u2060US data adequacy framework.",
      s1Title: "What are cookies?",
      s1Text: "Cookies are small files stored on your device when you visit a website. They help the site work, remember preferences or measure usage.",
      s2Title: "Which cookies do I use?",
      s2Text: "Analytics cookies are only loaded if you give consent. Necessary ones (theme, language and your cookie choice) are stored in your browser and don't track you.",
      th: { name: "Cookie", provider: "Provider", purpose: "Purpose", duration: "Duration" },
      rows: [
        { name: "_ga", provider: "Google Analytics", purpose: "Distinguish users anonymously", duration: "2 years" },
        { name: "_ga_*", provider: "Google Analytics", purpose: "Persist session state", duration: "2 years" },
        { name: "ss-theme · ss-lang", provider: "This site", purpose: "Remember theme and language (no tracking)", duration: "Persistent" },
        { name: "ss-consent", provider: "This site", purpose: "Remember your cookie choice (no tracking)", duration: "12 months" }
      ],
      s3Title: "Legal basis",
      s3Text: "Analytics cookies are only enabled with your explicit consent. Until you accept, Google Analytics is not loaded, sends no data and stores no analytics cookie.",
      s4Title: "Manage or withdraw consent",
      s4Text: "You can change your choice anytime from the “Cookies” link in the footer, or by clearing cookies in your browser settings.",
      s5Title: "More information",
      s5Text: "See how Google handles data in its privacy policies.",
      back: "Back to home"
    },
    notFound: {
      title: "Page not found",
      heading: "This page doesn't exist",
      text: "The address may be mistyped, or the page may have moved.",
      back: "Back to home"
    },
    caseUI: { back: "Projects", year: "Year", kind: "Type", role: "My role", tech: "Technologies", langs: "Languages" }
  }
};

// app.js lo importa; se deja también en window por si algo más lo usa
if (typeof window !== "undefined") window.I18N = I18N;
