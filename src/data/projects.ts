import type { Project } from "@/types";

const assurivaScreenshots = [
  {
    src: "/images/projects/assuriva/screenshots/dashboard.png",
    alt: "Dashboard principal de Assuriva con acciones rápidas e indicadores",
    label: "Dashboard",
    route: "app.assuriva.io/dashboard",
  },
  {
    src: "/images/projects/assuriva/screenshots/polizas.png",
    alt: "Gestión de pólizas con filtros y métricas de cartera",
    label: "Pólizas",
    route: "app.assuriva.io/polizas",
  },
  {
    src: "/images/projects/assuriva/screenshots/clientes.png",
    alt: "Gestión de clientes con estadísticas y búsqueda",
    label: "Clientes",
    route: "app.assuriva.io/clientes",
  },
  {
    src: "/images/projects/assuriva/screenshots/tareas.png",
    alt: "Gestión de tareas con estadísticas por estado",
    label: "Tareas",
    route: "app.assuriva.io/tareas",
  },
  {
    src: "/images/projects/assuriva/screenshots/configuracion.png",
    alt: "Configuración de perfil en modo oscuro",
    label: "Configuración",
    route: "app.assuriva.io/configuracion",
  },
  {
    src: "/images/projects/assuriva/screenshots/soporte.png",
    alt: "Centro de ayuda y preguntas frecuentes",
    label: "Soporte",
    route: "app.assuriva.io/soporte",
  },
  {
    src: "/images/projects/assuriva/screenshots/contacto.png",
    alt: "Página de contacto con chat en vivo",
    label: "Contacto",
    route: "assuriva.io/contacto",
  },
  {
    src: "/images/projects/assuriva/screenshots/caracteristicas.png",
    alt: "Características del producto con automatización e IA",
    label: "Características",
    route: "assuriva.io/caracteristicas",
  },
  {
    src: "/images/projects/assuriva/screenshots/precios.png",
    alt: "Planes de precios Básico, Profesional y Enterprise",
    label: "Precios",
    route: "assuriva.io/precios",
  },
  {
    src: "/images/projects/assuriva/screenshots/registro.png",
    alt: "Flujo de registro con pasos y beneficios",
    label: "Registro",
    route: "assuriva.io/registro",
  },
] as const;

const fidelyaScreenshots = [
  {
    src: "/images/projects/fidelya/screenshots/landing.png",
    alt: "Landing de Fidelya con registro e inicio de sesión por rol",
    label: "Landing",
    route: "fidelya.com.ar",
  },
  {
    src: "/images/projects/fidelya/screenshots/registro.png",
    alt: "Formulario de registro de asociación con datos personales y de la entidad",
    label: "Registro",
    route: "fidelya.com.ar/auth/register/asociacion",
  },
  {
    src: "/images/projects/fidelya/screenshots/dashboard.png",
    alt: "Dashboard de asociación con métricas de socios y comercios activos",
    label: "Dashboard",
    route: "fidelya.com.ar/dashboard/asociacion",
  },
  {
    src: "/images/projects/fidelya/screenshots/socios.png",
    alt: "Gestión de socios con búsqueda, filtros e importación CSV",
    label: "Socios",
    route: "fidelya.com.ar/dashboard/asociacion/socios",
  },
  {
    src: "/images/projects/fidelya/screenshots/validaciones.png",
    alt: "Historial de validaciones de beneficios de la asociación",
    label: "Validaciones",
    route: "fidelya.com.ar/dashboard/asociacion/validaciones",
  },
  {
    src: "/images/projects/fidelya/screenshots/notificaciones.png",
    alt: "Envío de notificaciones por WhatsApp y correo electrónico",
    label: "Notificaciones",
    route: "fidelya.com.ar/dashboard/asociacion/notificaciones",
  },
] as const;

const tuveterinariaScreenshots = [
  {
    src: "/images/projects/tuveterinaria/screenshots/inicio.png",
    alt: "Landing con métricas de impacto y llamada a registro",
    label: "Inicio",
    route: "tuveterinaria.com",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/servicios.png",
    alt: "Servicios veterinarios con historial digital y membresías",
    label: "Servicios",
    route: "tuveterinaria.com/servicios",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/suscripciones.png",
    alt: "Planes de suscripción Básico, Premium y Élite",
    label: "Suscripciones",
    route: "tuveterinaria.com/suscripciones",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/cuenta.png",
    alt: "Panel de usuario con perfil, membresía y próximas citas",
    label: "Mi Cuenta",
    route: "tuveterinaria.com/cuenta",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/mascotas.png",
    alt: "Gestión de mascotas con registro y estado vacío guiado",
    label: "Mascotas",
    route: "tuveterinaria.com/cuenta/mascotas",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/citas.png",
    alt: "Agenda de citas con confirmación, reagendado y cancelación",
    label: "Citas",
    route: "tuveterinaria.com/cuenta/citas",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/membresia.png",
    alt: "Estado de membresía Premium con beneficios y renovación",
    label: "Membresía",
    route: "tuveterinaria.com/cuenta/membresia",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/soporte.png",
    alt: "Centro de soporte con FAQ y tickets de ayuda",
    label: "Soporte",
    route: "tuveterinaria.com/cuenta/soporte",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/atencion.png",
    alt: "Atención al cliente con soporte en línea y teléfono",
    label: "Atención",
    route: "tuveterinaria.com/atencion",
  },
  {
    src: "/images/projects/tuveterinaria/screenshots/contacto.png",
    alt: "Formulario de contacto con validación y envío de mensajes",
    label: "Contacto",
    route: "tuveterinaria.com/contacto",
  },
] as const;

export const projects: Project[] = [
  {
    id: "assuriva",
    name: "Assuriva",
    category: "SaaS para corredores de seguros",
    description:
      "Plataforma integral diseñada para corredores de seguros que centraliza clientes, pólizas, tareas, reportes, renovaciones, contactos y suscripciones en una única herramienta.",
    features: [
      "Dashboard analítico",
      "Gestión de clientes",
      "Gestión de pólizas",
      "Tareas",
      "Contactos",
      "Notificaciones",
      "Suscripciones",
      "Multiusuario",
    ],
    stack: ["Next.js", "TypeScript", "Firebase", "PayPal", "MUI"],
    featured: true,
    logo: "/images/projects/assuriva.svg",
    accent: "#4ade80",
    accentMuted: "rgba(74, 222, 128, 0.12)",
    gradient: "linear-gradient(135deg, #052e16 0%, #14532d 40%, #22c55e 100%)",
    screenshots: [...assurivaScreenshots],
    metrics: [
      { label: "Módulos integrados", value: "8+" },
      { label: "Usuarios simultáneos", value: "Multiusuario" },
      { label: "Pagos", value: "PayPal integrado" },
      { label: "Stack", value: "Next.js + Firebase" },
    ],
    caseStudy:
      "Assuriva nació de la necesidad de digitalizar operaciones fragmentadas en corredurías de seguros. Centralicé la gestión de clientes, pólizas y renovaciones en un dashboard unificado con roles multiusuario, notificaciones automáticas y suscripciones vía PayPal. El resultado: menos fricción operativa, mejor seguimiento comercial y una base escalable para crecer con nuevos módulos.",
  },
  {
    id: "fidelya",
    name: "Fidelya",
    category: "Gestión de asociaciones",
    description:
      "Ecosistema de fidelización que conecta asociaciones, socios y comercios. Incluye paneles por rol, gestión de miembros, validación de beneficios y notificaciones multicanal.",
    features: [
      "Dashboard analítico",
      "Usuarios",
      "Comercios",
      "Validaciones",
      "Notificaciones",
      "Beneficios",
      "Administración",
    ],
    stack: ["Next.js", "TypeScript", "Firebase", "MUI"],
    screenshots: [...fidelyaScreenshots],
    logo: "/images/projects/fidelya.svg",
    accent: "#a3e635",
    accentMuted: "rgba(163, 230, 53, 0.12)",
    gradient: "linear-gradient(135deg, #1a2e05 0%, #365314 50%, #a3e635 100%)",
  },
  {
    id: "tuveterinaria",
    name: "TuVeterinaria",
    category: "SaaS veterinario",
    description:
      "Plataforma integral para clínicas y dueños de mascotas: landing, suscripciones, panel de usuario, gestión de mascotas, citas, membresías, tienda y soporte.",
    features: [
      "Agenda",
      "Membresías",
      "Suscripciones",
      "Gestión de mascotas",
      "Tienda online",
      "Soporte",
    ],
    stack: ["Next.js", "TypeScript", "Firebase", "MUI"],
    screenshots: [...tuveterinariaScreenshots],
    logo: "/images/projects/tuveterinaria.svg",
    accent: "#34d399",
    accentMuted: "rgba(52, 211, 153, 0.12)",
    gradient: "linear-gradient(135deg, #064e3b 0%, #022c22 50%, #34d399 100%)",
  },
];
