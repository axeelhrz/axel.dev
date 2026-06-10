import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "saas",
    title: "Desarrollo SaaS",
    description: "Creación de plataformas completas.",
    items: ["Frontend", "Backend", "Base de datos", "Panel administrativo"],
    icon: "CloudOutlined",
  },
  {
    id: "enterprise",
    title: "Sistemas Empresariales",
    description: "Soluciones internas para empresas.",
    items: ["CRM", "ERP", "Gestión de clientes", "Gestión documental"],
    icon: "BusinessCenterOutlined",
  },
  {
    id: "automation",
    title: "Automatización",
    description: "Automatización de procesos.",
    items: ["APIs", "IA", "Integraciones", "Workflows"],
    icon: "AutoFixHighOutlined",
  },
  {
    id: "landing",
    title: "Landing Pages Premium",
    description: "Sitios corporativos y comerciales.",
    items: [
      "Diseño premium",
      "SEO optimizado",
      "Alta conversión",
      "Responsive",
    ],
    icon: "WebOutlined",
  },
];
