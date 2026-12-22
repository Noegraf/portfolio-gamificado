import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../../core/services/portfolio-data';
import { Profile } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-profile-editor',
  imports: [FormsModule],
  templateUrl: './profile-editor.html',
  styleUrl: './profile-editor.scss',
})
export class ProfileEditor {
  private readonly portfolioService = inject(PortfolioDataService);

  // Creamos una copia editable del perfil actual
  profile: Profile = structuredClone(this.portfolioService.data().profile);
  savedMessage = '';

  saveProfile(): void {
    this.portfolioService.updateProfile(structuredClone(this.profile));
    this.savedMessage = '¡Perfil actualizado! Vuelve al portfolio público para verlo.';
    setTimeout(() => (this.savedMessage = ''), 4000);
  }
}