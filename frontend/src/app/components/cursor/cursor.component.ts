import { Component, ElementRef, NgZone, OnDestroy, OnInit, inject, viewChild } from '@angular/core';

/**
 * Custom cursor for mouse users: a small blue dot plus a ring that follows
 * it smoothly and grows over links and buttons.
 * Runs outside Angular (NgZone) so moving the mouse never triggers change detection.
 */
@Component({
  selector: 'app-cursor',
  template: `
    <span #ring class="ring" aria-hidden="true"></span>
    <span #dot class="dot" aria-hidden="true"></span>
  `,
  styles: `
    :host { display: contents; }
    .dot, .ring {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 300;
      pointer-events: none;
      border-radius: 50%;
      opacity: 0;
      transition: opacity 0.3s, width 0.35s var(--ease), height 0.35s var(--ease), margin 0.35s var(--ease), background 0.35s, border-color 0.35s;
    }
    .dot { width: 6px; height: 6px; margin: -3px 0 0 -3px; background: var(--accent-2); }
    .ring {
      width: 38px;
      height: 38px;
      margin: -19px 0 0 -19px;
      border: 1px solid rgba(127, 166, 255, 0.6);
      mix-blend-mode: difference;
    }
    .ring.is-hover {
      width: 56px;
      height: 56px;
      margin: -28px 0 0 -28px;
      background: rgba(127, 166, 255, 0.08);
      border-color: var(--accent);
      mix-blend-mode: normal;
    }
    .ring.is-down { width: 28px; height: 28px; margin: -14px 0 0 -14px; }
    .is-visible { opacity: 1; }
  `,
})
export class CursorComponent implements OnInit, OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly ring = viewChild.required<ElementRef<HTMLElement>>('ring');

  private x = 0;
  private y = 0;
  private rx = 0;
  private ry = 0;
  private frame = 0;
  private cleanup: Array<() => void> = [];

  ngOnInit(): void {
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add('has-cursor');

    this.zone.runOutsideAngular(() => {
      const on = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) => {
        document.addEventListener(type, fn as EventListener, { passive: true });
        this.cleanup.push(() => document.removeEventListener(type, fn as EventListener));
      };

      on('mousemove', (e) => {
        this.x = e.clientX;
        this.y = e.clientY;
        this.dot().nativeElement.classList.add('is-visible');
        this.ring().nativeElement.classList.add('is-visible');
        const target = e.target as HTMLElement;
        const interactive = !!target.closest('a, button, select, input, textarea, label, [role="button"]');
        this.ring().nativeElement.classList.toggle('is-hover', interactive);
      });
      on('mousedown', () => this.ring().nativeElement.classList.add('is-down'));
      on('mouseup', () => this.ring().nativeElement.classList.remove('is-down'));
      on('mouseout', (e) => {
        if (e.relatedTarget) return; // still inside the page
        this.dot().nativeElement.classList.remove('is-visible');
        this.ring().nativeElement.classList.remove('is-visible');
      });

      const loop = () => {
        // the ring "chases" the mouse: move 18% of the remaining distance each frame
        this.rx += (this.x - this.rx) * 0.18;
        this.ry += (this.y - this.ry) * 0.18;
        this.dot().nativeElement.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`;
        this.ring().nativeElement.style.transform = `translate3d(${this.rx}px, ${this.ry}px, 0)`;
        this.frame = requestAnimationFrame(loop);
      };
      this.frame = requestAnimationFrame(loop);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.cleanup.forEach((fn) => fn());
    document.documentElement.classList.remove('has-cursor');
  }
}
