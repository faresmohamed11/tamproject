import { Component, inject } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';
import { GlowDirective } from '../../shared/directives/glow.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface Pillar {
  num: string;
  title: TranslationKey;
  text: TranslationKey;
}

@Component({
  selector: 'app-strategy',
  imports: [AccentTextComponent, RevealDirective, GlowDirective],
  template: `
    <section class="section section--grid" id="strategy">
      <div class="container strategy">
        <div class="head">
          <p class="eyebrow" appReveal>{{ i18n.t('strategy.eyebrow') }}</p>
          <h2 class="h2" appReveal><app-accent [text]="i18n.t('strategy.title')" /></h2>
          <p class="muted" appReveal>{{ i18n.t('strategy.text') }}</p>
        </div>

        <ol class="pillars">
          @for (p of pillars; track p.num; let i = $index) {
            <li class="pillar" appReveal [revealIndex]="i" appGlow>
              <span class="num">{{ p.num }}</span>
              <div>
                <h3>{{ i18n.t(p.title) }}</h3>
                <p>{{ i18n.t(p.text) }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styleUrl: './strategy.component.css',
})
export class StrategyComponent {
  readonly i18n = inject(LanguageService);

  readonly pillars: Pillar[] = [
    { num: '01', title: 'p1.title', text: 'p1.text' },
    { num: '02', title: 'p2.title', text: 'p2.text' },
    { num: '03', title: 'p3.title', text: 'p3.text' },
  ];
}
