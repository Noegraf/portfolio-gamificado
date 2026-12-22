import { Injectable, inject, signal } from '@angular/core';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { PortfolioData, Project, Profile, ThemeConfig, TimelineItem, Skill } from '../models/portfolio.model';import { FirebaseService } from './firebase';
import { ThemeService } from './theme';


const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Tu Nombre',
    headline: 'Desarrollador Frontend Creativo & Diseñador UI',
    subheadline: 'Creando experiencias digitales rápidas, accesibles y memorables.',
    bio: 'Diseño y desarrollo aplicaciones web escalables enfocadas en arquitectura limpia, SEO técnico e interacciones cuidadas.',
    availabilityStatus: 'available',
    availabilityText: 'Disponible para nuevos proyectos y oportunidades',
    location: 'Rosario, Argentina',
    email: 'tu-email@ejemplo.com',
    avatarUrl: 'https://via.placeholder.com/400x400.png?text=Avatar',
    resumePdfUrl: '',
    socialLinks: [
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/tu-usuario' },
      { platform: 'github', label: 'GitHub', url: 'https://github.com/Noegraf' },
      { platform: 'email', label: 'Correo', url: 'mailto:tu-email@ejemplo.com' },
    ],
  },
  projects: [
    {
      id: 'proj-1',
      slug: 'dynamic-portfolio-cms',
      title: 'Portfolio Dinámico y Sistema de Diseño Editable',
      tagline: 'Un portfolio en Angular escalable con panel de administración integrado y editor de temas en vivo.',
      role: 'Desarrollador Frontend y Diseñador',
      clientOrCompany: 'Proyecto Personal',
      year: 2026,
      category: 'Aplicación Web',
      challenge: 'La mayoría de los portfolios requieren editar código cada vez que necesitas actualizar un proyecto, una habilidad o un estilo visual.',
      solution: 'Diseñé una arquitectura desacoplada en Angular que separa las vistas públicas de un panel CMS privado con modelos TypeScript y carga diferida de rutas.',
      impactMetrics: [
        '100% del contenido y el tema editables',
        'Rutas con lazy loading para una carga inicial rápida',
        'Arquitectura de metadatos lista para SEO',
      ],
      techStack: ['Angular', 'TypeScript', 'SCSS', 'GitHub'],
      repoUrl: 'https://github.com/Noegraf/portfolio-gamificado',
      coverImageUrl: 'https://via.placeholder.com/1200x675.png?text=Portada+Proyecto',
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
      title: 'Ruta Full-Stack y Angular Moderno',
      organization: 'Aprendizaje Autodidacta',
      startDate: '2026-12',
      isCurrent: true,
      description: 'Construyendo un portfolio listo para producción desde cero cubriendo HTML5 semántico, CSS3, TypeScript, Angular CLI y Git.',
      highlights: [
        'Diseño de interfaces TypeScript escalables para vista pública y admin',
        'Implementación de control de versiones con Git conectado a GitHub',
      ],
    },
  ],
  skills: [
    { id: 'sk-1', name: 'HTML5', category: 'frontend', proficiency: 'intermediate' },
    { id: 'sk-2', name: 'CSS3 / SCSS', category: 'frontend', proficiency: 'intermediate' },
    { id: 'sk-3', name: 'Angular', category: 'frontend', proficiency: 'beginner' },
    { id: 'sk-4', name: 'Git y GitHub', category: 'tools', proficiency: 'beginner' },
  ],
  seoMeta: {
    metaTitle: 'Tu Nombre — Desarrollador Frontend Creativo',
    metaDescription: 'Portfolio y CV interactivo con aplicaciones en Angular, sistemas de diseño UI y casos de estudio de desarrollo web.',
    keywords: ['Angular', 'Desarrollador Frontend', 'Diseño UI', 'Portfolio', 'Desarrollo Web'],
    ogImageUrl: 'https://via.placeholder.com/1200x630.png?text=Vista+Previa+Portfolio',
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
  private readonly firebaseService = inject(FirebaseService);
  private readonly themeService = inject(ThemeService);

  private readonly docRef = doc(this.firebaseService.db, 'portfolio', 'main');
  private readonly CACHE_KEY = 'portfolio_cache_v1'; // <-- Nombre del caché local

  private readonly _data = signal<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  readonly data = this._data.asReadonly();
  readonly isLoading = signal<boolean>(true);

  constructor() {
    // 1. Carga instantánea desde caché local (0 segundos de espera al recargar)
    const cached = localStorage.getItem(this.CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as PortfolioData;
      this._data.set(parsed);
      this.themeService.applyTheme(parsed.themeConfig);
    }

    // 2. Sincroniza en segundo plano con Firestore
    this.loadFromFirestore();
  }

  private async loadFromFirestore(): Promise<void> {
    try {
      const snapshot = await getDoc(this.docRef);

      if (snapshot.exists()) {
        const remoteData = snapshot.data() as PortfolioData;
        this._data.set(remoteData);
        this.themeService.applyTheme(remoteData.themeConfig);
        localStorage.setItem(this.CACHE_KEY, JSON.stringify(remoteData)); // <-- AQUÍ #1: guarda lo que bajó de Firestore
      } else {
        await setDoc(this.docRef, INITIAL_PORTFOLIO_DATA);
        this.themeService.applyTheme(INITIAL_PORTFOLIO_DATA.themeConfig);
        localStorage.setItem(this.CACHE_KEY, JSON.stringify(INITIAL_PORTFOLIO_DATA)); // <-- AQUÍ #2: guarda los datos iniciales
      }
    } catch (error) {
      console.error('Error al cargar datos desde Firestore:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  private async persistToFirestore(updatedData: PortfolioData): Promise<void> {
    try {
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(updatedData)); // <-- AQUÍ #3: actualiza el caché al guardar desde /admin
      await setDoc(this.docRef, updatedData);
    } catch (error) {
      console.error('Error al guardar datos en Firestore:', error);
    }
  }

  updateProfile(profile: Profile): void {
    const updated: PortfolioData = {
      ...this._data(),
      profile,
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }

  updateTheme(themeConfig: ThemeConfig): void {
    const updated: PortfolioData = {
      ...this._data(),
      themeConfig,
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    this.themeService.applyTheme(themeConfig);
    void this.persistToFirestore(updated);
  }

  getProjectBySlug(slug: string): Project | undefined {
    return this._data().projects.find((p) => p.slug === slug);
  }

  addProject(project: Project): void {
    const updated: PortfolioData = {
      ...this._data(),
      projects: [...this._data().projects, project],
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }

  updateProject(updatedProject: Project): void {
    const updated: PortfolioData = {
      ...this._data(),
      projects: this._data().projects.map((p) =>
        p.id === updatedProject.id ? updatedProject : p
      ),
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }

  deleteProject(id: string): void {
    const updated: PortfolioData = {
      ...this._data(),
      projects: this._data().projects.filter((p) => p.id !== id),
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }

  updateTimeline(timeline: TimelineItem[]): void {
    const updated: PortfolioData = {
      ...this._data(),
      timeline,
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }

  updateSkills(skills: Skill[]): void {
    const updated: PortfolioData = {
      ...this._data(),
      skills,
      updatedAt: new Date().toISOString(),
    };
    this._data.set(updated);
    void this.persistToFirestore(updated);
  }
}