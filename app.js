const data = {
    menu: ["Inicio", "Sobre mí", "Educación", "Habilidades", "Portafolio", "Servicios", "Contacto"],
    iconosMenu: [
        "fa-solid fa-house",
        "fa-regular fa-user",
        "fa-solid fa-graduation-cap",
        "fa-solid fa-user-check",
        "fa-solid fa-book-open",
        "fa-solid fa-server",
        "fa-regular fa-envelope"
    ],

    disponible: true, // Cambia a false cuando no tengas cupo

    inicio: {
        saludo: "Hola, soy",
        nombre: "Miguel Zambrano",
        roles: ["Ingeniero de Sistemas", "Desarrollador Full Stack", "Arquitecto SaaS & Web", "Diseñador UI/UX"],
        descripcion: "Convierto ideas y problemas reales en software funcional, interfaces limpias y soluciones tecnológicas que generan impacto. +6 años de experiencia en desarrollo, infraestructura y automatización.",
    },

    sobreMi: {
        foto: "img/foto-perfil.webp",
        tagline: "Construyo tecnología que trabaja para ti, no al revés.",
        bio: "Soy Ingeniero de Sistemas con más de 6 años de experiencia trabajando en el ciclo completo de proyectos tecnológicos: desde el análisis de requerimientos hasta el despliegue en producción. He colaborado con IPS, talleres y empresas de servicios para modernizar sus operaciones a través del software.",
        bio2: "Mi diferencial es que entiendo tanto el código como el negocio. No solo construyo lo que me pides; te ayudo a entender qué necesitas realmente y cómo la tecnología puede ahorrarle dinero y tiempo a tu empresa.",
        sitioWeb: "www.migzam.com",
        correo: "miguel@migzam.com",
        celular: "+57 302 8414 636",
        ubicacion: "Antioquia, Colombia · Remoto",
        profesion: "Ingeniero de Sistemas / Desarrollador Full Stack",
        stats: [
            { valor: "6+", label: "Años de experiencia" },
            { valor: "10+", label: "Proyectos entregados" },
            { valor: "4+",   label: "Empresas impactadas" },
        ]
    },

    educacionYExperiencia: {
        estudios: [
            { tipo: "Ingeniería de Sistemas", fecha: "Graduado", institucion: "Institución Universitaria Americana" },
            { tipo: "Tecnólogo en Desarrollo de Software", fecha: "2024", institucion: "Institución Universitaria Americana" },
            { tipo: "Curso: Desarrollo Web con PHP", fecha: "2022", institucion: "SENA", detalle: "40 horas" },
            { tipo: "Técnico Profesional en Programación de Computadores", fecha: "2022", institucion: "Institución Universitaria Americana" },
            { tipo: "Diplomado: Programación Kotlin", fecha: "2021", institucion: "Corporación Universitaria Americana", detalle: "120 horas" },
            { tipo: "Curso: Aplicaciones con Interfaz Gráfica – JAVA", fecha: "2021", institucion: "SENA", detalle: "40 horas" },
            { tipo: "Curso: Manejo de Datos en Memoria – JAVA", fecha: "2021", institucion: "SENA", detalle: "40 horas" },
            { tipo: "Curso: Apps Móviles Android", fecha: "2018", institucion: "SENA", detalle: "80 horas" },
            { tipo: "Curso: Fundamentos de HTML", fecha: "2018", institucion: "SENA", detalle: "50 horas" },
            { tipo: "Curso: Metodología SCRUM", fecha: "2018", institucion: "SENA", detalle: "40 horas" },
        ],
        experiencia: [
            { cargo: "Técnico Asesor de Sistemas", fecha: "2026", empresa: "CertiMedic S.A.S.", detalle: "Asesoría en sistemas de información, mantenimiento preventivo y correctivo de equipos, redes y telecomunicaciones. Desarrollo de sistemas de gestión y soporte técnico general." },
            { cargo: "Ingeniero de Sistemas & Desarrollador de Software", fecha: "2025 - Presente", empresa: "Freelance", detalle: "Diseño y desarrollo de plataformas web y SaaS a medida («Vitrinzo», «Turnero», «INGECOSMOS», POS web e integración de laboratorio clínico). Arquitectura serverless edge, servidores, redes y bases de datos relacionales." },
            { cargo: "Coordinador de Sistemas y Gestión de Información", fecha: "2025", empresa: "Asociación Los Lomeñitos", detalle: "Administración y reporte en plataformas misionales (Cuéntame). Garantía de seguridad de la información. Soporte técnico y transformación digital de la operación." },
            { cargo: "Coordinador de Mantenimiento y Sistemas", fecha: "2022 - 2024", empresa: "SSO - CRC Servicios de Salud Ocupacional S.A.S.", detalle: "A cargo de toda la infraestructura tecnológica de la IPS: servidores, redes, equipos médicos y de cómputo. Desarrollé y mantuve el sitio web institucional durante 2 años de forma continua." },
            { cargo: "Técnico Correctivo", fecha: "2022", empresa: "E&C Ingenieros S.A.S.", detalle: "Mantenimiento correctivo y preventivo de equipos de cómputo, redes y telecomunicaciones. Soporte técnico de primer y segundo nivel." },
            { cargo: "Auxiliar de Mantenimiento y Sistemas", fecha: "2019 - 2022", empresa: "Servicios de Salud Ocupacional S.A.S.", detalle: "Mantenimiento de equipos, administración de redes y servidor Windows Server 2012, gestión de dominios y hosting, diseño del sitio web institucional y soporte en CCTV y telefonía." },
        ],
        resumen: "Ingeniero de Sistemas con sólida experiencia en el ciclo completo de desarrollo de software y administración de infraestructura tecnológica. Especializado en el diseño de interfaces web modernas y arquitecturas eficientes. Combino programación con conocimiento técnico en bases de datos, servidores y soporte TI para entregar soluciones completas, seguras y escalables."
    },

    habilidades: {
        grupos: [
            {
                titulo: "Frontend & UI/UX",
                icono: "fa-solid fa-layer-group",
                descripcion: "Interfaces limpias, rápidas, accesibles y diseñadas bajo filosofía Mobile-First.",
                items: ["TypeScript", "JavaScript (ES6+)", "HTML5 Semántico", "CSS3", "Tailwind CSS v4", "Bootstrap 5", "Vite", "PWA", "Chart.js"]
            },
            {
                titulo: "Backend, APIs & Tiempo Real",
                icono: "fa-solid fa-gears",
                descripcion: "Arquitecturas multi-tenant, APIs REST seguras, sincronización en vivo e integración de hardware.",
                items: ["Node.js", "Hono", "Express", "PHP 8", "Laravel 11", "Socket.IO / WebSockets", "REST API", "Python", "API Serial", "Java / Kotlin"]
            },
            {
                titulo: "Cloud, Edge & Bases de Datos",
                icono: "fa-solid fa-cloud",
                descripcion: "Despliegue serverless de baja latencia, almacenamiento CDN y modelado relacional robusto.",
                items: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "PostgreSQL", "MySQL 8", "SQLite", "Vitest", "Git & GitHub"]
            },
            {
                titulo: "Infraestructura, Servidores & Redes",
                icono: "fa-solid fa-network-wired",
                descripcion: "Continuidad operativa para IPS y empresas: redes LAN/WAN, servidores y seguridad.",
                items: ["GNU/Linux", "Windows Server", "Apache / Nginx", "Redes LAN/WAN", "VLANs & Routers", "Dominios & SSL", "Backups & DR", "SCRUM"]
            }
        ]
    },

    portafolio: [
        {
            id: 1,
            filtro: "saas",
            slug: "vitrinzo.com",
            titulo: "Vitrinzo — Plataforma SaaS Multi-Tienda de E-Commerce & POS",
            imagen_principal: "img/portafolio/vitrinzo/vitrinzo-demo.webp",
            imagenes_extra: [
                "img/portafolio/vitrinzo/vitrinzo-producto.webp",
                "img/portafolio/vitrinzo/vitrinzo-admin.webp",
                "img/portafolio/vitrinzo/vitrinzo-finanzas.webp"
            ],
            videos: [],
            descripcion: "Plataforma SaaS multi-tenant de comercio electrónico y punto de venta (POS). Permite a comercios operar su vitrina digital con subdominio propio, catálogo móvil interactivo, variantes de producto, inventario de 3 estados (limitado, ilimitado y agotado) con descuento atómico, checkout verificado directo a WhatsApp con 0% de comisiones, Mini-CRM de clientes, Kardex auditado, compras a proveedores, gastos operativos y cálculo de margen de ganancia neta real.",
            resultado: "En producción (vitrinzo.com): aislamiento multi-tenant estricto, 0% de comisiones por venta, PWA instalable y 27 suites con 267 pruebas automatizadas aprobadas al 100%.",
            tecnologias: ["TypeScript", "Hono", "Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Tailwind CSS v4", "Vite", "PWA", "Vitest"],
            categoria: "Fullstack / SaaS Multi-Tenant",
            fecha: "Noviembre 2026 - Presente",
            url: "https://vitrinzo.com",
            demo_url: "https://demo.vitrinzo.com"
        },
        {
            id: 2,
            filtro: "salud",
            slug: "turnero.ips",
            titulo: "Turnero — Sistema de Gestión de Turnos y Llamado en Sala para IPS",
            imagen_principal: "img/portafolio/turnero/turnero-menu.webp",
            imagenes_extra: [
                "img/portafolio/turnero/turnero-display.webp",
                "img/portafolio/turnero/turnero-recepcion.webp",
                "img/portafolio/turnero/turnero-admisiones.webp",
                "img/portafolio/turnero/turnero-profesional.webp",
                "img/portafolio/turnero/turnero-admin-dashboard.webp",
                "img/portafolio/turnero/turnero-admin-reportes.webp"
            ],
            videos: [],
            descripcion: "Sistema integral en tiempo real para la gestión y llamado de pacientes en salas de espera de Instituciones Prestadoras de Salud (IPS). Conecta 5 módulos operativos sincronizados por WebSockets: Recepción (escaneo de código de barras de cédula y registro automático de llegada), Admisiones (llamado asistido e ingreso enlazado al software clínico), Consultorio Profesional (gestión de llamado y control de tiempos por consultorio), Pantalla TV (anuncio audiovisual en sala con voz sintetizada TTS) y Administración (tablero en vivo y métricas de tiempos T1 a T5). Ofrece doble modalidad de integración: conexión directa vía API REST con cualquier sistema de historia clínica / ERP (HIS) y extensión de navegador no invasiva para Biofile sin modificar credenciales ni bases de datos, operando con alta disponibilidad sobre la red local.",
            resultado: "En producción con personal real: reducción drástica en tiempos de espera, eliminación de la doble digitación, salas silenciosas y auditoría total de cada atención.",
            tecnologias: ["Node.js", "Express", "PostgreSQL", "Socket.IO", "REST API", "JavaScript", "HTML5", "CSS3", "Chrome Extension", "TTS"],
            categoria: "Fullstack / Real-Time IoT",
            fecha: "2026 - Presente",
            url: "turnero/presentacion-ventas.html",
            pdf_url: "turnero/Turnero-presentacion.pdf"
        },
        {
            id: 3,
            filtro: "erp",
            slug: "ingecosmos.erp",
            titulo: "INGECOSMOS — Sistema de Gestión Integral para Taller Automotriz",
            imagen_principal: "img/portafolio/ingecosmos/ingecosmos-crear-ot.webp",
            imagenes_extra: [
                "img/portafolio/ingecosmos/ingecosmos-cotizacion.webp",
                "img/portafolio/ingecosmos/ingecosmos-almacen.webp",
                "img/portafolio/ingecosmos/ingecosmos-catalogo.webp"
            ],
            videos: [],
            descripcion: "Plataforma web integral para la digitalización y control operativo de talleres automotrices de gran envergadura (Latonería, Pintura y Mecánica). Diseñada bajo filosofía Mobile-First para operarios y técnicos en patio, y un completo panel de mando para coordinadores y administradores. Gestiona el ciclo de vida completo de Órdenes de Trabajo (OT). Incorpora Torre de Control en vivo con semáforos de cumplimiento, cotizador automatizado, almacén e inventario de repuestos con trazabilidad por OT, liquidación de mano de obra por técnico, panel de alertas tempranas, dashboard de producción con Chart.js y generación de documentos oficiales en PDF.",
            resultado: "Reemplazo total de planillas manuales de Excel: control en tiempo real de OTs, reducción del 65% en tiempos de liquidación de técnicos y auditoría integral de repuestos.",
            tecnologias: ["Laravel 11", "PHP 8.2", "MySQL 8", "Bootstrap 5", "Chart.js", "DomPDF", "Mobile First", "Git"],
            categoria: "Fullstack / Enterprise ERP",
            fecha: "2026 - Presente",
            url: "#"
        },
        {
            id: 4,
            filtro: "salud",
            slug: "lab-serial.py",
            titulo: "Software de Integración para Equipos de Laboratorio Clínico",
            imagen_principal: "img/portafolio/lis/lis-1.webp",
            imagenes_extra: [],
            videos: ["1PVWIR_-WIk","uIrZAx988PI", "XmQI_-Ny4ao"],
            descripcion: "Sistema a medida para la extracción y procesamiento automático de datos desde equipos de laboratorio clínico (URIT 3010 y Mindray BA-88A). Eliminó el registro manual de resultados.",
            resultado: "Proceso manual eliminado — resultados integrados automáticamente al sistema clínico.",
            tecnologias: ["Python", "SQLite", "API Serial"],
            categoria: "Fullstack / Integración",
            fecha: "2025 - Presente",
            url: "https://www.youtube.com/watch?v=1PVWIR_-WIk"
        },
        {
            id: 5,
            filtro: "saas",
            slug: "asariaperfumes.app",
            titulo: "Aplicación Web para Gestión de Ventas e Inventario — PerfumesApp",
            imagen_principal: "img/portafolio/perfumesapp/perfumesapp-1.webp",
            imagenes_extra: ["img/portafolio/perfumesapp/perfumesapp-2.webp", "img/portafolio/perfumesapp/perfumesapp-3.webp", "img/portafolio/perfumesapp/perfumesapp-4.webp"],
            descripcion: "Aplicación web para la gestión de ventas e inventario de Asaria Perfumería. Permite registrar las ventas en línea y a los administradores gestionar el inventario en tiempo real, con alertas de stock bajo y reportes de ventas.",
            resultado: "Aumento del 30% en la eficiencia de gestión de ventas e inventario y reducción del 20% en errores de procesamiento.",
            tecnologias: ["JavaScript", "PHP", "MySQL", "HTML5", "CSS3"],
            categoria: "Web App / UI Design",
            fecha: "2026 - Presente",
            url: "https://instagram.com/asariaperfumes"
        },
        {
            id: 6,
            filtro: "saas",
            slug: "laspizzas.migzam.com",
            titulo: "POS Web — Laspizzas",
            imagen_principal: "img/portafolio/laspizzas/laspizzas-1.webp",
            imagenes_extra: ["img/portafolio/laspizzas/laspizzas-2.webp", "img/portafolio/laspizzas/laspizzas-3.webp", "img/portafolio/laspizzas/laspizzas-4.webp"],
            descripcion: "Punto de Venta web optimizado para operación desde dispositivos móviles. Permite registrar pedidos y controlar el inventario de ingredientes. Diseñado para una pizzería local, facilitando la operación sin necesidad de hardware especializado.",
            resultado: "Operación de caja 100% desde el celular, sin computador ni caja registradora.",
            tecnologias: ["JavaScript", "PHP", "MySQL", "CSS3"],
            categoria: "Web App / UI Móvil",
            fecha: "Febrero 2026",
            url: "https://laspizzas.migzam.com/"
        },
        {
            id: 7,
            filtro: "erp",
            slug: "taller-gestion.app",
            titulo: "Sistema de Gestión para Taller Automotriz",
            imagen_principal: "img/portafolio/talleres/taller-1.webp",
            imagenes_extra: ["img/portafolio/talleres/taller-2.webp", "img/portafolio/talleres/taller-3.webp", "img/portafolio/talleres/taller-4.webp"],
            descripcion: "Sistema web para la gestión integral de un taller mecánico local. Permite registrar clientes, facturación, control de inventario de repuestos, gestión de cartera, control de ingresos y egresos e informes de ventas.",
            resultado: "Reducción del 60% en el tiempo de gestión administrativa y mejora en el control de inventarios y finanzas del taller.",
            tecnologias: ["JavaScript", "PHP", "MySQL", "HTML5", "CSS3"],
            categoria: "Web App / UI Design",
            fecha: "2026 - Presente",
            url: "https://www.youtube.com/watch?v=7yZxPC-Lvp4"
        },
        {
            id: 8,
            filtro: "salud",
            slug: "ssobq.com",
            titulo: "Sitio Web Institucional — SSO Salud Ocupacional",
            imagen_principal: "img/portafolio/sso/sso-1.webp",
            imagenes_extra: ["img/portafolio/sso/sso-2.webp", "img/portafolio/sso/sso-3.webp"],
            descripcion: "Diseño, desarrollo e implementación del sitio web oficial de la IPS SSO. El sitio lleva activo más de 5 años con actualizaciones continuas, mejorando la imagen digital de la empresa y reduciendo las consultas informales por canales como WhatsApp.",
            resultado: "5 años activo en producción con mantenimiento continuo y presencia digital consolidada.",
            tecnologias: ["HTML5", "CSS3", "JavaScript", "PHP"],
            categoria: "Desarrollo Web",
            fecha: "2019 - 2024",
            url: "https://ssobq.com"
        },
        {
            id: 9,
            filtro: "salud",
            slug: "tarifas-ips.app",
            titulo: "Sistema de Gestión de Tarifas y Servicios para IPS",
            imagen_principal: "img/portafolio/proovedoresIPS/tarifas-1.webp",
            imagenes_extra: ["img/portafolio/proovedoresIPS/tarifas-2.webp", "img/portafolio/proovedoresIPS/tarifas-3.webp", "img/portafolio/proovedoresIPS/tarifas-4.webp"],
            descripcion: "Sistema web diseñado para gestionar y generar cotizaciones de servicios médicos de diferentes IPS, con el fin de llevar control de las tarifas año a año y compararlas frente a otras IPS en la misma ciudad.",
            resultado: "Mejora en la eficiencia de la gestión de tarifas y servicios, con ahorro de costos operativos y mejor control de la información.",
            tecnologias: ["JavaScript", "PHP", "MySQL", "HTML5", "CSS3"],
            categoria: "Web App / UI Design",
            fecha: "2026 - Presente",
            url: "#"
        },
        {
            id: 10,
            filtro: "erp",
            slug: "robinar.erp",
            titulo: "Sistema de Gestión para Taller de Rebobinado — Robinar",
            imagen_principal: "img/portafolio/taller-1/taller-1.webp",
            imagenes_extra: ["img/portafolio/taller-1/taller-2.webp", "img/portafolio/taller-1/taller-3.webp", "img/portafolio/taller-1/taller-4.webp"],
            descripcion: "Sistema web para la gestión integral de un taller industrial. Permite control de clientes, facturación, gestión de cartera, control de ingresos y egresos e informes de ventas.",
            resultado: "Reducción del 60% en el tiempo de gestión administrativa y mejora en el control de inventarios y finanzas del taller.",
            tecnologias: ["JavaScript", "PHP", "MySQL", "HTML5", "CSS3"],
            categoria: "Web App / UI Design",
            fecha: "2024 - Presente",
            url: "#"
        },
        {
            id: 11,
            filtro: "redes",
            slug: "infraestructura-lan",
            titulo: "Rediseño e Implementación de Infraestructura de Redes",
            imagen_principal: "img/portafolio/red/red-1.webp",
            imagenes_extra: ["img/portafolio/red/red-1-extra.webp", "img/portafolio/red/red-2.webp", "img/portafolio/red/red-3.webp"],
            descripcion: "Rediseño e implementación de infraestructura de red para una IPS. Incluyó cableado estructurado, configuración de routers y switches, instalación de Access Points y mantenimiento preventivo. La red soporta más de 50 dispositivos con alta disponibilidad y seguridad.",
            resultado: "Red estable y segura que soporta la operación diaria de la IPS sin interrupciones, con capacidad para crecimiento futuro.",
            tecnologias: ["Redes LAN/WAN", "TP-Link", "Seguridad de Redes"],
            categoria: "Infraestructura de Redes",
            fecha: "Enero 2026",
            url: "#"
        }
    ],

    servicios: [
        {
            titulo: "Desarrollo de Software & SaaS",
            icono: "fa-solid fa-code",
            desde: "Cotización personalizada",
            items: [
                "Plataformas web multi-tenant, ERPs, POS y sistemas para IPS.",
                "Integración con equipos médicos, APIs REST, WebSockets y bases de datos.",
                "Arquitectura moderna en Cloudflare Workers, Node.js o Laravel.",
                "Soporte evolutivo y acompañamiento post-entrega."
            ]
        },
        {
            titulo: "Diseño y Desarrollo Web",
            icono: "fa-solid fa-palette",
            desde: "Desde $400.000 COP",
            items: [
                "Sitios web a la medida, rápidos, responsive y optimizados para SEO.",
                "Sitios web corporativos, landing pages y portafolios profesionales.",
                "Configuración profesional de dominios, SSL y hosting incluida."
            ]
        },
        {
            titulo: "Servidores & Cloud",
            icono: "fa-solid fa-server",
            desde: "Cotización personalizada",
            items: [
                "Despliegue en Cloudflare Edge (Workers, D1, R2), Linux y Windows Server.",
                "Servidores web, bases de datos, backups automatizados y seguridad.",
                "Monitoreo, alta disponibilidad y optimización de rendimiento."
            ]
        },
        {
            titulo: "Infraestructura de Redes",
            icono: "fa-solid fa-network-wired",
            desde: "Cotización según alcance",
            items: [
                "Cableado estructurado y organización de cuartos de comunicaciones.",
                "Configuración de routers, switches, VLANs y segmentación de red.",
                "Instalación de Access Points empresariales y mantenimiento preventivo."
            ]
        },
        {
            titulo: "Consultoría TI",
            icono: "fa-solid fa-list-check",
            desde: "Cotización según alcance",
            items: [
                "Diagnóstico tecnológico y Plan Estratégico de TI (PETI).",
                "Auditoría de dominios, correos corporativos y seguridad de datos.",
                "Asesoramiento para digitalizar operaciones manuales de tu empresa."
            ]
        },
        {
            titulo: "Soporte Técnico Especializado",
            icono: "fa-solid fa-screwdriver-wrench",
            desde: "Planes por evento o mensual",
            items: [
                "Soporte técnico empresarial presencial o remoto con respuesta rápida.",
                "Mantenimiento preventivo y correctivo a equipos, servidores y CCTV.",
                "Acompañamiento continuo para IPS, talleres y oficinas."
            ]
        }
    ],

    proceso: [
        { num: "01", titulo: "Diagnóstico", texto: "Entendemos tu operación, cuellos de botella y objetivos para definir el alcance exacto sin sobrecostos." },
        { num: "02", titulo: "Propuesta y Prototipo", texto: "Diseñamos la arquitectura, pantallas clave y cronograma claro antes de escribir la primera línea." },
        { num: "03", titulo: "Desarrollo Ágil", texto: "Entregas iterativas con avances demostrables y pruebas automatizadas para garantizar estabilidad." },
        { num: "04", titulo: "Despliegue y Soporte", texto: "Publicación en producción, capacitación al equipo y acompañamiento técnico continuo." }
    ],

    faq: [
        {
            pregunta: "¿Cuánto cuesta desarrollar un software a medida o una página web en Colombia?",
            respuesta: "Los sitios web corporativos inician desde $400.000 COP (con diseño responsive, SEO y configuración de dominio). Para plataformas SaaS, ERPs, sistemas para IPS o integraciones con equipos médicos, realizo una cotización personalizada según el alcance y módulos requeridos."
        },
        {
            pregunta: "¿Dónde estás ubicado y atiendes clientes en otras ciudades o remoto?",
            respuesta: "Vivo en Antioquia, soy de Barranquilla (donde cuento con varios clientes activos) y trabajo de forma remota para empresas en toda Colombia y el exterior, además de ofrecer acompañamiento presencial cuando un proyecto de infraestructura o redes lo requiere."
        },
        {
            pregunta: "¿Qué tipo de sistemas empresariales desarrollas?",
            respuesta: "Construyo plataformas SaaS multi-tenant (como Vitrinzo), sistemas de turnos en tiempo real para IPS (como Turnero con WebSockets, TTS e integración API/Biofile), ERPs para talleres automotrices (como INGECOSMOS en Laravel), puntos de venta mobile-first e integraciones por puerto serial para laboratorios clínicos."
        },
        {
            pregunta: "¿Cómo funciona el proceso de desarrollo y entrega?",
            respuesta: "Trabajamos en 4 etapas transparentes: diagnóstico inicial sin compromiso, propuesta técnica con cronograma y prototipo, desarrollo ágil con avances verificables y despliegue en producción con capacitación para tu equipo."
        },
        {
            pregunta: "¿Ofreces soporte técnico, mantenimiento y despliegue en la nube después de entregar?",
            respuesta: "Sí. Todos los proyectos incluyen despliegue en producción (Cloudflare Workers/D1/R2, servidores Linux o Windows Server), copias de seguridad automatizadas y planes opcionales de soporte técnico evolutivo."
        }
    ],

    testimonios: [
        {
            nombre: "Equipo SSO Salud Ocupacional",
            cargo: "IPS — Barranquilla",
            texto: "Miguel gestionó toda nuestra infraestructura tecnológica durante más de 3 años. Su trabajo fue clave para mantener los sistemas funcionando y el sitio web siempre activo. Muy profesional y siempre disponible cuando lo necesitábamos.",
            avatar: "SS",
            placeholder: false
        },
        {
            nombre: "¿Trabajaste conmigo?",
            cargo: "Añade tu testimonio",
            texto: "Tu opinión ayuda a otros clientes a conocer mi trabajo. Escríbeme y con gusto incluyo tu recomendación aquí.",
            avatar: "+",
            placeholder: true
        }
    ]
};

// ── Utilidad ─────────────────────────────────────────────────
function crearId(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, '-');
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Renderizar Menú (solo si no está pre-renderizado) ────────
const menuList = document.getElementById('menu-list');
if (menuList && menuList.children.length === 0) {
    data.menu.forEach((item, index) => {
        const li = document.createElement('li');
        const targetId = crearId(item);
        li.innerHTML = `
            <a class="menu-item ${index === 0 ? 'active' : ''}" data-target="${targetId}">
                <i class="${data.iconosMenu[index]}"></i> ${item}
            </a>`;
        menuList.appendChild(li);
    });
}

// ── Renderizar Secciones ──────────────────────────────────────
const mainContent = document.getElementById('main-content');

function construirHtmlSecciones() {
    let html = '';

    // ── INICIO (2 COLUMNAS + BENTO SHOWCASE) ──────────────────
    const badgeColor = data.disponible ? '#4ade80' : '#f87171';
    const badgeText  = data.disponible ? 'Disponible para proyectos' : 'Sin cupos por el momento';
    const destacados = data.portafolio.slice(0, 3);
    const bentoProjectsHtml = destacados.map(p => `
        <button type="button" class="bento-project" onclick="abrirModal(${p.id})">
            <img src="${p.imagen_principal}" alt="${p.titulo}" width="56" height="40" decoding="async">
            <div class="bento-project-info">
                <strong>${p.titulo.split('—')[0].trim()}</strong>
                <span>${p.categoria}</span>
            </div>
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </button>`).join('');

    html += `
        <section id="inicio" class="section visible">
            <div class="hero-grid">
                <div class="hero-copy">
                    <div class="badge-disponible" style="--badge-color:${badgeColor}">
                        <span class="badge-dot"></span>${badgeText}
                    </div>
                    <h2 class="hero-saludo">${data.inicio.saludo}</h2>
                    <h1 class="hero-nombre">${data.inicio.nombre}</h1>
                    <h3 class="hero-typed">
                        <span class="typed" style="color:var(--accent);border-right:2px solid var(--accent);padding-right:5px;"></span>
                    </h3>
                    <p class="hero-desc">${data.inicio.descripcion}</p>
                    <div class="hero-ctas">
                        <button type="button" class="btn-primary" onclick="scrollToSection('portafolio')">
                            <i class="fa-solid fa-book-open"></i> Ver mi trabajo
                        </button>
                        <button type="button" class="btn-outline" onclick="scrollToSection('contacto')">
                            <i class="fa-regular fa-envelope"></i> Contáctame
                        </button>
                        <a href="resume.html" target="_blank" rel="noopener" class="btn-outline">
                            <i class="fa-regular fa-file-lines"></i> Descargar CV
                        </a>
                    </div>
                </div>

                <aside class="hero-bento" aria-label="Resumen destacado">
                    <div class="bento-profile">
                        <img src="${data.sobreMi.foto}" alt="Miguel Zambrano" width="60" height="60" decoding="async">
                        <div class="bento-profile-meta">
                            <strong>Miguel Zambrano</strong>
                            <span>${data.sobreMi.ubicacion}</span>
                        </div>
                    </div>
                    <span class="bento-label">Sistemas estrella en producción</span>
                    <div class="bento-projects">${bentoProjectsHtml}</div>
                    <div class="bento-stats">
                        <div class="bento-stat"><strong>6+</strong><span>Años exp.</span></div>
                        <div class="bento-stat"><strong>10+</strong><span>Proyectos</span></div>
                        <div class="bento-stat"><strong>100%</strong><span>Producción</span></div>
                    </div>
                </aside>
            </div>
        </section>
    `;

    // ── SOBRE MÍ ──────────────────────────────────────────────
    const statsHtml = data.sobreMi.stats.map(s => `
        <div class="stat-item">
            <span class="stat-valor">${s.valor}</span>
            <span class="stat-label">${s.label}</span>
        </div>`).join('');

    html += `
        <section id="sobre-mi" class="section">
            <span class="section-kicker">Perfil</span>
            <h2 class="section-title">Sobre mí</h2>
            <div class="sobre-mi-grid">
                <div class="sobre-mi-foto-col">
                    <div class="sobre-mi-foto-wrap">
                        <img src="${data.sobreMi.foto}" alt="Miguel Zambrano" class="sobre-mi-foto" loading="lazy" decoding="async">
                    </div>
                    <div class="stats-row">${statsHtml}</div>
                </div>
                <div class="sobre-mi-texto-col">
                    <p class="sobre-mi-tagline">"${data.sobreMi.tagline}"</p>
                    <p class="sobre-mi-bio">${data.sobreMi.bio}</p>
                    <p class="sobre-mi-bio" style="margin-top:1rem;">${data.sobreMi.bio2}</p>
                    <div class="sobre-mi-datos">
                        <div class="dato-item"><i class="fa-solid fa-location-dot"></i>${data.sobreMi.ubicacion}</div>
                        <div class="dato-item"><i class="fa-solid fa-globe"></i>${data.sobreMi.sitioWeb}</div>
                        <div class="dato-item"><i class="fa-regular fa-envelope"></i>${data.sobreMi.correo}</div>
                        <div class="dato-item"><i class="fa-solid fa-phone"></i>${data.sobreMi.celular}</div>
                        <div class="dato-item"><i class="fa-solid fa-briefcase"></i>${data.sobreMi.profesion}</div>
                    </div>
                    <button type="button" class="btn-primary" style="margin-top:2rem;" onclick="scrollToSection('contacto')">
                        <i class="fa-regular fa-paper-plane"></i> Hablemos de tu proyecto
                    </button>
                </div>
            </div>
        </section>
    `;

    // ── EDUCACIÓN Y EXPERIENCIA ───────────────────────────────
    const experienciaHtml = data.educacionYExperiencia.experiencia.map(item => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <h3>${item.cargo}</h3>
                <span class="timeline-date">${item.fecha}</span>
                <p class="timeline-inst" style="color:var(--accent);font-weight:600;">${item.empresa}</p>
                <p class="timeline-detail">${item.detalle}</p>
            </div>
        </div>`).join('');

    const estudiosHtml = data.educacionYExperiencia.estudios.map(item => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <h3>${item.tipo}</h3>
                <span class="timeline-date">${item.fecha}</span>
                <p class="timeline-inst">${item.institucion}</p>
                ${item.detalle ? `<p class="timeline-detail">${item.detalle}</p>` : ''}
            </div>
        </div>`).join('');

    html += `
        <section id="educacion" class="section">
            <span class="section-kicker">Trayectoria</span>
            <h2 class="section-title">Educación y Experiencia</h2>
            <p class="resumen-perfil">${data.educacionYExperiencia.resumen}</p>
            <div class="edu-exp-columns">
                <div>
                    <h3 class="sub-section-title">Experiencia Laboral</h3>
                    <div class="timeline">${experienciaHtml}</div>
                </div>
                <div>
                    <h3 class="sub-section-title">Formación Académica</h3>
                    <div class="timeline">${estudiosHtml}</div>
                </div>
            </div>
        </section>`;

    // ── HABILIDADES POR ESPECIALIDAD ──────────────────────────
    const clustersHtml = data.habilidades.grupos.map(g => `
        <div class="skill-cluster-card">
            <div class="cluster-head">
                <div class="cluster-icon"><i class="${g.icono}" aria-hidden="true"></i></div>
                <h3>${g.titulo}</h3>
            </div>
            <p class="cluster-desc">${g.descripcion}</p>
            <div class="cluster-pills">
                ${g.items.map(it => `<span class="tech-pill">${it}</span>`).join('')}
            </div>
        </div>`).join('');

    html += `
        <section id="habilidades" class="section">
            <span class="section-kicker">Stack Técnico</span>
            <h2 class="section-title">Mis Habilidades</h2>
            <div class="skill-clusters-grid">${clustersHtml}</div>
        </section>`;

    // ── PORTAFOLIO CON MARCOS DE NAVEGADOR ────────────────────
    const portafolioHtml = data.portafolio.map(proj => {
        const visibles = proj.tecnologias.slice(0, 4);
        const extras = proj.tecnologias.length - visibles.length;
        const slugLabel = proj.slug || proj.categoria.toLowerCase();
        return `
        <article class="portfolio-card" data-filtro="${proj.filtro || 'saas'}" onclick="abrirModal(${proj.id})">
            <div class="browser-frame">
                <div class="browser-bar" aria-hidden="true">
                    <span class="browser-dot r"></span>
                    <span class="browser-dot y"></span>
                    <span class="browser-dot g"></span>
                    <span class="browser-slug">${slugLabel}</span>
                </div>
                <div class="portfolio-card-img">
                    <img src="${proj.imagen_principal}" alt="${proj.titulo}" loading="lazy" decoding="async">
                    <div class="portfolio-overlay">
                        <span><i class="fa-solid fa-eye"></i> Ver detalles</span>
                    </div>
                </div>
            </div>
            <div class="portfolio-card-body">
                <span class="portfolio-cat">${proj.categoria}</span>
                <h3>${proj.titulo}</h3>
                <p class="portfolio-resultado">
                    <i class="fa-solid fa-circle-check" style="color:#4ade80;margin-top:2px;"></i> ${proj.resultado}
                </p>
                <div class="portfolio-techs">
                    ${visibles.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    ${extras > 0 ? `<span class="tech-tag tech-tag-more">+${extras}</span>` : ''}
                </div>
            </div>
        </article>`;
    }).join('');

    html += `
        <section id="portafolio" class="section">
            <span class="section-kicker">Proyectos en Producción</span>
            <h2 class="section-title">Mi Portafolio</h2>
            <div class="portfolio-filters" role="tablist" aria-label="Filtrar proyectos por categoría">
                <button type="button" class="filter-btn active" data-filter="todos" onclick="filtrarPortafolio('todos', this)">Todos (${data.portafolio.length})</button>
                <button type="button" class="filter-btn" data-filter="saas" onclick="filtrarPortafolio('saas', this)">SaaS &amp; Web Apps</button>
                <button type="button" class="filter-btn" data-filter="salud" onclick="filtrarPortafolio('salud', this)">Salud / IPS</button>
                <button type="button" class="filter-btn" data-filter="erp" onclick="filtrarPortafolio('erp', this)">ERP &amp; Talleres</button>
                <button type="button" class="filter-btn" data-filter="redes" onclick="filtrarPortafolio('redes', this)">Redes</button>
            </div>
            <div class="portfolio-grid">${portafolioHtml}</div>
        </section>`;

    // ── SERVICIOS ─────────────────────────────────────────────
    const serviciosHtml = data.servicios.map((serv, idx) => `
        <div class="service-card glass-effect ${idx === 0 ? 'service-card-featured' : ''}">
            ${idx === 0 ? '<span class="service-featured-badge">Más solicitado</span>' : ''}
            <div class="service-icon"><i class="${serv.icono}" aria-hidden="true"></i></div>
            <h3>${serv.titulo}</h3>
            <ul>${serv.items.map(li => `<li>${li}</li>`).join('')}</ul>
            <div class="service-footer">
                <span class="service-desde">${serv.desde}</span>
                <button type="button" class="btn-cotizar" onclick="cotizarServicio('${serv.titulo.replace(/'/g, "\\'")}')">
                    Cotizar <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        </div>`).join('');

    const procesoHtml = data.proceso.map(p => `
        <div class="process-step">
            <span class="process-num">${p.num}</span>
            <h4>${p.titulo}</h4>
            <p>${p.texto}</p>
        </div>`).join('');

    html += `
        <section id="servicios" class="section">
            <span class="section-kicker">Soluciones</span>
            <h2 class="section-title">Mis Servicios</h2>
            <div class="services-grid">${serviciosHtml}</div>
            <div class="process-block">
                <span class="section-kicker">Metodología</span>
                <h3 class="sub-section-title">Cómo trabajo</h3>
                <div class="process-grid">${procesoHtml}</div>
            </div>
        </section>`;

    // ── PREGUNTAS FRECUENTES (FAQ SEO) ────────────────────────
    const faqHtml = data.faq.map((f, idx) => `
        <details class="faq-item"${idx === 0 ? ' open' : ''}>
            <summary>${f.pregunta}</summary>
            <p>${f.respuesta}</p>
        </details>`).join('');

    html += `
        <section id="faq" class="section">
            <span class="section-kicker">Dudas Comunes</span>
            <h2 class="section-title">Preguntas Frecuentes</h2>
            <div class="faq-list">${faqHtml}</div>
        </section>`;

    // ── CONTACTO ──────────────────────────────────────────────
    html += `
        <section id="contacto" class="section">
            <span class="section-kicker">Hablemos</span>
            <h2 class="section-title">Contacto</h2>
            <p class="contact-intro">¿Tienes un proyecto en mente? Escríbeme y te respondo en menos de 24 horas.</p>
            <div class="contact-wrapper">
                <form id="contact-form" class="contact-form" novalidate>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="from_name">Nombre</label>
                            <input type="text" id="from_name" name="from_name" placeholder="Tu nombre completo" required>
                        </div>
                        <div class="form-group">
                            <label for="from_email">Correo electrónico</label>
                            <input type="email" id="from_email" name="from_email" placeholder="tu@correo.com" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="subject">Asunto</label>
                        <input type="text" id="subject" name="subject" placeholder="¿En qué puedo ayudarte?" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Mensaje</label>
                        <textarea id="message" name="message" rows="6" placeholder="Cuéntame los detalles de tu proyecto..." required></textarea>
                    </div>
                    <button type="submit" class="btn-primary btn-send" id="submit-btn">
                        <i class="fa-regular fa-paper-plane"></i>
                        <span>Enviar Mensaje</span>
                    </button>
                    <p id="form-status" class="form-status"></p>
                </form>
                <div class="contact-info">
                    <div class="contact-info-item">
                        <i class="fa-regular fa-envelope"></i>
                        <div><strong>Correo</strong><span>${data.sobreMi.correo}</span></div>
                    </div>
                    <div class="contact-info-item">
                        <i class="fa-solid fa-phone"></i>
                        <div><strong>Celular / WhatsApp</strong><span>${data.sobreMi.celular}</span></div>
                    </div>
                    <div class="contact-info-item">
                        <i class="fa-solid fa-globe"></i>
                        <div><strong>Sitio Web</strong><span>${data.sobreMi.sitioWeb}</span></div>
                    </div>
                    <a href="https://wa.me/573028414636?text=Hola%20Miguel%2C%20vi%20tu%20portafolio%20y%20me%20interesa%20tu%20trabajo"
                       target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
                        <i class="fa-brands fa-whatsapp"></i> Escríbeme por WhatsApp
                    </a>
                </div>
            </div>
        </section>
        <footer class="site-footer">
            <span>&copy; 2026 Miguel Zambrano · Ingeniero de Sistemas &amp; Desarrollador Full Stack</span>
            <div class="footer-links">
                <a href="#inicio" onclick="scrollToSection('inicio');return false;">Inicio</a>
                <a href="resume.html" target="_blank" rel="noopener">Hoja de Vida (PDF)</a>
                <a href="https://vitrinzo.com" target="_blank" rel="noopener noreferrer">Vitrinzo</a>
                <a href="https://github.com/migzam10" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/miguel-zambrano-zabala-594a6919b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
        </footer>`;

    return html;
}

function renderizarSecciones() {
    if (!mainContent) return;
    // Si el HTML ya fue pre-renderizado estáticamente en index.html, hidratamos sin re-pintar
    if (mainContent.querySelector('#inicio')) return;
    mainContent.innerHTML = construirHtmlSecciones();
}

// ── Filtros de Portafolio & Cotización Pre-llenada ────────────
function filtrarPortafolio(filtro, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('.portfolio-card').forEach(card => {
        const match = filtro === 'todos' || card.getAttribute('data-filtro') === filtro;
        card.style.display = match ? '' : 'none';
    });
}

function cotizarServicio(titulo) {
    scrollToSection('contacto');
    const subjectEl = document.getElementById('subject');
    const messageEl = document.getElementById('message');
    if (subjectEl) {
        subjectEl.value = 'Cotización: ' + titulo;
        subjectEl.style.borderColor = 'var(--accent)';
        setTimeout(() => { subjectEl.style.borderColor = ''; }, 1800);
    }
    if (messageEl) {
        setTimeout(() => messageEl.focus({ preventScroll: true }), 450);
    }
}

// ── Navegación por scroll ─────────────────────────────────────
function inicializarNavegacion() {
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            scrollToSection(item.getAttribute('data-target'));
        });
    });

    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                const id = entry.target.id;
                menuItems.forEach(nav => {
                    nav.classList.remove('active');
                    if (nav.getAttribute('data-target') === id) nav.classList.add('active');
                });
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

    sections.forEach(s => observer.observe(s));
}


function inicializarEfectoEscritura() {
    const typedEl = document.querySelector('.typed');
    if (typedEl && typeof Typed !== 'undefined') {
        typedEl.textContent = '';
        new Typed('.typed', {
            strings: data.inicio.roles,
            typeSpeed: 50, backSpeed: 10, backDelay: 1500,
            loop: true, showCursor: false
        });
    }
}


const EMAILJS_PUBLIC_KEY   = 'ReYN3tWlwZ_B1VPc7';     // Account > API Keys
const EMAILJS_SERVICE_ID   = 'service_i3h7fhq';     // Email Services > Service ID
const EMAILJS_TEMPLATE_ID  = 'template_9ei06mm';    // Email Templates > Template ID

function inicializarFormulario() {
    if (typeof emailjs !== 'undefined') emailjs.init(EMAILJS_PUBLIC_KEY);

    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('submit-btn');
        const statusEl  = document.getElementById('form-status');
        const nameEl    = document.getElementById('from_name');
        const emailEl   = document.getElementById('from_email');
        const subjectEl = document.getElementById('subject');
        const messageEl = document.getElementById('message');

        statusEl.textContent = '';
        statusEl.className = 'form-status';

        const nombre  = nameEl.value.trim();
        const correo  = emailEl.value.trim();
        const asunto  = subjectEl.value.trim();
        const mensaje = messageEl.value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!nombre) {
            statusEl.textContent = '⚠ Por favor ingresa tu nombre.';
            statusEl.className = 'form-status status-error';
            nameEl.focus();
            return;
        }
        if (!emailRe.test(correo)) {
            statusEl.textContent = '⚠ Por favor ingresa un correo electrónico válido.';
            statusEl.className = 'form-status status-error';
            emailEl.focus();
            return;
        }
        if (!asunto) {
            statusEl.textContent = '⚠ Por favor indica el asunto de tu consulta.';
            statusEl.className = 'form-status status-error';
            subjectEl.focus();
            return;
        }
        if (mensaje.length < 10) {
            statusEl.textContent = '⚠ Cuéntame un poco más sobre tu proyecto (mínimo 10 caracteres).';
            statusEl.className = 'form-status status-error';
            messageEl.focus();
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Enviando...</span>';

        if (EMAILJS_PUBLIC_KEY === 'TU_PUBLIC_KEY') {
            statusEl.textContent = '⚠ Configura tus credenciales de EmailJS en app.js para activar el envío.';
            statusEl.className = 'form-status status-error';
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> <span>Enviar Mensaje</span>';
            return;
        }

        try {
            await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
            statusEl.textContent = '✓ Mensaje enviado. ¡Gracias por escribirme!';
            statusEl.className = 'form-status status-success';
            form.reset();
        } catch (err) {
            statusEl.textContent = '✗ Error al enviar. Escríbeme directamente a ' + data.sobreMi.correo;
            statusEl.className = 'form-status status-error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> <span>Enviar Mensaje</span>';
        }
    });
}

// ── Modal Portafolio ──────────────────────────────────────────
const modal    = document.getElementById('project-modal');
const closeBtn = document.querySelector('.close-btn');

function abrirModal(id) {
    const modalBody = document.getElementById('modal-body');
    const proyecto = data.portafolio.find(p => p.id === id);
    if (!proyecto) return;

    // --- Galería Mixta (Imágenes Extra + Videos) ---
    let contenidoGaleria = '';

    // Procesar Imágenes Extra
    if (proyecto.imagenes_extra && proyecto.imagenes_extra.length > 0) {
        contenidoGaleria += proyecto.imagenes_extra.map((img, idx) =>
            `<div style="border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);background:rgba(0,0,0,0.2);">
                <img src="${img}" alt="Captura ${idx + 1} de ${proyecto.titulo}" loading="lazy" decoding="async" class="modal-zoomable" onclick="abrirLightbox('${img}', 'Captura ${idx + 1} — ${proyecto.titulo.replace(/'/g, "\\'")}')" style="width:100%;height:100%;display:block;object-fit:cover;transition:transform 0.3s ease;">
             </div>`
        ).join('');
    }

    // Procesar Videos (YouTube)
    if (proyecto.videos && proyecto.videos.length > 0) {
        contenidoGaleria += proyecto.videos.map((videoId, idx) => `
            <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer" aria-label="Ver video demostrativo ${idx + 1} de ${proyecto.titulo} en YouTube"
            style="display:block;position:relative;border-radius:10px;overflow:hidden;cursor:pointer;border:1px solid rgba(255,255,255,0.08);">
                <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="Miniatura de video ${idx + 1} — ${proyecto.titulo}" loading="lazy" decoding="async"
                    style="width:100%;display:block;">
                <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
                            background:rgba(0,0,0,0.4);">
                    <div style="width:58px;height:58px;background:#ef4444;border-radius:50%;
                                display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(239,68,68,0.5);">
                        <i class="fa-solid fa-play" style="color:#fff;font-size:1.3rem;margin-left:3px;"></i>
                    </div>
                </div>
            </a>
        `).join('');
    }

    // Unificar en el contenedor de Galería
    const galeriaHtml = contenidoGaleria !== ''
        ? `<div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:1.5rem;">
               <h3 style="color:var(--accent);margin-bottom:1rem;font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
                   <i class="fa-solid fa-images"></i> Galería y Capturas del Sistema
               </h3>
               <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">
                   ${contenidoGaleria}
               </div></div>`
        : '';

    const techsHtml = proyecto.tecnologias.map(t => `<span class="tech-tag">${t}</span>`).join('');

    // --- Botones de Acción ---
    const waTexto = encodeURIComponent(`Hola Miguel, vi "${proyecto.titulo}" en tu portafolio y me interesa conversar sobre un proyecto similar.`);
    let botonesAccion = `
        <a href="https://wa.me/573028414636?text=${waTexto}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none;border-color:#25d366;color:#4ade80;">
            <i class="fa-brands fa-whatsapp"></i> Consultar por WhatsApp
        </a>`;
    if (proyecto.pdf_url) {
        botonesAccion += `
            <a href="${proyecto.pdf_url}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none;">
                <i class="fa-solid fa-file-pdf"></i> Descargar PDF
            </a>`;
    }
    if (proyecto.demo_url) {
        botonesAccion += `
            <a href="${proyecto.demo_url}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none;">
                <i class="fa-solid fa-store"></i> Probar Demo en vivo
            </a>`;
    }
    if (proyecto.url && proyecto.url !== '#') {
        const btnTexto = proyecto.url_label || 'Ver Proyecto en vivo';
        botonesAccion += `
            <a href="${proyecto.url}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> ${btnTexto}
            </a>`;
    }

    modalBody.innerHTML = `
        <div style="margin-bottom:1.5rem;">
            <h2 style="font-size:1.8rem;color:var(--text-main);margin-bottom:0.8rem;">${proyecto.titulo}</h2>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <span class="tag">${proyecto.categoria}</span>
                <span class="tag"><i class="fa-regular fa-calendar"></i> ${proyecto.fecha}</span>
            </div>
        </div>
        <img src="${proyecto.imagen_principal}" alt="${proyecto.titulo}" class="modal-zoomable" onclick="abrirLightbox('${proyecto.imagen_principal}', '${proyecto.titulo.replace(/'/g, "\\'")}')" style="width:100%;height:auto;border-radius:10px;margin-bottom:1.5rem;box-shadow:0 6px 20px rgba(0,0,0,0.3);transition:transform 0.3s ease;">
        <div style="background:rgba(74,222,128,0.08);border:1px solid rgba(74,222,128,0.2);border-radius:10px;padding:1.2rem;margin-bottom:1.5rem;">
            <p style="color:#4ade80;font-weight:700;margin-bottom:0.3rem;"><i class="fa-solid fa-circle-check"></i> Resultado</p>
            <p style="color:var(--text-muted);line-height:1.6;">${proyecto.resultado}</p>
        </div>
        <p style="color:var(--text-muted);line-height:1.8;margin-bottom:1.5rem;">${proyecto.descripcion}</p>
        <div style="margin-bottom:1.5rem;">
            <p style="font-weight:600;margin-bottom:0.6rem;font-size:0.9rem;">Tecnologías usadas:</p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">${techsHtml}</div>
        </div>
        ${galeriaHtml}
        ${botonesAccion ? `<div style="display:flex;gap:0.8rem;justify-content:flex-end;flex-wrap:wrap;margin-top:2.2rem;">${botonesAccion}</div>` : ''}
    `;

    modal.classList.add('modal-show');
    document.body.style.overflow = 'hidden';
}

function cerrarModal() {
    modal.classList.remove('modal-show');
    document.body.style.overflow = '';
}

// ── Lightbox Pantalla Completa ────────────────────────────────
const lightbox      = document.getElementById('image-lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

function abrirLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Captura ampliada';
    lightbox.classList.add('open');
}

function cerrarLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
}

if (lightboxClose) lightboxClose.addEventListener('click', cerrarLightbox);
if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) cerrarLightbox(); });
}

closeBtn.addEventListener('click', cerrarModal);
window.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (lightbox && lightbox.classList.contains('open')) cerrarLightbox();
        else if (modal && modal.classList.contains('modal-show')) cerrarModal();
    }
});

// ── Menú hamburguesa (barra superior responsive) ──────────────
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    const toggleIcon = menuToggle ? menuToggle.querySelector('i') : null;
    const primaryNav = document.getElementById('primary-nav');

    const cerrarMenuMovil = () => {
        if (!primaryNav || !menuToggle) return;
        primaryNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (toggleIcon) toggleIcon.classList.replace('bi-x', 'bi-list');
    };

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', () => {
            const abierto = primaryNav.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
            if (toggleIcon) {
                abierto ? toggleIcon.classList.replace('bi-list', 'bi-x') : toggleIcon.classList.replace('bi-x', 'bi-list');
            }
        });
    }

    document.addEventListener('click', (e) => {
        if (e.target.closest('.menu-item') && window.innerWidth <= 960) {
            cerrarMenuMovil();
        }
    });
});

// ── Arrancar ──────────────────────────────────────────────────
renderizarSecciones();
inicializarNavegacion();
inicializarEfectoEscritura();
inicializarFormulario();
