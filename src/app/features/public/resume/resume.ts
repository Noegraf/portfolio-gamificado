import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data';

@Component({
  selector: 'app-resume',
  imports: [RouterLink],
  templateUrl: './resume.html',
  styleUrl: './resume.scss',
})
export class Resume {

  
  private readonly portfolioService = inject(PortfolioDataService);

  readonly profile = computed(() => this.portfolioService.data().profile);
  readonly timeline = computed(() => this.portfolioService.data().timeline);
  readonly skills = computed(() => this.portfolioService.data().skills);
  

  // Agrupamos la trayectoria en Experiencia y Educación
  readonly experienceItems = computed(() =>
    this.timeline().filter((item) => item.type === 'experience')
  );

  readonly educationItems = computed(() =>
    this.timeline().filter((item) => item.type === 'education')
  );

  // Agrupamos las habilidades por categoría automáticamente
  readonly skillCategories = computed(() => {
    const groups = new Map<string, typeof this.skills extends () => infer T ? T : never>();
    for (const skill of this.skills()) {
      const list = groups.get(skill.category) ?? [];
      list.push(skill);
      groups.set(skill.category, list);
    }
    return Array.from(groups.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  });

  formatCategory(cat: string): string {
    const labels: Record<string, string> = {
      frontend: 'Frontend & UI',
      backend: 'Backend & Base de datos',
      design: 'Diseño UX/UI',
      tools: 'Herramientas & Workflow',
      soft_skills: 'Habilidades Blandas',
    };
    return labels[cat] ?? cat;
  }

  formatProficiency(level: string): string {
    const labels: Record<string, string> = {
      beginner: 'Inicial',
      intermediate: 'Intermedio',
      advanced: 'Avanzado',
      expert: 'Experto',
    };
    return labels[level] ?? level;
  }

  downloadAtsPdf(): void {
    window.print();
  }
}