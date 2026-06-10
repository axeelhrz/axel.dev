export const sectionsEs = {
  hero: {
    badge: "Full Stack Developer",
    location: "Uruguay",
    line1: "Construyo software",
    line2: "que impulsa el crecimiento",
    highlight: "crecimiento",
    subtitle:
      "Plataformas SaaS, sistemas empresariales y automatizaciones con stack moderno — diseñadas para escalar y generar resultados medibles.",
    ctaPrimary: "Ver proyectos",
    ctaSecondary: "Contactarme",
  },
  metrics: {
    title: "Impacto",
    subtitle: "Resultados concretos de productos y proyectos en el mercado real.",
    items: {
      saas: { title: "Plataformas SaaS", description: "Productos completos en producción" },
      production: { title: "En producción", description: "Proyectos activos y escalables", value: "Múltiples" },
      companies: { title: "Empresas tech", description: "Experiencia en equipos internacionales" },
      clients: { title: "Alcance global", description: "Clientes en Uruguay y Europa" },
    },
  },
  experience: {
    title: "Experiencia Profesional",
    subtitle: "Productos reales en producción — con acceso directo a las plataformas.",
    items: {
      biconic: {
        role: "Full Stack Developer",
        description:
          "Participación en el desarrollo de soluciones empresariales para clientes internacionales.",
        logoAlt: "Logo Biconic",
        responsibilities: [
          "Desarrollo Frontend",
          "Desarrollo Backend",
          "APIs REST",
          "Optimización de rendimiento",
          "Arquitectura de software",
          "Integraciones",
          "Corrección de incidencias",
        ],
      },
      triboo: {
        role: "Full Stack Developer",
        description:
          "Desarrollo y mantenimiento de plataformas web modernas y escalables.",
        logoAlt: "Logo Triboo",
        responsibilities: [
          "Nuevas funcionalidades",
          "Backend",
          "Frontend",
          "Bases de datos",
          "Optimización",
          "Integraciones externas",
        ],
      },
    },
  },
  projects: {
    title: "Productos y Proyectos",
    subtitle: "SaaS y plataformas construidas de punta a punta — con impacto real en operaciones.",
    panel: { features: "Funcionalidades", metrics: "Métricas", caseStudy: "Caso de estudio" },
    items: {
      assuriva: {
        category: "SaaS para corredores de seguros",
        description:
          "Plataforma integral diseñada para corredores de seguros que centraliza clientes, pólizas, tareas, reportes, renovaciones, contactos y suscripciones en una única herramienta.",
        features: {
          analytics_dashboard: "Dashboard analítico",
          client_management: "Gestión de clientes",
          policy_management: "Gestión de pólizas",
          tasks: "Tareas",
          contacts: "Contactos",
          notifications: "Notificaciones",
          subscriptions: "Suscripciones",
          multi_user: "Multiusuario",
        },
        metrics: {
          modules: { label: "Módulos integrados", value: "8+" },
          users: { label: "Usuarios simultáneos", value: "Multiusuario" },
          payments: { label: "Pagos", value: "PayPal integrado" },
          stack: { label: "Stack", value: "Next.js + Firebase" },
        },
        caseStudy:
          "Assuriva nació de la necesidad de digitalizar operaciones fragmentadas en corredurías de seguros. Centralicé la gestión de clientes, pólizas y renovaciones en un dashboard unificado con roles multiusuario, notificaciones automáticas y suscripciones vía PayPal. El resultado: menos fricción operativa, mejor seguimiento comercial y una base escalable para crecer con nuevos módulos.",
        screenshots: {
          dashboard: { alt: "Dashboard principal de Assuriva con acciones rápidas e indicadores", label: "Dashboard" },
          policies: { alt: "Gestión de pólizas con filtros y métricas de cartera", label: "Pólizas" },
          clients: { alt: "Gestión de clientes con estadísticas y búsqueda", label: "Clientes" },
          tasks: { alt: "Gestión de tareas con estadísticas por estado", label: "Tareas" },
          settings: { alt: "Configuración de perfil en modo oscuro", label: "Configuración" },
          support: { alt: "Centro de ayuda y preguntas frecuentes", label: "Soporte" },
          contact: { alt: "Página de contacto con chat en vivo", label: "Contacto" },
          features: { alt: "Características del producto con automatización e IA", label: "Características" },
          pricing: { alt: "Planes de precios Básico, Profesional y Enterprise", label: "Precios" },
          signup: { alt: "Flujo de registro con pasos y beneficios", label: "Registro" },
        },
      },
      fidelya: {
        category: "Gestión de asociaciones",
        description:
          "Ecosistema de fidelización que conecta asociaciones, socios y comercios. Incluye paneles por rol, gestión de miembros, validación de beneficios y notificaciones multicanal.",
        features: {
          analytics_dashboard: "Dashboard analítico",
          users: "Usuarios",
          stores: "Comercios",
          validations: "Validaciones",
          notifications: "Notificaciones",
          benefits: "Beneficios",
          administration: "Administración",
        },
        screenshots: {
          landing: { alt: "Landing de Fidelya con registro e inicio de sesión por rol", label: "Landing" },
          signup: { alt: "Formulario de registro de asociación con datos personales y de la entidad", label: "Registro" },
          dashboard: { alt: "Dashboard de asociación con métricas de socios y comercios activos", label: "Dashboard" },
          members: { alt: "Gestión de socios con búsqueda, filtros e importación CSV", label: "Socios" },
          validations: { alt: "Historial de validaciones de beneficios de la asociación", label: "Validaciones" },
          notifications: { alt: "Envío de notificaciones por WhatsApp y correo electrónico", label: "Notificaciones" },
        },
      },
      tuveterinaria: {
        category: "SaaS veterinario",
        description:
          "Plataforma integral para clínicas y dueños de mascotas: landing, suscripciones, panel de usuario, gestión de mascotas, citas, membresías, tienda y soporte.",
        features: {
          scheduling: "Agenda",
          memberships: "Membresías",
          subscriptions: "Suscripciones",
          pet_management: "Gestión de mascotas",
          online_store: "Tienda online",
          support: "Soporte",
        },
        screenshots: {
          home: { alt: "Landing con métricas de impacto y llamada a registro", label: "Inicio" },
          services: { alt: "Servicios veterinarios con historial digital y membresías", label: "Servicios" },
          subscriptions: { alt: "Planes de suscripción Básico, Premium y Élite", label: "Suscripciones" },
          account: { alt: "Panel de usuario con perfil, membresía y próximas citas", label: "Mi Cuenta" },
          pets: { alt: "Gestión de mascotas con registro y estado vacío guiado", label: "Mascotas" },
          appointments: { alt: "Agenda de citas con confirmación, reagendado y cancelación", label: "Citas" },
          membership: { alt: "Estado de membresía Premium con beneficios y renovación", label: "Membresía" },
          support: { alt: "Centro de soporte con FAQ y tickets de ayuda", label: "Soporte" },
          care: { alt: "Atención al cliente con soporte en línea y teléfono", label: "Atención" },
          contact: { alt: "Formulario de contacto con validación y envío de mensajes", label: "Contacto" },
        },
      },
    },
  },
  services: {
    title: "Servicios",
    items: {
      saas: {
        title: "Desarrollo SaaS",
        description: "Creación de plataformas completas.",
        items: ["Frontend", "Backend", "Base de datos", "Panel administrativo"],
      },
      enterprise: {
        title: "Sistemas Empresariales",
        description: "Soluciones internas para empresas.",
        items: ["CRM", "ERP", "Gestión de clientes", "Gestión documental"],
      },
      automation: {
        title: "Automatización",
        description: "Automatización de procesos.",
        items: ["APIs", "IA", "Integraciones", "Workflows"],
      },
      landing: {
        title: "Landing Pages Premium",
        description: "Sitios corporativos y comerciales.",
        items: ["Diseño premium", "SEO optimizado", "Alta conversión", "Responsive"],
      },
    },
  },
  technologies: {
    title: "Tecnologías",
    subtitle: "Stack moderno para productos escalables — de la UI al deploy y los pagos.",
    categories: {
      frontend: {
        name: "Frontend",
        description: "Interfaces rápidas, accesibles y con animaciones fluidas.",
        items: {
          react: "Componentes y SPA",
          nextjs: "App Router y SSR",
          typescript: "Tipado estricto",
          mui: "Design system",
          framer: "Microinteracciones",
        },
      },
      backend: {
        name: "Backend",
        description: "APIs, lógica de negocio y persistencia de datos.",
        items: {
          nodejs: "Runtime y APIs",
          firebase: "Auth y Firestore",
          sql: "Consultas relacionales",
        },
      },
      cloud: {
        name: "Cloud",
        description: "Deploy, hosting y servicios serverless.",
        items: {
          firebase: "Backend as a Service",
          vercel: "Edge y CI/CD",
        },
      },
      payments: {
        name: "Pagos",
        description: "Suscripciones y cobros en productos SaaS.",
        items: {
          paypal: "Checkout global",
          stripe: "Billing recurrente",
        },
      },
      tools: {
        name: "Herramientas",
        description: "Flujo de trabajo diario en desarrollo y QA.",
        items: {
          git: "Control de versiones",
          github: "Repos y PRs",
          postman: "Testing de APIs",
        },
      },
    },
  },
  process: {
    title: "Cómo trabajo",
    subtitle:
      "Un proceso claro de punta a punta — desde el diagnóstico hasta producción estable.",
    resultLabel: "Resultado",
    resultHeadline: "De la idea al producto en producción, con visibilidad en cada etapa.",
    resultDescription:
      "Cada fase tiene entregables concretos, comunicación constante y foco en lanzar valor real — no solo escribir código.",
    resultStats: {
      sprints: { label: "Sprints", value: "Semanales" },
      feedback: { label: "Feedback", value: "Continuo" },
      deliveries: { label: "Entregas", value: "Incrementales" },
      support: { label: "Soporte", value: "Post-launch" },
    },
    steps: {
      discovery: {
        title: "Descubrimiento y análisis",
        description:
          "Entiendo tu negocio, objetivos y restricciones para definir el alcance correcto.",
        highlights: ["Relevamiento funcional", "Priorización de MVP", "Definición de alcance"],
      },
      architecture: {
        title: "Arquitectura y planificación",
        description:
          "Diseño la estructura técnica, flujos y roadmap con entregas claras.",
        highlights: ["Stack y arquitectura", "Roadmap por sprints", "Estimación de entregas"],
      },
      development: {
        title: "Desarrollo iterativo",
        description:
          "Construyo en ciclos cortos con feedback continuo y visibilidad del progreso.",
        highlights: ["Sprints semanales", "Demos frecuentes", "Integración continua"],
      },
      testing: {
        title: "Pruebas y optimización",
        description:
          "Valido funcionalidad, rendimiento y experiencia de usuario antes del lanzamiento.",
        highlights: ["QA funcional", "Performance y UX", "Ajustes pre-lanzamiento"],
      },
      deploy: {
        title: "Despliegue y soporte",
        description:
          "Publico en producción y acompaño la estabilización post-lanzamiento.",
        highlights: ["Deploy a producción", "Monitoreo inicial", "Soporte post-launch"],
      },
    },
  },
  about: {
    title: "Sobre mí",
    subtitle: "Desarrollador Full Stack enfocado en productos digitales con impacto real.",
    photoAlt: "Axel Hernández — Full Stack Developer",
    role: "Full Stack Developer",
    paragraphs: [
      "Soy Axel Hernández, desarrollador Full Stack especializado en la creación de plataformas SaaS, sistemas empresariales y soluciones digitales modernas.",
      "Mi enfoque está en construir productos escalables, bien diseñados y orientados a generar resultados reales para empresas y emprendedores.",
      "Actualmente trabajo desarrollando software profesional mientras también construyo productos propios enfocados en resolver problemas reales del mercado.",
    ],
    focusAreas: {
      specialty: { label: "Especialidad", value: "SaaS & sistemas empresariales" },
      focus: { label: "Enfoque", value: "Productos con impacto real" },
      modality: { label: "Modalidad", value: "Remoto · Uruguay" },
    },
    highlights: {
      saas: "Plataformas SaaS",
      enterprise: "Sistemas empresariales",
      own_products: "Productos propios",
      automation: "Automatización",
    },
  },
  contact: {
    title: "Hablemos de tu proyecto",
    subtitle: "Cuéntame sobre tu idea y te responderé con una propuesta personalizada.",
    asideLabel: "Contacto directo",
    asideHeadline: "Respondo personalmente cada consulta.",
    aside:
      "Si el proyecto encaja, coordinamos una llamada y te paso alcance, tiempos y presupuesto.",
    form: {
      name: "Nombre",
      company: "Empresa",
      email: "Correo",
      budget: "Presupuesto estimado",
      message: "Mensaje",
      namePlaceholder: "Tu nombre",
      companyPlaceholder: "Tu empresa o proyecto",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "¿Qué necesitas construir?",
    },
    budgetOptions: {
      under5k: "Menos de $5,000 USD",
      range5k15k: "$5,000 – $15,000 USD",
      range15k50k: "$15,000 – $50,000 USD",
      over50k: "Más de $50,000 USD",
    },
    stats: {
      location: { label: "Ubicación", value: "Uruguay" },
      modality: { label: "Modalidad", value: "Remoto" },
      availability: { label: "Disponibilidad", value: "Abierto a proyectos" },
      response: { label: "Respuesta", value: "~24 h" },
    },
    success: "¡Mensaje enviado! Te responderé pronto.",
    error: "Error al enviar el mensaje",
  },
  dashboard: {
    live: "En vivo",
    sidebar: {
      dashboard: "Panel",
      projects: "Proyectos",
      reports: "Reportes",
      settings: "Ajustes",
    },
    tabs: { overview: "Resumen", analytics: "Analítica", users: "Usuarios" },
    stats: {
      revenue: { label: "Ingresos", value: "$48.2k", delta: "+18%" },
      users: { label: "Usuarios", value: "2.847", delta: "+12%" },
      uptime: { label: "Uptime", value: "99,9%", delta: "Estable" },
    },
    activity: {
      api: { name: "Integración API", status: "En curso", tone: "active", time: "hace 2 min" },
      sync: { name: "Sincronización", status: "Completo", tone: "success", time: "hace 14 min" },
      deploy: { name: "Deploy #284", status: "Éxito", tone: "success", time: "hace 1 h" },
    },
    analytics: {
      subtitle: "Rendimiento · Últimos 30 días",
      sessions: "Sesiones",
      bounce: "Rebote",
      avgTime: "Tiempo prom.",
    },
    users: {
      sarah: { name: "Sarah M.", role: "Admin" },
      james: { name: "James K.", role: "Editor" },
      alex: { name: "Alex R.", role: "Viewer" },
    },
  },
  validation: {
    nameMin: "El nombre debe tener al menos 2 caracteres",
    companyRequired: "La empresa es requerida",
    emailInvalid: "Correo electrónico inválido",
    budgetRequired: "Selecciona un presupuesto estimado",
    messageMin: "El mensaje debe tener al menos 10 caracteres",
  },
} as const;
