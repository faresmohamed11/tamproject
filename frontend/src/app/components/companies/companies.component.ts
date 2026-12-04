import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { Company } from '../../core/models/content.models';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';
import { GlowDirective } from '../../shared/directives/glow.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-companies',
  imports: [AccentTextComponent, RevealDirective, GlowDirective],
  templateUrl: './companies.component.html',
  styleUrl: './companies.component.css',
})
export class CompaniesComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);

  readonly companies = computed(() => this.content.content()?.companies ?? []);
  readonly loading = computed(() => !this.content.content() && !this.content.error());

  /** The company shown in the popup */
  readonly selected = signal<Company | null>(null);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly nav = inject(NavService);

  constructor() {
    // The menu (or another section) can ask us to open a popup
    effect(() => {
      const req = this.nav.popupRequest();
      if (req?.kind !== 'company') return;
      const found = this.companies().find((x) => x.slug === req.slug);
      if (found) {
        this.nav.consume();
        this.open(found);
      }
    });
  }

  open(company: Company): void {
    this.selected.set(company);
    this.dialog()?.nativeElement.showModal(); // native <dialog>: Esc closes it, focus is trapped
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  /** Clicking the dark backdrop (outside the panel) closes the popup */
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
