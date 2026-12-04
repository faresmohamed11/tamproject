import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Counts a number up from 0 when it scrolls into view.
 * Usage:  <span [appCountUp]="1000"></span>
 */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  readonly appCountUp = input.required<number>();
  readonly duration = input(1800);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly fmt = new Intl.NumberFormat('en-US');
  private observer?: IntersectionObserver;
  private frame = 0;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.textContent = '0';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      node.textContent = this.fmt.format(this.appCountUp());
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.animate(node);
        this.observer?.disconnect();
      },
      { threshold: 0.6 },
    );
    this.observer.observe(node);
  }

  private animate(node: HTMLElement): void {
    const target = this.appCountUp();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / this.duration(), 1);
      const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart: fast start, soft finish
      node.textContent = this.fmt.format(Math.round(target * eased));
      if (t < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
