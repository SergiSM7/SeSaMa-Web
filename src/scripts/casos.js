/* ============================================================
   Páginas de proyecto: /proyectos/<slug>/ (src/pages/proyectos/[slug].astro)
   Los textos largos van aquí y no en i18n.js, que se carga en todas las páginas: cada página de
   proyecto lleva solo los suyos (en un JSON, para cambiar de idioma). Las etiquetas comunes
   (Año, Tipo…) están en i18n.js, en caseUI. En la portada, el proyecto se enlaza con «page».
   Como en i18n.js, \u00a0 es un espacio duro y \u2060 (detrás de un guion) une las dos partes de la palabra.
   Los textos alternativos (alt) van sin comillas dobles rectas: no se escapan
   ============================================================ */

export const CASOS = {
  "marta-rodriguez-rojas": {
    name: "Marta Rodríguez Rojas",
    // fuera de Google (noindex y fuera del sitemap): es la web de otra persona y, al buscar su
    // nombre, tiene que salir la suya y no esta página
    noindex: true,
    // la web del proyecto en los datos estructurados. «Visitar web» lleva a la portada de cada idioma
    // (url en es, ca y en)
    home: "https://martarodriguezrojas.com/",
    year: "2026",
    inLanguage: ["es", "ca", "en", "it"],
    tech: ["WordPress", "PHP", "JavaScript", "CSS", "Polylang", "GitHub Actions"],
    // imagen para compartir: 1200×630
    og: "/assets/og-marta.jpg",
    // capturas de escritorio (1440 px de ancho): WebP de 1706 px y de 853, con el recorte -arriba
    shots: {
      inicio: { file: "/assets/shot-marta.webp", w: 1706, address: "martarodriguezrojas.com/es" },
      proyectos: { file: "/assets/shot-marta-proyectos.webp", w: 1706, address: "martarodriguezrojas.com/es/proyectos" },
      ficha: { file: "/assets/shot-marta-agonia.webp", w: 1706, address: "martarodriguezrojas.com/es/proyectos/agonia" }
    },
    // capturas del móvil (390×844): WebP de 600 px y de 300, con el recorte -arriba
    phones: [
      { file: "/assets/shot-marta-movil-inicio.webp", w: 600, address: "martarodriguezrojas.com" },
      { file: "/assets/shot-marta-movil-proyectos.webp", w: 600, address: "martarodriguezrojas.com" },
      { file: "/assets/shot-marta-movil-agonia.webp", w: 600, address: "martarodriguezrojas.com" }
    ],
    // orden de la columna principal: capturas (shot:<id>), apartados de texto (sections) y el móvil.
    // En el móvil, el primer bloque va antes de los datos (Layout.astro): conviene que sea una captura
    layout: ["shot:inicio", "web", "shot:proyectos", "tema", "shot:ficha", "phones", "detalles"],

    es: {
      title: "Web de Marta Rodríguez Rojas — Sergi Sagrera",
      description: "Diseño y desarrollo de la web portfolio de Marta Rodríguez Rojas, escenógrafa: un tema de WordPress a medida en cuatro idiomas.",
      ogAlt: "La web de Marta Rodríguez Rojas en el ordenador y en el móvil",
      url: "https://martarodriguezrojas.com/es/",
      kind: "Portfolio · Escenógrafa",
      role: "Diseño y desarrollo",
      langs: "Castellano, catalán, inglés e italiano",
      lead: "Web portfolio de Marta Rodríguez Rojas, escenógrafa. La hice como un tema de WordPress a medida, en cuatro idiomas, para que ella pueda actualizarla desde el escritorio de\u00a0WordPress.",
      sections: {
        web: { h: "La web", p: [
          "Reúne sus proyectos de teatro, instalaciones, musicales, ópera, danza, cine y eventos, con fotos, texto y ficha técnica.",
          "El diseño parte de su logo, de donde salen el terracota y el crema de la paleta. La tipografía, Jost, es geométrica como la del logo, y las etiquetas van en IBM\u00a0Plex\u00a0Mono. El terracota del logo da un contraste de 3,21:1 sobre el crema, por debajo del 4,5:1 que piden las WCAG para el texto de tamaño normal. Por eso los antetítulos, los botones principales, el filtro activo y el fondo del pie usan un terracota más oscuro (4,54:1)."
        ] },
        tema: { h: "Cómo está hecha", p: [
          "Es un tema de WordPress clásico, con plantillas en PHP, sin constructor de páginas ni plugins de campos personalizados. Cada proyecto es una sola entrada para los cuatro idiomas: las fotos se suben una vez, los textos se escriben por idioma y, si falta una traducción, sale el castellano.",
          "Los idiomas funcionan con la versión gratuita de Polylang. El tema se encarga de las URL traducidas (/ca/projectes/, /en/projects/, /it/progetti/), de las páginas legales en los cuatro idiomas y de que el selector de idioma lleve a la misma página en el idioma elegido.",
          "Para que Marta pueda llevar la web sola, el escritorio de WordPress tiene una pantalla, «Textos de la web», con los cuatro idiomas uno al lado del otro. Los proyectos se ordenan arrastrándolos en el escritorio, y ese orden es el de toda la web: la página de proyectos, la portada y los enlaces al proyecto anterior y al siguiente."
        ] },
        detalles: { h: "Detalles", list: [
          "En la parte pública, el JavaScript del tema está escrito a mano, sin librerías ni jQuery: el carrusel, los filtros, el visor de fotos y el cursor con la estrella del logo.",
          "Google\u00a0Analytics solo se carga si se aceptan las cookies, con Consent\u00a0Mode\u00a0v2. Rechazarlas cuesta un clic, igual que aceptarlas.",
          "El formulario de contacto guarda cada mensaje en el escritorio de WordPress y avisa por correo. Si el correo falla, el mensaje no se pierde.",
          "Cada cambio del tema se publica solo, con GitHub\u00a0Actions, y después se comprueba que la web responde."
        ] }
      },
      shots: {
        inicio: { caption: "Portada: abre con los proyectos destacados a pantalla completa y, debajo, una selección con filtros.", alt: "Portada de la web de Marta Rodríguez Rojas, con el montaje [AGON]IA" },
        proyectos: { caption: "Página de proyectos, con filtros por disciplina.", alt: "El título «Proyectos», una fila de filtros y, debajo, una cuadrícula de fotos en tres columnas" },
        ficha: { caption: "Página de [AGON]IA: una foto a todo lo ancho y, debajo, el texto junto a dos fotos más, la galería y la ficha técnica.", alt: "Foto grande del decorado de [AGON]IA bajo el título: una estructura circular con luz azul y una astronauta sentada en el centro" }
      },
      phones: {
        caption: "En el móvil: la portada, la página de proyectos y la de [AGON]IA.",
        alt: ["Foto de [AGON]IA a toda la pantalla, con el logo y el botón del menú arriba y el título abajo", "El título «Proyectos», una fila de filtros y, debajo, los proyectos en una sola columna", "El título [AGON]IA, la foto del decorado y, debajo, el comienzo del texto"]
      }
    },

    ca: {
      title: "Web de la Marta Rodríguez Rojas — Sergi Sagrera",
      description: "Disseny i desenvolupament del web portfolio de la Marta Rodríguez Rojas, escenògrafa: un tema de WordPress a mida en quatre idiomes.",
      ogAlt: "El web de la Marta Rodríguez Rojas a l'ordinador i al mòbil",
      url: "https://martarodriguezrojas.com/ca/",
      kind: "Portfolio · Escenògrafa",
      role: "Disseny i desenvolupament",
      langs: "Castellà, català, anglès i italià",
      lead: "Web portfolio de la Marta Rodríguez Rojas, escenògrafa. El vaig fer com un tema de WordPress a mida, en quatre idiomes, perquè ella el pugui actualitzar des del tauler de\u00a0WordPress.",
      sections: {
        web: { h: "El web", p: [
          "Recull els seus projectes de teatre, instal·lacions, musicals, òpera, dansa, cinema i esdeveniments, amb fotos, text i fitxa tècnica.",
          "El disseny parteix del seu logotip, d'on surten el terracota i el crema de la paleta. La tipografia, Jost, és geomètrica com la del logotip, i les etiquetes van en IBM\u00a0Plex\u00a0Mono. El terracota del logotip té un contrast de 3,21:1 sobre el crema, per sota del 4,5:1 que demanen les WCAG per al text de mida normal. Per això els avanttítols, els botons principals, el filtre actiu i el fons del peu fan servir un terracota més fosc (4,54:1)."
        ] },
        tema: { h: "Com està fet", p: [
          "És un tema de WordPress clàssic, amb plantilles en PHP, sense constructor de pàgines ni extensions de camps personalitzats. Cada projecte és una sola entrada per als quatre idiomes: les fotos es pugen una vegada, els textos s'escriuen per idioma i, si falta una traducció, surt el castellà.",
          "Els idiomes funcionen amb la versió gratuïta de Polylang. El tema s'encarrega de les URL traduïdes (/ca/projectes/, /en/projects/, /it/progetti/), de les pàgines legals en els quatre idiomes i de fer que el selector d'idioma porti a la mateixa pàgina en l'idioma triat.",
          "Perquè la Marta pugui portar el web sola, el tauler de WordPress té una pantalla, «Textos de la web», amb els quatre idiomes l'un al costat de l'altre. Els projectes s'ordenen arrossegant-los al tauler, i aquest ordre és el de tot el web: la pàgina de projectes, la portada i els enllaços al projecte anterior i al següent."
        ] },
        detalles: { h: "Detalls", list: [
          "A la part pública, el JavaScript del tema està escrit a mà, sense biblioteques ni jQuery: el carrusel, els filtres, el visor de fotos i el cursor amb l'estrella del logotip.",
          "Google\u00a0Analytics només es carrega si s'accepten les cookies, amb Consent\u00a0Mode\u00a0v2. Rebutjar-les costa un clic, igual que\u00a0acceptar-les.",
          "El formulari de contacte desa cada missatge al tauler de WordPress i n'avisa per correu. Si el correu falla, el missatge no es perd.",
          "Cada canvi del tema es publica sol, amb GitHub\u00a0Actions, i després es comprova que la web respon."
        ] }
      },
      shots: {
        inicio: { caption: "Portada: s'obre amb els projectes destacats a pantalla completa i, a sota, una selecció amb filtres.", alt: "Portada del web de la Marta Rodríguez Rojas, amb el muntatge [AGON]IA" },
        proyectos: { caption: "Pàgina de projectes, amb filtres per disciplina.", alt: "El títol «Proyectos», una fila de filtres i, a sota, una quadrícula de fotos en tres columnes" },
        ficha: { caption: "Pàgina d'[AGON]IA: una foto a tota l'amplada i, a sota, el text al costat de dues fotos més, la galeria i la fitxa tècnica.", alt: "Foto gran del decorat d'[AGON]IA sota el títol: una estructura circular amb llum blava i una astronauta asseguda al centre" }
      },
      phones: {
        caption: "Al mòbil: la portada, la pàgina de projectes i la d'[AGON]IA.",
        alt: ["Foto d'[AGON]IA a tota la pantalla, amb el logotip i el botó del menú a dalt i el títol a baix", "El títol «Proyectos», una fila de filtres i, a sota, els projectes en una sola columna", "El títol [AGON]IA, la foto del decorat i, a sota, el començament del text"]
      }
    },

    en: {
      title: "Marta Rodríguez Rojas website — Sergi Sagrera",
      description: "Design and development of the portfolio website of Marta Rodríguez Rojas, a set designer: a custom WordPress theme in four languages.",
      ogAlt: "Marta Rodríguez Rojas's website on a computer and on a phone",
      url: "https://martarodriguezrojas.com/en/",
      kind: "Portfolio · Set designer",
      role: "Design and development",
      langs: "Spanish, Catalan, English and Italian",
      lead: "Portfolio website for Marta Rodríguez Rojas, a set designer. I\u00a0built it as a custom WordPress theme, in four languages, so that she can update it herself from the WordPress dashboard.",
      sections: {
        web: { h: "The site", p: [
          "It brings together her work across theater, installations, musicals, opera, dance, film and events, with photos, text and credits for each project.",
          "The design is based on her logo, which gives the palette its terracotta and cream. The typeface, Jost, is geometric like the logo's lettering, and labels are set in IBM\u00a0Plex\u00a0Mono. The logo's terracotta has a contrast ratio of 3.21:1 on cream, below the 4.5:1 that WCAG requires for normal-\u2060size text. That's why the section labels, the main buttons, the active filter and the footer background use a darker terracotta (4.54:1)."
        ] },
        tema: { h: "How it's built", p: [
          "It's a classic WordPress theme with PHP templates, no page builder and no custom-\u2060fields plugin. Each project is a single post for all four languages: photos are uploaded once, texts are written per language, and a missing translation falls back to Spanish.",
          "Multilingual support comes from the free version of Polylang. The theme handles the translated URLs (/ca/projectes/, /en/projects/, /it/progetti/), the legal pages in all four languages and a language switcher that leads to the same page in the chosen language.",
          "So that Marta can run the site on her own, the WordPress dashboard has a “Website texts” screen with the four languages side by side. Projects are reordered by dragging them in the dashboard, and that order is used across the site: the projects page, the home page and the links to the previous and next project."
        ] },
        detalles: { h: "Details", list: [
          "On the public site, the theme's JavaScript is handwritten, with no libraries or jQuery: the carousel, the filters, the photo viewer and the cursor with the star from the logo.",
          "Google\u00a0Analytics only loads if cookies are accepted, using Consent\u00a0Mode\u00a0v2. Rejecting them takes one click, the same as accepting.",
          "The contact form stores every message in the WordPress dashboard and sends an email notification. If the email fails, the message isn't lost.",
          "Every change to the theme goes live automatically through GitHub\u00a0Actions, which then checks that the site responds."
        ] }
      },
      shots: {
        inicio: { caption: "Home page: it opens with featured projects full screen and, below, a selection with filters.", alt: "Home page of Marta Rodríguez Rojas's website, showing the production [AGON]IA" },
        proyectos: { caption: "Projects page, with filters by discipline.", alt: "The title “Proyectos”, a row of filters and a three-column grid of photos below" },
        ficha: { caption: "The [AGON]IA page: a full-\u2060width photo and, below it, the text next to two more photos, the gallery and the credits.", alt: "Large photo of the [AGON]IA set below the title: a circular structure in blue light with an astronaut seated in the middle" }
      },
      phones: {
        caption: "On a phone: the home page, the projects page and the [AGON]IA page.",
        alt: ["A full-screen photo from [AGON]IA, with the logo and the menu button at the top and the title at the bottom", "The title “Proyectos”, a row of filters and the projects in a single column below", "The [AGON]IA title, the photo of the set and the start of the text below"]
      }
    }
  },

  tavola: {
    name: "Tavola",
    // fuera de Google (noindex y fuera del sitemap), como la de Marta: es la tienda de un cliente y
    // hoy tavola.es es otra web, en otra plataforma
    noindex: true,
    home: "https://tavola.es/",
    year: "2023 - 2026",
    inLanguage: ["es"],
    tech: ["PrestaShop", "PHP", "CSS", "JavaScript"],
    og: "/assets/og-tavola.jpg",
    // capturas de la tienda en PrestaShop: la de escritorio es la de la portada; la del móvil, de la
    // copia del Internet Archive de mayo de 2025 (tavola.es ya no es esa tienda). Las de una categoría
    // y una ficha, cuando haya una copia de la tienda: en el archivo no están sus fotos de producto
    shots: {
      inicio: { file: "/assets/shot-tavola.webp", w: 1706, address: "tavola.es" }
    },
    phones: [
      { file: "/assets/shot-tavola-movil-inicio.webp", w: 600, address: "tavola.es" }
    ],
    layout: ["shot:inicio", "tienda", "tema", "phones", "detalles"],

    // BORRADOR: el catalán y el inglés, cuando Sergi haya corregido el castellano; hasta entonces sale
    // el castellano en los tres idiomas
    es: {
      title: "Tienda online de Tavola — Sergi Sagrera",
      description: "Desarrollo y SEO de la tienda online de Tavola, una floristería de Barcelona: el paso de Shopify a PrestaShop, el catálogo y el tema.",
      ogAlt: "La tienda online de Tavola en el ordenador y en el móvil",
      url: "https://tavola.es/",
      kind: "E-commerce · Floristería & Decoración",
      role: "Desarrollo y SEO",
      langs: "Castellano",
      lead: "Tienda online de Tavola, una floristería de Barcelona que también vende menaje y decoración. A finales de 2023 la pasé de Shopify a PrestaShop, y después me encargué del catálogo, del diseño y del\u00a0SEO.",
      sections: {
        tienda: { h: "La tienda", p: [
          "Vende ramos, flores en jarrón, centros de mesa y flor artificial, además de vajillas, cristalería, cubertería y textil de mesa. También tiene suscripciones semanales de flores y talleres.",
          "El catálogo se recorre por tipo de producto (Flores, Menaje y Decoración), por ocasión (nacimientos, aniversarios, San\u00a0Valentín, Sant\u00a0Jordi o Navidad) y por precio. Las vajillas, además, se agrupan por colección."
        ] },
        tema: { h: "Cómo está hecha", p: [
          "La tienda estaba en Shopify. A finales de 2023 la monté en PrestaShop y pasé a ella el catálogo de la anterior. Al principio usaba el tema por defecto de PrestaShop.",
          "En 2025 le puse un tema comprado, Ceramic, de ThemeVolty, y lo adapté a Tavola: el logo, los colores, el menú y la portada.",
          "Los ramos se venden en varios tamaños, de XS a XL. Cada tamaño es una combinación del mismo producto, con su precio, y la ficha da la medida del jarrón de cada uno."
        ] },
        detalles: { h: "Detalles", list: [
          "Complementos para añadir al pedido: iniciales de madera, una pizarra o un código QR que lleva a una nota de voz para quien recibe las flores.",
          "Las fichas tienen URL legibles, URL canónica y datos estructurados de producto y de migas de pan."
        ] }
      },
      shots: {
        inicio: { caption: "Portada: un carrusel de fotos a todo lo ancho y, debajo, los más vendidos.", alt: "Portada de Tavola: el logo y el menú arriba, la foto grande de un ramo de rosas y eucalipto y, debajo, cuatro ramos con su precio" }
      },
      phones: {
        caption: "La portada en el móvil.",
        alt: ["El logo de Tavola y el carrito arriba, el carrusel con la foto de un ramo y, debajo, las novedades, el boletín y el pie"]
      }
    }
  }
};
