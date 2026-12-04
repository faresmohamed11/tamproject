import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { Leader } from '../../core/models/content.models';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-leaders',
  imports: [AccentTextComponent, RevealDirective],
  templateUrl: './leaders.component.html',
  styleUrl: './leaders.component.css',
})
export class LeadersComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);

  readonly leaders = computed(() => this.content.content()?.leaders ?? []);

  readonly selected = signal<Leader | null>(null);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly nav = inject(NavService);

  constructor() {
    // The menu (or another section) can ask us to open a popup
    effect(() => {
      const req = this.nav.popupRequest();
      if (req?.kind !== 'leader') return;
      const found = this.leaders().find((x) => x.slug === req.slug);
      if (found) {
        this.nav.consume();
        this.open(found);
      }
    });
  }

  /** Paragraphs of the message in the current language */
  paragraphs(leader: Leader): string[] {
    return leader.message[this.i18n.lang()]?.length ? leader.message[this.i18n.lang()] : leader.message.en;
  }

  open(leader: Leader): void {
    this.selected.set(leader);
    this.dialog()?.nativeElement.showModal();
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
