import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { Article, ArticleBlock } from '../../core/models/content.models';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-articles',
  imports: [AccentTextComponent, RevealDirective],
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.css',
  host: { '(pointermove)': 'onMove($event)' },
})
export class ArticlesComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);
  private readonly nav = inject(NavService);

  readonly articles = computed(() => this.content.content()?.articles ?? []);
  readonly selected = signal<Article | null>(null);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  /** Floating preview image that follows the mouse over the list */
  readonly hovered = signal<Article | null>(null);
  readonly px = signal(0);
  readonly py = signal(0);

  constructor() {
    // The menu can ask us to open an article
    effect(() => {
      const req = this.nav.popupRequest();
      if (req?.kind !== 'article') return;
      const article = this.articles().find((a) => a.slug === req.slug);
      if (article) {
        this.nav.consume();
        this.open(article);
      }
    });
  }

  blocks(article: Article): ArticleBlock[] {
    const list = article.blocks[this.i18n.lang()];
    return list?.length ? list : article.blocks.en;
  }

  open(article: Article): void {
    this.hovered.set(null);
    this.selected.set(article);
    this.dialog()?.nativeElement.showModal();
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }

  onMove(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    this.px.set(e.clientX);
    this.py.set(e.clientY);
  }
}
