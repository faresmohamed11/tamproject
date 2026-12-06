import { Component, computed, inject } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { ContentService } from '../../core/services/content.service';
import { GlowDirective } from '../../shared/directives/glow.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

/** SVG path data for each sector icon (24x24 grid, stroke style) */
const ICONS: Record<string, string> = {
  flame: 'M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 3 2-1-2-1-4 0-7Z',
  building: 'M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2',
  wheat: 'M12 21V9M12 9c-3 0-4-2-4-5 3 0 4 2 4 5Zm0 0c3 0 4-2 4-5-3 0-4 2-4 5Zm0 5c-3 0-4-2-4-5 3 0 4 2 4 5Zm0 0c3 0 4-2 4-5-3 0-4 2-4 5Z',
  chip: 'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c1.8.8 3 2.6 3 5',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  chart: 'M4 20V4M4 20h16M8 16l4-5 3 3 5-6',
  palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-1.1-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8ZM7.5 11.5h.01M9.5 7.5h.01M14.5 7.5h.01',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3Z',
};

@Component({
  selector: 'app-sectors',
  imports: [AccentTextComponent, RevealDirective, GlowDirective],
  template: `
    <section class="section section--light" id="sectors">
      <div class="container">
        <div class="section__head">
          <p class="eyebrow" appReveal>{{ i18n.t('sectors.eyebrow') }}</p>
          <h2 class="h2" appReveal><app-accent [text]="i18n.t('sectors.title')" /></h2>
          <p class="muted" appReveal>{{ i18n.t('sectors.text') }}</p>
        </div>

        <div class="grid">
          @for (s of sectors(); track s.slug; let i = $index) {
            <article class="sector" [id]="'sector-' + s.slug" appReveal [revealIndex]="i % 3" appGlow>
              <span class="icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path [attr.d]="icon(s.icon)" /></svg>
              </span>
              <h3>{{ i18n.pick(s.name) }}</h3>
              <p>{{ i18n.pick(s.text) }}</p>
              <span class="chip" [class.chip--soon]="!s.company">
                {{ s.company ? companyName(s.company) : i18n.t('sectors.soon') }}
              </span>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    /* Bento grid: 4 columns; the 1st, every 6th and the last card are wide (span 2) */
    .grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-auto-flow: dense;
      gap: 16px;
    }
    .sector { min-height: 250px; padding: 28px; display: flex; flex-direction: column; gap: 12px; }
    .sector:first-child,
    .sector:nth-child(6n),
    .sector:last-child { grid-column: span 2; }
    .sector:hover { transform: translateY(-4px); }
    .icon-box { margin-bottom: auto; background: #e8eeff; transition: background 0.4s var(--ease); }
    .icon-box svg { transition: stroke 0.4s var(--ease); }
    .sector:hover .icon-box { background: var(--accent); }
    .sector:hover .icon-box svg { stroke: #ffffff; }
    h3 { font-size: 24px; margin-top: 24px; }
    p { color: var(--muted); font-size: 15px; line-height: 1.6; }
    .chip {
      align-self: flex-start;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      background: rgba(59, 108, 255, 0.1);
      color: var(--accent);
    }
    .chip--soon { background: var(--surface-2); color: var(--muted); }

    /* first card: dark with blue glow */
    .sector:first-child {
      --muted: #a7b2c8;
      color: #ffffff;
      border-color: transparent;
      background: radial-gradient(420px 280px at 90% 0%, rgba(59, 108, 255, 0.7), transparent 70%), #0a0f1c;
    }
    /* last card: blue gradient */
    .sector:last-child {
      --muted: #dce6ff;
      color: #ffffff;
      border-color: transparent;
      background: linear-gradient(120deg, #2f5be8, #00a8f0);
    }
    :is(.sector:first-child, .sector:last-child) .icon-box { background: rgba(255, 255, 255, 0.12); }
    :is(.sector:first-child, .sector:last-child) .icon-box svg { stroke: #ffffff; }
    :is(.sector:first-child, .sector:last-child) .chip { background: rgba(255, 255, 255, 0.16); color: #ffffff; }

    @media (max-width: 1024px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .sector:nth-child(6n) { grid-column: auto; }
    }
    @media (max-width: 600px) {
      .grid { grid-template-columns: 1fr; }
      .sector:first-child, .sector:last-child { grid-column: auto; }
      .sector { min-height: 0; }
    }
  `,
})
export class SectorsComponent {
  readonly i18n = inject(LanguageService);
  private readonly content = inject(ContentService);

  readonly sectors = computed(() => this.content.content()?.sectors ?? []);
  private readonly companies = computed(() => this.content.content()?.companies ?? []);

  icon(name: string): string {
    return ICONS[name] ?? ICONS['bulb'];
  }

  companyName(slug: string): string {
    const company = this.companies().find((c) => c.slug === slug);
    return company ? this.i18n.pick(company.name) : '';
  }
}
