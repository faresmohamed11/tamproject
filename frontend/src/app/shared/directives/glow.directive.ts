import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Golden glow that follows the mouse inside a card.
 * Usage:  <article appGlow>
 * (The glow itself is drawn in styles.css using --gx / --gy)
 */
@Directive({
  selector: '[appGlow]',
  host: {
    class: 'card--glow',
    '(pointermove)': 'onMove($event)',
  },
})
export class GlowDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  onMove(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const node = this.el.nativeElement as HTMLElement;
    const r = node.getBoundingClientRect();
    node.style.setProperty('--gx', `${e.clientX - r.left}px`);
    node.style.setProperty('--gy', `${e.clientY - r.top}px`);
  }
}
