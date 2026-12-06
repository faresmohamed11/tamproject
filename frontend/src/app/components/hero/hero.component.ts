import { AfterViewInit, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { AccentPipe } from '../../shared/pipes/accent.pipe';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { CountUpDirective } from '../../shared/directives/count-up.directive';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective, CountUpDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  host: { '(pointermove)': 'onPointerMove($event)' },
})
export class HeroComponent implements AfterViewInit {
  readonly i18n = inject(LanguageService);
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');

  /** Title split into words (each slides up on its own); *starred* words get the accent style */
  readonly words = computed(() => {
    const parts = new AccentPipe().transform(this.i18n.t('hero.title'));
    const words: { text: string; accent: boolean; tail: string }[] = [];
    for (const p of parts) {
      for (const text of p.text.split(/\s+/).filter(Boolean)) {
        // a lone "." or "،" sticks to the word before it, so it never wraps onto its own line
        if (/^[.,!?،؛:]+$/.test(text) && words.length) words[words.length - 1].tail += text;
        else words.push({ text, accent: p.accent, tail: '' });
      }
    }
    return words;
  });
  readonly plainTitle = computed(() => this.i18n.t('hero.title').replaceAll('*', ''));

  readonly ready = signal(false);
  readonly playing = signal(false);
  readonly mx = signal(0);
  readonly my = signal(0);

  constructor() {
    // Replay the title animation every time the language changes
    effect(() => {
      this.words();
      this.ready.set(false);
      setTimeout(() => this.ready.set(true), 80);
    });
  }

  ngAfterViewInit(): void {
    const video = this.video()?.nativeElement;
    if (!video) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return; // keep the still poster image

    // Load the brand film only after the page itself has finished loading
    const start = () => {
      video.src = 'media/tam-film-720.mp4';
      video.play().then(
        () => this.playing.set(true),
        () => this.playing.set(false),
      );
    };
    if (document.readyState === 'complete') setTimeout(start, 300);
    else window.addEventListener('load', () => setTimeout(start, 300), { once: true });
  }

  toggleVideo(): void {
    const video = this.video()?.nativeElement;
    if (!video) return;
    if (!video.src) video.src = 'media/tam-film-720.mp4';
    if (video.paused) {
      video.play().then(() => this.playing.set(true));
    } else {
      video.pause();
      this.playing.set(false);
    }
  }

  onPointerMove(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    this.mx.set((e.clientX / window.innerWidth - 0.5) * 2);
    this.my.set((e.clientY / window.innerHeight - 0.5) * 2);
  }
}
