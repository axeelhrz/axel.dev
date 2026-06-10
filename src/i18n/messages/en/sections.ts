export const sectionsEn = {
  hero: {
    badge: "Full Stack Developer",
    location: "Uruguay",
    line1: "I build software",
    line2: "that drives growth",
    highlight: "growth",
    subtitle:
      "SaaS platforms, enterprise systems and automations with a modern stack — built to scale and deliver measurable results.",
    ctaPrimary: "View projects",
    ctaSecondary: "Contact me",
  },
  metrics: {
    title: "Impact",
    subtitle: "Concrete results from products and projects in the real market.",
    items: {
      saas: { title: "SaaS Platforms", description: "Full products in production" },
      production: { title: "In production", description: "Active, scalable projects", value: "Multiple" },
      companies: { title: "Tech companies", description: "Experience in international teams" },
      clients: { title: "Global reach", description: "Clients in Uruguay and Europe" },
    },
  },
  experience: {
    title: "Professional Experience",
    subtitle: "Real products in production — with direct access to the platforms.",
    items: {
      biconic: {
        role: "Full Stack Developer",
        description:
          "Contributed to building enterprise solutions for international clients.",
        logoAlt: "Biconic logo",
        responsibilities: [
          "Frontend development",
          "Backend development",
          "REST APIs",
          "Performance optimization",
          "Software architecture",
          "Integrations",
          "Bug fixes",
        ],
      },
      triboo: {
        role: "Full Stack Developer",
        description: "Development and maintenance of modern, scalable web platforms.",
        logoAlt: "Triboo logo",
        responsibilities: [
          "New features",
          "Backend",
          "Frontend",
          "Databases",
          "Optimization",
          "External integrations",
        ],
      },
    },
  },
  projects: {
    title: "Products & Projects",
    subtitle: "End-to-end SaaS and platforms — with real operational impact.",
    panel: { features: "Features", metrics: "Metrics", caseStudy: "Case study" },
    items: {
      assuriva: {
        category: "SaaS for insurance brokers",
        description:
          "All-in-one platform for insurance brokers that centralizes clients, policies, tasks, reports, renewals, contacts and subscriptions.",
        features: {
          analytics_dashboard: "Analytics dashboard",
          client_management: "Client management",
          policy_management: "Policy management",
          tasks: "Tasks",
          contacts: "Contacts",
          notifications: "Notifications",
          subscriptions: "Subscriptions",
          multi_user: "Multi-user",
        },
        metrics: {
          modules: { label: "Integrated modules", value: "8+" },
          users: { label: "Concurrent users", value: "Multi-user" },
          payments: { label: "Payments", value: "PayPal integrated" },
          stack: { label: "Stack", value: "Next.js + Firebase" },
        },
        caseStudy:
          "Assuriva was born from the need to digitize fragmented operations in insurance brokerages. I centralized client, policy and renewal management in a unified dashboard with multi-user roles, automated notifications and PayPal subscriptions. The result: less operational friction, better commercial tracking and a scalable base for new modules.",
        screenshots: {
          dashboard: { alt: "Assuriva main dashboard with quick actions and KPIs", label: "Dashboard" },
          policies: { alt: "Policy management with filters and portfolio metrics", label: "Policies" },
          clients: { alt: "Client management with stats and search", label: "Clients" },
          tasks: { alt: "Task management with status statistics", label: "Tasks" },
          settings: { alt: "Profile settings in dark mode", label: "Settings" },
          support: { alt: "Help center and FAQ", label: "Support" },
          contact: { alt: "Contact page with live chat", label: "Contact" },
          features: { alt: "Product features with automation and AI", label: "Features" },
          pricing: { alt: "Basic, Professional and Enterprise pricing plans", label: "Pricing" },
          signup: { alt: "Signup flow with steps and benefits", label: "Signup" },
        },
      },
      fidelya: {
        category: "Association management",
        description:
          "Loyalty ecosystem connecting associations, members and stores. Role-based panels, member management, benefit validation and multichannel notifications.",
        features: {
          analytics_dashboard: "Analytics dashboard",
          users: "Users",
          stores: "Stores",
          validations: "Validations",
          notifications: "Notifications",
          benefits: "Benefits",
          administration: "Administration",
        },
        screenshots: {
          landing: { alt: "Fidelya landing with role-based signup and login", label: "Landing" },
          signup: { alt: "Association signup form with personal and entity data", label: "Signup" },
          dashboard: { alt: "Association dashboard with member and store metrics", label: "Dashboard" },
          members: { alt: "Member management with search, filters and CSV import", label: "Members" },
          validations: { alt: "Association benefit validation history", label: "Validations" },
          notifications: { alt: "WhatsApp and email notification sending", label: "Notifications" },
        },
      },
      tuveterinaria: {
        category: "Veterinary SaaS",
        description:
          "All-in-one platform for clinics and pet owners: landing, subscriptions, user panel, pet management, appointments, memberships, store and support.",
        features: {
          scheduling: "Scheduling",
          memberships: "Memberships",
          subscriptions: "Subscriptions",
          pet_management: "Pet management",
          online_store: "Online store",
          support: "Support",
        },
        screenshots: {
          home: { alt: "Landing with impact metrics and signup CTA", label: "Home" },
          services: { alt: "Veterinary services with digital records and memberships", label: "Services" },
          subscriptions: { alt: "Basic, Premium and Elite subscription plans", label: "Subscriptions" },
          account: { alt: "User panel with profile, membership and upcoming appointments", label: "My Account" },
          pets: { alt: "Pet management with guided empty state", label: "Pets" },
          appointments: { alt: "Appointment scheduling with confirm, reschedule and cancel", label: "Appointments" },
          membership: { alt: "Premium membership status with benefits and renewal", label: "Membership" },
          support: { alt: "Support center with FAQ and help tickets", label: "Support" },
          care: { alt: "Customer care with online support and phone", label: "Care" },
          contact: { alt: "Contact form with validation and message sending", label: "Contact" },
        },
      },
    },
  },
  services: {
    title: "Services",
    items: {
      saas: {
        title: "SaaS Development",
        description: "Full platform development.",
        items: ["Frontend", "Backend", "Database", "Admin panel"],
      },
      enterprise: {
        title: "Enterprise Systems",
        description: "Internal solutions for companies.",
        items: ["CRM", "ERP", "Client management", "Document management"],
      },
      automation: {
        title: "Automation",
        description: "Process automation.",
        items: ["APIs", "AI", "Integrations", "Workflows"],
      },
      landing: {
        title: "Premium Landing Pages",
        description: "Corporate and commercial websites.",
        items: ["Premium design", "SEO optimized", "High conversion", "Responsive"],
      },
    },
  },
  technologies: {
    title: "Technologies",
    subtitle: "Modern stack for scalable, maintainable products with great user experience.",
    categories: {
      frontend: {
        name: "Frontend",
        description: "Fast, accessible interfaces with smooth animations.",
        items: {
          react: "Components & SPA",
          nextjs: "App Router & SSR",
          typescript: "Strict typing",
          mui: "Design system",
          framer: "Micro-interactions",
        },
      },
      backend: {
        name: "Backend",
        description: "APIs, business logic and data persistence.",
        items: {
          nodejs: "Runtime & APIs",
          firebase: "Auth & Firestore",
          sql: "Relational queries",
        },
      },
      cloud: {
        name: "Cloud",
        description: "Deploy, hosting and serverless services.",
        items: {
          firebase: "Backend as a Service",
          vercel: "Edge & CI/CD",
        },
      },
      payments: {
        name: "Payments",
        description: "Subscriptions and billing in SaaS products.",
        items: {
          paypal: "Global checkout",
          stripe: "Recurring billing",
        },
      },
      tools: {
        name: "Tools",
        description: "Daily development and QA workflow.",
        items: {
          git: "Version control",
          github: "Repos & PRs",
          postman: "API testing",
        },
      },
    },
  },
  process: {
    title: "How I work",
    subtitle: "A clear end-to-end process — from discovery to stable production.",
    resultLabel: "Outcome",
    resultHeadline: "From idea to production, with visibility at every stage.",
    resultDescription:
      "Each phase has concrete deliverables, constant communication and a focus on shipping real value — not just writing code.",
    resultStats: {
      sprints: { label: "Sprints", value: "Weekly" },
      feedback: { label: "Feedback", value: "Continuous" },
      deliveries: { label: "Deliveries", value: "Incremental" },
      support: { label: "Support", value: "Post-launch" },
    },
    steps: {
      discovery: {
        title: "Discovery & analysis",
        description:
          "I understand your business, goals and constraints to define the right scope.",
        highlights: ["Functional discovery", "MVP prioritization", "Scope definition"],
      },
      architecture: {
        title: "Architecture & planning",
        description: "I design the technical structure, flows and roadmap with clear deliverables.",
        highlights: ["Stack & architecture", "Sprint roadmap", "Delivery estimates"],
      },
      development: {
        title: "Iterative development",
        description: "I build in short cycles with continuous feedback and visible progress.",
        highlights: ["Weekly sprints", "Frequent demos", "Continuous integration"],
      },
      testing: {
        title: "Testing & optimization",
        description: "I validate functionality, performance and UX before launch.",
        highlights: ["Functional QA", "Performance & UX", "Pre-launch tweaks"],
      },
      deploy: {
        title: "Deploy & support",
        description: "I ship to production and support post-launch stabilization.",
        highlights: ["Production deploy", "Initial monitoring", "Post-launch support"],
      },
    },
  },
  about: {
    title: "About me",
    subtitle: "Full Stack developer focused on digital products with real impact.",
    photoAlt: "Axel Hernández — Full Stack Developer",
    role: "Full Stack Developer",
    paragraphs: [
      "I'm Axel Hernández, a Full Stack developer specialized in building SaaS platforms, enterprise systems and modern digital solutions.",
      "My focus is on building scalable, well-designed products aimed at delivering real results for companies and entrepreneurs.",
      "I currently work on professional software while also building my own products focused on solving real market problems.",
    ],
    focusAreas: {
      specialty: { label: "Specialty", value: "SaaS & enterprise systems" },
      focus: { label: "Focus", value: "Products with real impact" },
      modality: { label: "Modality", value: "Remote · Uruguay" },
    },
    highlights: {
      saas: "SaaS Platforms",
      enterprise: "Enterprise systems",
      own_products: "Own products",
      automation: "Automation",
    },
  },
  contact: {
    title: "Let's talk about your project",
    subtitle: "Tell me about your idea and I'll reply with a tailored proposal.",
    asideLabel: "Direct contact",
    asideHeadline: "I personally review every inquiry.",
    aside:
      "If it's a good fit, we'll schedule a call and I'll send scope, timeline and budget.",
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      budget: "Estimated budget",
      message: "Message",
      namePlaceholder: "Your name",
      companyPlaceholder: "Your company or project",
      emailPlaceholder: "you@email.com",
      messagePlaceholder: "What do you need to build?",
    },
    budgetOptions: {
      under5k: "Under $5,000 USD",
      range5k15k: "$5,000 – $15,000 USD",
      range15k50k: "$15,000 – $50,000 USD",
      over50k: "Over $50,000 USD",
    },
    stats: {
      location: { label: "Location", value: "Uruguay" },
      modality: { label: "Modality", value: "Remote" },
      availability: { label: "Availability", value: "Open to projects" },
      response: { label: "Response", value: "~24 h" },
    },
    success: "Message sent! I'll get back to you soon.",
    error: "Failed to send message",
  },
  dashboard: {
    live: "Live",
    sidebar: {
      dashboard: "Dashboard",
      projects: "Projects",
      reports: "Reports",
      settings: "Settings",
    },
    tabs: { overview: "Overview", analytics: "Analytics", users: "Users" },
    stats: {
      revenue: { label: "Revenue", value: "$48.2k", delta: "+18%" },
      users: { label: "Users", value: "2,847", delta: "+12%" },
      uptime: { label: "Uptime", value: "99.9%", delta: "Stable" },
    },
    activity: {
      api: { name: "API Integration", status: "Running", tone: "active", time: "2m ago" },
      sync: { name: "Data sync", status: "Complete", tone: "success", time: "14m ago" },
      deploy: { name: "Deploy #284", status: "Success", tone: "success", time: "1h ago" },
    },
    analytics: {
      subtitle: "Performance · Last 30 days",
      sessions: "Sessions",
      bounce: "Bounce",
      avgTime: "Avg. time",
    },
    users: {
      sarah: { name: "Sarah M.", role: "Admin" },
      james: { name: "James K.", role: "Editor" },
      alex: { name: "Alex R.", role: "Viewer" },
    },
  },
  validation: {
    nameMin: "Name must be at least 2 characters",
    companyRequired: "Company is required",
    emailInvalid: "Invalid email address",
    budgetRequired: "Please select an estimated budget",
    messageMin: "Message must be at least 10 characters",
  },
} as const;
