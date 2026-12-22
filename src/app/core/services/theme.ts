import { Injectable } from '@angular/core';
import { ThemeConfig } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  applyTheme(theme: ThemeConfig): void {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primaryColor);
    root.style.setProperty('--color-secondary', theme.secondaryColor);
    root.style.setProperty('--color-bg', theme.backgroundColor);
    root.style.setProperty('--color-surface', theme.surfaceColor);
    root.style.setProperty('--color-text', theme.textColor);
    root.style.setProperty('--color-accent', theme.accentColor);
    root.style.setProperty('--radius', theme.borderRadius);
  }
}