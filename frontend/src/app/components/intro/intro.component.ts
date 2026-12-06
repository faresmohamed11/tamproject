import { Component, OnInit, signal } from '@angular/core';

/**
 * Opening animation: the logo appears, a blue line fills, then the curtain lifts.
 * Shown once per browser session, skipped for "reduce motion" users.
 */
@Component({
  selector: 'app-intro',
  template: `
    @if (visible()) {
      <div class="intro" [class.is-leaving]="leaving()" aria-hidden="true">
        <div class="center">
          <img src="images/site/tam-logo.webp" alt="" />
          <span class="line"><span></span></span>
        </div>
      </div>
    }
  `,
  styles: `
    .intro {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      background:
        radial-gradient(800px 500px at 50% 45%, rgba(0, 194, 255, 0.35), transparent 70%),
        #050c17;
      transition: clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1);
      clip-path: inset(0 0 0 0);
    }
    .intro.is-leaving { clip-path: inset(0 0 100% 0); }
    .center { display: grid; justify-items: center; gap: 28px; }
    img {
      width: min(240px, 55vw);
      height: auto;
      opacity: 0;
      filter: blur(12px);
      transform: scale(0.92);
      animation: logoIn 1s var(--ease) 0.1s forwards;
    }
    .is-leaving img { transition: transform 0.9s var(--ease), opacity 0.6s; transform: translateY(-40px); opacity: 0; }
    @keyframes logoIn { to { opacity: 1; filter: none; transform: none; } }
    .line { width: 160px; height: 1px; background: rgba(255, 255, 255, 0.12); overflow: hidden; }
    .line span {
      display: block;
      height: 100%;
      background: linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-2));
      transform: scaleX(0);
      transform-origin: left;
      animation: fill 1.1s var(--ease) 0.4s forwards;
    }
    @keyframes fill { to { transform: scaleX(1); } }
  `,
})
export class IntroComponent implements OnInit {
  readonly visible = signal(false);
  readonly leaving = signal(false);

  ngOnInit(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('tam_intro') === '1';
      sessionStorage.setItem('tam_intro', '1');
    } catch {
      /* storage blocked: just show it */
    }
    if (reduce || seen) return;

    this.visible.set(true);
    document.documentElement.classList.add('no-scroll');
    setTimeout(() => this.leaving.set(true), 1650);
    setTimeout(() => {
      this.visible.set(false);
      document.documentElement.classList.remove('no-scroll');
    }, 2600);
  }
}
