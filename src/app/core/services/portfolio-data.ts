import { Injectable, signal } from '@angular/core';
import { PortfolioData, Project, Profile, ThemeConfig } from '../models/portfolio.model';

const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Tu Nombre',
    headline: 'Creative Frontend Developer & UI Designer',
    subheadline: 'Building fast, accessible, and award-worthy digital experiences.',
    bio: 'I design and build scalable web applications focused on clean architecture, technical SEO, and memorable user interactions.',
    availabilityStatus: 'available',
    availabilityText: 'Available for new opportunities & collaborations',
    location: 'Rosario, Argentina',
    email: 'tu-email@ejemplo.com',
    avatarUrl: 'https://via.placeholder.com/400x400.png?text=Avatar',
    resumePdfUrl: '',
    socialLinks: [
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/tu-usuario' },
      { platform: 'github', label: 'GitHub', url: 'https://github.com/Noegraf' },
      { platform: 'email', label: 'Email', url: 'mailto:tu-email@ejemplo.com' },
    ],
  },
  projects: [
    {
      id: 'proj-1',
      slug: 'dynamic-portfolio-cms',
      title: 'Dynamic Portfolio & Editable Design System',
      tagline: 'A scalable Angular portfolio with an integrated admin dashboard and live theme editor.',
      role: 'Frontend Developer & Designer',
      clientOrCompany: 'Personal Project',
      year: 2026,
      category: 'Web Application',
      challenge: 'Most personal portfolios require editing code every time a project, skill, or visual style needs an update.',
      solution: 'Engineered a decoupled Angular architecture separating public views from an admin CMS with TypeScript data models and lazy-loaded routes.',
      impactMetrics: [
        '100% editable content & theme structure',
        'Lazy-loaded routing for fast initial paint',
        'SEO-ready metadata architecture',
      ],
      techStack: ['Angular', 'TypeScript', 'SCSS', 'GitHub'],
      repoUrl: 'https://github.com/Noegraf/portfolio-gamificado',
      coverImageUrl: 'https://via.placeholder.com/1200x675.png?text=Project+Cover',
      galleryUrls: [],
      isFeatured: true,
      status: 'published',
      order: 1,
    },
  ],
  timeline: [
    {
      id: 'time-1',
      type: 'education',
      title: 'Full-Stack & Modern Angular Path',
      organization: 'Self-Directed Learning',
      startDate: '2026-12',
      isCurrent: true,
      description: 'Building a production-ready portfolio from scratch covering HTML5 semantics, CSS3, TypeScript, Angular CLI, and Git.',
      highlights: [
        'Designed scalable TypeScript interfaces for public and admin views',
        'Implemented Git version control connected to GitHub',
      ],
    },
  ],
  skills: [
    { id: 'sk-1', name: 'HTML5', category: 'frontend', proficiency: 'intermediate' },
    { id: 'sk-2', name: 'CSS3 / SCSS', category: 'frontend', proficiency: 'intermediate' },
    { id: 'sk-3', name: 'Angular', category: 'frontend', proficiency: 'beginner' },
    { id: 'sk-4', name: 'Git & GitHub', category: 'tools', proficiency: 'beginner' },
  ],
  seoMeta: {
    metaTitle: 'Tu Nombre — Creative Frontend Developer',
    metaDescription: 'Portfolio and interactive resume featuring modern Angular applications, UI design systems, and web engineering case studies.',
    keywords: ['Angular', 'Frontend Developer', 'UI Design', 'Portfolio', 'Web Development'],
    ogImageUrl: 'https://via.placeholder.com/1200x630.png?text=Portfolio+Preview',
    canonicalUrl: 'https://tu-dominio.com',
  },
  themeConfig: {
    primaryColor: '#38bdf8',
    secondaryColor: '#818cf8',
    backgroundColor: '#0f172a',
    surfaceColor: '#1e293b',
    textColor: '#f8fafc',
    accentColor: '#22d3ee',
    headingFont: 'sans-serif',
    bodyFont: 'sans-serif',
    borderRadius: '12px',
    isDarkMode: true,
  },
  updatedAt: new Date().toISOString(),
};

@Injectable({
  providedIn: 'root',
})
export class PortfolioDataService {
  // Estado reactivo con Signals
  private readonly _data = signal<PortfolioData>(INITIAL_PORTFOLIO_DATA);

  // Lectura pública (solo lectura para proteger el estado)
  readonly data = this._data.asReadonly();

  // Métodos para actualizar desde el panel /admin
  updateProfile(profile: Profile): void {
    this._data.update((current) => ({
      ...current,
      profile,
      updatedAt: new Date().toISOString(),
    }));
  }

  updateTheme(themeConfig: ThemeConfig): void {
    this._data.update((current) => ({
      ...current,
      themeConfig,
      updatedAt: new Date().toISOString(),
    }));
  }

  getProjectBySlug(slug: string): Project | undefined {
    return this._data().projects.find((p) => p.slug === slug);
  }
}