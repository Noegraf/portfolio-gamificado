// src/app/core/models/portfolio.model.ts

export interface SocialLink {
  platform: 'linkedin' | 'github' | 'x' | 'behance' | 'dribbble' | 'instagram' | 'email' | 'other';
  label: string;
  url: string;
}

export interface Profile {
  fullName: string;
  headline: string;          // Ej: "Creative Frontend Developer"
  subheadline: string;       // Frase corta de alto impacto para el Hero
  bio: string;               // Historia profesional
  availabilityStatus: 'available' | 'open_to_offers' | 'busy';
  availabilityText: string;  // Ej: "Available for Q1 2027 projects"
  location: string;          // Ej: "Rosario, Argentina"
  email: string;
  avatarUrl: string;
  resumePdfUrl: string;
  socialLinks: SocialLink[];
  linkedinUrl?: string;
  githubUrl?: string;
}

export interface Project {
  id: string;
  slug: string;              // URL amigable: /projects/my-project-name
  title: string;
  tagline: string;           // Resumen en 1 línea
  role: string;              // Ej: "Lead Frontend & UI Designer"
  clientOrCompany: string;
  year: number;
  category: string;          // Ej: "Web App", "E-commerce", "Design System"
  challenge: string;         // El problema a resolver
  solution: string;          // Cómo lo resolviste
  impactMetrics: string[];   // Ej: ["+40% conversion", "99 Lighthouse score"]
  techStack: string[];       // Ej: ["Angular", "TypeScript", "SCSS"]
  liveUrl?: string;
  repoUrl?: string;
  coverImageUrl: string;
  galleryUrls: string[];
  isFeatured: boolean;       // Si aparece destacado en la portada
  status: 'published' | 'draft';
  order: number;             // Orden de aparición editable desde /admin
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education' | 'award' | 'certification';
  title: string;             // Puesto, título o premio
  organization: string;      // Empresa, universidad o entidad (ej. Awwwards)
  startDate: string;         // Ej: "2024-03"
  endDate?: string;          // Vacío si es actual
  isCurrent: boolean;
  description: string;
  highlights: string[];      // Logros clave en viñetas
}

export interface Skill {
  id: string;
  name: string;              // Ej: "Angular", "Figma", "Technical SEO"
  category: 'frontend' | 'backend' | 'design' | 'tools' | 'soft_skills';
  proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
}

export interface SeoMeta {
  metaTitle: string;         // Máx. 60 caracteres
  metaDescription: string;   // Máx. 155 caracteres
  keywords: string[];
  ogImageUrl: string;        // Imagen 1200x630 para LinkedIn / X
  canonicalUrl: string;
  twitterHandle?: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: string;      // Ej: "12px" o "0px"
  isDarkMode: boolean;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  timeline: TimelineItem[];
  skills: Skill[];
  seoMeta: SeoMeta;
  themeConfig: ThemeConfig;
  updatedAt: string;         // Fecha de última edición desde /admin
}