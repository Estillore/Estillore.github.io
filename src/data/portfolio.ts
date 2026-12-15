export type ProjectScreenshot = {
  src: string
  alt: string
  caption?: string
}

export type Project = {
  id: string
  name: string
  private: boolean
  description: string
  tech: string[]
  cover?: string
  coverAlt?: string
  screens?: ProjectScreenshot[]
  featured?: boolean
}

export type ProjectCategory = {
  id: string
  title: string
  projects: Project[]
  also?: Project[]
}

export const site = {
  name: "Marcx Estillore",
  title: "Software Engineer",
  github: "https://github.com/Estillore",
  tagline:
    "I build and maintain secure, production-grade web applications that keep business operations running, with a focus on healthcare data, automation and legacy modernization.",
  about:
    "I'm a Software Engineer at a U.S.-based acute dialysis company, with 2+ years in the role. I work on a large, continuously evolving codebase made up of many connected modules and business workflows. I handle sensitive healthcare-related data, so security and HIPAA requirements are part of everyday engineering, not an afterthought.",
  howIWork:
    "I follow an Agile software development lifecycle and use AI-assisted development across planning, implementation, testing, review and delivery. I aim to improve systems without disrupting the workflows people already rely on.",
  privateNote:
    "Most of my work is in private repositories, so this profile shows only a small part of it.",
  focusAreas: [
    "Web development",
    "Backend development",
    "Databases",
    "Application security",
    "Cloud deployment",
    "Docker",
    "Automation",
    "CRM systems",
    "Legacy system maintenance",
  ],
}

export const experience = {
  role: "Software Engineer",
  employer: "U.S.-based acute dialysis company",
  tenure: "2+ years",
  groups: [
    {
      title: "Product and platforms",
      items: [
        "Maintain a production-grade web application that supports core business operations and internal workflows.",
        "Designed and built a custom CRM platform tailored to the organization's operational needs.",
        "Implemented ticketing and issue management for internal workflows and requests.",
        "Developed a responsive maintenance calendar for scheduling, organizing and tracking maintenance activities.",
        "Built accounting and financial management applications.",
      ],
    },
    {
      title: "Security and compliance",
      items: [
        "Work with sensitive healthcare data while following HIPAA requirements and security best practices.",
        "Implemented Cloudflare security: DDoS protection, Web Application Firewall (WAF) and bot protection.",
      ],
    },
    {
      title: "Infrastructure and DevOps",
      items: [
        "Build and maintain Dockerized applications deployed on Railway.",
      ],
    },
    {
      title: "Automation",
      items: [
        "Built automated email notifications for operational workflows, including communications with supply vendors and stores.",
        "Create software and automation that reduce repetitive manual processes.",
      ],
    },
    {
      title: "Legacy modernization",
      items: [
        "Maintain, improve and extend legacy systems while preserving existing business logic.",
        "Refactor and add features in existing codebases without disrupting established workflows.",
      ],
    },
  ],
}

export const projectCategories: ProjectCategory[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    projects: [
      {
        id: "biomed",
        name: "BioMed service and supply platform",
        private: true,
        featured: true,
        description:
          "Used by the biomedical team of a U.S.-based acute dialysis company. Tracks equipment job orders through review, maintenance records, supply orders and inventory, and emails vendors and stores automatically. Also covers water-quality test records, waste logs and service reports.",
        tech: [
          "Next.js",
          "TypeScript",
          "Prisma",
          "MySQL",
          "Socket.IO",
          "Docker",
          "Railway",
          "Cloudflare",
        ],
        cover: "/assets/projects/biomed-job-orders.png",
        coverAlt:
          "BioMed job orders list with filters, built on sample data",
        screens: [
          {
            src: "/assets/projects/biomed-job-orders/01.png",
            alt: "New job order form",
            caption: "New job order form",
          },
          {
            src: "/assets/projects/biomed-job-orders/02.png",
            alt: "Parts lines with prices and totals",
            caption: "Parts lines with prices and totals",
          },
          {
            src: "/assets/projects/biomed-job-orders/03.png",
            alt: "Saved job orders list with filters",
            caption: "Saved job orders list with filters",
          },
          {
            src: "/assets/projects/biomed-job-orders/04.png",
            alt: "Quarterly maintenance schedule by PM type",
            caption: "Quarterly maintenance schedule by PM type",
          },
        ],
      },
      {
        id: "servpro-medical",
        name: "ServPro Medical",
        private: true,
        featured: true,
        description:
          "Inventory system for a medical supplier. Item templates, barcode generation and camera scanning, lot and expiry tracking, recalls, sterilization cycles and sales, with live updates between users.",
        tech: [
          "Laravel",
          "React",
          "Inertia.js",
          "TypeScript",
          "MySQL",
          "Laravel Reverb",
          "Railway",
        ],
        cover: "/assets/projects/servpro-medical-dashboard.png",
        coverAlt:
          "ServPro Medical dashboard with stock, expiry and sales charts, built on sample data",
        screens: [
          {
            src: "/assets/projects/servpro-medical/01.png",
            alt: "Inventory list with filters, stock and expiry status",
            caption: "Inventory list with filters, stock and expiry status",
          },
          {
            src: "/assets/projects/servpro-medical/02.png",
            alt: "Item detail with movement history, barcode and label",
            caption: "Item detail with movement history, barcode and label",
          },
          {
            src: "/assets/projects/servpro-medical/03.png",
            alt: "Stock movements and record-movement form",
            caption: "Stock movements and record-movement form",
          },
          {
            src: "/assets/projects/servpro-medical/04.png",
            alt: "Barcode scan station for stock in and out",
            caption: "Barcode scan station for stock in and out",
          },
          {
            src: "/assets/projects/servpro-medical/05.png",
            alt: "Alerts for low stock and expiring items",
            caption: "Alerts for low stock and expiring items",
          },
          {
            src: "/assets/projects/servpro-medical/06.png",
            alt: "Reports with exportable tables",
            caption: "Reports with exportable tables",
          },
          {
            src: "/assets/projects/servpro-medical/07.png",
            alt: "Audit log of every action",
            caption: "Audit log of every action",
          },
        ],
      },
    ],
    also: [
      {
        id: "dialysis-ops",
        name: "Dialysis operations web app",
        private: true,
        description:
          "The company's earlier web application for hospitals, treatments, census and quality reports, payroll and invoices. Tables update live across users and export to Excel.",
        tech: ["Next.js", "React", "MySQL", "Redis", "Socket.IO", "Railway"],
      },
      {
        id: "servpro-sales",
        name: "ServPro sales and scheduling",
        private: true,
        description:
          "Earlier PHP app for the same business: sales tracking, a daily event calendar, report export and real-time updates over server-sent events.",
        tech: ["PHP", "JavaScript"],
      },
      {
        id: "opencode-medical",
        name: "OpenCode medical skills",
        private: false,
        description:
          "Open-source skills for the OpenCode coding agent. They structure emergency prompts, SBAR and I-PASS handoffs and assumption checks, as decision support only. They refuse to diagnose, give doses or invent clinical facts.",
        tech: ["Markdown"],
      },
    ],
  },
  {
    id: "retail",
    title: "Retail, POS and accounting",
    projects: [
      {
        id: "costmed",
        name: "Costmed POS and inventory",
        private: true,
        featured: true,
        description:
          "Multi-tenant point of sale and inventory for a pharmacy retailer. Shift-gated selling, box scanning, role-based permissions, silent thermal receipt printing through a local helper, and scripted backups.",
        tech: ["PHP", "MariaDB", "JavaScript"],
        cover: "/assets/projects/costmed-pos.png",
        coverAlt: "Costmed point of sale screen with a sample cart",
        screens: [
          {
            src: "/assets/projects/costmed-pos/01.png",
            alt: "Start shift with opening cash count",
            caption: "Start shift with opening cash count",
          },
          {
            src: "/assets/projects/costmed-pos/02.png",
            alt: "Sales log with status and receipt actions",
            caption: "Sales log with status and receipt actions",
          },
          {
            src: "/assets/projects/costmed-pos/03.png",
            alt: "Void flow with admin guard",
            caption: "Void flow with admin guard",
          },
          {
            src: "/assets/projects/costmed-pos/04.png",
            alt: "Product inventory with barcode and price",
            caption: "Product inventory with barcode and price",
          },
          {
            src: "/assets/projects/costmed-pos/05.png",
            alt: "Store, tax and receipt settings",
            caption: "Store, tax and receipt settings",
          },
        ],
      },
      {
        id: "velamart",
        name: "Velamart accounting and payroll",
        private: true,
        featured: true,
        description:
          "HR and payroll for Philippine small businesses. Employees, shift schedules, attendance import and review, semi-monthly pay runs with SSS, PhilHealth and Pag-IBIG contributions. Runs on the web and has an offline desktop build.",
        tech: ["Next.js", "TypeScript", "Electron", "Railway"],
        cover: "/assets/projects/velamart-attendance.png",
        coverAlt:
          "Velamart attendance period with a daily grid, using sample employees",
        screens: [
          {
            src: "/assets/projects/velamart-attendance/01.png",
            alt: "Work hours and late rules",
            caption: "Work hours and late rules",
          },
          {
            src: "/assets/projects/velamart-attendance/02.png",
            alt: "Attendance grid for a pay period",
            caption: "Attendance grid for a pay period",
          },
          {
            src: "/assets/projects/velamart-attendance/03.png",
            alt: "Payroll runs list",
            caption: "Payroll runs list",
          },
          {
            src: "/assets/projects/velamart-attendance/04.png",
            alt: "Command palette for quick navigation",
            caption: "Command palette for quick navigation",
          },
        ],
      },
      {
        id: "business-os",
        name: "BUSINESS-OS",
        private: true,
        featured: true,
        description:
          "Local-first business app for Philippine small businesses: inventory, sales, purchases, expenses, payroll and financial reports, with VAT and percentage-tax settings. Data stays in the browser, with optional backup and sync to MySQL.",
        tech: ["TypeScript", "Vite", "SQLite", "MySQL", "Railway"],
        cover: "/assets/projects/business-os-inventory.png",
        coverAlt: "BUSINESS-OS inventory screen with sample products",
        screens: [
          {
            src: "/assets/projects/business-os/01.png",
            alt: "Inventory catalog with import",
            caption: "Inventory catalog with import",
          },
          {
            src: "/assets/projects/business-os/02.png",
            alt: "Customer directory",
            caption: "Customer directory",
          },
          {
            src: "/assets/projects/business-os/03.png",
            alt: "Supplier directory",
            caption: "Supplier directory",
          },
          {
            src: "/assets/projects/business-os/04.png",
            alt: "Chart of accounts",
            caption: "Chart of accounts",
          },
          {
            src: "/assets/projects/business-os/05.png",
            alt: "Books of accounts and reports",
            caption: "Books of accounts and reports",
          },
          {
            src: "/assets/projects/business-os/06.png",
            alt: "Tax dashboard and filing calendar",
            caption: "Tax dashboard and filing calendar",
          },
          {
            src: "/assets/projects/business-os/07.png",
            alt: "HR employee directory",
            caption: "HR employee directory",
          },
          {
            src: "/assets/projects/business-os/08.png",
            alt: "Business profile settings",
            caption: "Business profile settings",
          },
        ],
      },
    ],
  },
  {
    id: "internal",
    title: "Internal tools",
    projects: [
      {
        id: "it-ops",
        name: "IT Ops (Laravel)",
        private: true,
        description:
          "IT operations app with procurement: purchase orders, quotes read from PDF, Excel, Word and OCR scans, LPO generation, and automatic Requested and Closed status. Also covers stock with check-out, check-in and retire, vendors, people, users and roles with permissions, a dashboard with a procurement area chart and activity log, global search and magic-link sign-in.",
        tech: [
          "Laravel",
          "PHP",
          "React",
          "TypeScript",
          "Inertia.js",
          "shadcn/ui",
          "Tailwind CSS",
          "MySQL",
          "Tesseract OCR",
          "Docker",
          "Railway",
          "Pest",
        ],
      },
      {
        id: "htbc",
        name: "HTBC member portal",
        private: true,
        featured: true,
        description:
          "Portal for a church community. Ticketing, an activities calendar and board, notifications, a people directory with duplicate detection and merge, attendance and discipleship tracking, calendar sync and database-backed permissions. A companion mobile app is built with Expo.",
        tech: [
          "PHP",
          "MySQL",
          "Bootstrap",
          "JavaScript",
          "React Native",
          "Railway",
        ],
        cover: "/assets/projects/htbc-portal-dashboard.png",
        coverAlt: "HTBC portal dashboard on an empty test database",
        screens: [
          {
            src: "/assets/projects/htbc-portal/01.png",
            alt: "People directory",
            caption: "People directory",
          },
          {
            src: "/assets/projects/htbc-portal/02.png",
            alt: "Person profile",
            caption: "Person profile",
          },
          {
            src: "/assets/projects/htbc-portal/03.png",
            alt: "Ticket view with comments",
            caption: "Ticket view with comments",
          },
          {
            src: "/assets/projects/htbc-portal/04.png",
            alt: "Activity detail",
            caption: "Activity detail",
          },
          {
            src: "/assets/projects/htbc-portal/05.png",
            alt: "Event calendar",
            caption: "Event calendar",
          },
          {
            src: "/assets/projects/htbc-portal/06.png",
            alt: "Attendance dashboard",
            caption: "Attendance dashboard",
          },
        ],
      },
    ],
    also: [
      {
        id: "ai-skills",
        name: "AI Guided Coding Skills",
        private: true,
        description:
          "A set of skills for AI coding tools such as Kiro, Grok, OpenCode and Zed. They plan, refactor, review and verify code changes end to end.",
        tech: ["Python", "Markdown"],
      },
    ],
  },
  {
    id: "web",
    title: "Web and other",
    projects: [
      {
        id: "start-thrive",
        name: "Start and Thrive",
        private: true,
        featured: true,
        description:
          "Workspace app for an office support services business, in the style of a notes and database tool. Wiki pages, databases with table, board and calendar views, a rich-text editor, comments with mentions, notifications, favorites, revision history and file uploads. Each user's data is isolated, with owner and member roles.",
        tech: [
          "Next.js",
          "TypeScript",
          "Prisma",
          "MySQL",
          "Tailwind CSS",
          "Hostinger",
        ],
        cover: "/assets/projects/start-and-thrive-database.png",
        coverAlt: "Start and Thrive database table view with sample rows",
        screens: [
          {
            src: "/assets/projects/start-and-thrive/01.png",
            alt: "Sign-in page",
            caption: "Sign-in page",
          },
          {
            src: "/assets/projects/start-and-thrive/02.png",
            alt: "Board view grouped by process status",
            caption: "Board view grouped by process status",
          },
          {
            src: "/assets/projects/start-and-thrive/03.png",
            alt: "Row detail panel with properties and comments",
            caption: "Row detail panel with properties and comments",
          },
          {
            src: "/assets/projects/start-and-thrive/04.png",
            alt: "View settings: layout, filters, properties",
            caption: "View settings: layout, filters, properties",
          },
        ],
      },
      {
        id: "portfolio",
        name: "Personal portfolio",
        private: true,
        description: "My portfolio site, deployed on Railway.",
        tech: ["Next.js", "TypeScript", "Railway"],
        cover: "/assets/projects/portfolio.png",
        coverAlt: "Personal portfolio landing section",
        screens: [
          {
            src: "/assets/projects/portfolio/01.png",
            alt: "About and tech stack",
            caption: "About and tech stack",
          },
          {
            src: "/assets/projects/portfolio/02.png",
            alt: "Experience",
            caption: "Experience",
          },
        ],
      },
    ],
    also: [
      {
        id: "earlier",
        name: "Earlier work",
        private: true,
        description:
          "A CodeIgniter student portal, a static company website, a PHP e-commerce prototype and a small XML-to-text converter for song files.",
        tech: ["PHP", "CodeIgniter", "HTML5", "JavaScript"],
      },
    ],
  },
]

export const skills = {
  languages: ["PHP", "TypeScript", "JavaScript", "SQL", "Python"],
  frameworks: [
    "Laravel",
    "React",
    "Next.js",
    "Inertia.js",
    "Node.js",
    "Tailwind CSS",
    "shadcn/ui",
    "Prisma",
    "TensorFlow",
  ],
  databases: ["MySQL", "MariaDB", "PostgreSQL"],
  cloud: [
    "Docker",
    "Railway",
    "Hostinger",
    "Cloudflare",
    "GitHub Actions",
  ],
  testing: ["Pest", "PHPUnit", "Vitest", "Playwright"],
  note: "Cloudflare work covers DDoS protection, a Web Application Firewall (WAF) and bot protection.",
}

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
]
