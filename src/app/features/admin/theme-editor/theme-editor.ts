import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../../core/services/portfolio-data';
import { ThemeService } from '../../../core/services/theme';
import { ThemeConfig } from '../../../core/models/portfolio.model';

interface PalettePreset {
  name: string;
  description: string;
  theme: Partial<ThemeConfig>;
}

@Component({
  selector: 'app-theme-editor',
  imports: [FormsModule],
  templateUrl: './theme-editor.html',
  styleUrl: './theme-editor.scss',
})
export class ThemeEditor {
  private readonly portfolioService = inject(PortfolioDataService);
  private readonly themeService = inject(ThemeService);

  // Estado reactivo del tema mientras lo editas
  readonly theme = signal<ThemeConfig>(
    structuredClone(this.portfolioService.data().themeConfig)
  );
  readonly savedMessage = signal('');

  // Paletas recomendadas basadas en el color primario (acento) actual
  readonly recommendedPalettes = computed<PalettePreset[]>(() => {
    const primary = this.theme().primaryColor;
    return [
      {
        name: 'Oscuro Profundo (Recomendado)',
        description: 'Alto contraste, ideal para destacar proyectos visuales.',
        theme: {
          primaryColor: primary,
          backgroundColor: '#0b1120',
          surfaceColor: '#1e293b',
          textColor: '#f8fafc',
          isDarkMode: true,
        },
      },
      {
        name: 'Editorial Claro',
        description: 'Limpio y minimalista, estilo revista o estudio de diseño.',
        theme: {
          primaryColor: primary,
          backgroundColor: '#f8fafc',
          surfaceColor: '#ffffff',
          textColor: '#0f172a',
          isDarkMode: false,
        },
      },
      {
        name: 'Carbón Minimalista',
        description: 'Neutros cálidos que dejan todo el protagonismo al acento.',
        theme: {
          primaryColor: primary,
          backgroundColor: '#18181b',
          surfaceColor: '#27272a',
          textColor: '#fafafa',
          isDarkMode: true,
        },
      },
    ];
  });

  // Cálculo real de ratio de contraste WCAG entre texto y fondo
  readonly textContrastRatio = computed(() =>
    this.calculateContrast(this.theme().textColor, this.theme().backgroundColor)
  );

  // Cálculo de contraste en tarjetas
  readonly surfaceContrastRatio = computed(() =>
    this.calculateContrast(this.theme().textColor, this.theme().surfaceColor)
  );

  // Nivel de legibilidad legible para humanos
  readonly contrastStatus = computed(() => {
    const min = Math.min(this.textContrastRatio(), this.surfaceContrastRatio());
    if (min >= 7) return { label: 'Excelente (AAA)', level: 'ok' };
    if (min >= 4.5) return { label: 'Buena visibilidad (AA)', level: 'ok' };
    return {
      label: 'Contraste bajo — puede costar leer el texto',
      level: 'warn',
    };
  });

  // Actualiza un campo individual en tiempo real
  updateField<K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]): void {
    this.theme.update((current) => ({ ...current, [key]: value }));
  }

  // Aplica una paleta recomendada con un clic
  applyPreset(preset: PalettePreset): void {
    this.theme.update((current) => ({ ...current, ...preset.theme }));
  }

  // Restaura los valores iniciales del portfolio
  resetDefaults(): void {
    this.theme.set(structuredClone(this.portfolioService.data().themeConfig));
  }

  // Guarda el tema y lo aplica globalmente a toda la web
  applyAndSave(): void {
    const finalTheme = structuredClone(this.theme());
    this.portfolioService.updateTheme(finalTheme);
    this.themeService.applyTheme(finalTheme);
    this.savedMessage.set('¡Tema guardado y aplicado en todo el portfolio!');
    setTimeout(() => this.savedMessage.set(''), 3500);
  }

  // Utilidad estándar WCAG para luminancia y contraste
  private calculateContrast(hex1: string, hex2: string): number {
    const lum1 = this.getLuminance(hex1);
    const lum2 = this.getLuminance(hex2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return Number(((brightest + 0.05) / (darkest + 0.05)).toFixed(2));
  }

  private getLuminance(hex: string): number {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return 0;
    const r = parseInt(clean.substring(0, 2), 16) / 255;
    const g = parseInt(clean.substring(2, 4), 16) / 255;
    const b = parseInt(clean.substring(4, 6), 16) / 255;
    const [rs, gs, bs] = [r, g, b].map((c) =>
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    );
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }
}