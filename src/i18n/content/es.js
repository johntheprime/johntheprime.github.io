const es = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    tools: "Herramientas",
    downloads: "Descargas",
    about: "Sobre mí",
  },
  site: {
    role: "Ingeniero de software",
    tagline:
      "Aplicaciones local-first, herramientas para el navegador y experimentos con lenguajes.",
    description:
      "Ingeniero de software especializado en aplicaciones local-first, extensiones de navegador y herramientas para desarrolladores. Descubre proyectos open source originales, descargas y utilidades gratuitas que funcionan en el navegador.",
    footerBlurb:
      "Aplicaciones que mantienen los datos en tu dispositivo, herramientas para el navegador y experimentos con lenguajes. Todo se desarrolla en abierto y se documenta sobre la marcha.",
    footerNavHeading: "Navegación",
    footerElsewhereHeading: "En otros sitios",
    sitemap: "Mapa del sitio",
    rights: "© {year} {name}. Todos los derechos reservados.",
    builtWith: "Creado con React y Vite. Alojado en GitHub Pages.",
    skillLabels: {
      languages: "Lenguajes",
      web: "Web",
      tooling: "Herramientas",
      aiData: "IA y datos",
    },
    focus: [
      {
        title: "Aplicaciones local-first",
        description:
          "Software para Android y escritorio que mantiene los datos en el dispositivo, funciona sin conexión y evita cuentas innecesarias.",
        tag: "Privacidad",
      },
      {
        title: "Herramientas para el navegador",
        description:
          "Extensiones de Chrome y Edge pequeñas y centradas que exportan tus datos, eliminan fricción y no estorban.",
        tag: "Extensiones",
      },
      {
        title: "Sistemas y lenguajes",
        description:
          "Intérpretes, crawlers y experimentos de bajo nivel en Zig, Rust y herramientas cercanas a C.",
        tag: "Sistemas",
      },
      {
        title: "Web y datos",
        description:
          "Servicios con Python, React, Vue y FastAPI, con atención al código legible y a una documentación útil.",
        tag: "Web",
      },
    ],
    principles: [
      {
        title: "Útil antes que ingenioso",
        description:
          "Entregar herramientas que resuelven un problema concreto y escribir una implementación lo bastante clara para mantenerla.",
      },
      {
        title: "Privacidad por defecto",
        description:
          "Mantener los datos en el dispositivo. Sin cuentas, subidas ni análisis cuando la función no los necesita.",
      },
      {
        title: "Documentar el porqué",
        description:
          "Las notas en el código, los README y los documentos de arquitectura forman parte del producto, no son un añadido.",
      },
    ],
  },
  ui: {
    skipToContent: "Saltar al contenido",
    primaryNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    breadcrumb: "Ruta de navegación",
    githubProfile: "Perfil de GitHub (se abre en una pestaña nueva)",
    toggleTheme: "Cambiar el tema de color",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    language: "Idioma",
    changeLanguage: "Cambiar de idioma",
    home: "Inicio",
    projects: "Proyectos",
    tools: "Herramientas",
    about: "Sobre mí",
    allProjects: "Todos los proyectos",
    browseGithub: "Ver GitHub ↗",
    viewGithub: "Ver GitHub ↗",
    github: "GitHub ↗",
    aboutJohn: "Sobre John",
    tryTheTools: "Probar las herramientas",
    howIBuild: "Cómo construyo",
    moreAbout: "Más sobre {name}",
    projectOnGithub: "{name} en GitHub (se abre en una pestaña nueva)",
    highlights: "Aspectos destacados",
    stack: "Stack técnico",
    details: "Detalles",
    languageLabel: "Lenguaje",
    status: "Estado",
    license: "Licencia",
    updated: "Actualizado",
    notSpecified: "Sin especificar",
    starredOn: "Marcado el {date}",
    starsLabel: "{count} estrellas",
    sourceOnGithub: "Código en GitHub ↗",
    releases: "Versiones ↗",
    links: "Enlaces",
    relatedProjects: "Proyectos relacionados",
    prototypeEyebrow: "Demostración interactiva",
    prototypeTitle: "Prueba {name} en tu navegador.",
    prototypeBody:
      "Este prototipo UX autocontenido usa datos de ejemplo sintéticos y se ejecuta por completo en tu navegador. No es la aplicación Android y no se sube ni se envía nada a un servidor.",
    prototypeLaunch: "Iniciar el prototipo interactivo",
    prototypeOpenStandalone: "Abrir a pantalla completa ↗",
    prototypeFrameTitle: "Prototipo interactivo de {name}",
    download: "Descarga",
    latestRelease: "Última versión",
    releaseAssetsNote:
      "Los archivos proceden de los datos de GitHub Release del repositorio, sincronizados durante la compilación.",
    releaseNotes: "Notas de la versión ↗",
    allReleases: "Todas las versiones ↗",
    sourceCode: "Código fuente ↗",
    stable: "Estable",
    prerelease: "Prelanzamiento",
    noPackagedAsset:
      "Esta versión no incluye ningún archivo empaquetado. Compila desde el código fuente que aparece abajo.",
    noReleaseYet:
      "Todavía no hay una versión empaquetada. Clona el repositorio y sigue las instrucciones para cargar la extensión desde el código fuente.",
    platformApp: "Android",
    platformExtension: "Chrome / Edge",
    platformLibrary: "Compilación para Android",
    downloadAsset: "Descargar {asset}",
    assetLabels: {
      apk: "APK de Android",
      zip: "ZIP de la extensión",
      crx: "Paquete de Chrome",
      checksum: "Sumas de comprobación SHA-256",
      tarball: "Archivo del código fuente",
      other: "Descarga",
    },
    clientSide: "En el navegador",
    openTool: "Abrir la herramienta",
    available: "Disponible",
    statuses: {
      active: "Activo",
      maintained: "Mantenido",
      sourceAvailable: "Código disponible",
      inProgress: "En desarrollo",
    },
    categories: {
      apps: "Aplicaciones",
      browserTools: "Herramientas para el navegador",
      webData: "Web y datos",
      systems: "Sistemas e infraestructura",
    },
  },
  home: {
    badge: "Open source · Local-first",
    titleA: "Creo herramientas que ",
    titleAccent: "respetan tus datos.",
    lede: "Soy John, ingeniero de software. Construyo aplicaciones local-first, extensiones de navegador y herramientas para desarrolladores. Cada proyecto resuelve un problema concreto sin recoger más de lo necesario.",
    exploreProjects: "Explorar proyectos",
    viewGithub: "Ver GitHub ↗",
    stats: [
      { value: "Local-first", label: "Los datos se quedan en el dispositivo" },
      { value: "En el navegador", label: "Sin subidas ni cuentas" },
      { value: "Open source", label: "Desarrollado y documentado en público" },
    ],
    toolsEyebrow: "Herramientas para el navegador",
    toolsTitle: "Pequeñas utilidades a un clic.",
    toolsLede:
      "Códigos QR, contraseñas y compresión de imágenes funcionan por completo en el navegador. Sin instalación, sin cuenta y sin subidas.",
    focusEyebrow: "Áreas de trabajo",
    focusTitle: "Alcance acotado, propósito claro.",
    focusLede:
      "Prefiero sistemas pequeños y comprensibles antes que plataformas enormes. Estas son las áreas a las que vuelvo una y otra vez.",
    selectedEyebrow: "Selección",
    selectedTitle: "Proyectos con un punto de vista.",
    selectedLede:
      "Algunos proyectos originales que muestran cómo entiendo la privacidad, las herramientas y los sistemas mantenibles.",
    openSourceEyebrow: "Open source",
    openSourceTitle: "Desarrollado en abierto, documentado mientras crece.",
    openSourceBody:
      "El código, las notas de versión y las decisiones detrás de cada herramienta están en GitHub. Si algo te resulta útil, desmóntalo y hazlo tuyo.",
    browseGithub: "Ver GitHub ↗",
    aboutJohn: "Sobre John",
    terminal: {
      title: "john@localhost",
      whoami: "john — ingeniero de software",
      focus: [
        "aplicaciones local-first",
        "herramientas para el navegador",
        "experimentos con lenguajes",
      ],
    },
  },
  projectsPage: {
    eyebrow: "Proyectos",
    title: "Trabajo original, desarrollado en abierto.",
    lede: "Una selección de aplicaciones, herramientas para el navegador y proyectos de sistemas que he creado y mantengo. Cada uno tiene su código, sus notas de versión y su documentación en GitHub.",
    starredEyebrow: "Marcados hace poco",
    starredTitle: "Lo que estoy explorando ahora mismo.",
    starredLede: "Repositorios que he marcado recientemente en GitHub, del más nuevo al más antiguo. Es la forma más directa de ver qué estoy leyendo, probando y aprendiendo en este momento.",
    starredBrowse: "Ver todas las estrellas ↗",
  },
  toolsPage: {
    eyebrow: "Herramientas",
    title: "Pequeñas utilidades que funcionan en tu navegador.",
    lede: "Sin cuentas, sin subidas y sin pasar por un servidor. Cada herramienta hace una sola cosa y mantiene tus datos en tu dispositivo.",
    webEyebrow: "Herramientas web",
    webTitle: "Abre y usa, sin instalar nada.",
    downloadsCtaEyebrow: "Descargas",
    downloadsCtaTitle: "¿Buscas una aplicación o extensión para instalar?",
    downloadsCtaBody:
      "Las aplicaciones, extensiones de navegador y artefactos nativos tienen su propia página, con los últimos archivos de release obtenidos de GitHub durante la compilación.",
    downloadsCtaAction: "Abrir descargas",
    privacyEyebrow: "Privacidad",
    privacyTitle: "Lo que escribes se queda en la pestaña.",
    privacyBody:
      "Las herramientas solo usan API del navegador. En la creación de un código QR, una contraseña o la compresión de una imagen no interviene ningún servidor, herramienta de analítica ni petición a terceros.",
  },
  downloadsPage: {
    eyebrow: "Descargas",
    title: "Herramientas instalables y artefactos de compilación.",
    lede: "Enlaces directos a la última GitHub Release de cada aplicación, extensión de navegador y biblioteca nativa. Los archivos se obtienen de GitHub al compilar el sitio, con el archivo principal y las sumas de comprobación cuando están disponibles.",
    installableEyebrow: "Herramientas instalables",
    installableTitle: "Aplicaciones y extensiones de navegador.",
    installableBody:
      "Descarga el archivo de release de una aplicación Android o de una extensión para Chrome y Edge. Si un proyecto aún no tiene un release empaquetado, compílalo desde el código fuente en GitHub.",
    developerEyebrow: "Descargas para desarrolladores",
    developerTitle: "Artefactos de compilación para proyectos nativos.",
    developerBody:
      "Bibliotecas y toolchains precompiladas, pensadas para enlazarse en otros proyectos más que para instalarse como aplicación.",
    sourceEyebrow: "Código fuente",
    sourceTitle: "Cada descarga procede de un repositorio original.",
    sourceBody:
      "Las notas de versión, las sumas de comprobación y el código etiquetado están en GitHub. Cada proyecto tiene además una página de detalle sobre qué hace y cómo se compila.",
    sourceAction: "Ver proyectos",
  },
  aboutPage: {
    eyebrow: "Sobre mí",
    title: "Un ingeniero que prefiere el software útil.",
    lede: "Soy John, ingeniero de software. Me gustan las herramientas lo bastante pequeñas para entenderlas, lo bastante privadas para confiar en ellas y lo bastante documentadas para poder cambiarlas.",
    atAGlance: "De un vistazo",
    role: "Rol",
    handle: "Usuario",
    focus: "Áreas",
    focusValue: "Local-first y herramientas para desarrolladores",
    elsewhere: "En otros sitios",
    workTitle: "En qué trabajo",
    workParagraphs: [
      "Desarrollo en todas las capas: aplicaciones Android que mantienen los datos en el dispositivo, extensiones que exportan información que la gente ya posee, servicios Python con un interior legible y experimentos con lenguajes que hacen tangibles los conceptos de programación.",
      "Mi stack habitual es Python, React, FastAPI, Django y MySQL, con Docker para el despliegue. También uso Kotlin, Rust y Zig cuando el proyecto lo pide. Últimamente dedico más tiempo a herramientas para LLM, recuperación de información y flujos de trabajo con agentes.",
      "El hilo común no es un lenguaje ni un framework: es la preferencia por un software honesto sobre lo que hace, que deja los datos bajo el control del usuario y mantiene un rastro claro para quien tenga que mantenerlo después.",
    ],
    principlesEyebrow: "Principios",
    principlesTitle: "Cómo me gusta construir.",
    contactEyebrow: "Contacto",
    contactTitle: "Encuentra el trabajo en GitHub.",
    contactBody:
      "Las issues, las pull requests y las notas de versión son la mejor forma de seguir los cambios. Las herramientas del sitio son gratuitas y funcionan localmente en el navegador.",
  },
  notFound: {
    code: "404",
    title: "Esta página no existe.",
    body: "Puede que el enlace sea antiguo o que la página se haya movido. Vuelve al inicio o explora los índices de proyectos y herramientas.",
    backHome: "Volver al inicio",
    browseTools: "Explorar herramientas",
  },
  error: {
    code: "Vaya",
    title: "Algo ha salido mal",
    body: "La página ha encontrado un error inesperado. Recárgala o vuelve al inicio.",
    reload: "Recargar",
    backHome: "Volver al inicio",
  },
  qr: {
    eyebrow: "Herramienta web",
    title: "Generador de códigos QR",
    lede: "Convierte una URL o un mensaje corto en un código QR estático. Todo se genera en esta pestaña y puedes descargar el resultado en SVG o PNG.",
    widgetTitle: "Crear un código QR",
    textLabel: "Texto o URL",
    placeholder: "https://example.com o cualquier texto",
    bytesUsed:
      "{count} {unit} utilizados. Un código QR estático sigue funcionando sin un servicio de redirección.",
    byte: "byte",
    bytes: "bytes",
    levelLabel: "Corrección de errores",
    sizeLabel: "Tamaño: {size} px",
    sizeHint: "Los tamaños mayores son más fáciles de imprimir y escanear.",
    validation: {
      empty: "Introduce una URL o un texto para codificar.",
      tooLong:
        "El texto ocupa {bytes} bytes, más de lo que admite el nivel de corrección {level} ({max} bytes como máximo). Acorta el texto o elige un nivel inferior.",
    },
    levels: {
      L: "Bajo (7 %)",
      M: "Medio (15 %)",
      Q: "Alto (25 %)",
      H: "Muy alto (30 %)",
    },
    previewTitle: "Código QR del texto introducido",
    emptyPreview:
      "Introduce un texto que quepa en el nivel de corrección elegido para ver una vista previa.",
    downloadSvg: "Descargar SVG",
    downloadPng: "Descargar PNG",
    statusSvg: "SVG descargado.",
    statusPng: "PNG descargado.",
    exportError:
      "No se ha podido exportar un PNG en este navegador. Prueba la descarga en SVG.",
    howTitle: "Cómo funciona",
    howBody:
      "Esta página usa un codificador QR en JavaScript que se ejecuta en local. Tu texto nunca se sube, se registra ni se envía a servicios de terceros. El código es estático: los datos se escriben directamente en el patrón y no dependen de que este sitio siga en línea.",
    levelTitle: "Elegir el nivel de corrección",
    levelBody:
      "Los niveles altos mantienen legible el código cuando está tapado en parte, sucio o impreso en pequeño, pero reducen el texto que cabe. Medio es una buena opción por defecto; alto conviene para envases o condiciones poco controladas.",
    printTitle: "Consejos de impresión",
    printItems: [
      "Deja un margen blanco suficiente alrededor del código.",
      "Usa módulos oscuros sobre un fondo claro.",
      "Descarga el SVG cuando necesites calidad de impresión escalable.",
      "Prueba el código impreso con el teléfono con el que lo vas a escanear.",
    ],
    questionsTitle: "Preguntas",
  },
  password: {
    eyebrow: "Herramienta web",
    title: "Generador de contraseñas",
    lede: "Crea una contraseña aleatoria con el generador criptográfico del navegador. Elige la longitud y los caracteres, y cópiala directamente en tu gestor de contraseñas. Nada se guarda ni se transmite.",
    widgetTitle: "Generar una contraseña",
    outputEmpty: "Selecciona al menos un conjunto de caracteres.",
    copy: "Copiar",
    copied: "Contraseña copiada al portapapeles.",
    copyError:
      "No se ha podido copiar automáticamente. Selecciona la contraseña y cópiala a mano.",
    regenerate: "Generar otra",
    newPassword: "Nueva contraseña generada.",
    entropy: "{bits} bits de entropía",
    strengthLevels: {
      weak: "Débil",
      fair: "Aceptable",
      strong: "Fuerte",
      veryStrong: "Muy fuerte",
    },
    lengthLabel: "Longitud: {length}",
    lengthHint:
      "Cuanto más larga es la contraseña, más difícil resulta adivinarla. Entre 16 y 24 caracteres es una buena base.",
    toggles: {
      lowercase: "Minúsculas (a–z)",
      uppercase: "Mayúsculas (A–Z)",
      numbers: "Números (0–9)",
      symbols: "Símbolos (!@#$…)",
    },
    excludeAmbiguous: "Excluir caracteres ambiguos (I, l, 1, O, 0, o)",
    errorNoSet: "Selecciona al menos un conjunto de caracteres.",
    howTitle: "Cómo funciona",
    howBody:
      "Los caracteres se eligen con crypto.getRandomValues, no con Math.random. El generador se asegura de que aparezca al menos un carácter de cada conjunto seleccionado y después mezcla el resultado. La contraseña nunca sale de esta pestaña y se descarta al recargar la página.",
    strengthTitle: "Qué indica la barra de seguridad",
    strengthBody:
      "La estimación se basa en el número de caracteres posibles elevado a la longitud, medida en bits. Es una orientación, no una garantía: una contraseña reutilizada o expuesta en una filtración sigue siendo débil por muy larga que sea.",
    managerTitle: "Usa un gestor de contraseñas",
    managerBody:
      "Lo más seguro es generar una contraseña única para cada cuenta y dejar que un gestor de contraseñas la recuerde. Reutilizar contraseñas significa que una sola filtración puede abrir varias cuentas.",
    questionsTitle: "Preguntas",
  },
  projects: {
    "pocket-weibo": {
      tagline:
        "Una aplicación de notas para Android al estilo microblog, que lo mantiene todo en local.",
      summary:
        "Escribe publicaciones breves con distintas identidades históricas, adjunta imágenes, comenta por texto o voz, programa recordatorios y consúltalo todo sin conexión. Sin cuenta, sin backend y sin API de red.",
      description: [
        "PocketWeibo es una aplicación de notas privada para Android que toma la forma de un feed social sin pasar por la red. Todo vive en el dispositivo: sin cuenta, sin backend y sin API.",
        "Puedes publicar con varias identidades históricas, cambiar la identidad activa según un calendario, adjuntar hasta nueve imágenes y comentar por texto o voz. Los borradores se recuperan, las publicaciones se pueden fijar y la interfaz está disponible en inglés, chino simplificado y chino tradicional.",
      ],
      highlights: [
        "Varias identidades con cambio programado",
        "Notas, comentarios e imágenes totalmente sin conexión",
        "Comentarios de texto y de voz",
        "Hasta nueve imágenes por publicación, con compresión opcional",
        "Inglés, chino simplificado y chino tradicional",
      ],
    },
    "youtube-comments": {
      tagline:
        "Exporta los comentarios de YouTube y sus respuestas anidadas a CSV o HTML.",
      summary:
        "Una extensión de Chrome y Edge con Manifest V3 que recorre los comentarios de un vídeo, incluidas las cadenas de respuestas profundas, y exporta un CSV junto con un informe HTML listo para imprimir.",
      description: [
        "YouTube Comments Downloader es una extensión de navegador que exporta los comentarios y respuestas de una página de vídeo de YouTube. Detecta el ID del vídeo en la URL, lee el número de comentarios que muestra la página y enseña el progreso mientras recorre la lista.",
        "La extensión cambia al orden de más recientes para no perder los comentarios que esconde el orden de destacados. Admite tanto el esquema antiguo de comentarios como los datos ViewModel actuales, convierte las horas relativas en fechas absolutas y registra el momento de la instantánea en ambos formatos de salida.",
      ],
      highlights: [
        "Comentarios de primer nivel y respuestas a varios niveles",
        "Exportaciones en CSV y en HTML legible",
        "Progreso en directo, pausa y reanudación",
        "Limitación automática de la frecuencia",
        "Interfaz en Shadow DOM que no toca la página",
        "Versiones ZIP y CRX listas, con sumas de comprobación",
      ],
    },
    "juejin-comments": {
      tagline:
        "Exporta los comentarios y respuestas de artículos de Juejin a CSV y HTML.",
      summary:
        "Una extensión Manifest V3 que recoge los comentarios y las respuestas de segundo nivel de los artículos de Juejin con las API públicas del sitio, con pausa, progreso y limitación de frecuencia.",
      description: [
        "Juejin Comment Exporter es una extensión de Chrome y Edge para exportar los comentarios de los artículos de Juejin. Detecta el ID del artículo en la URL y recorre los comentarios de primer nivel junto con sus respuestas.",
        "Escribe un CSV en UTF-8 con BOM que se abre bien en Excel y Numbers, y un informe HTML autónomo con las respuestas anidadas bajo su comentario padre. Los dos archivos se descargan automáticamente al terminar, al detenerse o si surge un error.",
      ],
      highlights: [
        "Comentarios de primer nivel y respuestas de segundo nivel",
        "CSV en UTF-8 que se abre bien en hojas de cálculo",
        "Informe HTML autónomo",
        "Pausa, reanudación y progreso en directo",
        "Limitación de frecuencia e interfaz en Shadow DOM",
      ],
    },
    "fastapi-notes": {
      tagline: "El código fuente de FastAPI 0.65.1 anotado, en chino.",
      summary:
        "Una lectura guiada del código de FastAPI 0.65.1 con anotaciones en chino, consejos de lectura y notas sobre cómo encajan Starlette y Pydantic.",
      description: [
        "FastAPI Notes es una edición anotada de FastAPI 0.65.1. El repositorio conserva el código original y añade anotaciones en chino que explican el funcionamiento interno del framework, desde el enrutado y la inyección de dependencias hasta la validación de peticiones y la generación de OpenAPI.",
        "El README sirve de índice: describe la estructura del proyecto, recomienda un orden de lectura y señala las partes de Starlette y Pydantic que importan para entender FastAPI. Está pensado para quien aprende mejor siguiendo código real.",
      ],
      highlights: [
        "Anotaciones en chino línea por línea",
        "Una guía de lectura del árbol de código de FastAPI",
        "Notas sobre enrutado, validación, inyección de dependencias y OpenAPI",
        "Código original de FastAPI 0.65.1 incluido",
        "Licencia MIT",
      ],
    },
    "tender-crawler": {
      tagline:
        "Un crawler y una API en Rust con un panel en Vue 3 para datos de licitaciones.",
      summary:
        "Un crawler en Rust y un servidor axum sobre MySQL, más un frontend en Vue 3 y Element Plus para recorrer por páginas las licitaciones recogidas.",
      description: [
        "Tender Crawler es un proyecto de datos de principio a fin: un crawler en Rust llena una tabla MySQL, un servidor axum expone comprobaciones de estado y endpoints paginados de licitaciones, y un frontend en Vue 3 presenta los registros en un panel.",
        "El crawler acepta un rango de páginas, así que las importaciones pueden hacerse en lotes pequeños. El backend y el frontend comparten un mismo esquema, y en desarrollo el servidor de Vite redirige las peticiones de la API al servicio en Rust.",
      ],
      highlights: [
        "Crawler en Rust con rango de páginas configurable",
        "API axum con comprobación de estado y licitaciones paginadas",
        "Esquema MySQL compartido entre crawler y servidor",
        "Panel en Vue 3 con Element Plus",
        "Flujo de desarrollo local sencillo",
      ],
    },
    zpython: {
      tagline: "Un intérprete de Python escrito desde cero en Zig.",
      summary:
        "Un intérprete didáctico que convierte código Python en tokens, un AST y una máquina virtual de recorrido de árbol, con REPL y una hoja de ruta hacia funciones, colecciones y clases.",
      description: [
        "zpython es un intérprete de Python construido desde cero en Zig. El proceso es deliberadamente explícito: el código se convierte en tokens, los tokens en un AST asignado en un arena y una máquina virtual de recorrido de árbol evalúa el resultado.",
        "La implementación actual cubre aritmética de enteros, variables, asignación y print, con ejecución de archivos y REPL. La hoja de ruta amplía el lenguaje por fases: control de flujo, funciones y closures, cadenas y colecciones, clases, excepciones, generadores e importaciones.",
      ],
      highlights: [
        "Lexer, analizador descendente recursivo, AST y máquina virtual de recorrido de árbol",
        "Ejecución de archivos y REPL interactivo",
        "AST asignado en un arena",
        "Hoja de ruta por fases para las funciones del lenguaje",
        "Notas de arquitectura en el repositorio",
      ],
    },
    "ffmpeg-shared-libs": {
      tagline:
        "Bibliotecas compartidas de FFmpeg precompiladas para Android con GitHub Actions.",
      summary:
        "Una canalización de GitHub Actions que compila bibliotecas compartidas de FFmpeg para Android y publica artefactos versionados en ramas y releases propias.",
      description: [
        "FFmpeg Shared Libs es un repositorio de compilación y publicación para Android. Usa GitHub Actions para compilar bibliotecas compartidas de FFmpeg y publica artefactos por versión, pensados para que los proyectos nativos enlacen contra ellos.",
        "El proyecto se apoya en los scripts de ffmpeg-android-maker y se centra en compilaciones reproducibles más que en código de aplicación. Las salidas se organizan por versión para que los proyectos Android posteriores puedan fijar una toolchain conocida.",
      ],
      highlights: [
        "Compilaciones reproducibles de FFmpeg en GitHub Actions",
        "Bibliotecas compartidas de Android listas para enlazar",
        "Artefactos y ramas de release versionados",
        "Licencia Apache-2.0",
      ],
    },
    "ai-vision-inspector": {
      tagline:
        "Inspección de defectos con IA en el borde: modelo de visión PP-LCNetV2 sobre Paddle Inference, con el PLC a cargo del rechazo.",
      summary:
        "Inspección industrial para líneas de producción de alimentos y farmacéuticos: las cámaras industriales capturan fotogramas, la inferencia de PaddlePaddle se ejecuta localmente en el borde y un PLC controla la puerta de rechazo física.",
      description: [
        "ai-vision-inspector es un sistema de inspección visual con IA en el borde para líneas de producción de alimentos y farmacéuticos. Las cámaras industriales capturan fotogramas, un servicio de inferencia Paddle se ejecuta localmente y el PLC posee la decisión de rechazo. Un panel Vue3 se sirve en la LAN mediante nginx.",
        "Las decisiones se guardan en PostgreSQL, y el plano de control central implementa un registro de modelos, límites de configuración, cadena de auditoría, archivo direccionado por contenido, monitoreo de flota y un ciclo de validación IQ/OQ/PQ.",
      ],
      highlights: [
        "Modelo de visión PP-LCNetV2 con Paddle Inference",
        "Entrada de cámaras industriales, rechazo a cargo del PLC",
        "Servicio de inferencia en el borde con API REST",
        "Panel Vue3 en LAN servido por nginx",
        "Licencia MIT",
      ],
    },
    "pocket-gallery": {
      tagline:
        "Una galería Android privada y local: busca el texto dentro de tus fotos y encuentra tomas parecidas, todo en el dispositivo.",
      summary:
        "Pocket Gallery mantiene las fotos en tu teléfono y las hace consultables por las palabras que contienen y por su aspecto. El OCR, los embeddings de imágenes y la compresión se ejecutan por completo en el dispositivo: sin cuentas, sin nube y sin permiso de INTERNET.",
      description: [
        "Pocket Gallery es un gestor de fotos Android local-first. El OCR sin conexión indexa capturas, recibos, notas y documentos, mientras los embeddings de imágenes en el dispositivo encuentran tomas visualmente parecidas. Las coincidencias de texto y los resultados semánticos se muestran y clasifican lado a lado.",
        "La compresión reduce el peso de las fotos conservando los originales a máxima calidad en una biblioteca separada. La app alterna entre inglés, chino simplificado y chino tradicional, con temas claro y oscuro.",
      ],
      highlights: [
        "OCR sin conexión para el texto dentro de las fotos",
        "Búsqueda de similitud visual en el dispositivo",
        "Sin permiso de INTERNET\u00A0— nada se sube",
        "Biblioteca multilingüe\u00A0: inglés, chino simplificado, chino tradicional",
        "Compresión con originales recuperables",
      ],
    },
  },
  tools: {
    "qr-generator": {
      name: "Generador de códigos QR",
      seoTitle: "Generador de códigos QR — Gratis, privado, sin subidas | John",
      tagline: "Convierte una URL o un texto corto en un código QR estático.",
      description:
        "Crea un código QR en local en tu navegador, elige el tamaño y el nivel de corrección y descárgalo en SVG o PNG.",
      features: [
        "Codifica URL, texto, direcciones de correo o mensajes cortos",
        "Tamaño y nivel de corrección ajustables",
        "Descarga un SVG nítido o un PNG de alta resolución",
        "Generado por completo en el navegador",
      ],
      faqs: [
        {
          question: "¿Caducan los códigos QR?",
          answer:
            "No. Esta herramienta crea un código QR estático que contiene tu texto directamente. No apunta a un servicio de redirección, así que sigue funcionando mientras el contenido codificado sea válido.",
        },
        {
          question: "¿Se suben mis códigos QR a algún sitio?",
          answer:
            "No. El código QR se genera en tu navegador con JavaScript. El texto que introduces nunca se envía a este sitio ni a una API de terceros.",
        },
        {
          question: "¿Puedo imprimir el código QR o usarlo comercialmente?",
          answer:
            "Sí. Puedes descargar el SVG o el PNG y usarlo en proyectos personales o comerciales. El código contiene tu contenido, así que eres responsable de él y de cualquier requisito de marca o licencia.",
        },
        {
          question: "¿Por qué falla un mensaje largo?",
          answer:
            "Los códigos QR tienen una capacidad limitada que depende del nivel de corrección. Los niveles altos resisten más daño pero admiten menos texto. Acorta el mensaje o elige un nivel inferior.",
        },
      ],
    },
    "password-generator": {
      name: "Generador de contraseñas",
      seoTitle:
        "Generador de contraseñas — Seguro, local, aleatorio criptográfico | John",
      tagline:
        "Genera contraseñas fuertes y aleatorias sin enviarlas a ningún sitio.",
      description:
        "Crea una contraseña en local con la Web Crypto API, elige los conjuntos de caracteres y cópiala cuando quieras.",
      features: [
        "Aleatoriedad criptográficamente segura",
        "Longitud y conjuntos de caracteres ajustables",
        "Eliminación opcional de caracteres ambiguos",
        "Estimación de la entropía y nivel de seguridad",
        "Sin almacenamiento, historial ni peticiones de red",
      ],
      faqs: [
        {
          question: "¿Es seguro este generador de contraseñas?",
          answer:
            "Sí. Usa la Web Crypto API del navegador y funciona por completo en tu dispositivo. Las contraseñas nunca se guardan, se registran ni se transmiten. Al recargar la página, la contraseña actual se descarta.",
        },
        {
          question: "¿Cómo se generan las contraseñas?",
          answer:
            "Los caracteres se eligen con crypto.getRandomValues, pensado para usos criptográficos. El generador garantiza al menos un carácter de cada conjunto seleccionado y después mezcla el resultado.",
        },
        {
          question: "¿Qué longitud debería tener una contraseña?",
          answer:
            "Para la mayoría de las cuentas, 16 caracteres o más con una mezcla de tipos es una buena base. Usa un gestor de contraseñas para no tener que recordarlas todas.",
        },
        {
          question: "¿Debería reutilizar contraseñas?",
          answer:
            "No. Una contraseña única para cada cuenta limita los daños si un servicio sufre una filtración. Guárdalas en un gestor de contraseñas de confianza.",
        },
      ],
    },
    "image-compressor": {
      name: "Compresor de imágenes",
      seoTitle: "Compresor y conversor de imágenes — gratis y privado | John",
      tagline: "Comprime, convierte, recorta y añade texto a tus imágenes sin subirlas.",
      description: "Redimensiona y comprime fotos a WebP, JPEG o PNG en el navegador. Recorta con un marco arrastrable, añade texto superpuesto y descarga el archivo optimizado.",
      features: [
        "Convierte entre WebP, JPEG y PNG con control de calidad",
        "Limita el lado más largo para reducir fotos grandes",
        "Recorta con una relación de aspecto libre o fija",
        "Añade texto en cualquier posición con contorno de contraste",
        "Funciona por completo en el navegador, sin subidas",
      ],
      faqs: [
        {
          question: "¿Mis imágenes se suben a algún sitio?",
          answer: "No. La decodificación, el recorte, el dibujo y la codificación ocurren en esta pestaña. Ninguna imagen ni metadato sale de tu dispositivo.",
        },
        {
          question: "¿Qué formato conviene elegir?",
          answer: "WebP suele dar el archivo más ligero con buena calidad y funciona en todos los navegadores actuales. JPEG es muy compatible para fotos. PNG es mejor para capturas, texto o gráficos que necesitan transparencia sin pérdida.",
        },
        {
          question: "¿Por qué a veces el archivo de salida pesa más que el original?",
          answer: "Volver a codificar una imagen ya comprimida o guardar una foto como PNG puede aumentar el tamaño. Prueba WebP, baja la calidad de JPEG o redimensiona la imagen. La comparación en «Resultado» muestra la diferencia antes de descargar.",
        },
        {
          question: "¿Puedo cambiar el recorte o el texto después?",
          answer: "Sí. Modifica el marco de recorte o desactiva las opciones de recorte y texto: la vista previa y el resultado se actualizan al instante. El archivo original en tu dispositivo nunca se modifica.",
        },
      ],
    },
  },
  image: {
    eyebrow: "Herramienta web",
    lede: "Comprime, convierte y recorta imágenes y añade texto directamente en esta pestaña. Elige el formato y la calidad, recorta con un marco arrastrable, superpone un texto y descarga el resultado. Nada se sube a un servidor.",
    widgetTitle: "Comprimir una imagen",
    chooseFile: "Elegir una imagen",
    replaceFile: "Elegir otra imagen",
    dropHint: "PNG, JPEG, WebP, GIF o AVIF, hasta 30 MB. También puedes soltar un archivo aquí.",
    previewAlt: "Vista previa de la imagen seleccionada",
    emptyPreview: "Elige una imagen para ver la vista previa y ajustar la salida.",
    sourceMeta: "{width}×{height} · {size}",
    outputTitle: "Resultado",
    formatLabel: "Formato de salida",
    formats: {
      webp: "WebP",
      jpeg: "JPEG",
      png: "PNG",
    },
    resizeLabel: "Tamaño máximo",
    resizeOriginal: "Mantener las dimensiones originales",
    resizeOption: "Lado más largo {size}px",
    resizeHint: "Las imágenes solo se reducen, nunca se amplían.",
    qualityLabel: "Calidad: {quality}",
    qualityHint: "Una calidad mayor conserva más detalle y genera un archivo más grande. PNG ignora este ajuste.",
    cropHeading: "Recorte",
    cropToggle: "Recortar la imagen",
    cropAspectLabel: "Relación de aspecto",
    aspects: {
      free: "Libre",
      square: "Cuadrado (1:1)",
      fourThree: "Horizontal (4:3)",
      wide: "Panorámico (16:9)",
    },
    cropReset: "Restablecer recorte",
    cropLabel: "Marco de recorte que cubre el {width}% por {height}%, posición {x}%, {y}%. Arrastra para mover; usa las flechas para afinar o Mayús con una flecha para cambiar el tamaño.",
    cropHint: "Arrastra dentro del marco para moverlo, tira de las esquinas para cambiar el tamaño o usa las flechas.",
    textHeading: "Texto superpuesto",
    textToggle: "Añadir texto a la imagen",
    textLabel: "Texto",
    textPlaceholder: "p. ej., Verano 2026",
    textSizeLabel: "Tamaño del texto: {size}%",
    textColorLabel: "Color del texto",
    textOutline: "Contorno para el contraste",
    textPositionLabel: "Posición",
    positions: {
      topLeft: "Arriba a la izquierda",
      topCenter: "Arriba al centro",
      topRight: "Arriba a la derecha",
      middleLeft: "Centro a la izquierda",
      center: "Centro",
      middleRight: "Centro a la derecha",
      bottomLeft: "Abajo a la izquierda",
      bottomCenter: "Abajo al centro",
      bottomRight: "Abajo a la derecha",
    },
    result: "{width}×{height} · {size}",
    smaller: "{percent}% más pequeño que el original.",
    larger: "{percent}% más grande que el original.",
    download: "Descargar imagen",
    statusDownloaded: "Imagen descargada.",
    rendering: "Generando vista previa…",
    errors: {
      unsupported: "Elige una imagen PNG, JPEG, WebP, GIF o AVIF.",
      tooLarge: "Este archivo supera los {limit} MB. Elige una imagen más pequeña.",
      decode: "No se pudo leer esta imagen. Prueba con otro archivo.",
      encode: "Este navegador no pudo codificar una imagen {format}. Prueba otro formato de salida.",
    },
    howTitle: "Cómo funciona",
    howBody: "La imagen se decodifica, se dibuja en un lienzo fuera de pantalla y se vuelve a codificar con el codificador del navegador. La vista previa y la descarga son el archivo final, así que lo que ves es lo que obtienes.",
    cropTitle: "Recortar y redimensionar",
    cropBody: "El marco de recorte se guarda en proporción a la imagen, por lo que sigue siendo exacto al redimensionarla. Elige una relación de aspecto para ajustarlo, arrastra para moverlo y tira de una esquina para cambiar el tamaño. También puedes limitar el lado más largo para que las fotos grandes sigan siendo manejables.",
    textTitle: "Texto superpuesto",
    textBody: "El texto se dibuja sobre la imagen final con una fuente sans-serif del sistema. El tamaño es un porcentaje de la altura de la imagen, así que se ve igual en cualquier resolución. El contorno opcional elige un trazo oscuro o claro según el color del texto.",
    privacyTitle: "Privacidad",
    privacyBody: "Todo ocurre en esta pestaña. Tu imagen nunca se sube, se guarda ni se envía a un servidor o servicio de terceros, y esta página no incluye scripts de seguimiento.",
    questionsTitle: "Preguntas",
  },
  seo: {
    home: {
      title: "John — Ingeniero de software, herramientas open source y proyectos",
      description:
        "Ingeniero de software especializado en aplicaciones local-first, extensiones de navegador y herramientas para desarrolladores. Descubre proyectos open source originales, descargas y utilidades gratuitas que funcionan en el navegador.",
    },
    projects: {
      title:
        "Proyectos — aplicaciones open source y herramientas para desarrolladores | John",
      description:
        "Una selección de proyectos open source originales: aplicaciones Android, extensiones de navegador, servicios web y experimentos de sistemas.",
    },
    tools: {
      title: "Herramientas web — utilidades gratuitas que se ejecutan en local | John",
      description: "Herramientas gratuitas que se ejecutan en local en tu pestaña: generador de códigos QR y de contraseñas y compresor de imágenes, sin subidas, cuentas ni peticiones al servidor.",
    },
    downloads: {
      title: "Descargas — aplicaciones Android, extensiones y bibliotecas | John",
      description:
        "Descargas directas desde las últimas GitHub Releases: la aplicación Android PocketWeibo, extensiones de Chrome y Edge y bibliotecas compartidas de FFmpeg precompiladas.",
    },
    about: {
      title: "Sobre John — Ingeniero de software | John",
      description:
        "John es ingeniero de software y crea aplicaciones local-first, extensiones de navegador y herramientas para desarrolladores con Python, React, Kotlin, Rust y Zig.",
    },
    notFound: {
      title: "Página no encontrada | John",
      description:
        "Esta página no existe. Explora en su lugar los proyectos o las herramientas gratuitas del navegador.",
    },
  },
};

export default es;
