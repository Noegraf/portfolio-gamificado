import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly portfolioService = inject(PortfolioDataService);

  // Obtenemos el slug de la URL (ej: /projects/dynamic-portfolio-cms)
  private readonly slug = this.route.snapshot.paramMap.get('slug') ?? '';

  // Buscamos el proyecto de forma reactiva (se actualiza apenas cargue Firestore)
  readonly project = computed(() =>
    this.portfolioService.getProjectBySlug(this.slug)
  );
}