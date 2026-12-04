import { Component, inject } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';
import { GlowDirective } from '../../shared/directives/glow.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [AccentTextComponent, RevealDirective, GlowDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly i18n = inject(LanguageService);

  /** Values shown in the moving strip under this section */
  readonly values: TranslationKey[] = ['v.1', 'v.2', 'v.3', 'v.4', 'v.5', 'v.6', 'v.7', 'v.8'];
}
