import { HomeIcon } from "lucide-react"

import { Icons } from "@/components/icons"

export const DATA = {
  name: "Marcx Estillore",
  initials: "ME",
  url: "https://estillore.github.io",
  description:
    "Software Engineer. I build and maintain secure, production-grade web applications with a focus on healthcare data, automation and legacy modernization.",
  summary:
    "I'm a Software Engineer at a U.S.-based acute dialysis company, with 2+ years in the role. I work on a large, continuously evolving codebase made up of many connected modules and business workflows. I handle sensitive healthcare-related data, so security and HIPAA requirements are part of everyday engineering, not an afterthought.\n\nI follow an Agile software development lifecycle and use AI-assisted development across planning, implementation, testing, review and delivery. I aim to improve systems without disrupting the workflows people already rely on. Most of my work is in private repositories, so this profile shows only a small part of it.",
  avatarUrl: "https://avatars.githubusercontent.com/u/70312672?v=4",
  skills: [
    "PHP",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Python",
    "Laravel",
    "React",
    "Next.js",
    "Inertia.js",
    "Node.js",
    "Tailwind CSS",
    "shadcn/ui",
    "Prisma",
    "MySQL",
    "MariaDB",
    "PostgreSQL",
    "Docker",
    "Railway",
    "Cloudflare",
    "GitHub Actions",
    "Pest",
    "Vitest",
    "Playwright",
  ],
  navbar: [{ href: "#", icon: HomeIcon, label: "Home" }],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Estillore",
        icon: Icons.github,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "U.S.-based acute dialysis company",
      href: "",
      badges: [] as string[],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "",
      start: "2+ years",
      end: "Present",
      description:
        "Maintain a production-grade web application that supports core business operations and internal workflows. Designed and built a custom CRM platform; implemented ticketing and issue management; developed a responsive maintenance calendar; built accounting and financial management applications. Work with sensitive healthcare data under HIPAA requirements. Implemented Cloudflare security (DDoS protection, WAF, bot protection). Build and maintain Dockerized applications deployed on Railway. Built automated email notifications for operational workflows. Maintain, improve and extend legacy systems while preserving existing business logic.",
    },
  ],
  education: [
    {
      school: "AMA University / AMACC Cavite",
      href: "",
      degree: "BS Artificial Intelligence (1st year)",
      logoUrl: "",
      start: "In progress",
      end: "1st year",
    },
  ],
  projects: [
    {
      title: "BioMed service and supply platform",
      href: "",
      dates: "",
      active: true,
      description:
        "Used by the biomedical team of a U.S.-based acute dialysis company. Tracks equipment job orders through review, maintenance records, supply orders and inventory, and emails vendors and stores automatically. Also covers water-quality test records, waste logs and service reports.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "MySQL",
        "Socket.IO",
        "Docker",
        "Railway",
        "Cloudflare",
      ],
      image: "/assets/projects/biomed-job-orders.png",
      links: [] as { type: string; href: string }[],
    },
    {
      title: "ServPro Medical",
      href: "",
      dates: "",
      active: true,
      description:
        "Inventory system for a medical supplier. Item templates, barcode generation and camera scanning, lot and expiry tracking, recalls, sterilization cycles and sales, with live updates between users.",
      technologies: [
        "Laravel",
        "React",
        "Inertia.js",
        "TypeScript",
        "MySQL",
        "Laravel Reverb",
        "Railway",
      ],
      image: "/assets/projects/servpro-medical-dashboard.png",
      links: [] as { type: string; href: string }[],
    },
    {
      title: "Costmed POS and inventory",
      href: "",
      dates: "",
      active: true,
      description:
        "Multi-tenant point of sale and inventory for a pharmacy retailer. Shift-gated selling, box scanning, role-based permissions, silent thermal receipt printing through a local helper, and scripted backups.",
      technologies: ["PHP", "MariaDB", "JavaScript"],
      image: "/assets/projects/costmed-pos.png",
      links: [],
    },
    {
      title: "Velamart accounting and payroll",
      href: "",
      dates: "",
      active: true,
      description:
        "HR and payroll for Philippine small businesses. Employees, shift schedules, attendance import and review, semi-monthly pay runs with SSS, PhilHealth and Pag-IBIG contributions. Runs on the web and has an offline desktop build.",
      technologies: ["Next.js", "TypeScript", "Electron", "Railway"],
      image: "/assets/projects/velamart-attendance.png",
      links: [],
    },
    {
      title: "BUSINESS-OS",
      href: "",
      dates: "",
      active: true,
      description:
        "Local-first business app for Philippine small businesses: inventory, sales, purchases, expenses, payroll and financial reports, with VAT and percentage-tax settings. Data stays in the browser, with optional backup and sync to MySQL.",
      technologies: ["TypeScript", "Vite", "SQLite", "MySQL", "Railway"],
      image: "/assets/projects/business-os-inventory.png",
      links: [],
    },
    {
      title: "HTBC member portal",
      href: "",
      dates: "",
      active: true,
      description:
        "Portal for a church community. Ticketing, an activities calendar and board, notifications, a people directory with duplicate detection and merge, attendance and discipleship tracking, calendar sync and database-backed permissions. A companion mobile app is built with Expo.",
      technologies: [
        "PHP",
        "MySQL",
        "Bootstrap",
        "JavaScript",
        "React Native",
        "Railway",
      ],
      image: "/assets/projects/htbc-portal-dashboard.png",
      links: [],
    },
    {
      title: "Start and Thrive",
      href: "",
      dates: "",
      active: true,
      description:
        "Workspace app for an office support services business, in the style of a notes and database tool. Wiki pages, databases with table, board and calendar views, a rich-text editor, comments with mentions, notifications, favorites, revision history and file uploads.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "MySQL",
        "Tailwind CSS",
        "Hostinger",
      ],
      image: "/assets/projects/start-and-thrive-database.png",
      links: [],
    },
    {
      title: "IT Ops (Laravel)",
      href: "",
      dates: "",
      active: true,
      description:
        "IT operations app with procurement: purchase orders, quotes read from PDF, Excel, Word and OCR scans, LPO generation, stock check-out/in/retire, vendors, people, users and roles, dashboard, global search and magic-link sign-in.",
      technologies: [
        "Laravel",
        "PHP",
        "React",
        "TypeScript",
        "Inertia.js",
        "shadcn/ui",
        "Tailwind CSS",
        "MySQL",
        "Docker",
        "Railway",
        "Pest",
      ],
      image: "",
      links: [],
    },
  ],
} as const

export type Project = (typeof DATA.projects)[number]
