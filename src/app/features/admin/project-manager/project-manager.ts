import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../../core/services/portfolio-data';
import { Project } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-project-manager',
  imports: [FormsModule],
  templateUrl: './project-manager.html',
  styleUrl: './project-manager.scss',
})
export class ProjectManager {
  private readonly portfolioService = inject(PortfolioDataService);

  readonly projects = computed(() => this.portfolioService.data().projects);
  readonly isEditing = signal(false);
  readonly feedback = signal('');

  // Catálogos seleccionables (y ampliables desde el mismo admin)
  readonly categories = signal<string[]>([
    'Aplicación Web',
    'Diseño UX/UI',
    'Videojuegos',
    'Design System',
    'App Móvil',
    'E-commerce',
  ]);

  readonly availableTechs = signal<string[]>([
    'Angular',
    'TypeScript',
    'HTML5',
    'SCSS',
    'Figma',
    'Firebase',
    'Supabase',
    'Git & GitHub',
    'Unity',
    'Three.js',
  ]);

  readonly challengePresets = [
    'Mejorar la experiencia de usuario (UX) y navegación',
    'Crear una identidad visual escalable y editable',
    'Optimizar la velocidad de carga y el SEO técnico',
    'Automatizar la gestión de contenido sin tocar código',
  ];

  readonly solutionPresets = [
    'Diseño de arquitectura modular y componentes reutilizables',
    'Implementación de Design System con variables CSS editables',
    'Integración de panel administrativo con formularios dinámicos',
    'Desarrollo con enfoque Mobile-First y accesibilidad WCAG',
  ];

  readonly metricPresets = [
    '100% del contenido editable desde /admin',
    'Carga optimizada con Lazy Loading',
    'Diseño adaptable (Responsive) y accesible',
    'Arquitectura preparada para SEO',
  ];

  // Campos temporales para agregar nuevas opciones personalizadas
  newCategoryInput = '';
  newTechInput = '';
  customMetricInput = '';

  form: Project = this.createEmptyProject();

  private createEmptyProject(): Project {
    return {
      id: `proj-${Date.now()}`,
      slug: '',
      title: '',
      tagline: '',
      role: 'Diseñador UX/UI & Desarrollador Frontend',
      clientOrCompany: 'Proyecto Personal',
      year: new Date().getFullYear(),
      category: 'Aplicación Web',
      challenge: '',
      solution: '',
      impactMetrics: [],
      techStack: [],
      liveUrl: '',
      repoUrl: '',
      coverImageUrl: 'https://via.placeholder.com/1200x675.png?text=Portada+Proyecto',
      galleryUrls: [],
      isFeatured: true,
      status: 'published',
      order: this.projects().length + 1,
    };
  }

  // --- Categorías ---
  selectCategory(cat: string): void {
    this.form.category = cat;
  }

  addCustomCategory(): void {
    const val = this.newCategoryInput.trim();
    if (!val) return;
    if (!this.categories().includes(val)) {
      this.categories.update((list) => [...list, val]);
    }
    this.form.category = val;
    this.newCategoryInput = '';
  }

  // --- Tecnologías (Chips multi-selección) ---
  isTechSelected(tech: string): boolean {
    return this.form.techStack.includes(tech);
  }

  toggleTech(tech: string): void {
    if (this.isTechSelected(tech)) {
      this.form.techStack = this.form.techStack.filter((t) => t !== tech);
    } else {
      this.form.techStack = [...this.form.techStack, tech];
    }
  }

  addCustomTech(): void {
    const val = this.newTechInput.trim();
    if (!val) return;
    if (!this.availableTechs().includes(val)) {
      this.availableTechs.update((list) => [...list, val]);
    }
    if (!this.isTechSelected(val)) {
      this.form.techStack = [...this.form.techStack, val];
    }
    this.newTechInput = '';
  }

  // --- Desafío y Solución (plantillas clicables + edición libre) ---
  applyChallengePreset(text: string): void {
    this.form.challenge = text;
  }

  applySolutionPreset(text: string): void {
    this.form.solution = text;
  }

  // --- Impacto / Métricas (Chips seleccionables + custom) ---
  isMetricSelected(metric: string): boolean {
    return this.form.impactMetrics.includes(metric);
  }

  toggleMetric(metric: string): void {
    if (this.isMetricSelected(metric)) {
      this.form.impactMetrics = this.form.impactMetrics.filter((m) => m !== metric);
    } else {
      this.form.impactMetrics = [...this.form.impactMetrics, metric];
    }
  }

  addCustomMetric(): void {
    const val = this.customMetricInput.trim();
    if (!val) return;
    if (!this.isMetricSelected(val)) {
      this.form.impactMetrics = [...this.form.impactMetrics, val];
    }
    this.customMetricInput = '';
  }

  // --- CRUD ---
  startNew(): void {
    this.form = this.createEmptyProject();
    this.isEditing.set(false);
  }

  editProject(project: Project): void {
    this.form = structuredClone(project);

    // Si el proyecto traía una categoría o tecnología que no estaba en la lista, la añadimos
    if (project.category && !this.categories().includes(project.category)) {
      this.categories.update((list) => [...list, project.category]);
    }
    project.techStack.forEach((tech) => {
      if (!this.availableTechs().includes(tech)) {
        this.availableTechs.update((list) => [...list, tech]);
      }
    });

    this.isEditing.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  saveProject(): void {
    if (!this.form.slug.trim()) {
      this.form.slug = this.form.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    if (this.isEditing()) {
      this.portfolioService.updateProject(structuredClone(this.form));
      this.showFeedback('¡Proyecto actualizado!');
    } else {
      this.portfolioService.addProject(structuredClone(this.form));
      this.showFeedback('¡Proyecto creado y listo para filtrar en el portfolio!');
    }

    this.startNew();
  }

  deleteProject(id: string): void {
    if (confirm('¿Seguro que deseas eliminar este proyecto?')) {
      this.portfolioService.deleteProject(id);
      if (this.form.id === id) {
        this.startNew();
      }
      this.showFeedback('Proyecto eliminado.');
    }
  }

  toggleFeatured(project: Project): void {
    this.portfolioService.updateProject({
      ...project,
      isFeatured: !project.isFeatured,
    });
  }

  private showFeedback(msg: string): void {
    this.feedback.set(msg);
    setTimeout(() => this.feedback.set(''), 3500);
  }
}