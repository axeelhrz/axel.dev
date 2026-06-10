import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Descubrimiento y análisis",
    description:
      "Entiendo tu negocio, objetivos y restricciones para definir el alcance correcto.",
    icon: "ExploreOutlined",
    accent: "#4ade80",
    accentMuted: "rgba(74, 222, 128, 0.12)",
    highlights: ["Relevamiento funcional", "Priorización de MVP", "Definición de alcance"],
  },
  {
    step: 2,
    title: "Arquitectura y planificación",
    description:
      "Diseño la estructura técnica, flujos y roadmap con entregas claras.",
    icon: "AccountTreeOutlined",
    accent: "#22c55e",
    accentMuted: "rgba(34, 197, 94, 0.12)",
    highlights: ["Stack y arquitectura", "Roadmap por sprints", "Estimación de entregas"],
  },
  {
    step: 3,
    title: "Desarrollo iterativo",
    description:
      "Construyo en ciclos cortos con feedback continuo y visibilidad del progreso.",
    icon: "CodeOutlined",
    accent: "#a3e635",
    accentMuted: "rgba(163, 230, 53, 0.12)",
    highlights: ["Sprints semanales", "Demos frecuentes", "Integración continua"],
  },
  {
    step: 4,
    title: "Pruebas y optimización",
    description:
      "Valido funcionalidad, rendimiento y experiencia de usuario antes del lanzamiento.",
    icon: "SpeedOutlined",
    accent: "#34d399",
    accentMuted: "rgba(52, 211, 153, 0.12)",
    highlights: ["QA funcional", "Performance y UX", "Ajustes pre-lanzamiento"],
  },
  {
    step: 5,
    title: "Despliegue y soporte",
    description:
      "Publico en producción y acompaño la estabilización post-lanzamiento.",
    icon: "RocketLaunchOutlined",
    accent: "#94a3b8",
    accentMuted: "rgba(148, 163, 184, 0.12)",
    highlights: ["Deploy a producción", "Monitoreo inicial", "Soporte post-launch"],
  },
];
