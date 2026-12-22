import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly portfolioService = inject(PortfolioDataService);

  // Leemos los datos reactivos directamente del servicio
  readonly data = this.portfolioService.data;

  // Filtramos automáticamente solo los proyectos destacados y publicados
  readonly featuredProjects = computed(() =>
    this.data().projects.filter((project) => project.isFeatured && project.status === 'published')
  );
}