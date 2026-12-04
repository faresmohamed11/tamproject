import { Component, inject } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-profile',
  imports: [AccentTextComponent, RevealDirective],
  template: `
    <section class="section" id="profile">
      <div class="container">
        <div class="profile" appReveal>
          <div class="glow" aria-hidden="true"></div>
          <div class="text">
            <p class="eyebrow">{{ i18n.t('profile.eyebrow') }}</p>
            <h2 class="h2"><app-accent [text]="i18n.t('profile.title')" /></h2>
            <p class="muted">{{ i18n.t('profile.text') }}</p>
            <p class="meta">
              <span>PDF</span><span>2.1 MB</span><span>{{ i18n.t('profile.pages') }}</span>
            </p>
          </div>
          <div class="side">
            <img class="cover" src="images/site/profile-cover.jpg" alt="" loading="lazy" width="960" height="540" />
            <a class="btn btn--light" href="files/tam-corporate-profile.pdf" download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" /></svg>
              <span>{{ i18n.t('profile.cta') }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .profile {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      padding: clamp(36px, 6vw, 72px);
      border-radius: 32px;
      background: linear-gradient(135deg, #1b1220, #0d2030);
      border: 1px solid var(--line);
      overflow: hidden;
      isolation: isolate;
    }
    /* slowly rotating colour light behind the card */
    .glow {
      position: absolute;
      inset: -40%;
      z-index: -1;
      background: conic-gradient(from 0deg, transparent, rgba(138, 21, 56, 0.5), transparent 30%, rgba(212, 175, 106, 0.35), transparent 60%);
      animation: spin 14s linear infinite;
      filter: blur(60px);
    }
    .text { max-width: 480px; }
    .cover { width: min(320px, 100%); height: auto; border-radius: 16px; box-shadow: 0 30px 60px -20px rgba(0,0,0,.6); transform: rotate(-3deg); transition: transform .6s var(--ease); }
    .profile:hover .cover { transform: rotate(0) scale(1.03); }
    .side { display: flex; flex-direction: column; align-items: center; gap: 24px; }
    .meta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
    .meta span {
      font-size: 13px;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
    }
    @media (max-width: 860px) {
      .profile { flex-direction: column; align-items: flex-start; }
    }
  `,
})
export class ProfileComponent {
  readonly i18n = inject(LanguageService);
}
