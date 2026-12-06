import { Component, computed, inject } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { ContentService } from '../../core/services/content.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-partners',
  imports: [AccentTextComponent, RevealDirective],
  template: `
    <section class="section section--light" id="partners">
      <div class="container head">
        <p class="eyebrow" appReveal>{{ i18n.t('partners.eyebrow') }}</p>
        <h2 class="h2" appReveal><app-accent [text]="i18n.t('partners.title')" /></h2>
      </div>

      <!-- Two rows of logos moving in opposite directions -->
      @for (row of rows(); track $index; let r = $index) {
        <div class="marquee" [class.reverse]="r === 1">
          <div class="track">
            @for (copy of [0, 1]; track copy) {
              <ul [attr.aria-hidden]="copy === 1 ? 'true' : null">
                @for (p of row; track p._id) {
                  <li [title]="p.name" [class.dark]="p.darkLogo">
                    <img [src]="p.logo" [alt]="p.name" loading="lazy" />
                  </li>
                }
              </ul>
            }
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    .head { text-align: center; margin-bottom: 48px; }
    .head .eyebrow { justify-content: center; }
    .marquee {
      overflow: hidden;
      padding: 10px 0;
      mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
    }
    .track {
      display: flex;
      width: max-content;
      direction: ltr;
      animation: marquee 45s linear infinite;
    }
    .reverse .track { animation-direction: reverse; animation-duration: 55s; }
    .marquee:hover .track { animation-play-state: paused; }
    ul { display: flex; flex-shrink: 0; }
    li {
      flex-shrink: 0;
      width: 200px;
      height: 96px;
      margin-inline-end: 20px;
      padding: 16px 24px;
      border-radius: 20px;
      background: #ffffff;
      border: 1px solid var(--line);
      overflow: hidden;
      transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
    }
    /* light-coloured logos sit on a dark chip */
    li.dark { background: #121a2e; border: 1px solid var(--line); }
    li:hover { transform: translateY(-4px); box-shadow: 0 16px 40px -16px rgba(59, 108, 255, 0.6); }
    li img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: grayscale(1);
      opacity: 0.75;
      transition: filter 0.4s var(--ease), opacity 0.4s var(--ease);
    }
    li:hover img { filter: none; opacity: 1; }
    @keyframes marquee { to { transform: translateX(-50%); } }
    @media (max-width: 600px) {
      li { width: 150px; height: 76px; padding: 12px 16px; }
    }
  `,
})
export class PartnersComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);

  /** Split partners into two rows */
  readonly rows = computed(() => {
    const list = this.content.content()?.partners ?? [];
    if (!list.length) return [];
    const half = Math.ceil(list.length / 2);
    return [list.slice(0, half), list.slice(half)];
  });
}
