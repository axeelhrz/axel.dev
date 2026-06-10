import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Biconic",
    role: "Full Stack Developer",
    description:
      "Participación en el desarrollo de soluciones empresariales para clientes internacionales.",
    url: "https://biconic-app.com",
    logo: "/images/companies/biconic.png",
    logoAlt: "Logo Biconic",
    accent: "#4ade80",
    accentMuted: "rgba(74, 222, 128, 0.12)",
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
  {
    company: "Triboo",
    role: "Full Stack Developer",
    description:
      "Desarrollo y mantenimiento de plataformas web modernas y escalables.",
    url: "https://app.triboo.io",
    logo: "/images/companies/triboo.svg",
    logoAlt: "Logo Triboo",
    accent: "#00A76F",
    accentMuted: "rgba(0, 167, 111, 0.12)",
    responsibilities: [
      "Nuevas funcionalidades",
      "Backend",
      "Frontend",
      "Bases de datos",
      "Optimización",
      "Integraciones externas",
    ],
  },
];
