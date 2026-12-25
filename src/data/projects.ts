import { projectMedia } from "./projectMedia.generated";

export interface Subproject {
  title: string;
  description: { en: string; es: string };
  githubUrl?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: { en: string; es: string };
  longDescription: { en: string; es: string };
  problem: { en: string; es: string };
  solution: { en: string; es: string };
  result: { en: string; es: string };
  techStack: string[];
  category: { en: string; es: string };
  githubUrl?: string;
  liveUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  playStorePending?: boolean;
  status: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  role: { en: string; es: string };
  featured: boolean;
  image?: string;
  screenshots?: string[];
  videos?: string[];
  subprojects?: Subproject[];
}

export const projects: Project[] = [
  {
    slug: "borderpulse",
    title: "CronoBorder",
    shortDescription: {
      en: "Real-time US-Mexico border crossing wait times, forecasts, and alerts. Formerly BorderPulse.",
      es: "Tiempos de espera en cruces fronterizos México-EE.UU. en tiempo real, pronósticos y alertas. Antes BorderPulse.",
    },
    longDescription: {
      en: "CronoBorder (formerly BorderPulse) polls the CBP Border Wait Times API every 5 minutes, normalizes and deduplicates the data, and stores observations in a TimescaleDB hypertable. The API serves live wait times from a Redis cache, and the frontend auto-refreshes every 60 seconds. Forecasts are weighted medians over the last 90 days that favor recent data, similar hours and days, and matching holidays, and the next few hours are adjusted to the current wait. People can also ask to be notified when a crossing drops to a wait they choose. It targets people who cross the border regularly: commuters, families, and truckers.",
      es: "CronoBorder (antes BorderPulse) consulta la API de Tiempos de Espera del CBP cada 5 minutos, normaliza y deduplica los datos, y almacena observaciones en una hypertable de TimescaleDB. La API sirve tiempos de espera en vivo desde una caché Redis, y el frontend se actualiza automáticamente cada 60 segundos. Los pronósticos son medianas ponderadas de los últimos 90 días que dan más peso a datos recientes, horas y días similares y días festivos equivalentes, y las próximas horas se ajustan a la espera actual. También se puede pedir un aviso cuando un cruce baje a la espera elegida. Está pensado para personas que cruzan la frontera con regularidad: trabajadores, familias y transportistas.",
    },
    problem: {
      en: "Border crossing wait times are unpredictable. Commuters and families waste hours without knowing which port or time is optimal.",
      es: "Los tiempos de espera en los cruces fronterizos son impredecibles. Los viajeros y familias pierden horas sin saber qué puerto o horario es el óptimo.",
    },
    solution: {
      en: "A full-stack application that ingests real-time CBP data, stores historical observations, and generates forecasts from 90 days of patterns, covering 39 crossings across CA, AZ, NM, and TX.",
      es: "Una aplicación full-stack que ingiere datos del CBP en tiempo real, almacena observaciones históricas y genera pronósticos con 90 días de patrones, cubriendo 39 cruces en CA, AZ, NM y TX.",
    },
    result: {
      en: "Live at cronoborder.com with 39 crossings, city pages in English and Spanish, wait alerts, and a widget other sites can embed.",
      es: "En línea en cronoborder.com con 39 cruces, páginas por ciudad en inglés y español, alertas de espera y un widget que otros sitios pueden insertar.",
    },
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "TimescaleDB", "Redis", "Docker"],
    category: { en: "Full-Stack Application", es: "Aplicación Full-Stack" },
    githubUrl: "https://github.com/LMBraca/BorderPulse",
    liveUrl: "https://www.cronoborder.com",
    status: { en: "Active Development", es: "Desarrollo Activo" },
    highlights: {
      en: [
        "Real-time data pipeline polling CBP API every 5 minutes",
        "TimescaleDB hypertable for efficient time-series storage",
        "Redis caching layer with PostgreSQL fallback",
        "Forecasts from 90 days of history, weighted by recency, hour, weekday, and holidays",
        "Push alerts when a lane drops to a chosen wait time",
        "Covers 39 US-Mexico crossings across 4 states",
      ],
      es: [
        "Pipeline de datos en tiempo real consultando la API del CBP cada 5 minutos",
        "Hypertable de TimescaleDB para almacenamiento eficiente de series de tiempo",
        "Capa de caché Redis con respaldo en PostgreSQL",
        "Pronósticos con 90 días de historial, ponderados por recencia, hora, día y festivos",
        "Alertas push cuando un carril baja a la espera elegida",
        "Cubre 39 cruces México-EE.UU. en 4 estados",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "borderpulse-mobile",
    title: "CronoBorder Mobile",
    shortDescription: {
      en: "iOS and Android app for live border wait times, with forecasts, maps, and alerts.",
      es: "App de iOS y Android para tiempos de espera fronterizos en vivo, con pronósticos, mapas y alertas.",
    },
    longDescription: {
      en: "The mobile companion to CronoBorder (formerly BorderPulse), built with Expo and React Native. It shows live waits on a map or as cards, a chart that joins recent history with the forecast, the best time to cross, nearby crossings, lane comparison, and push alerts when a wait drops. Available in English and Spanish.",
      es: "La app móvil complementaria de CronoBorder (antes BorderPulse), construida con Expo y React Native. Muestra las esperas en vivo en un mapa o en tarjetas, una gráfica que une el historial reciente con el pronóstico, la mejor hora para cruzar, cruces cercanos, comparación de carriles y alertas push cuando baja la espera. Disponible en inglés y español.",
    },
    problem: {
      en: "Border commuters need quick access to wait times while on the road, and a web app isn't always convenient when driving to the port.",
      es: "Los viajeros fronterizos necesitan acceso rápido a los tiempos de espera en el camino, y una app web no siempre es conveniente cuando se conduce hacia el puerto.",
    },
    solution: {
      en: "A native mobile app with Mapbox integration showing all ports on a map, with real-time updates and optimized mobile UX.",
      es: "Una aplicación móvil nativa con integración de Mapbox mostrando todos los puertos en un mapa, con actualizaciones en tiempo real y UX móvil optimizada.",
    },
    result: {
      en: "Published on the App Store and Google Play.",
      es: "Publicada en App Store y Google Play.",
    },
    techStack: ["React Native", "Expo", "TypeScript", "Mapbox", "React Query", "Sentry"],
    category: { en: "Mobile App", es: "Aplicación Móvil" },
    githubUrl: "https://github.com/LMBraca/borderpulse-mobile",
    appStoreUrl: "https://apps.apple.com/mx/app/cronoborder/id6762310342?l=en-GB",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.borderpulse.app&hl=es_419",
    status: { en: "Active Development", es: "Desarrollo Activo" },
    highlights: {
      en: [
        "Interactive Mapbox maps with all border port locations",
        "Cross-platform iOS and Android support via Expo",
        "Custom SVG chart that blends observed waits with the forecast",
        "Push alerts, nearby crossings, and lane comparison",
        "Sentry integration for error tracking",
        "Haptic feedback throughout the interface",
      ],
      es: [
        "Mapas interactivos de Mapbox con ubicaciones de todos los puertos",
        "Soporte multiplataforma iOS y Android con Expo",
        "Gráfica SVG propia que une las esperas observadas con el pronóstico",
        "Alertas push, cruces cercanos y comparación de carriles",
        "Integración de Sentry para seguimiento de errores",
        "Retroalimentación háptica en toda la interfaz",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "presente",
    title: "Presente",
    shortDescription: {
      en: "Photo and location check-in app for employees of Mexican businesses, with an admin portal.",
      es: "App de registro de asistencia con foto y ubicación para empresas en México, con portal de administración.",
    },
    longDescription: {
      en: "Presente replaces the paper list and the time clock. Workers clock in and out from their own phone with a photo, a timestamp, and their location, and the business reviews hours, late arrivals, and overtime in a web portal. It is a multi-tenant SaaS: companies sign up on their own, set up work sites and schedules, and invite their team. The worker app is built with Expo, the portal and API with Next.js, and the data lives in Supabase.",
      es: "Presente reemplaza la lista en papel y el reloj checador. Los empleados registran entrada y salida desde su propio celular con foto, hora y ubicación, y la empresa revisa horas, retardos y tiempo extra en un portal web. Es un SaaS multi-tenant: cada empresa se registra por su cuenta, configura sus centros de trabajo y horarios, e invita a su equipo. La app del empleado está hecha con Expo, el portal y la API con Next.js, y los datos viven en Supabase.",
    },
    problem: {
      en: "Many small businesses in Mexico still track attendance on paper or over WhatsApp, while electronic workday records become mandatory in stages starting in 2027.",
      es: "Muchas empresas pequeñas en México todavía llevan la asistencia en papel o por WhatsApp, mientras que el registro electrónico de jornada será obligatorio por etapas a partir de 2027.",
    },
    solution: {
      en: "A mobile app that works without signal and syncs later, geofenced work sites, and records that are never edited or deleted: a correction is added as a new entry next to the original.",
      es: "Una app móvil que funciona sin señal y sincroniza después, centros de trabajo con geocerca, y registros que no se editan ni se borran: una corrección se agrega como registro nuevo junto al original.",
    },
    result: {
      en: "The web portal is live. The mobile app is in App Store review and in closed testing on Google Play.",
      es: "El portal web está en línea. La app móvil está en revisión en App Store y en prueba cerrada en Google Play.",
    },
    techStack: ["React Native", "Expo", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Sentry"],
    category: { en: "SaaS Product", es: "Producto SaaS" },
    liveUrl: "https://presente-prod.vercel.app",
    status: { en: "In Store Review", es: "En Revisión en Tiendas" },
    highlights: {
      en: [
        "Offline check-ins that keep their original time and sync when the connection returns",
        "Geofenced work sites that block or flag check-ins outside the allowed radius",
        "Append-only records with a full correction history",
        "Multi-tenant data isolation with PostgreSQL row-level security",
        "Hours, late arrivals, and overtime reports in PDF and CSV",
      ],
      es: [
        "Registros sin conexión que conservan su hora original y se sincronizan al volver la señal",
        "Centros de trabajo con geocerca que bloquea o marca registros fuera del radio permitido",
        "Registros que solo se agregan, con historial completo de correcciones",
        "Aislamiento de datos multi-tenant con row-level security de PostgreSQL",
        "Reportes de horas, retardos y tiempo extra en PDF y CSV",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "terson",
    title: "Terson",
    shortDescription: {
      en: "Product catalog for an agricultural supplier: website, mobile app, API, and admin panel.",
      es: "Catálogo de productos para un proveedor agrícola: sitio web, app móvil, API y panel de administración.",
    },
    longDescription: {
      en: "A catalog platform built for Terson, an agricultural supplier in Hermosillo, Sonora. It replaced a single 2.7 MB HTML file with 310 products written into the code. The products now live in PostgreSQL behind an API that serves the website and the iOS and Android app, and Terson's team can manage the catalog from an admin panel. Customers search, build a quote list, and send it over WhatsApp.",
      es: "Una plataforma de catálogo para Terson, proveedor de insumos agrícolas en Hermosillo, Sonora. Reemplazó un solo archivo HTML de 2.7 MB con 310 productos escritos dentro del código. Ahora los productos viven en PostgreSQL detrás de una API que alimenta el sitio web y la app de iOS y Android, y el equipo de Terson puede administrar el catálogo desde un panel. Los clientes buscan, arman su lista de cotización y la envían por WhatsApp.",
    },
    problem: {
      en: "Every catalog change meant hand-editing a 2.7 MB file, with no history, no way to undo, and nothing a mobile app could connect to.",
      es: "Cada cambio al catálogo implicaba editar a mano un archivo de 2.7 MB, sin historial, sin forma de deshacer y sin nada a lo que una app móvil pudiera conectarse.",
    },
    solution: {
      en: "A monorepo with a shared core package, one API for web and mobile, an admin panel, and parity tests that compare the migrated products with the original file.",
      es: "Un monorepo con un paquete compartido, una sola API para web y móvil, un panel de administración, y pruebas de paridad que comparan los productos migrados con el archivo original.",
    },
    result: {
      en: "The new catalog is live on the web with all 310 products. The mobile app is in App Store review and in closed testing on Google Play.",
      es: "El nuevo catálogo está en línea con los 310 productos. La app móvil está en revisión en App Store y en prueba cerrada en Google Play.",
    },
    techStack: ["Next.js", "React Native", "Expo", "TypeScript", "PostgreSQL", "Drizzle ORM", "Supabase", "Turborepo"],
    category: { en: "Client Project", es: "Proyecto para Cliente" },
    liveUrl: "https://terson-catalogo.vercel.app",
    status: { en: "In Store Review", es: "En Revisión en Tiendas" },
    highlights: {
      en: [
        "310 products searchable by name, active ingredient, brand, or crop",
        "Mobile catalog that keeps working without signal",
        "Quote list sent to the sales team over WhatsApp",
        "Admin panel for managing the catalog",
        "Automated parity tests against the original catalog",
      ],
      es: [
        "310 productos con búsqueda por nombre, ingrediente activo, marca o cultivo",
        "Catálogo móvil que sigue funcionando sin señal",
        "Lista de cotización que se envía al equipo de ventas por WhatsApp",
        "Panel de administración para el catálogo",
        "Pruebas automatizadas de paridad contra el catálogo original",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "opentennis",
    title: "OpenTennis",
    shortDescription: {
      en: "Tournament management for a tennis club in Mexicali: draws, scheduling, and public brackets.",
      es: "Gestión de torneos para un club de tenis en Mexicali: cuadros, horarios y resultados públicos.",
    },
    longDescription: {
      en: "A tournament platform for Open Tennis, a club in Mexicali. Organizers get an admin panel to create draws, seed players, assign courts, and enter results; everyone else follows a public bracket. Each category and discipline can run its own format: single elimination, round robin, or groups into a playoff, with optional consolation draws. Players register through a QR code, with no account needed.",
      es: "Una plataforma de torneos para Open Tennis, un club en Mexicali. Los organizadores tienen un panel para crear cuadros, asignar siembras y canchas, y capturar resultados; los demás siguen el cuadro público. Cada categoría y modalidad puede usar su propio formato: eliminación directa, round robin o grupos con playoff, con consolación opcional. Los jugadores se inscriben con un código QR, sin crear cuenta.",
    },
    problem: {
      en: "One club tournament mixes many categories, and each can need a different format, its own seeding, and a share of the same courts.",
      es: "Un torneo de club mezcla muchas categorías, y cada una puede necesitar un formato distinto, sus propias siembras y compartir las mismas canchas.",
    },
    solution: {
      en: "A standalone draw engine with no database or network code, so byes, tiebreakers, and scheduling can be tested on their own, with a Next.js app and Neon Postgres around it.",
      es: "Un motor de cuadros independiente, sin código de base de datos ni de red, para probar por separado byes, desempates y horarios, con una app en Next.js y Neon Postgres alrededor.",
    },
    result: {
      en: "Live at opentennis.mx and ready for the club's first tournament.",
      es: "En línea en opentennis.mx y listo para el primer torneo del club.",
    },
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "Drizzle ORM", "Stripe"],
    category: { en: "Full-Stack Application", es: "Aplicación Full-Stack" },
    githubUrl: "https://github.com/LMBraca/opentennis",
    liveUrl: "https://www.opentennis.mx",
    status: { en: "Live", es: "En Línea" },
    highlights: {
      en: [
        "Single elimination, round robin, and hybrid formats with consolation draws",
        "Over 800 automated tests, with full coverage of the draw engine",
        "QR code registration without player accounts",
        "Role-based access for owners, admins, scorekeepers, and viewers",
        "Optional entry fees through Stripe, including OXXO and SPEI",
      ],
      es: [
        "Formatos de eliminación directa, round robin e híbrido con consolación",
        "Más de 800 pruebas automatizadas, con cobertura completa del motor de cuadros",
        "Inscripción por código QR sin cuentas para jugadores",
        "Acceso por roles para dueños, administradores, anotadores y espectadores",
        "Cuotas de inscripción opcionales con Stripe, incluyendo OXXO y SPEI",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "charlie",
    title: "charlie",
    shortDescription: {
      en: "WhatsApp AI receptionist that books appointments for small businesses in Latin America.",
      es: "Recepcionista de WhatsApp con IA que agenda citas para negocios pequeños en Latinoamérica.",
    },
    longDescription: {
      en: "charlie is a Spanish-first receptionist for appointment-based businesses such as salons and barbershops. It is designed to answer customer questions on WhatsApp, book, reschedule, and cancel appointments, send reminders, and hand the conversation to a person when needed, while the owner supervises from a dashboard. The language model only works out what the customer wants. Prices, availability, and bookings come from the business's own data through regular server code.",
      es: "charlie es una recepcionista pensada en español para negocios de citas como salones y barberías. Está diseñada para responder preguntas por WhatsApp, agendar, mover y cancelar citas, enviar recordatorios y pasar la conversación a una persona cuando hace falta, mientras el dueño supervisa desde un panel. El modelo de lenguaje solo interpreta lo que quiere el cliente. Los precios, la disponibilidad y las citas salen de los datos del negocio mediante código normal del servidor.",
    },
    problem: {
      en: "Small service businesses take bookings over WhatsApp, and messages that arrive after hours or mid-appointment go unanswered.",
      es: "Los negocios de servicios agendan por WhatsApp, y los mensajes que llegan fuera de horario o a media cita se quedan sin respuesta.",
    },
    solution: {
      en: "An assistant that replies with approved business information, a database rule that makes double-booking impossible, and a handoff that keeps the bot silent while a person is in the chat.",
      es: "Un asistente que responde con información aprobada por el negocio, una regla en la base de datos que hace imposible empalmar citas, y un traspaso que mantiene al bot en silencio mientras una persona atiende el chat.",
    },
    result: {
      en: "The booking flow, reminders, owner dashboard, and admin console are built and tested end to end with simulated providers.",
      es: "El flujo de citas, los recordatorios, el panel del dueño y la consola de administración están construidos y probados de punta a punta con proveedores simulados.",
    },
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Claude API", "WhatsApp"],
    category: { en: "AI Product", es: "Producto con IA" },
    liveUrl: "https://charlie-alpha-blush.vercel.app",
    status: { en: "In Development", es: "En Desarrollo" },
    highlights: {
      en: [
        "Multi-turn booking conversations in Spanish",
        "No double-booking, enforced by a PostgreSQL exclusion constraint",
        "Handoff to a person, with the bot silent until they finish",
        "Separate worker process for appointment reminders",
        "WhatsApp, calendar, and LLM providers behind swappable interfaces",
      ],
      es: [
        "Conversaciones de varios mensajes para agendar en español",
        "Sin citas empalmadas, garantizado por una restricción de exclusión en PostgreSQL",
        "Traspaso a una persona, con el bot en silencio hasta que termine",
        "Proceso independiente para los recordatorios de citas",
        "Proveedores de WhatsApp, calendario y LLM detrás de interfaces intercambiables",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "cmdgui",
    title: "cmdgui",
    shortDescription: {
      en: "A terminal TUI for discovering, browsing, and composing CLI commands.",
      es: "Una interfaz TUI de terminal para descubrir, explorar y componer comandos CLI.",
    },
    longDescription: {
      en: "Instead of googling flags or re-reading man pages, cmdgui gives you a searchable, browsable interface for any CLI tool installed on your system. Add a tool by name, and cmdgui parses its --help output to extract commands, flags, and options, then presents them in a browsable TUI. Optionally configure an AI provider (Anthropic, OpenAI, or local via Ollama) to generate practical examples, common errors, and usage tips. Ships with curated Git documentation.",
      es: "En lugar de buscar flags en Google o releer páginas man, cmdgui ofrece una interfaz navegable y buscable para cualquier herramienta CLI instalada en tu sistema. Agrega una herramienta por nombre y cmdgui analiza su salida --help para extraer comandos, flags y opciones, presentándolos en una TUI navegable. Opcionalmente configura un proveedor de IA (Anthropic, OpenAI, o local con Ollama) para generar ejemplos prácticos, errores comunes y tips de uso.",
    },
    problem: {
      en: "CLI tools have hundreds of flags and options. Developers waste time googling syntax and re-reading man pages for tools they already have installed.",
      es: "Las herramientas CLI tienen cientos de flags y opciones. Los desarrolladores pierden tiempo buscando sintaxis y releyendo páginas man para herramientas que ya tienen instaladas.",
    },
    solution: {
      en: "A terminal UI that auto-discovers flags from --help output, provides fuzzy search, command composition with clipboard copy, and optional AI-powered examples.",
      es: "Una interfaz de terminal que auto-descubre flags desde --help, proporciona búsqueda fuzzy, composición de comandos con copia al portapapeles, y ejemplos opcionales con IA.",
    },
    result: {
      en: "Works with any CLI tool that supports --help, including ffmpeg, docker, kubectl, and curl.",
      es: "Funciona con cualquier herramienta CLI que soporte --help, incluyendo ffmpeg, docker, kubectl y curl.",
    },
    techStack: ["TypeScript", "React", "Ink", "Fuse.js", "Node.js"],
    category: { en: "Developer Tool", es: "Herramienta de Desarrollo" },
    githubUrl: "https://github.com/LMBraca/cmdgui",
    status: { en: "Released", es: "Publicado" },
    highlights: {
      en: [
        "Parses --help output from any installed CLI tool",
        "Fuzzy search across tools and commands with Fuse.js",
        "Command composer that toggles flags, previews output, and copies to clipboard",
        "AI integration (Anthropic, OpenAI, Ollama) for examples and error fixes",
        "Built with Ink (React for the terminal)",
      ],
      es: [
        "Analiza la salida --help de cualquier herramienta CLI instalada",
        "Búsqueda fuzzy entre herramientas y comandos con Fuse.js",
        "Compositor de comandos que activa flags, previsualiza la salida y copia al portapapeles",
        "Integración con IA (Anthropic, OpenAI, Ollama) para ejemplos y solución de errores",
        "Construido con Ink (React para la terminal)",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "bracabudget",
    title: "BracaBudget",
    shortDescription: {
      en: "iOS personal finance app built with SwiftUI and SwiftData.",
      es: "Aplicación iOS de finanzas personales construida con SwiftUI y SwiftData.",
    },
    longDescription: {
      en: "A native iOS budgeting application for tracking transactions, managing categories, setting savings goals, and monitoring recurring bills. Built with SwiftUI and SwiftData for local persistence. It includes an onboarding flow, a dashboard with budget calculations, CSV import/export, home screen widgets for quick expense tracking, and Siri Shortcuts integration.",
      es: "Una aplicación nativa iOS de presupuestos para rastrear transacciones, administrar categorías, establecer metas de ahorro y monitorear pagos recurrentes. Construida con SwiftUI y SwiftData para persistencia local. Incluye flujo de onboarding, dashboard con cálculos de presupuesto, importación/exportación CSV, widgets en la pantalla de inicio e integración con Siri Shortcuts.",
    },
    problem: {
      en: "Most budgeting apps are either too complex or require subscriptions. I wanted a simple, private, offline-first tool to track spending.",
      es: "La mayoría de las apps de presupuesto son demasiado complejas o requieren suscripción. Quería una herramienta simple, privada y offline para rastrear gastos.",
    },
    solution: {
      en: "A native iOS app with SwiftData for local-first storage, widgets for quick entry, and a clean dashboard showing budget health at a glance.",
      es: "Una app nativa iOS con SwiftData para almacenamiento local, widgets para entrada rápida, y un dashboard limpio que muestra la salud del presupuesto de un vistazo.",
    },
    result: {
      en: "A working iOS app with widgets, Siri Shortcuts, and CSV import/export. No subscription required.",
      es: "Una app iOS funcional con widgets, Siri Shortcuts e importación/exportación CSV. Sin suscripción.",
    },
    techStack: ["Swift", "SwiftUI", "SwiftData", "WidgetKit", "Siri Shortcuts"],
    category: { en: "iOS App", es: "Aplicación iOS" },
    githubUrl: "https://github.com/LMBraca/BracaBudget",
    appStoreUrl: "https://apps.apple.com/mx/app/bracabudget/id6763797025?l=en-GB",
    status: { en: "Released", es: "Publicado" },
    highlights: {
      en: [
        "Native SwiftUI interface with SwiftData persistence",
        "iOS home screen widgets for quick expense tracking",
        "Siri Shortcuts integration for voice-based expense entry",
        "CSV import/export for data portability",
        "Savings goals tracking and recurring bill management",
      ],
      es: [
        "Interfaz nativa SwiftUI con persistencia SwiftData",
        "Widgets de pantalla de inicio iOS para rastreo rápido de gastos",
        "Integración con Siri Shortcuts para entrada de gastos por voz",
        "Importación/exportación CSV para portabilidad de datos",
        "Seguimiento de metas de ahorro y gestión de pagos recurrentes",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
  },
  {
    slug: "homelab",
    title: "Homelab",
    shortDescription: {
      en: "Self-hosted infrastructure with Docker, Home Assistant, and a custom monitoring dashboard.",
      es: "Infraestructura autoalojada con Docker, Home Assistant y un dashboard de monitoreo propio.",
    },
    longDescription: {
      en: "A personal homelab running on Ubuntu 22.04, accessed via Tailscale. It runs Home Assistant for IoT, a custom Flask dashboard API, Homepage, Nextcloud for file storage, Glances for monitoring, databases for side projects, and Caddy as a reverse proxy. The dashboard also shows a daily automated check of my deployed projects: sites, domains, databases, and store listings. Backups run every day to a separate server. An earlier version included a Three.js 3D digital twin of the house, since retired.",
      es: "Un homelab personal corriendo en Ubuntu 22.04, accesible vía Tailscale. Ejecuta Home Assistant para IoT, una API de dashboard en Flask, Homepage, Nextcloud para almacenamiento, Glances para monitoreo, bases de datos para proyectos personales y Caddy como reverse proxy. El dashboard también muestra una revisión diaria automática de mis proyectos publicados: sitios, dominios, bases de datos y tiendas de apps. Los respaldos corren todos los días hacia un servidor aparte. Una versión anterior incluía un gemelo digital 3D de la casa en Three.js, ya retirado.",
    },
    problem: {
      en: "Managing smart home devices, file storage, and server monitoring across multiple services is fragmented and hard to visualize.",
      es: "Administrar dispositivos inteligentes, almacenamiento de archivos y monitoreo de servidores en múltiples servicios es fragmentado y difícil de visualizar.",
    },
    solution: {
      en: "A unified Docker-based infrastructure with a custom Flask dashboard API, a daily project health check, and automated backups on a secondary server.",
      es: "Una infraestructura unificada basada en Docker con una API de dashboard Flask personalizada, una revisión diaria de proyectos y respaldos automatizados en un servidor secundario.",
    },
    result: {
      en: "Services managed with Docker Compose, one dashboard for servers, devices, and projects, and automated daily backups.",
      es: "Servicios administrados con Docker Compose, un solo dashboard para servidores, dispositivos y proyectos, y respaldos diarios automatizados.",
    },
    techStack: ["Docker", "Flask", "Python", "Home Assistant", "Tailscale", "Caddy", "Nextcloud", "restic"],
    category: { en: "Infrastructure / DevOps", es: "Infraestructura / DevOps" },
    githubUrl: "https://github.com/LMBraca/homelab",
    status: { en: "Active", es: "Activo" },
    highlights: {
      en: [
        "Services orchestrated with Docker Compose",
        "Daily automated check of deployed sites, databases, and store listings",
        "Custom Flask dashboard API aggregating Glances, Tailscale, and HA data",
        "Caddy reverse proxy with HTTP basic auth",
        "Nightly encrypted restic backups of Nextcloud to a secondary server",
      ],
      es: [
        "Servicios orquestados con Docker Compose",
        "Revisión diaria automática de sitios, bases de datos y tiendas de apps",
        "API de dashboard Flask agregando datos de Glances, Tailscale y HA",
        "Reverse proxy Caddy con autenticación HTTP básica",
        "Respaldos nocturnos cifrados de Nextcloud con restic a un servidor secundario",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: true,
    subprojects: [
      {
        title: "Homelab Backup",
        description: {
          en: "Dedicated backup server on separate hardware. Flask HTTP API for remote-triggered Nextcloud backups, with live progress tracking, systemd service, and daily cron schedule.",
          es: "Servidor de respaldo dedicado en hardware separado. API HTTP Flask para respaldos remotos de Nextcloud, con seguimiento de progreso en vivo, servicio systemd y cron diario.",
        },
        githubUrl: "https://github.com/LMBraca/homelab-backup",
      },
    ],
  },
  {
    slug: "baja-solutions",
    title: "Baja Solutions",
    shortDescription: {
      en: "Real estate website built for a client with property listings and interactive maps.",
      es: "Sitio web inmobiliario construido para un cliente con listados de propiedades y mapas interactivos.",
    },
    longDescription: {
      en: "A real estate website built for a client in Baja California. Features property listings with image carousels, interactive maps using Leaflet and Google Maps, Firebase backend for data storage, and contact forms with reCAPTCHA protection. Built with React and Vite on the frontend with a Node.js API backend.",
      es: "Un sitio web inmobiliario construido para un cliente en Baja California. Incluye listados de propiedades con carruseles de imágenes, mapas interactivos usando Leaflet y Google Maps, backend Firebase para almacenamiento de datos, y formularios de contacto con protección reCAPTCHA. Construido con React y Vite en el frontend con una API backend en Node.js.",
    },
    problem: {
      en: "The client needed a modern web presence to showcase their real estate listings with interactive maps and easy-to-update property data.",
      es: "El cliente necesitaba una presencia web moderna para mostrar sus listados inmobiliarios con mapas interactivos y datos de propiedades fáciles de actualizar.",
    },
    solution: {
      en: "A responsive React SPA with Leaflet/Google Maps integration, Swiper image carousels, Firebase for content management, and reCAPTCHA-protected contact forms.",
      es: "Una SPA responsive en React con integración de Leaflet/Google Maps, carruseles de imágenes Swiper, Firebase para gestión de contenido, y formularios de contacto protegidos con reCAPTCHA.",
    },
    result: {
      en: "Delivered a production website for the client with property listings, maps, and contact functionality.",
      es: "Se entregó un sitio web en producción al cliente con listados de propiedades, mapas y funcionalidad de contacto.",
    },
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Firebase", "Leaflet", "Google Maps"],
    category: { en: "Client Project", es: "Proyecto para Cliente" },
    githubUrl: "https://github.com/LMBraca/baja-solutions",
    liveUrl: "https://bajasolutions.org/",
    status: { en: "Delivered", es: "Entregado" },
    highlights: {
      en: [
        "Interactive property maps with Leaflet and Google Maps",
        "Image carousels with Swiper for property galleries",
        "Firebase backend for real-time property data",
        "reCAPTCHA-protected contact forms",
        "Responsive design with Tailwind CSS",
      ],
      es: [
        "Mapas interactivos de propiedades con Leaflet y Google Maps",
        "Carruseles de imágenes con Swiper para galerías de propiedades",
        "Backend Firebase para datos de propiedades en tiempo real",
        "Formularios de contacto protegidos con reCAPTCHA",
        "Diseño responsive con Tailwind CSS",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: false,
  },
  {
    slug: "simpleports",
    title: "simpleports",
    shortDescription: {
      en: "A small CLI for checking and killing processes bound to local ports.",
      es: "Una CLI compacta para verificar y terminar procesos en puertos locales.",
    },
    longDescription: {
      en: "Faster to type than lsof flags. A cross-platform CLI tool that lists all ports in use, shows what process is using a specific port, and can kill it with a single command. Works on macOS, Linux, and Windows with automatic platform detection. Uses psutil for process management with lsof/netstat fallback.",
      es: "Más rápido que escribir flags de lsof. Una herramienta CLI multiplataforma que lista todos los puertos en uso, muestra qué proceso está usando un puerto específico, y puede terminarlo con un solo comando. Funciona en macOS, Linux y Windows con detección automática de plataforma.",
    },
    problem: {
      en: "Checking and killing processes on ports means remembering lsof flags or netstat syntax, which gets tedious during development.",
      es: "Verificar y terminar procesos en puertos implica recordar flags de lsof o sintaxis de netstat, lo cual se vuelve tedioso durante el desarrollo.",
    },
    solution: {
      en: "A simple CLI wrapper: `ports 3000` shows what's there, `ports 3000 kill` ends it. Cross-platform with automatic detection.",
      es: "Un wrapper CLI simple: `ports 3000` muestra qué hay ahí, `ports 3000 kill` lo termina. Multiplataforma con detección automática.",
    },
    result: {
      en: "Single-command port management that works across macOS, Linux, and Windows.",
      es: "Gestión de puertos con un solo comando que funciona en macOS, Linux y Windows.",
    },
    techStack: ["Python", "psutil"],
    category: { en: "Developer Tool", es: "Herramienta de Desarrollo" },
    githubUrl: "https://github.com/LMBraca/simpleports",
    status: { en: "Released", es: "Publicado" },
    highlights: {
      en: [
        "Simple syntax: ports, ports 3000, ports 3000 kill",
        "Cross-platform: macOS, Linux, Windows",
        "Automatic platform detection with appropriate system calls",
      ],
      es: [
        "Sintaxis simple: ports, ports 3000, ports 3000 kill",
        "Multiplataforma: macOS, Linux, Windows",
        "Detección automática de plataforma con llamadas al sistema apropiadas",
      ],
    },
    role: { en: "Solo Developer", es: "Desarrollador Individual" },
    featured: false,
  },
];

// Merge filesystem-discovered media into each project. Generated at build
// time by scripts/generateProjectMedia.mjs.
for (const p of projects) {
  const m = projectMedia[p.slug];
  if (!m) continue;
  if (m.cover) p.image = m.cover;
  if (m.screenshots.length) p.screenshots = m.screenshots;
  if (m.videos.length) p.videos = m.videos;
}

/*
  Adding a new project:
  1. Add an object to the `projects` array above.
  2. Fill in all required fields. Use an existing project as a template.
  3. Set `featured: true` to include it in the main showcase.
  4. Create folders /public/images/projects/<slug>/ and /public/videos/projects/<slug>/.
  5. Drop media in:
       Images: cover.png, 1.png, 2.png, ...
       Videos: 1.mp4, 2.mp4, ...
     Media is auto-discovered on `npm run dev` and `npm run build`.
  6. The project appears at /projects/<slug>.
*/
