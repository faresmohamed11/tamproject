import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { Localized } from '../../core/models/content.models';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface Country {
  key: string;
  name: Localized;
  note: Localized;
  companies: string[]; // company slugs
}

/** "Group at a glance": where the group operates and which companies are where */
@Component({
  selector: 'app-glance',
  imports: [AccentTextComponent, RevealDirective],
  template: `
    <section class="section section--alt section--grid" id="glance">
      <div class="container glance">
        <div class="head">
          <p class="eyebrow" appReveal>{{ i18n.t('glance.eyebrow') }}</p>
          <h2 class="h2" appReveal><app-accent [text]="i18n.t('glance.title')" /></h2>
          <p class="muted" appReveal>{{ i18n.t('glance.text') }}</p>
        </div>

        <div class="countries">
          @for (c of countries(); track c.key; let i = $index) {
            <article class="country" [class.country--hq]="i === 0" appReveal [revealIndex]="i">
              @if (i === 0) {
                <img class="bg" src="images/site/hero-poster.jpg" alt="" loading="lazy" />
              }
              <div class="country__top">
                <span class="pin" aria-hidden="true"><span></span></span>
                <span class="num">0{{ i + 1 }}</span>
              </div>
              <h3>{{ i18n.pick(c.name) }}</h3>
              <p>{{ i18n.pick(c.note) }}</p>
              @if (c.logos.length) {
                <div class="logos">
                  @for (co of c.logos; track co.slug) {
                    <button type="button" class="logo" [title]="i18n.pick(co.name)" (click)="openCompany(co.slug)">
                      <img [src]="co.logo" [alt]="i18n.pick(co.name)" loading="lazy" />
                    </button>
                  }
                </div>
                <span class="count">{{ c.logos.length }} {{ i18n.t(c.logos.length === 1 ? 'glance.company' : 'glance.companies') }}</span>
              } @else {
                <span class="count">{{ i18n.t('glance.presence') }}</span>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .glance { display: grid; gap: 56px; }
    .head { max-width: 640px; }
    .countries {
      display: grid;
      grid-template-columns: 1.6fr 1fr 1fr 1fr;
      gap: 16px;
    }
    .country {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 320px;
      padding: 28px;
      border-radius: 24px;
      border: 1px solid var(--line);
      background: var(--surface);
      overflow: hidden;
      isolation: isolate;
      transition: border-color 0.4s var(--ease), transform 0.5s var(--ease);
    }
    .country:hover { border-color: rgba(59, 108, 255, 0.4); transform: translateY(-4px); }
    .country--hq { border-color: rgba(59, 108, 255, 0.35); }
    .bg {
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.35;
      transition: transform 1.2s var(--ease), opacity 0.6s;
    }
    .country--hq::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: linear-gradient(180deg, rgba(10, 14, 26, 0.3), rgba(10, 14, 26, 0.95) 70%);
    }
    .country--hq:hover .bg { transform: scale(1.06); opacity: 0.45; }
    .country__top { display: flex; justify-content: space-between; align-items: center; margin-bottom: auto; }
    .num { font: 700 13px var(--font-latin); color: var(--muted); letter-spacing: 0.1em; }
    .pin { position: relative; width: 12px; height: 12px; border-radius: 50%; background: var(--accent); }
    .pin span {
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 1px solid var(--accent);
      animation: ping 2.2s var(--ease) infinite;
    }
    .country:not(.country--hq) .pin { background: var(--muted); }
    .country:not(.country--hq) .pin span { border-color: var(--muted); animation-duration: 3s; }
    @keyframes ping { from { transform: scale(0.3); opacity: 1; } to { transform: scale(1.7); opacity: 0; } }
    h3 { font-size: clamp(26px, 3vw, 40px); margin-top: 40px; }
    .country--hq h3 { font-size: clamp(36px, 4.5vw, 60px); }
    p { color: var(--muted); font-size: 15px; }
    .logos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .logo {
      width: 64px;
      height: 44px;
      padding: 6px 8px;
      border: 0;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.94);
      cursor: pointer;
      transition: transform 0.4s var(--ease), box-shadow 0.4s;
    }
    .logo:hover { transform: translateY(-3px) scale(1.06); box-shadow: 0 10px 24px -8px rgba(59, 108, 255, 0.7); }
    .logo img { width: 100%; height: 100%; object-fit: contain; }
    .count {
      align-self: flex-start;
      margin-top: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      background: rgba(59, 108, 255, 0.12);
      color: var(--accent-2);
    }
    @media (max-width: 1024px) {
      .countries { grid-template-columns: 1fr 1fr; }
      .country--hq { grid-column: 1 / -1; }
    }
    @media (max-width: 600px) {
      .countries { grid-template-columns: 1fr; }
      .country { min-height: 220px; }
    }
  `,
})
export class GlanceComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);
  private readonly nav = inject(NavService);

  private readonly data: Country[] = [
    {
      key: 'qatar',
      name: { en: 'Qatar', ar: 'قطر' },
      note: { en: 'Group headquarters, Lusail', ar: 'المقر الرئيسي للمجموعة، لوسيل' },
      companies: ['tam-real-estate', 'tam-oil-gas', 'saynd-tech', 'cleany', 'zayam-investment'],
    },
    {
      key: 'egypt',
      name: { en: 'Egypt', ar: 'مصر' },
      note: { en: 'Creative and marketing services', ar: 'الخدمات الإبداعية والتسويقية' },
      companies: ['tam-creative'],
    },
    { key: 'jordan', name: { en: 'Jordan', ar: 'الأردن' }, note: { en: 'Regional presence', ar: 'حضور إقليمي' }, companies: [] },
    { key: 'uae', name: { en: 'UAE', ar: 'الإمارات' }, note: { en: 'Regional presence', ar: 'حضور إقليمي' }, companies: [] },
  ];

  /** Countries with the matching company objects (for their logos) */
  readonly countries = computed(() => {
    const all = this.content.content()?.companies ?? [];
    return this.data.map((c) => ({
      ...c,
      logos: c.companies.map((slug) => all.find((co) => co.slug === slug)).filter((co) => !!co),
    }));
  });

  openCompany(slug: string): void {
    this.nav.scrollTo('companies');
    setTimeout(() => this.nav.open('company', slug), 350);
  }
}
