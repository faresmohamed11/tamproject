import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { Album, AlbumItem } from '../../core/models/content.models';
import { ContentService } from '../../core/services/content.service';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

/** Photos & videos: album tabs, a photo grid and a full-screen viewer (lightbox) */
@Component({
  selector: 'app-gallery',
  imports: [AccentTextComponent, RevealDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class GalleryComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);

  readonly albums = computed(() => this.content.content()?.albums ?? []);
  readonly albumSlug = signal<string | null>(null);
  readonly album = computed<Album | null>(() => {
    const all = this.albums();
    return all.find((a) => a.slug === this.albumSlug()) ?? all[0] ?? null;
  });

  // ---- lightbox ----
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  readonly index = signal(0);
  readonly current = computed<AlbumItem | null>(() => this.album()?.items[this.index()] ?? null);

  pick(slug: string): void {
    this.albumSlug.set(slug);
  }

  open(i: number): void {
    this.index.set(i);
    this.dialog()?.nativeElement.showModal();
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  step(dir: 1 | -1): void {
    const count = this.album()?.items.length ?? 0;
    if (!count) return;
    this.index.update((i) => (i + dir + count) % count); // wrap around
  }

  onKey(e: KeyboardEvent): void {
    if (!this.dialog()?.nativeElement.open) return;
    const rtl = this.i18n.lang() === 'ar';
    if (e.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    if (e.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
