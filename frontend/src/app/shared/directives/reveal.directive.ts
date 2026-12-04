import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Fades + slides an element in when it scrolls into view.
 * Usage:  <div appReveal>  or with a stagger index:  <div appReveal [revealIndex]="i">
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[style.--i]': 'revealIndex()',
  },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly revealIndex = input(0);

  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-in');
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.add('is-in');
        // after the entrance, drop the delay so hover effects feel instant
        setTimeout(() => node.classList.add('is-done'), 1400);
        this.observer?.disconnect();
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
