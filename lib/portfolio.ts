import type { Locale } from "@/lib/i18n"

type LocalizedProjectCopy = {
  category: string
  description: string
}

export interface PortfolioProject {
  name: string
  href: string
  image: string
  technologies: string[]
  copy: Record<Locale, LocalizedProjectCopy>
}

export const portfolioProjects: PortfolioProject[] = [
  {
    name: "PUCE",
    href: "https://v0-puce-swart.vercel.app",
    image: "/images/projects/puce-cover-centered.png",
    technologies: ["Next.js", "Django", "PostgreSQL"],
    copy: {
      es: {
        category: "Convivencia escolar",
        description:
          "Plataforma unificada para centralizar, gestionar y realizar seguimiento a casos y procesos de convivencia en instituciones educativas.",
      },
      en: {
        category: "School coexistence",
        description:
          "Unified platform for centralizing, managing, and tracking school coexistence cases and processes across educational institutions.",
      },
      fr: {
        category: "Vie scolaire",
        description:
          "Plateforme unifiée pour centraliser, gérer et suivre les cas et processus de vie scolaire dans les établissements d'enseignement.",
      },
    },
  },
  {
    name: "Passion Fitness",
    href: "https://www.passionfitness.online/",
    image: "/images/projects/passion-fitness-cover.png",
    technologies: ["React", "Django", "PostgreSQL"],
    copy: {
      es: {
        category: "Sistema de gestión",
        description:
          "Plataforma integral para administrar miembros, membresías, pagos, asistencia y control de acceso del gimnasio Passion Fitness.",
      },
      en: {
        category: "Management system",
        description:
          "Comprehensive platform for managing members, memberships, payments, attendance, and gym access control.",
      },
      fr: {
        category: "Système de gestion",
        description:
          "Plateforme complète pour gérer les membres, abonnements, paiements, présences et contrôles d'accès d'une salle de sport.",
      },
    },
  },
  {
    name: "LS Solutions",
    href: "https://ls-solutions-website.vercel.app",
    image: "/images/projects/ls-solutions-cover.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    copy: {
      es: {
        category: "Sitio corporativo",
        description:
          "Sitio responsive para presentar servicios tecnológicos, catálogo de productos y contacto directo por WhatsApp.",
      },
      en: {
        category: "Corporate website",
        description:
          "Responsive website showcasing technology services, a product catalog, and direct WhatsApp contact.",
      },
      fr: {
        category: "Site vitrine",
        description:
          "Site responsive présentant les services technologiques, le catalogue de produits et le contact WhatsApp.",
      },
    },
  },
]
