import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../../core/services/portfolio-data';
import { Skill, TimelineItem } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-resume-editor',
  imports: [FormsModule],
  templateUrl: './resume-editor.html',
  styleUrl: './resume-editor.scss',
})
export class ResumeEditor {
  private readonly portfolioService = inject(PortfolioDataService);

  readonly timeline = computed(() => this.portfolioService.data().timeline);
  readonly skills = computed(() => this.portfolioService.data().skills);
  readonly feedback = signal('');

  // Catálogos seleccionables para habilidades
  readonly skillCategories: { value: Skill['category']; label: string }[] = [
    { value: 'frontend', label: 'Frontend & UI' },
    { value: 'backend', label: 'Backend & BD' },
    { value: 'design', label: 'Diseño UX/UI' },
    { value: 'tools', label: 'Herramientas' },
    { value: 'soft_skills', label: 'Habilidades Blandas' },
  ];

  readonly proficiencyLevels: { value: Skill['proficiency']; label: string }[] = [
    { value: 'beginner', label: 'Inicial' },
    { value: 'intermediate', label: 'Intermedio' },
    { value: 'advanced', label: 'Avanzado' },
    { value: 'expert', label: 'Experto' },
  ];

  // Formularios temporales
  newSkillName = '';
  newSkillCategory: Skill['category'] = 'frontend';
  newSkillLevel: Skill['proficiency'] = 'intermediate';

  newHighlightText = '';
  itemForm: TimelineItem = this.createEmptyTimelineItem();

  private createEmptyTimelineItem(): TimelineItem {
    return {
      id: `time-${Date.now()}`,
      type: 'experience',
      title: '',
      organization: '',
      startDate: '2026-01',
      endDate: '',
      isCurrent: true,
      description: '',
      highlights: [],
    };
  }

  // --- Trayectoria (Experiencia / Educación) ---
  addHighlight(): void {
    const val = this.newHighlightText.trim();
    if (!val) return;
    this.itemForm.highlights = [...this.itemForm.highlights, val];
    this.newHighlightText = '';
  }

  removeHighlight(index: number): void {
    this.itemForm.highlights = this.itemForm.highlights.filter((_, i) => i !== index);
  }

  saveTimelineItem(): void {
    if (!this.itemForm.title.trim() || !this.itemForm.organization.trim()) return;

    const current = this.timeline();
    const exists = current.some((i) => i.id === this.itemForm.id);
    const updated = exists
      ? current.map((i) => (i.id === this.itemForm.id ? structuredClone(this.itemForm) : i))
      : [structuredClone(this.itemForm), ...current];

    this.portfolioService.updateTimeline(updated);
    this.itemForm = this.createEmptyTimelineItem();
    this.showFeedback('¡Trayectoria guardada en Firestore!');
  }

  editTimelineItem(item: TimelineItem): void {
    this.itemForm = structuredClone(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteTimelineItem(id: string): void {
    const updated = this.timeline().filter((i) => i.id !== id);
    this.portfolioService.updateTimeline(updated);
    this.showFeedback('Elemento eliminado.');
  }

  // --- Habilidades (Skills) ---
  addSkill(): void {
    const name = this.newSkillName.trim();
    if (!name) return;

    const newSkill: Skill = {
      id: `sk-${Date.now()}`,
      name,
      category: this.newSkillCategory,
      proficiency: this.newSkillLevel,
    };

    this.portfolioService.updateSkills([...this.skills(), newSkill]);
    this.newSkillName = '';
    this.showFeedback('¡Habilidad agregada!');
  }

  deleteSkill(id: string): void {
    const updated = this.skills().filter((s) => s.id !== id);
    this.portfolioService.updateSkills(updated);
  }

  private showFeedback(msg: string): void {
    this.feedback.set(msg);
    setTimeout(() => this.feedback.set(''), 3000);
  }
}