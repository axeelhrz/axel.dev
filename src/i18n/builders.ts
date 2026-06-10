import type { Locale } from "@/i18n/config";
import { messages } from "@/i18n/messages";
import { projectBases } from "@/data/projects.base";
import type {
  Experience,
  Metric,
  NavLink,
  ProcessStep,
  Project,
  Service,
  TechCategory,
} from "@/types";

const processStepMeta = [
  { step: 1, icon: "ExploreOutlined", accent: "#4ade80", accentMuted: "rgba(74, 222, 128, 0.12)", key: "discovery" },
  { step: 2, icon: "AccountTreeOutlined", accent: "#22c55e", accentMuted: "rgba(34, 197, 94, 0.12)", key: "architecture" },
  { step: 3, icon: "CodeOutlined", accent: "#a3e635", accentMuted: "rgba(163, 230, 53, 0.12)", key: "development" },
  { step: 4, icon: "SpeedOutlined", accent: "#34d399", accentMuted: "rgba(52, 211, 153, 0.12)", key: "testing" },
  { step: 5, icon: "RocketLaunchOutlined", accent: "#94a3b8", accentMuted: "rgba(148, 163, 184, 0.12)", key: "deploy" },
] as const;

const experienceMeta = [
  {
    id: "biconic",
    company: "Biconic",
    url: "https://biconic-app.com",
    logo: "/images/companies/biconic.png",
    accent: "#4ade80",
    accentMuted: "rgba(74, 222, 128, 0.12)",
  },
  {
    id: "triboo",
    company: "Triboo",
    url: "https://app.triboo.io",
    logo: "/images/companies/triboo.svg",
    accent: "#00A76F",
    accentMuted: "rgba(0, 167, 111, 0.12)",
  },
] as const;

const metricsMeta = [
  { id: "saas", value: "4", suffix: "+", icon: "LayersOutlined", accent: "#4ade80" },
  { id: "production", suffix: "", icon: "RocketLaunchOutlined", accent: "#a3e635" },
  { id: "companies", value: "2", suffix: "", icon: "BusinessOutlined", accent: "#94a3b8" },
  { id: "clients", value: "UY & EU", suffix: "", icon: "PublicOutlined", accent: "#34d399" },
] as const;

const servicesMeta = [
  { id: "saas", icon: "CloudOutlined" },
  { id: "enterprise", icon: "BusinessCenterOutlined" },
  { id: "automation", icon: "AutoFixHighOutlined" },
  { id: "landing", icon: "WebOutlined" },
] as const;

const techMeta = [
  { id: "frontend", icon: "CodeOutlined", accent: "#4ade80", accentMuted: "rgba(74, 222, 128, 0.12)", itemKeys: ["react", "nextjs", "typescript", "mui", "framer"], itemNames: ["React", "Next.js", "TypeScript", "MUI", "Framer Motion"] },
  { id: "backend", icon: "StorageOutlined", accent: "#34d399", accentMuted: "rgba(52, 211, 153, 0.12)", itemKeys: ["nodejs", "firebase", "sql"], itemNames: ["Node.js", "Firebase", "SQL"] },
  { id: "cloud", icon: "CloudOutlined", accent: "#a3e635", accentMuted: "rgba(163, 230, 53, 0.12)", itemKeys: ["firebase", "vercel"], itemNames: ["Firebase", "Vercel"] },
  { id: "payments", icon: "PaymentsOutlined", accent: "#94a3b8", accentMuted: "rgba(148, 163, 184, 0.12)", itemKeys: ["paypal", "stripe"], itemNames: ["PayPal", "Stripe"] },
  { id: "tools", icon: "BuildOutlined", accent: "#fb923c", accentMuted: "rgba(251, 146, 60, 0.12)", itemKeys: ["git", "github", "postman"], itemNames: ["Git", "GitHub", "Postman"] },
] as const;

export function getNavLinks(locale: Locale): NavLink[] {
  const n = messages[locale].nav;
  return [
    { label: n.home, href: "#inicio" },
    { label: n.experience, href: "#experiencia" },
    { label: n.projects, href: "#proyectos" },
    { label: n.services, href: "#servicios" },
    { label: n.technologies, href: "#tecnologias" },
    { label: n.contact, href: "#contacto" },
  ];
}

export function getBudgetOptions(locale: Locale) {
  const b = messages[locale].contact.budgetOptions;
  return [
    { value: "under-5k", label: b.under5k },
    { value: "5k-15k", label: b.range5k15k },
    { value: "15k-50k", label: b.range15k50k },
    { value: "50k-plus", label: b.over50k },
  ];
}

export function getProjects(locale: Locale): Project[] {
  const items = messages[locale].projects.items;

  return projectBases.map((base) => {
    const t = items[base.id as keyof typeof items];
    const screenshotCopy = t.screenshots as Record<string, { alt: string; label: string }>;
    const screenshots = base.screenshots.map((shot) => {
      const copy = screenshotCopy[shot.key];
      return {
        src: shot.src,
        route: shot.route,
        alt: copy.alt,
        label: copy.label,
      };
    });

    const features = base.featureKeys.map(
      (key) => t.features[key as keyof typeof t.features]
    );

    const project: Project = {
      id: base.id,
      name: base.name,
      category: t.category,
      description: t.description,
      features,
      featureKeys: [...base.featureKeys],
      stack: [...base.stack],
      logo: base.logo,
      accent: base.accent,
      accentMuted: base.accentMuted,
      gradient: base.gradient,
      screenshots,
      featured: "featured" in base ? base.featured : undefined,
    };

    if ("metricKeys" in base && base.metricKeys && "metrics" in t) {
      const metricsCopy = t.metrics as Record<string, { label: string; value: string }>;
      project.metrics = base.metricKeys.map((key) => {
        const m = metricsCopy[key];
        return { label: m.label, value: m.value };
      });
      if ("caseStudy" in t) {
        project.caseStudy = t.caseStudy;
      }
    }

    return project;
  });
}

export function getExperiences(locale: Locale): Experience[] {
  const items = messages[locale].experience.items;

  return experienceMeta.map((meta) => {
    const t = items[meta.id as keyof typeof items];
    return {
      company: meta.company,
      role: t.role,
      description: t.description,
      url: meta.url,
      logo: meta.logo,
      logoAlt: t.logoAlt,
      accent: meta.accent,
      accentMuted: meta.accentMuted,
      responsibilities: [...t.responsibilities],
    };
  });
}

export function getMetrics(locale: Locale): Metric[] {
  const items = messages[locale].metrics.items;

  return metricsMeta.map((meta) => {
    const t = items[meta.id as keyof typeof items];
    const translatedValue = "value" in t ? t.value : undefined;
    return {
      id: meta.id,
      value: "value" in meta ? meta.value : translatedValue ?? t.title,
      suffix: meta.suffix,
      title: t.title,
      description: t.description,
      icon: meta.icon,
      accent: meta.accent,
    };
  });
}

export function getServices(locale: Locale): Service[] {
  const items = messages[locale].services.items;

  return servicesMeta.map((meta) => {
    const t = items[meta.id as keyof typeof items];
    return {
      id: meta.id,
      title: t.title,
      description: t.description,
      items: [...t.items],
      icon: meta.icon,
    };
  });
}

export function getTechCategories(locale: Locale): TechCategory[] {
  const cats = messages[locale].technologies.categories;

  return techMeta.map((meta) => {
    const t = cats[meta.id as keyof typeof cats];
    return {
      id: meta.id,
      name: t.name,
      description: t.description,
      icon: meta.icon,
      accent: meta.accent,
      accentMuted: meta.accentMuted,
      items: meta.itemNames.map((name, i) => ({
        name,
        description: t.items[meta.itemKeys[i] as keyof typeof t.items],
      })),
    };
  });
}

export function getProcessSteps(locale: Locale): ProcessStep[] {
  const steps = messages[locale].process.steps;

  return processStepMeta.map((meta) => {
    const t = steps[meta.key as keyof typeof steps];
    return {
      step: meta.step,
      title: t.title,
      description: t.description,
      icon: meta.icon,
      accent: meta.accent,
      accentMuted: meta.accentMuted,
      highlights: [...t.highlights],
    };
  });
}
