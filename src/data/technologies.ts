import type { TechCategory } from "@/types";

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    description: "Interfaces rápidas, accesibles y con animaciones fluidas.",
    icon: "CodeOutlined",
    accent: "#4ade80",
    accentMuted: "rgba(74, 222, 128, 0.12)",
    items: [
      { name: "React", description: "Componentes y SPA" },
      { name: "Next.js", description: "App Router y SSR" },
      { name: "TypeScript", description: "Tipado estricto" },
      { name: "MUI", description: "Design system" },
      { name: "Framer Motion", description: "Microinteracciones" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    description: "APIs, lógica de negocio y persistencia de datos.",
    icon: "StorageOutlined",
    accent: "#34d399",
    accentMuted: "rgba(52, 211, 153, 0.12)",
    items: [
      { name: "Node.js", description: "Runtime y APIs" },
      { name: "Firebase", description: "Auth y Firestore" },
      { name: "SQL", description: "Consultas relacionales" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud",
    description: "Deploy, hosting y servicios serverless.",
    icon: "CloudOutlined",
    accent: "#a3e635",
    accentMuted: "rgba(163, 230, 53, 0.12)",
    items: [
      { name: "Firebase", description: "Backend as a Service" },
      { name: "Vercel", description: "Edge y CI/CD" },
    ],
  },
  {
    id: "pagos",
    name: "Pagos",
    description: "Suscripciones y cobros en productos SaaS.",
    icon: "PaymentsOutlined",
    accent: "#94a3b8",
    accentMuted: "rgba(148, 163, 184, 0.12)",
    items: [
      { name: "PayPal", description: "Checkout global" },
      { name: "Stripe", description: "Billing recurrente" },
    ],
  },
  {
    id: "herramientas",
    name: "Herramientas",
    description: "Flujo de trabajo diario en desarrollo y QA.",
    icon: "BuildOutlined",
    accent: "#fb923c",
    accentMuted: "rgba(251, 146, 60, 0.12)",
    items: [
      { name: "Git", description: "Control de versiones" },
      { name: "GitHub", description: "Repos y PRs" },
      { name: "Postman", description: "Testing de APIs" },
    ],
  },
];

export const featuredStack = [
  "Next.js",
  "React",
  "TypeScript",
  "MUI",
  "Node.js",
  "Firebase",
  "Framer Motion",
  "Vercel",
  "PayPal",
  "Stripe",
] as const;
