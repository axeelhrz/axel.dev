export type NavLink = {
  label: string;
  href: string;
};

export type Metric = {
  id: string;
  value: string;
  suffix?: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
};

export type Experience = {
  company: string;
  role: string;
  description: string;
  responsibilities: string[];
  url: string;
  logo: string;
  logoAlt: string;
  accent: string;
  accentMuted: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
  route: string;
};

export type Project = {
  id: string;
  name: string;
  category?: string;
  description: string;
  features: string[];
  featureKeys?: string[];
  stack: string[];
  featured?: boolean;
  metrics?: { label: string; value: string }[];
  caseStudy?: string;
  logo: string;
  accent: string;
  accentMuted: string;
  gradient: string;
  screenshots?: ProjectScreenshot[];
};

export type Service = {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: string;
};

export type TechItem = {
  name: string;
  description: string;
};

export type TechCategory = {
  id: string;
  name: string;
  description: string;
  icon: string;
  accent: string;
  accentMuted: string;
  items: TechItem[];
};

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: string;
  accent: string;
  accentMuted: string;
  highlights: string[];
};

export type ContactFormData = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  message: string;
};
