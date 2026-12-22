import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly portfolioService = inject(PortfolioDataService);

  // Solo mostramos proyectos publicados en la vista pública
  readonly publishedProjects = computed(() =>
    this.portfolioService
      .data()
      .projects.filter((p) => p.status === 'published')
      .sort((a, b) => a.order - b.order)
  );

  // Filtros activos
  readonly selectedCategory = signal<string>('all');
  readonly selectedTech = signal<string>('all');

  // Categorías disponibles (se generan automáticamente desde tus proyectos)
  readonly availableCategories = computed(() => {
    const categories = this.publishedProjects().map((p) => p.category);
    return Array.from(new Set(categories)).sort();
  });

  // Tecnologías disponibles (se generan automáticamente desde tus proyectos)
  readonly availableTechs = computed(() => {
    const techs = this.publishedProjects().flatMap((p) => p.techStack);
    return Array.from(new Set(techs)).sort();
  });

  // Lista filtrada reactiva
  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const tech = this.selectedTech();

    return this.publishedProjects().filter((project) => {
      const matchesCategory = category === 'all' || project.category === category;
      const matchesTech = tech === 'all' || project.techStack.includes(tech);
      return matchesCategory && matchesTech;
    });
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  selectTech(tech: string): void {
    this.selectedTech.set(tech);
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.selectedTech.set('all');
  }
}