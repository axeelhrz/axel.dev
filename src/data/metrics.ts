import type { Metric } from "@/types";

export const metrics: Metric[] = [
  {
    id: "saas",
    value: "4",
    suffix: "+",
    title: "Plataformas SaaS",
    description: "Productos completos en producción",
    icon: "LayersOutlined",
    accent: "#4ade80",
  },
  {
    id: "production",
    value: "Múltiples",
    title: "En producción",
    description: "Proyectos activos y escalables",
    icon: "RocketLaunchOutlined",
    accent: "#a3e635",
  },
  {
    id: "companies",
    value: "2",
    title: "Empresas tech",
    description: "Experiencia en equipos internacionales",
    icon: "BusinessOutlined",
    accent: "#94a3b8",
  },
  {
    id: "clients",
    value: "UY & EU",
    title: "Alcance global",
    description: "Clientes en Uruguay y Europa",
    icon: "PublicOutlined",
    accent: "#34d399",
  },
];
